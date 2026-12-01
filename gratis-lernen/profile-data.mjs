const utf8 = new TextEncoder();
const failure = code => Object.assign(new Error(code), { code });
export const avatars = ["orbit", "fox", "owl", "whale", "star", "leaf", "moon", "robot"];
export const colors = ["violet", "mint", "gold", "blue", "rose", "teal"];
export const avatarSide = 96;
const pixelBytes = avatarSide * avatarSide * 4;
const lockedSchema = "gratis-lernen/encrypted-backup/v1";
const rounds = 600000;
const maxBackup = 1024 * 1024;
const base64 = bytes => {
  let chunks = [];
  for (let i=0; i<bytes.length; i+=8192) chunks.push(String.fromCharCode(...bytes.subarray(i,i+8192)));
  return btoa(chunks.join(""));
};
const unbase64 = (value, max) => {
  if (typeof value !== "string" || value.length > Math.ceil(max/3)*4 || !/^[A-Za-z0-9+/]*={0,2}$/.test(value)) throw failure("INVALID_DATA");
  let raw;
  try { raw=atob(value); } catch { throw failure("INVALID_DATA"); }
  if(raw.length > max || btoa(raw)!==value) throw failure("INVALID_DATA");
  return Uint8Array.from(raw,c=>c.charCodeAt(0));
};
export function newIdentity(crypto) {
  const id = Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>n.toString(16).padStart(2,"0")).join("");
  return { id:"gl-"+id, alias:"", color:"violet", avatar:"orbit", image:null };
}
export function checkedIdentity(record) {
  if (!record || typeof record!=="object" || Object.keys(record).sort().join()!=="alias,avatar,color,id,image") throw failure("INVALID_IDENTITY");
  const {alias,avatar,color,id,image}=record;
  if(typeof alias!=="string" || [...alias].length>40 || /[\p{Cc}\p{Cs}\p{Zl}\p{Zp}\u202A-\u202E\u2066-\u2069]/u.test(alias)
     || typeof id!=="string" || !/^gl-[0-9a-f]{16}$/.test(id) || !avatars.includes(avatar) || !colors.includes(color)) throw failure("INVALID_IDENTITY");
  if(image!==null && unbase64(image,pixelBytes).length!==pixelBytes) throw failure("INVALID_IMAGE");
  return { id, alias:alias.trim(), color, avatar, image };
}

// Read the dimensions from the header before handing any compressed image to a decoder.
function dimensions(bytes) {
  const u = new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  const label = (n,len)=>String.fromCharCode(...bytes.slice(n,n+len));
  if(bytes.length<30) throw failure("INVALID_IMAGE");
  if(label(1,3)==="PNG" && bytes[0]===137 && u.getUint32(4)===0x0d0a1a0a && u.getUint32(8)===13 && label(12,4)==="IHDR")
    return [u.getUint32(16),u.getUint32(20),"image/png"];
  if(label(0,4)==="RIFF" && label(8,4)==="WEBP") {
    const tag=label(12,4);
    if(tag==="VP8X") return [1+bytes[24]+bytes[25]*256+bytes[26]*65536,1+bytes[27]+bytes[28]*256+bytes[29]*65536,"image/webp"];
    if(tag==="VP8 " && u.getUint16(23)===0x9d01 && bytes[25]===0x2a)
      return [u.getUint16(26,true)&16383,u.getUint16(28,true)&16383,"image/webp"];
    if(tag==="VP8L" && bytes[20]===0x2f) {
      const flags=u.getUint32(21,true);
      return [(flags&16383)+1,((flags>>>14)&16383)+1,"image/webp"];
    }
  }
  if(bytes[0]===255 && bytes[1]===216) {
    for(let i=2;i+8<bytes.length;) {
      if(bytes[i++]!==255) break;
      while(bytes[i]===255) i++;
      const marker=bytes[i++];
      if(marker===0xda || marker===0xd9 || i+7>=bytes.length) break;
      const len=u.getUint16(i);
      if(len<2 || i+len>bytes.length) break;
      if([0xc0,0xc1,0xc2].includes(marker)) return [u.getUint16(i+5),u.getUint16(i+3),"image/jpeg"];
      i+=len;
    }
  }
  throw failure("INVALID_IMAGE");
}
export async function makePortrait(file) {
  if(!file || !file.size || file.size>2*1024*1024) throw failure("INVALID_IMAGE");
  const bytes=new Uint8Array(await file.arrayBuffer());
  const [width,height,type]=dimensions(bytes);
  if(file.type && file.type!==type) throw failure("INVALID_IMAGE");
  if(!width || !height || Math.max(width,height)>4096 || width*height>9_000_000) throw failure("INVALID_IMAGE");
  const bitmap=await createImageBitmap(new Blob([bytes],{type}));
  try {
    const canvas=document.createElement("canvas");
    canvas.width=canvas.height=avatarSide;
    const context=canvas.getContext("2d",{willReadFrequently:true});
    const crop=Math.min(bitmap.width, bitmap.height);
    context.drawImage(bitmap,(bitmap.width-crop)/2,(bitmap.height-crop)/2,crop,crop,0,0,avatarSide,avatarSide);
    return base64(context.getImageData(0,0,avatarSide,avatarSide).data);
  } finally { bitmap.close(); }
}
export function drawPortrait(canvas,image) {
  const bytes=unbase64(image,pixelBytes);
  if(bytes.length!==pixelBytes) throw failure("INVALID_IMAGE");
  canvas.width=canvas.height=avatarSide;
  canvas.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(bytes),avatarSide,avatarSide),0,0);
}
async function derive(crypto,passphrase,salt,usage) {
  if(typeof passphrase!=="string" || [...passphrase].length<10 || passphrase.length>512) throw failure("PASSPHRASE_LENGTH");
  const raw=await crypto.subtle.importKey("raw",utf8.encode(passphrase),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:rounds,salt},raw,{name:"AES-GCM",length:256},false,[usage]);
}
export async function encryptBackup(crypto,text,passphrase) {
  if(!crypto?.subtle) throw failure("UNAVAILABLE");
  const bytes=utf8.encode(text);
  if(bytes.length>maxBackup) throw failure("INVALID_PROGRESS");
  const salt=crypto.getRandomValues(new Uint8Array(16));
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const key=await derive(crypto,passphrase,salt,"encrypt");
  const encrypted=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:utf8.encode(lockedSchema)},key,bytes);
  return JSON.stringify({schema:lockedSchema,kdf:"PBKDF2-SHA256",rounds,cipher:"AES-256-GCM",salt:base64(salt),iv:base64(iv),data:base64(new Uint8Array(encrypted))},null,2);
}
export async function decryptBackup(crypto,text,passphrase) {
  if(!crypto?.subtle) throw failure("UNAVAILABLE");
  if(typeof text!=="string" || text.length>1_500_000) throw failure("BAD_BACKUP");
  try {
    const v=JSON.parse(text);
    if(v.schema!==lockedSchema || v.kdf!=="PBKDF2-SHA256" || v.rounds!==rounds || v.cipher!=="AES-256-GCM") throw failure("BAD_BACKUP");
    const salt=unbase64(v.salt,16), iv=unbase64(v.iv,12), data=unbase64(v.data,maxBackup+16);
    if(salt.length!==16 || iv.length!==12 || data.length<16) throw failure("BAD_BACKUP");
    const key=await derive(crypto,passphrase,salt,"decrypt");
    const result=await crypto.subtle.decrypt({name:"AES-GCM",iv,additionalData:utf8.encode(lockedSchema)},key,data);
    return new TextDecoder("utf-8",{fatal:true}).decode(result);
  } catch(e) { if(e?.code==="PASSPHRASE_LENGTH") throw e; throw failure("BAD_BACKUP"); }
}
