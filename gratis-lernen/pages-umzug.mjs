import { createProfile } from "./profile.mjs";

const translations = {
  de: {
    title:"Lernprofil mitnehmen",intro:"Hier kannst du eine Datei aus dem Browser herunterladen, in dem du auf GitHub Pages gelernt hast. Ein Wallet-Profil öffnest du mit einer neuen lokalen Signatur.",
    source:"Lernstand auf diesem Gerät",guest:"Gastprofil öffnen",wallet:"Wallet-Profil öffnen",legacy:"Ältere Gästedaten ansehen",
    passlabel:"Passphrase für diese Datei (mindestens 10 Zeichen)",locked:"Verschlüsselte Kopie speichern",plain:"Klartextkopie speichern",
    next:"Auf der neuen Adresse",how:"Öffne auf gratis-lernen.de das gewünschte Gast- oder Wallet-Profil. Für eine verschlüsselte Datei wähle „Verschlüsselte Sicherung“, gib dieselbe Passphrase ein und stelle die Datei wieder her. Eine Klartextkopie oder alte JSON-Datei öffnest du über die normale Wiederherstellung.",
    domain:"Profil auf gratis-lernen.de öffnen",absent:"In diesem Browser wurde für die gewählte Auswahl kein gespeichertes Profil gefunden.",
    present:"Gespeicherte Abschlüsse",found:"Gefundene Dateien",signedOut:"Die Wallet-Auswahl hat sich geändert. Öffne das gewünschte Profil erneut.",
    issue:"Der Abruf ist fehlgeschlagen. Prüfe den Browserspeicher oder die Auswahl in deiner Wallet.",working:"Das Wallet-Fenster wartet auf deine Bestätigung.",
    protected:"Verschlüsselte Datei zum Download bereitgestellt.",clear:"Klartextdatei zum Download bereitgestellt.",check:"Die Sicherung ist fehlgeschlagen. Prüfe die Passphrase und den Browserzugriff.",
    old:"Früheres Lernprofil",draft:"Codeentwürfe",market:"Marketingprojekt",parent:"Elternkurs",arrival:"Ankunftsaufgaben",file:"Datei speichern",unreadable:"Die gespeicherten Profildaten konnten nicht vollständig gelesen werden."
  },
  en: {
    title:"Move your learning profile",intro:"Download a file from the browser you used on GitHub Pages. A fresh local signature opens your wallet profile.",
    source:"Learning data on this device",guest:"Open guest profile",wallet:"Open wallet profile",legacy:"View earlier guest records",
    passlabel:"Passphrase for this file (at least 10 characters)",locked:"Save encrypted copy",plain:"Save unencrypted copy",
    next:"At the new address",how:"Open your chosen guest or wallet profile on gratis-lernen.de. For an encrypted file, open Encrypted backup, enter the same passphrase and restore the file. Use the regular restore option for an unencrypted or older JSON file.",
    domain:"Open profile on gratis-lernen.de",absent:"This browser has no saved profile for the selected option.",present:"Completed activities",found:"Files found",signedOut:"Your wallet selection changed. Open the desired profile again.",
    issue:"Could not read the data. Check browser storage or the selection in your wallet.",working:"Waiting for confirmation in the wallet.",
    protected:"Encrypted file ready to download.",clear:"Unencrypted file ready to download.",check:"Backup failed. Check your passphrase and browser access.",
    old:"Earlier learning profile",draft:"Code drafts",market:"Marketing project",parent:"Parent course",arrival:"Arrival missions",file:"Save file",unreadable:"Some saved profile data could not be read."
  },
  ar: {
    title:"نقل ملفّ التعلّم",intro:"نزّل ملفاً من المتصفح الذي استخدمته للتعلّم على GitHub Pages. يفتح توقيع محلي جديد ملف المحفظة.",
    source:"بيانات التعلّم على هذا الجهاز",guest:"فتح ملف الزائر",wallet:"فتح ملف المحفظة",legacy:"عرض سجلات الزائر السابقة",
    passlabel:"عبارة المرور لهذا الملف (10 محارف على الأقل)",locked:"حفظ نسخة مشفّرة",plain:"حفظ نسخة غير مشفّرة",
    next:"على العنوان الجديد",how:"افتح ملف الزائر أو ملف المحفظة المطلوب على gratis-lernen.de. لاستعادة ملف مشفّر، اختر «نسخة احتياطية مشفّرة»، وأدخل عبارة المرور نفسها ثم اختر الملف. للملفات القديمة أو غير المشفّرة استخدم خيار الاستعادة العادي.",
    domain:"فتح الملف على gratis-lernen.de",absent:"لم يُعثر على ملف محفوظ لهذا الخيار في المتصفح.",present:"الأنشطة المكتملة",found:"الملفات المتاحة",signedOut:"تغيّرت المحفظة المختارة. افتح الملف المطلوب من جديد.",
    issue:"تعذّرت قراءة البيانات. تحقّق من تخزين المتصفح أو المحفظة المختارة.",working:"في انتظار التأكيد في المحفظة.",
    protected:"الملف المشفّر جاهز للتنزيل.",clear:"الملف غير المشفّر جاهز للتنزيل.",check:"تعذّر إنشاء النسخة. تحقّق من عبارة المرور وإمكانات التخزين.",
    old:"ملف التعلّم السابق",draft:"مسودات الشيفرة",market:"مشروع التسويق",parent:"دورة الوالدين",arrival:"مهام الوصول",file:"حفظ الملف",unreadable:"تعذّرت قراءة بعض بيانات الملف المحفوظ."
  },
  ru: {
    title:"Перенос учебного профиля",intro:"Скачайте файл в том браузере, в котором вы учились на GitHub Pages. Для открытия профиля кошелька нужна новая локальная подпись.",
    source:"Учебные данные на этом устройстве",guest:"Открыть гостевой профиль",wallet:"Открыть профиль кошелька",legacy:"Посмотреть старые гостевые записи",
    passlabel:"Парольная фраза для файла (от 10 символов)",locked:"Сохранить зашифрованную копию",plain:"Сохранить открытую копию",
    next:"На новом сайте",how:"Откройте нужный гостевой профиль или профиль кошелька на gratis-lernen.de. Для зашифрованного файла раскройте раздел «Зашифрованная резервная копия», введите ту же парольную фразу и выберите восстановление. Открытые и прежние JSON-файлы восстанавливаются обычной кнопкой импорта.",
    domain:"Открыть профиль на gratis-lernen.de",absent:"Для выбранного варианта в этом браузере нет сохранённого профиля.",present:"Завершённые задания",found:"Найдено файлов",signedOut:"Выбор кошелька изменился. Откройте нужный профиль снова.",
    issue:"Не удалось прочитать данные. Проверьте хранилище браузера или выбранный кошелёк.",working:"Ожидается подтверждение в кошельке.",
    protected:"Зашифрованный файл готов к скачиванию.",clear:"Открытый файл готов к скачиванию.",check:"Не удалось создать копию. Проверьте парольную фразу и доступ к хранилищу.",
    old:"Прежний учебный профиль",draft:"Черновики кода",market:"Маркетинговый проект",parent:"Курс для родителей",arrival:"Первые задания",file:"Сохранить файл",unreadable:"Не все данные сохранённого профиля удалось прочитать."
  }
};
const profileKey = /^gratis-lernen:local-profile:v1:(?:guest|wallet-[a-f0-9]{64})$/;
const gameMark = /^gratis-lernen:progress:v1:(?:guest|wallet-[a-f0-9]{64}):/;
const oldKeys = /^(?:(?:lernstudio_guest:)?lernstudio_(?:open_v1|v1)(?::|$)|lernstudio_expedition_v1:guest$|lernstudio\.eltern\.progress\.v1(?:\.previous)?$|lernstudio_guest:extra$|ls_mktg$)/;

function restrictedStorage(store, mode) {
  function allowed(key) {
    if(typeof key!=="string") return false;
    if(mode==="none") return false;
    if(mode==="drafts") return key==="lernstudio_code_drafts:guest";
    if(mode==="legacy") return oldKeys.test(key);
    return profileKey.test(key) || gameMark.test(key);
  }
  // Existing versions of the profile library initialize blank profiles and may
  // retry failed writes. No source-storage mutator is exposed to that library.
  const seen={meta:false};
  const read={
    get length(){return store.length;},
    key(i){const key=store.key(i);return allowed(key)?key:null;},
    getItem(key){
      if(!allowed(key))return null;
      const raw=store.getItem(key);
      if(profileKey.test(key))seen.meta=raw!==null;
      return raw;
    },
    setItem(){throw Error("READ_ONLY");}
  };
  return {read,seen};
}
const by=id=>document.getElementById(id);
let language = new URL(location.href).searchParams.get("lang") ?? navigator.language.split("-")[0];
if(!Object.hasOwn(translations,language))language="de";
let generation=0, profile, unsubscribe, current;
function reset(){
  generation++;current=null;unsubscribe?.();unsubscribe=null;profile?.dispose();profile=null;
  by("actions").hidden=true;by("files").replaceChildren();by("status").textContent="";by("pass").value="";
}
function translate(){
  reset();
  const t=translations[language];
  document.documentElement.lang=language;document.documentElement.dir=language==="ar"?"rtl":"ltr";
  document.title=t.title+" · HALVETH";by("lang").value=language;
  for(const key of ["title","intro","source","guest","wallet","legacy","passlabel","locked","plain","next","how","domain"])by(key).textContent=t[key];
}
function status(key,suffix=""){by("status").textContent=translations[language][key]+suffix;}
function download(text,name){
  const url=URL.createObjectURL(new Blob([text],{type:"application/json"}));
  const link=document.createElement("a");link.download=name;link.href=url;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function pickLegacy(){
  reset();
  try{
    const store=restrictedStorage(localStorage,"legacy");
    const drafts=restrictedStorage(sessionStorage,"drafts");
    profile=createProfile({storage:store.read,sessionStorage:drafts.read});
    const files=[...new Set(profile.legacyFiles())];
    const t=translations[language];
    for(const [index,text] of files.entries()){
      const data=JSON.parse(text);
      const key=data.drafts?"draft":data.format==="lernstudio.marketing.v1"?"market":data.solved?"arrival":data.format==="lernstudio.eltern.progress"?"parent":"old";
      const item=document.createElement("li"),btn=document.createElement("button");
      btn.type="button";btn.textContent=t.file;item.append(t[key]+" ",btn);by("files").append(item);
      btn.addEventListener("click",()=>download(text,"lernarchiv-"+(index+1)+".json"));
    }
    status("found"," · "+files.length);
  }catch{status("issue");}
}
async function select(mode){
  reset();
  const run=generation;
  try{
    const store=restrictedStorage(localStorage,"game");
    profile=createProfile({storage:store.read,sessionStorage:restrictedStorage(null,"none").read});
    if(mode==="wallet"){
      status("working");await profile.connect(language);
      if(run!==generation)return;
    }
    const p=profile.snapshot();
    if(store.seen.meta && !p.persistent){status("unreadable");return;}
    if(!store.seen.meta && !p.completed.length){status("absent");return;}
    current=mode;
    unsubscribe=profile.subscribe(s=>{
      if(s.kind!==current){reset();status("signedOut");}
    });
    by("actions").hidden=false;
    const label=p.identity?.alias?" · "+p.identity.alias:"";
    status("present"," · "+p.completed.length+label);
  }catch{if(run===generation)status("issue");}
}
by("lang").addEventListener("change",()=>{language=by("lang").value;translate();});
by("guest").addEventListener("click",()=>select("guest"));
by("wallet").addEventListener("click",()=>select("wallet"));
by("legacy").addEventListener("click",pickLegacy);
by("plain").addEventListener("click",()=>{
  if(!current)return;
  download(profile.exportProgress(),"gratis-lernen-profil.json");status("clear");
});
by("locked").addEventListener("click",async()=>{
  if(!current)return;
  const run=generation, phrase=by("pass").value;
  by("pass").value="";
  try{
    const text=await profile.exportEncrypted(phrase);
    if(run===generation){download(text,"gratis-lernen-privat.json");status("protected");}
  }catch{if(run===generation)status("check");}
});
translate();
