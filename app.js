/* =========================================================
   MEDORA — Single Page Application (v2)
   Vanilla JS hash router + window.storage persistence
   ========================================================= */

/* شعار مِدورا المصغّر (يُستخدم كعلامة موحّدة أعلى كل ملخّص) */
const MEDORA_LOGO_SM = 'https://mihbguavqplpwaabwbbu.supabase.co/storage/v1/object/public/assets/logo-medora-sm.jpg';

const UNIVERSITIES = [
  { id:'mutah', name:'جامعة مؤتة', loc:'الكرك', logo:'https://mihbguavqplpwaabwbbu.supabase.co/storage/v1/object/public/assets/logo-uni-mutah.jpg' },
  { id:'petra', name:'جامعة البترا', loc:'عمّان', logo:'https://mihbguavqplpwaabwbbu.supabase.co/storage/v1/object/public/assets/logo-uni-petra.jpg' },
  { id:'aspu', name:'جامعة العلوم التطبيقية الخاصة', loc:'عمّان', logo:'https://mihbguavqplpwaabwbbu.supabase.co/storage/v1/object/public/assets/logo-uni-aspu.jpg' },
  { id:'just', name:'جامعة العلوم والتكنولوجيا الأردنية', loc:'إربد', logo:'https://mihbguavqplpwaabwbbu.supabase.co/storage/v1/object/public/assets/logo-uni-just.png' },
];

const MAJORS = [
  { id:'nursing', name:'التمريض' },
  { id:'dentistry', name:'طب الأسنان' },
];

const SEED_COURSES = [
  { id:'c1', title:'أساسيات التمريض - فيرست', university:'عام', major:'التمريض', hours:4, description:'المفاهيم والمهارات الأساسية لممارسة التمريض الآمن والفعّال (الجزء الأول).', isFree:true },
  { id:'c1b', title:'أساسيات التمريض - ميد', university:'عام', major:'التمريض', hours:4, description:'المفاهيم والمهارات الأساسية لممارسة التمريض الآمن والفعّال (الجزء الثاني).', isFree:false },
  { id:'c1c', title:'أساسيات التمريض - فاينل', university:'عام', major:'التمريض', hours:4, description:'المفاهيم والمهارات الأساسية لممارسة التمريض الآمن والفعّال (الجزء الأخير).', isFree:false },
  { id:'c2', title:'تمريض صحة الأم والطفل', university:'جامعة مؤتة', major:'التمريض', hours:3, description:'رعاية الأمهات والأطفال حديثي الولادة خلال مراحل الحمل والولادة.', isFree:false },
  { id:'c3', title:'التمريض في الرعاية الحرجة', university:'جامعة العلوم التطبيقية الخاصة', major:'التمريض', hours:3, description:'أساليب المراقبة والتدخل في وحدات العناية المركزة.', isFree:false },
  { id:'c4', title:'الصحة النفسية والتمريض النفسي', university:'جامعة العلوم والتكنولوجيا الأردنية', major:'التمريض', hours:3, description:'التعامل مع الاضطرابات النفسية ومهارات التواصل العلاجي.', isFree:false },
  { id:'c5', title:'الصيدلة السريرية للتمريض', university:'عام', major:'التمريض', hours:2, description:'الأدوية الشائعة، الجرعات، والتفاعلات الدوائية المهمة للممرض.', isFree:false },
  { id:'c6', title:'تمريض المسنين', university:'جامعة مؤتة', major:'التمريض', hours:2, description:'احتياجات الرعاية الخاصة بكبار السن والأمراض المزمنة.', isFree:false },
  { id:'c7', title:'تمريض المجتمع والصحة العامة', university:'جامعة البترا', major:'التمريض', hours:3, description:'مبادئ الرعاية الصحية الأولية ودور الممرض في خدمة المجتمع.', isFree:false },
  { id:'d1', title:'أساسيات طب الأسنان', university:'عام', major:'طب الأسنان', hours:4, description:'المفاهيم والمهارات الأساسية في تشريح الفم والأسنان وممارسات العيادة الآمنة.', isFree:true },
  { id:'d2', title:'علاج جذور الأسنان', university:'جامعة مؤتة', major:'طب الأسنان', hours:3, description:'تشخيص وعلاج مشاكل لب السن وقنوات الجذور.', isFree:false },
  { id:'d3', title:'تقويم الأسنان', university:'جامعة العلوم التطبيقية الخاصة', major:'طب الأسنان', hours:3, description:'مبادئ تقويم الأسنان والفكين وخطط العلاج الشائعة.', isFree:false },
  { id:'d4', title:'جراحة الفم والفكين', university:'جامعة العلوم والتكنولوجيا الأردنية', major:'طب الأسنان', hours:3, description:'الإجراءات الجراحية الشائعة في الفم والفكين وطرق التخدير الموضعي.', isFree:false },
  { id:'d6', title:'تركيبات الأسنان', university:'جامعة البترا', major:'طب الأسنان', hours:3, description:'أساسيات التيجان والجسور والأطقم في علاج الأسنان التعويضي.', isFree:false },
  { id:'d5', title:'طب أسنان الأطفال', university:'عام', major:'طب الأسنان', hours:2, description:'التعامل مع أسنان الأطفال والوقاية من التسوس المبكر.', isFree:false },
];

/* ---------------- Course sections (فيرست / ميد / فاينال) ----------------
   كل محاضرة تنتمي لقسم واحد، وكل قسم له سعر واشتراك مستقل عن باقي الأقسام،
   بحيث يقدر الطالب يشترك بالفيرست فقط أو بالميد فقط... إلخ. */
const SECTIONS = ['first','mid','final'];
const SECTION_LABELS = { first:'الفيرست', mid:'الميد', final:'الفاينال' };
const SECTION_NUM = { first:'1', mid:'2', final:'3' };

const SEED_LECTURES = [
  { id:'l1', courseId:'c1', title:'مقدمة في مفاهيم التمريض', description:'نظرة عامة على أساسيات المهنة وأخلاقياتها.', videoUrl:'', fileUrl:'' },
  { id:'l2', courseId:'c1', title:'العلامات الحيوية', description:'قياس وتفسير العلامات الحيوية الأساسية.', videoUrl:'', fileUrl:'' },
  { id:'l3', courseId:'c2', title:'مراحل الحمل الطبيعي', description:'المتابعة الدورية للحامل خلال الثلاثيات الثلاث.', videoUrl:'', fileUrl:'' },
  { id:'l4', courseId:'c3', title:'أساسيات المراقبة في العناية المركزة', description:'قراءة المونيتور والتعامل مع الحالات الحرجة.', videoUrl:'', fileUrl:'' },
  { id:'l5', courseId:'c5', title:'حساب الجرعات الدوائية', description:'طرق حساب الجرعة بدقة لتفادي الأخطاء الدوائية.', videoUrl:'', fileUrl:'' },
  { id:'l6', courseId:'d1', title:'تشريح الفم والأسنان', description:'نظرة عامة على تركيب الأسنان والأنسجة المحيطة بها.', videoUrl:'', fileUrl:'' },
  { id:'l7', courseId:'d2', title:'خطوات علاج العصب', description:'الإجراء العملي لعلاج قنوات الجذور خطوة بخطوة.', videoUrl:'', fileUrl:'' },
];

const SEED_QUESTIONS = [
  { id:'q1', courseId:'c1', lectureId:'l2', nature:'past', question:'ما هو المعدل الطبيعي لضربات القلب لدى شخص بالغ في حالة الراحة؟', options:['40-60 نبضة/دقيقة','60-100 نبضة/دقيقة','100-140 نبضة/دقيقة','150-180 نبضة/دقيقة'], correctIndex:1, explanation:'المعدل الطبيعي لضربات القلب لدى البالغين في حالة الراحة يتراوح بين 60 و100 نبضة في الدقيقة.' },
  { id:'q2', courseId:'c1', lectureId:'l1', nature:'ref', question:'أي وضعية تُستخدم عادة لمريض يعاني من ضيق تنفس؟', options:['الوضعية الأفقية','وضعية فاولر (نصف جلوس)','وضعية الانبطاح','وضعية الجانب الأيسر'], correctIndex:1, explanation:'وضعية فاولر (نصف الجلوس) تساعد على توسّع الرئتين وتسهّل عملية التنفس.' },
  { id:'q3', courseId:'c2', lectureId:'l3', nature:'past', question:'ما هو أول انعكاس فطري يُتوقع ظهوره لدى المولود الجديد؟', options:['انعكاس مورو','انعكاس المشي','انعكاس بابنسكي','انعكاس القبض'], correctIndex:0, explanation:'انعكاس مورو هو من أوائل الانعكاسات الفطرية التي تُفحص لدى حديثي الولادة لتقييم سلامة الجهاز العصبي.' },
  { id:'q4', courseId:'c3', lectureId:'l4', nature:'ref', question:'ما هو أول إجراء عند اكتشاف توقف تنفس المريض في العناية الحرجة؟', options:['قياس الضغط','فتح مجرى الهواء والتنفس الاصطناعي','إعطاء الدواء المهدئ','الاتصال بالأهل'], correctIndex:1, explanation:'حسب بروتوكول الإنعاش، الأولوية القصوى هي فتح مجرى الهواء (Airway) قبل أي إجراء آخر.' },
  { id:'q5', courseId:'c4', lectureId:null, nature:'past', question:'أي من التالي يُعد من أعراض الاكتئاب الرئيسية؟', options:['فرط النشاط المستمر','فقدان الاهتمام بالأنشطة اليومية','تحسن الذاكرة قصيرة المدى','زيادة التركيز'], correctIndex:1, explanation:'فقدان الاهتمام أو المتعة بالأنشطة اليومية (Anhedonia) من الأعراض التشخيصية الأساسية للاكتئاب.' },
  { id:'q6', courseId:'c5', lectureId:'l5', nature:'ref', question:'أي فئة دوائية تُستخدم لعلاج ارتفاع ضغط الدم؟', options:['المضادات الحيوية','حاصرات بيتا (Beta Blockers)','مضادات الهيستامين','الفيتامينات'], correctIndex:1, explanation:'حاصرات بيتا تقلل من معدل ضربات القلب وقوة تقلص عضلة القلب، مما يخفض ضغط الدم.' },
  { id:'q7', courseId:'c1', lectureId:'l2', nature:'past', question:'ما الأداة المستخدمة لقياس درجة حرارة الجسم؟', options:['السماعة الطبية','مقياس الحرارة (الترمومتر)','جهاز قياس الضغط','منظار العين'], correctIndex:1, explanation:'الترمومتر هو الأداة المخصصة لقياس درجة حرارة الجسم بدقة.' },
  { id:'q8', courseId:'c1', lectureId:null, nature:'ref', question:'ما هو المعدل الطبيعي للتنفس لدى البالغين في الدقيقة؟', options:['4-8','12-20','30-40','45-60'], correctIndex:1, explanation:'المعدل الطبيعي لتنفس البالغين يتراوح بين 12 و20 نفسًا في الدقيقة.' },
  { id:'q9', courseId:'d1', lectureId:'l6', nature:'past', question:'كم عدد الأسنان الدائمة لدى الإنسان البالغ؟', options:['20 سنًا','28 سنًا','32 سنًا','36 سنًا'], correctIndex:2, explanation:'يمتلك الإنسان البالغ 32 سنًا دائمًا شاملةً أضراس العقل الأربعة.' },
  { id:'q10', courseId:'d1', lectureId:'l6', nature:'ref', question:'ما هي الطبقة الأكثر صلابة في السن؟', options:['اللب (Pulp)','العاج (Dentin)','الميناء (Enamel)','الملاط (Cementum)'], correctIndex:2, explanation:'الميناء هي أصلب طبقة في السن وتغطي التاج لحمايته من التآكل والتسوس.' },
  { id:'q11', courseId:'d2', lectureId:'l7', nature:'past', question:'ما هو الهدف الرئيسي من علاج قناة الجذر؟', options:['تبييض السن','إزالة اللب المصاب وتعقيم القناة','تقويم موضع السن','إزالة الجير'], correctIndex:1, explanation:'علاج قناة الجذر يهدف لإزالة اللب المصاب أو الملتهب وتنظيف وتعقيم القنوات لإنقاذ السن.' },
];

/* ---------------- Storage helpers (Supabase backend) ----------------
   شارِك هذين المتغيرين ببيانات مشروع Supabase الخاص فيك (URL + anon key).
   راجع الشرح المرفق لمعرفة كيف تحصل عليهم وتنشئ الجدول اللازم. */
const SUPABASE_URL = 'https://mihbguavqplpwaabwbbu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1paGJndWF2cXBscHdhYWJ3YmJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ4MTM0NTUsImV4cCI6MjEwMDM4OTQ1NX0.CIBfeqBIO7FHdNV79C4srs2Go5BbXMmUQhopsy-eUTI';
/* مفتاح Publishable من نظام مفاتيح Supabase الجديد — مطلوب كهيدر apikey عند
   استدعاء Edge Functions مباشرة عبر fetch (بوابة المشروع ما عادت تقبل مفتاح
   anon القديم بصيغة JWT لهذا الهيدر تحديدًا). */
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_mqU4Pv057AylZ9kG81DMbA_BVYJ_WXo';
const supabaseClient = (SUPABASE_URL.startsWith('http'))
  ? supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true }
    })
  : null;

/* shared=true  -> بيانات مشتركة بين كل الزوار، تُخزَّن في Supabase (جدول medora_data)
   shared=false -> بيانات خاصة بجهاز/متصفح المستخدم فقط (الجلسة، الوضع الليلي)، تُخزَّن محليًا */
async function getData(key, fallback, shared=true){
  try{
    if(!shared){
      const raw = localStorage.getItem('medora_local_'+key);
      return raw ? JSON.parse(raw) : fallback;
    }
    if(!supabaseClient) return fallback;
    const { data, error } = await supabaseClient.from('medora_data').select('value').eq('key', key).maybeSingle();
    if(error || !data) return fallback;
    return data.value;
  }catch(e){ console.error('getData failed', e); return fallback; }
}
async function setData(key, value, shared=true){
  try{
    if(!shared){
      localStorage.setItem('medora_local_'+key, JSON.stringify(value));
      return;
    }
    if(!supabaseClient) return;
    await supabaseClient.from('medora_data').upsert({ key, value, updated_at: new Date().toISOString() });
  }catch(e){ console.error('storage set failed', e); }
}
async function deleteData(key, shared=true){
  try{
    if(!shared){ localStorage.removeItem('medora_local_'+key); return; }
    if(!supabaseClient) return;
    await supabaseClient.from('medora_data').delete().eq('key', key);
  }catch(e){}
}

/* ---------------- قفل الجهاز الواحد للطالب (student_devices) ----------------
   نفّذ هذا مرة واحدة في Supabase SQL Editor لإنشاء الجدول والصلاحيات:

   create table if not exists public.student_devices (
     phone text primary key,
     user_id uuid not null,
     device_id text not null,
     device_label text,
     first_login_at timestamptz not null default now(),
     last_login_at timestamptz not null default now()
   );
   alter table public.student_devices enable row level security;

   -- الطالب يقرأ فقط صف جهازه الخاص
   create policy "student select own device" on public.student_devices
     for select using ( auth.uid() = user_id );
   -- الطالب يستطيع إنشاء صف جهازه أول مرة فقط (لا توجد سياسة UPDATE له عمدًا،
   -- حتى لا يقدر أي جهاز ثانٍ "يسرق" الصف بالكتابة فوقه بنفسه)
   create policy "student insert own device" on public.student_devices
     for insert with check ( auth.uid() = user_id );
   -- المشرف يقرأ كل الصفوف
   create policy "admin select all devices" on public.student_devices
     for select using ( (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' );
   -- المشرف فقط يملك صلاحية "إعادة تعيين الجهاز" (حذف الصف)
   create policy "admin delete any device" on public.student_devices
     for delete using ( (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' );

   -- لتفعيل الإشعار الفوري (خروج تلقائي من الجهاز القديم فور إعادة التعيين
   -- دون انتظار تحديث الصفحة)، فعّل Realtime على الجدول:
   alter publication supabase_realtime add table public.student_devices;
*/

/* هوية ثابتة لهذا المتصفح/الجهاز، تُخزَّن محليًا ولا تُشارَك أبدًا */
/* ---- تخزين هوية الجهاز في 3 أماكن: localStorage + Cookie + IndexedDB ----
   إذا انمسح مكان واحد أو اثنان (مسح الكاش، ITP في سفاري، تنظيف المتصفح...)
   يرجع الـ ID من المكان الباقي ويُعاد كتابته في الأماكن الثلاثة. */
const DEVICE_ID_KEY = 'medora_device_id';
let _deviceIdCache = null;

function _newDeviceId(){
  return (window.crypto && crypto.randomUUID)
    ? crypto.randomUUID()
    : ('dev-'+Date.now()+'-'+Math.random().toString(16).slice(2));
}
function _lsGet(){ try{ return localStorage.getItem(DEVICE_ID_KEY); }catch(e){ return null; } }
function _lsSet(v){ try{ localStorage.setItem(DEVICE_ID_KEY, v); }catch(e){} }
function _cookieGet(){
  try{
    const m = document.cookie.match(new RegExp('(?:^|; )'+DEVICE_ID_KEY+'=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : null;
  }catch(e){ return null; }
}
function _cookieSet(v){
  try{
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = DEVICE_ID_KEY+'='+encodeURIComponent(v)+'; max-age='+(60*60*24*730)+'; path=/; SameSite=Lax'+secure;
  }catch(e){}
}
function _idbOpen(){
  return new Promise((resolve)=>{
    try{
      if(!window.indexedDB){ resolve(null); return; }
      const req = indexedDB.open('medora_device_db', 1);
      req.onupgradeneeded = ()=>{ try{ req.result.createObjectStore('kv'); }catch(e){} };
      req.onsuccess = ()=> resolve(req.result);
      req.onerror = ()=> resolve(null);
      req.onblocked = ()=> resolve(null);
    }catch(e){ resolve(null); }
  });
}
async function _idbGet(){
  const db = await _idbOpen();
  if(!db) return null;
  return new Promise((resolve)=>{
    try{
      const tx = db.transaction('kv', 'readonly');
      const r = tx.objectStore('kv').get(DEVICE_ID_KEY);
      r.onsuccess = ()=>{ resolve(r.result || null); try{ db.close(); }catch(e){} };
      r.onerror = ()=>{ resolve(null); try{ db.close(); }catch(e){} };
    }catch(e){ resolve(null); }
  });
}
async function _idbSet(v){
  const db = await _idbOpen();
  if(!db) return;
  return new Promise((resolve)=>{
    try{
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(v, DEVICE_ID_KEY);
      tx.oncomplete = ()=>{ try{ db.close(); }catch(e){} resolve(); };
      tx.onerror = ()=>{ try{ db.close(); }catch(e){} resolve(); };
      tx.onabort = ()=>{ try{ db.close(); }catch(e){} resolve(); };
    }catch(e){ resolve(); }
  });
}

/* النسخة الكاملة (async): تقرأ من الأماكن الثلاثة، تستعيد المفقود، وتنشئ ID جديد فقط
   إذا كانت الأماكن الثلاثة كلها فارغة (أول مرة فعلًا). */
async function ensureDeviceId(){
  if(_deviceIdCache) return _deviceIdCache;
  let id = _lsGet() || _cookieGet() || await _idbGet();
  if(!id) id = _newDeviceId();
  _lsSet(id);
  _cookieSet(id);
  await _idbSet(id);
  _deviceIdCache = id;
  return id;
}

/* نسخة متزامنة (sync): تُستخدم بعد استدعاء ensureDeviceId مرة واحدة على الأقل */
function getDeviceId(){
  if(_deviceIdCache) return _deviceIdCache;
  let id = _lsGet() || _cookieGet();
  if(!id){
    id = _newDeviceId();
  }
  _lsSet(id);
  _cookieSet(id);
  _deviceIdCache = id;
  _idbSet(id);
  return id;
}

/* بصمة تقريبية للجهاز الفعلي (نظام التشغيل + حجم الشاشة + المنطقة الزمنية): ثابتة بين المتصفحات
   على نفس الجهاز، فتسمح باستخدام أكثر من متصفح على نفس التلفون/الكمبيوتر. */
function getFingerprint(){
  const ua = navigator.userAgent;
  const os = /Android/i.test(ua) ? 'android'
    : (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) ? 'ios'
    : /Windows/i.test(ua) ? 'win' : /Mac/i.test(ua) ? 'mac' : /Linux/i.test(ua) ? 'linux' : 'other';
  const w = Math.min(screen.width, screen.height), h = Math.max(screen.width, screen.height);
  let tz = ''; try{ tz = Intl.DateTimeFormat().resolvedOptions().timeZone; }catch(e){}
  return [os, w+'x'+h, tz].join('|');
}

/* يتحقّق من الجهاز عبر دالة claim_device على السيرفر (Supabase):
   - متصفح معروف للحساب: مسموح.
   - نفس الجهاز الفعلي (نفس البصمة) بمتصفح جديد: يُضاف تلقائيًا (حد أقصى 5 متصفحات).
   - جهاز مختلف: تبديل واحد كل 20 يومًا، وبعدها يُمنع إلى أن يعيد المشرف تعيين الجهاز. */
async function enforceDeviceLock(phone, userId){
  if(!supabaseClient) return true;
  const deviceId = await ensureDeviceId();
  const args = { p_device_id: deviceId, p_label: navigator.userAgent.slice(0,140), p_fp: getFingerprint() };
  try{
    let { data: res, error } = await supabaseClient.rpc('claim_device', args);
    if(error) return true; // ما نمنع الدخول بسبب خطأ شبكة عابر

    if(res === 'none'){
      const { error: insErr } = await supabaseClient.from('student_devices').insert({
        phone, user_id: userId, device_id: deviceId, known_ids: [deviceId],
        fp: args.p_fp, device_label: args.p_label
      });
      if(!insErr) return true;
      if(insErr.code !== '23505') return true;
      res = (await supabaseClient.rpc('claim_device', args)).data; // سباق مع جهاز آخر
    }

    if(res === 'blocked'){
      await supabaseClient.auth.signOut();
      return false;
    }
    return true;
  }catch(e){ return true; }
}

/* يراقب صف جهاز هذا الطالب دوريًا (Polling بدل Realtime channel دائم): إن غيّره/حذفه
   المشرف (إعادة تعيين) بينما الطالب لا يزال مسجّلاً بجهازه القديم، يُخرَج خلال دقيقة
   تقريبًا كحد أقصى دون انتظار تحديث الصفحة.
   لماذا Polling وليس Realtime؟ كل طالب متصل عبر Realtime channel يحجز اتصالًا دائمًا طوال
   مدة تواجده (قد تكون ساعة كاملة أثناء محاضرة) من حصة الاتصالات المتزامنة المحدودة لخطة
   Supabase. أما الـ Polling فيرسل طلبًا قصيرًا جدًا كل ~55-75 ثانية (فاصل عشوائي/Jitter
   لتفادي وصول كل الطلبات دفعة واحدة بنفس اللحظة)، فيحرر الاتصال فور انتهاء الطلب، ويرفع
   بذلك سقف عدد الطلاب المتزامنين بشكل كبير مقابل تأخير بسيط (ثوانٍ إلى دقيقة) في سرعة
   اكتشاف إعادة التعيين اليدوية من الأدمن — وهو سيناريو نادر أصلًا. */
let deviceLockPollTimer = null;
let deviceLockVisHandler = null;
function stopDeviceLockWatch(){
  if(deviceLockPollTimer){ clearTimeout(deviceLockPollTimer); deviceLockPollTimer = null; }
  if(deviceLockVisHandler){ document.removeEventListener('visibilitychange', deviceLockVisHandler); deviceLockVisHandler = null; }
}
/* تعديل مهم: لا نعتبر "لا يوجد صف" = "إعادة تعيين من الأدمن" إلا بعد التأكد أن الجلسة
   صالحة (التوكن غير منتهٍ). عند انتهاء التوكن (مثلًا بعد قفل شاشة الآيفون أثناء محاضرة)
   يرجع الطلب 0 صفوف بسبب RLS بدون أي خطأ، وكان هذا يطرد الطالب خطأً.
   كذلك نطلب تأكيد غياب الصف مرتين متتاليتين قبل الطرد. */
function watchDeviceLock(phone){
  if(!supabaseClient || !phone) return;
  stopDeviceLockWatch();
  const deviceId = getDeviceId();
  let missingStrikes = 0;

  const kick = async ()=>{
    stopDeviceLockWatch();
    try{ await supabaseClient.auth.signOut(); }catch(e){}
    state.session = null;
    navigate('login');
    render();
    alert('تم تسجيل خروجك: تم إعادة تعيين جهاز هذا الحساب من قِبل الإدارة.');
  };

  const scheduleNext = ()=>{
    const jitterMs = 55000 + Math.floor(Math.random()*20000); // 55-75 ثانية
    deviceLockPollTimer = setTimeout(poll, jitterMs);
  };

  async function poll(){
    try{
      // 1) تأكد أن الجلسة صالحة وجدّدها إذا لزم قبل أي استنتاج
      let { data:{ session } } = await supabaseClient.auth.getSession();
      if(!session){
        const r = await supabaseClient.auth.refreshSession();
        session = r.data && r.data.session;
      }
      // لا جلسة صالحة (شبكة/توكن) -> لا نستنتج شيئًا، نعيد المحاولة لاحقًا
      if(!session){ scheduleNext(); return; }

      const { data, error } = await supabaseClient
        .from('student_devices').select('device_id, known_ids').eq('phone', phone).maybeSingle();
      if(error){ scheduleNext(); return; }

      const mine = data && (data.device_id === deviceId || (data.known_ids || []).includes(deviceId));
      if(mine){
        missingStrikes = 0;                  // كل شيء سليم
      } else if(data){
        await kick(); return;                // الصف موجود بجهاز آخر
      } else {
        missingStrikes++;                    // الصف غير موجود: نؤكد مرتين قبل الطرد
        if(missingStrikes >= 2){ await kick(); return; }
      }
    }catch(e){ /* خطأ شبكة عابر - لا نطرد الطالب بسببه */ }
    scheduleNext();
  }

  // عند رجوع الطالب للصفحة (بعد قفل الشاشة) نحفّز تجديد التوكن فورًا
  deviceLockVisHandler = ()=>{
    if(document.visibilityState === 'visible'){
      supabaseClient.auth.getSession().catch(()=>{});
    }
  };
  document.addEventListener('visibilitychange', deviceLockVisHandler);

  scheduleNext(); // أول فحص بعد فاصل عشوائي لتفادي دفعة طلبات متزامنة
}

/* ---------------- App state ---------------- */
let state = {
  courses: [], lectures: [], questions: [], students: [], messages: [], enrollments: [], summaries: [], lectureProgress: [], savedQuestions: [], coupons: [], bankCoupons: [], bankAccess: [], notifications: [], books: [],
  session: null, loaded: false, courseFilter: 'الكل', majorFilter: 'الكل', courseSearch: '', coursePage: 1, bankAdminView: false, bankNotesView: false, content: {}, teachers: [],
  bankManageCourseId: null, bankManageLectureId: '',
  libraryOpenPath: [], librarySearch: '',
};

/* =========================================================
   i18n — تبديل اللغة (عربي / إنجليزي) + انعكاس الاتجاه RTL/LTR
   يعمل عبر قاموس عبارات: نستبدل كل عبارة عربية موجودة بمقابلها
   الإنجليزي داخل عقد النص المعروضة فعليًا (وليس مصدر الكود)،
   لذلك يعمل تلقائيًا مع كل الصفحات دون الحاجة لتعديل كل دالة عرض. */
let LANG = 'ar';
const I18N_PAIRS = [
  ['الصفحة الرئيسية','Home'], ['بنك الأسئلة متاح فقط للطلاب المسجّلين.','The question bank is only available to registered students.'],
  ['بنك الأسئلة','Question Bank'], ['من نحن','About Us'], ['تواصل معنا','Contact Us'],
  ['دوراتي','My Courses'], ['مساحة الطالب متاحة فقط للطلاب المسجّلين.','Student space is only available to registered students.'],
  ['ملخصاتي','My Summaries'], ['إضافة ملخص','Add Summary'], ['لا توجد ملخصات بعد','No summaries yet'],
  ['ابدأ بإضافة أول ملخص خاص بك ليبقى محفوظًا في حسابك.','Add your first summary and keep it saved in your account.'],
  ['أضف ملخصاتك الخاصة واحتفظ بها في حسابك','Add your own summaries and keep them saved in your account'],
  ['مساحة الطالب','Student Space'], ['إحصائياتي','My Stats'], ['جديد','New'], ['عرض إحصائياتي','View my stats'], ['تابع محاضراتك ودقّتك في الأسئلة ونتائجك وأكثر أيامك نشاطًا','Track your lectures, question accuracy, results and most active days'], ['تسجيل الدخول','Login'], ['خروج','Logout'],
  ['→ العودة إلى مساحة الطالب','→ Back to Student Space'],
  ['تحميل التطبيق','Download App'], ['الوضع الليلي','Dark Mode'], ['فتح القائمة','Open Menu'],
  ['متوفر لأجهزة الأندرويد فقط','Available for Android devices only'],
  ['تحميل التطبيق للأندرويد','Download App for Android'],
  ['لأجهزة الأندرويد فقط، غير متاح حاليًا على iOS','For Android devices only, not currently available on iOS'],
  ['🛡️ أنت الآن في وضع المشرف — يمكنك إضافة أو حذف الدورات والمحاضرات والأسئلة مباشرة من الصفحات.','You are now in admin mode — you can add or delete courses, lectures, and questions directly from the pages.'],
  ['مشرف','Admin'], ['تسجيل الخروج','Sign Out'],
  ['روابط سريعة','Quick Links'], ['الجامعات المستهدفة','Target Universities'], ['التخصصات','Majors'],
  ['سياسة الخصوصية','Privacy Policy'], ['الشروط والأحكام','Terms & Conditions'],
  ['جامعة العلوم التطبيقية الخاصة','Applied Science Private University'],
  ['جامعة العلوم والتكنولوجيا الأردنية','Jordan University of Science & Technology'],
  ['جامعة مؤتة','Mutah University'], ['جامعة البترا','University of Petra'], ['التمريض','Nursing'], ['طب الأسنان','Dentistry'],
  ['الكرك','Karak'], ['عمّان','Amman'], ['إربد','Irbid'],
  ['الفيرست','First'], ['الميد','Mid'], ['الفاينال','Final'],
  ['تصفّح الدورات المتاحة، فلتر حسب تخصصك وجامعتك، أو ابحث مباشرة','Browse available courses, filter by your major and university, or search directly'],
  ['تصفّح الدورات والمحاضرات المفعّلة لديك','Browse your active courses and lectures'],
  ['تصفّح الدورات','Browse Courses'],
  ['إنشاء حساب / تسجيل الدخول','Create Account / Login'],
  ['كورس متاح','courses available'], ['سؤال في البنك','questions in the bank'],
  ['الدورات التعليمية','Educational Courses'],
  ['ابحث عن مادة أو جامعة...','Search for a course or university...'],
  ['إضافة كورس جديد','Add New Course'],
  ['لا توجد كورسات ضمن هذا التصنيف','No courses in this category'],
  ['جرّب تصنيفًا آخر، أو أضف كورسًا جديدًا.','Try another category, or add a new course.'],
  ['جرّب تصنيفًا آخر.','Try another category.'],
  ['الانتقال للدورة','Go to Course'], ['الدورات','Courses'],
  ['لا توجد كورسات مفعّلة بعد','No active courses yet'],
  ['تواصل مع الإدارة لتفعيل الدورات التي تحتاجها.','Contact administration to activate the courses you need.'],
  ['عرض المحاضرات','View Lectures'], ['الكورس بالكامل','Full Course'],
  ['سجّل الدخول أولًا','Please log in first'],
  ['ابدأ اختبارًا من بنك الأسئلة حسب دوراتك','Start a quiz from the question bank based on your courses'],
  ['إعدادات الحساب','Account Settings'],
  ['تحكّم بصورتك وبياناتك وطريقة عرض المنصة','Manage your photo, data, and how the platform is displayed'],
  ['الصورة الشخصية','Profile Photo'], ['تغيير الصورة','Change Photo'],
  ['إضافة صورة شخصية','Add Profile Photo'], ['إزالة الصورة','Remove Photo'],
  ['يفضّل صورة مربعة، الحجم الأقصى 2MB (JPG أو PNG)','A square photo is preferred, max size 2MB (JPG or PNG)'],
  ['بيانات الطالب','Student Information'], ['الاسم الكامل','Full Name'],
  ['إعدادات العرض','Display Settings'], ['اللغة','Language'], ['العربية','Arabic'],
  ['حجم الخط','Font Size'], ['صغير','Small'], ['متوسط','Medium'], ['كبير','Large'],
  ['بيانات الحساب','Account Data'], ['رقم الهاتف هو معرّف الدخول لحسابك ولا يمكن تعديله من هنا. للتغيير تواصل مع الدعم.','Your phone number is your login ID and cannot be changed here. Contact support to change it.'],
  ['رقم الهاتف','Phone Number'],
  ['الإعدادات متاحة فقط للطلاب المسجّلين.','Settings are only available to registered students.'],
  ['الإعدادات','Settings'], ['دورة مفعّلة','active course(s)'],
  ['إنشاء حساب جديد','Create New Account'],
  ['أدخل بياناتك للوصول إلى حسابك','Enter your details to access your account'],
  ['انضم إلى منصة MEDORA الآن','Join the MEDORA platform now'],
  ['— اختر تخصصك —','— Choose your major —'], ['— اختر جامعتك —','— Choose your university —'],
  ['كلمة المرور','Password'], ['إنشاء الحساب','Create Account'],
  ['ليس لديك حساب؟',"Don't have an account?"], ['أنشئ حسابًا جديدًا','Create a new account'],
  ['لديك حساب بالفعل؟','Already have an account?'], ['سجّل الدخول','Log in'],
  ['دخول المشرفين','Admin Login'], ['أنت مسجّل الدخول بالفعل','You are already logged in'],
  ['يمكنك تصفّح الدورات وبنك الأسئلة مباشرة.','You can browse courses and the question bank directly.'],
  ['أنت مسجّل الدخول كمشرف','You are logged in as admin'],
  ['يمكنك إدارة الدورات والمحاضرات وبنك الأسئلة من صفحاتها مباشرة.','You can manage courses, lectures, and the question bank directly from their pages.'],
  ['هذه الصفحة مخصّصة لفريق إدارة منصة MEDORA فقط','This page is for the MEDORA admin team only'],
  ['اسم المستخدم','Username'], ['دخول لوحة التحكم','Login to Dashboard'],
  ['الجامعات المشمولة حاليًا','Currently Covered Universities'],
  ['معلومات التواصل','Contact Information'], ['البريد الإلكتروني','Email'],
  ['الهاتف','Phone'], ['الموقع','Location'], ['لا توجد رسائل بعد.','No messages yet.'],
  ['أرسل رسالة','Send a Message'],
  ['سنقوم بالرد عليك عبر البريد الإلكتروني المُدخل','We will reply to you via the email you enter'],
  ['اسمك الكامل','Your full name'], ['اكتب رسالتك هنا...','Write your message here...'],
  ['إرسال الرسالة','Send Message'], ['الرسالة','Message'], ['الاسم','Name'],
  ['الكورس غير موجود','Course Not Found'], ['ربما تم حذفه.','It may have been deleted.'],
  ['عودة إلى الدورات','Back to Courses'],
  ['مشاهدة الفيديو','Watch Video'], ['تشغيل الفيديو','Play Video'],
  ['تحميل الملف','Download File'], ['نسخة PDF','PDF Copy'],
  ['لم تتم إضافة فيديو أو ملف لهذه المحاضرة بعد','No video or file has been added to this lecture yet'],
  ['حذف المحاضرة','Delete Lecture'], ['تعديل المحاضرة','Edit Lecture'],
  ['حذف السؤال','Delete Question'], ['تعديل السؤال','Edit Question'],
  ['تعديل بيانات الكورس','Edit Course Info'],
  ['إضافة سؤال جديد','Add New Question'], ['إضافة فيديو','Add Video'],
  ['إضافة محاضرة جديدة','Add New Lecture'], ['إضافة محاضرة','Add Lecture'], ['إضافة ملف','Add File'],
  ['تفعيل الكورس لطالب','Activate Course for a Student'], ['تفعيل للطلاب','Activate for Students'],
  ['اشترك مجانًا لفتح محاضرات','Subscribe for free to unlock lectures in'],
  ['اشترك مجانًا بقسم','Subscribe for free to'],
  ['سجّل الدخول للاشتراك المجاني بهذا القسم —','Log in to subscribe for free to this section —'],
  ['سجّل الدخول للاشتراك','Log in to subscribe'],
  ['مدفوع، يتم التفعيل من قبل الإدارة','paid, activated by administration'],
  ['قسم مدفوع','Paid section'],
  ['اشترك الآن','Subscribe Now'], ['مجاني','Free'], ['مدفوع','Paid'], ['مفعّل','Active'],
  ['هذا الحساب مسجَّل دخول بالفعل على جهاز آخر، ولا يمكن استخدام أكثر من جهاز واحد لنفس الحساب. للدخول من هذا الجهاز، تواصل مع الإدارة لإعادة تعيين جهاز حسابك.','This account is already logged in on another device, and only one device can be used per account. To log in from this device, contact administration to reset your account device.'],
  ['إدارة بنك الأسئلة (إضافة / تعديل / حذف)','Manage Question Bank (Add / Edit / Delete)'],
  ['ابدأ اختبارًا من بنك الأسئلة','Start a Quiz from the Question Bank'],
  ['تخصصك','your major'], ['جامعتك','your university'],
  ['— اختر التخصص —','— Choose Major —'], ['— اختر الجامعة —','— Choose University —'],
  ['— اختر المادة —','— Choose Course —'], ['المادة','Course'],
  ['طبيعة الأسئلة','Question Type'], ["أسئلة سنوات سابقة","Past Years' Questions"],
  ['أسئلة مراجع','Reference Questions'], ['كلاهما معًا','Both'],
  ['المحاضرات','Lectures'], ['تحديد / إلغاء الكل','Select / Deselect All'],
  ['لا توجد محاضرات مضافة لهذا الكورس بعد.','No lectures have been added to this course yet.'],
  ['سؤال عام غير مرتبط بمحاضرة محددة (يُضاف تلقائيًا)','general question not tied to a specific lecture (added automatically)'],
  ['عدد الأسئلة','Number of Questions'], ['المتاح:','Available:'],
  ['كل الأسئلة','All Questions'],
  ['يمكنك كتابة عدد مخصص للأسئلة (الحد الأقصى 100 سؤال)','You can enter a custom number of questions (max 100)'],
  ['طبيعة الاختبار','Quiz Mode'], ['نظام دراسي','Study Mode'],
  ['شاهد الإجابة الصحيحة والتفسير مباشرة بعد كل سؤال','See the correct answer and explanation right after each question'],
  ['نظام اختبار','Exam Mode'],
  ['أجب عن جميع الأسئلة، ثم شاهد نتيجتك النهائية','Answer all questions, then see your final score'],
  ['ابدأ الاختبار','Start Quiz'],
  ['نظام التصفح','Browse Mode'], ['ابدأ التصفح','Start Browsing'], ['رجوع لإعدادات الاختبار','Back to quiz settings'],
  ['اقرأ الأسئلة تحت بعضها مع الإجابات والتفسير، بدون حل','Read all questions with their answers and explanations, no solving needed'],
  ['لا توجد أسئلة مطابقة لهذا الاختيار حاليًا.','No questions currently match this selection.'],
  ['لا توجد لديك مواد مشترك بها ضمن هذا التخصص والجامعة. اشترك بكورس من صفحة الدورات أولًا.','You have no subscribed courses in this major and university. Subscribe to a course from the Courses page first.'],
  ['التفسير:','Explanation:'], ['إنهاء والخروج','Finish & Exit'],
  ['إنهاء وعرض النتيجة','Finish & Show Result'], ['السؤال التالي','Next Question'],
  ['نتيجة الاختبار','Quiz Result'],
  ['أداء ممتاز! استمر بالمراجعة 👏','Excellent performance! Keep reviewing 👏'],
  ['لا بأس، راجع الأسئلة أدناه وحاول مجددًا 💪','No worries, review the questions below and try again 💪'],
  ['بدء اختبار جديد','Start New Quiz'], ['صحيح','Correct'], ['خاطئ','Incorrect'],
  ['إجابتك:','Your answer:'], ['لم تُجب','Not answered'], ['الصحيحة:','Correct answer:'],
  ['حفظ','Save'], ['إلغاء','Cancel'], ['تأكيد الحذف','Confirm Delete'],
  ['التخصص','Major'], ['الجامعة','University'], ['ساعات','hours'], ['محاضرة','lecture'],
  ['تعديل','Edit'], ['حذف','Delete'], ['إضافة','Add'], ['عام','General'],
  ['تلخيص محاضرة Highyield','Lecture Highyield Summary'],
  ['ارفع ملف المحاضرة وسنحلل بنك الأسئلة لنبرز أكثر النقاط تكرارًا في الامتحانات','Upload the lecture file and we will analyze the question bank to highlight the most frequently tested points'],
  ['تلخيص محاضرة بالذكاء الاصطناعي','AI Lecture Summary'],
  ['توليد الملخص','Generate Summary'], ['اضغط لرفع ملف المحاضرة','Click to upload the lecture file'],
  ['المادة','Subject'], ['المحاضرة (اختياري — اتركها فارغة لملخص عام على مستوى المادة)','Lecture (optional — leave empty for a subject-level summary)'],
  ['حفظ في ملخصاتي','Save to My Summaries'],
  ['رجوع إلى','Back to'], ['اختر مجلدًا للمتابعة','Choose a folder to continue'], ['اضغط على الملف لفتحه','Tap a file to open it'], ['أنت الآن في','You are in'],
];
const AR2EN_SORTED = I18N_PAIRS.slice().sort((a,b)=>b[0].length-a[0].length);
/* ملاحظة: ما في ترجمة عكسية (إنجليزي ← عربي) بالقاموس إطلاقًا — كانت تحوّل أي كلمة إنجليزية
   بمحتوى المستخدم (مثل Nursing بصفحتي "موادي" و"مساحة الطالب") لكلمة عربية تلقائيًا.
   بدالها: بنحفظ النص الأصلي لكل عقدة ترجمناها نحن للإنجليزي، وبنرجّعه هو نفسه عند العودة للعربي. */
const I18N_ORIG_TEXT = new WeakMap(); // عقدة نص -> { orig, translated }
const I18N_ORIG_ATTR = new WeakMap(); // عنصر -> { attrName: { orig, translated } }
function localize(str){
  if(!str || LANG !== 'en') return str;
  let out = str;
  for(const [from,to] of AR2EN_SORTED){
    if(from && out.indexOf(from) !== -1) out = out.split(from).join(to);
  }
  return out;
}
function applyLangAttrs(){
  document.documentElement.setAttribute('lang', LANG === 'en' ? 'en' : 'ar');
  document.documentElement.setAttribute('dir', LANG === 'en' ? 'ltr' : 'rtl');
}
function translateSubtree(root){
  if(!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  let n;
  while((n = walker.nextNode())) nodes.push(n);
  nodes.forEach(node=>{
    const tag = node.parentElement ? node.parentElement.tagName : '';
    if(tag === 'SCRIPT' || tag === 'STYLE') return;
    if(node.parentElement && node.parentElement.closest('.i18n-skip')) return;
    const rec = I18N_ORIG_TEXT.get(node);
    if(LANG !== 'en'){
      // عربي: رجّع فقط النصوص اللي ترجمناها إحنا، وما تلمس أي نص إنجليزي آخر
      if(rec){
        if(node.nodeValue === rec.translated) node.nodeValue = rec.orig;
        I18N_ORIG_TEXT.delete(node);
      }
      return;
    }
    if(!node.nodeValue || !node.nodeValue.trim()) return;
    if(rec && node.nodeValue === rec.translated) return; // مترجمة أصلًا
    const localized = localize(node.nodeValue);
    if(localized !== node.nodeValue){
      I18N_ORIG_TEXT.set(node, { orig: node.nodeValue, translated: localized });
      node.nodeValue = localized;
    }
  });
  root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el=>{
    if(el.closest('.i18n-skip')) return;
    const store = I18N_ORIG_ATTR.get(el) || {};
    ['placeholder','aria-label','title'].forEach(attr=>{
      const v = el.getAttribute(attr);
      if(v === null) return;
      const rec = store[attr];
      if(LANG !== 'en'){
        if(rec){
          if(v === rec.translated) el.setAttribute(attr, rec.orig);
          delete store[attr];
        }
        return;
      }
      if(!v || (rec && v === rec.translated)) return;
      const lv = localize(v);
      if(lv !== v){
        store[attr] = { orig: v, translated: lv };
        el.setAttribute(attr, lv);
      }
    });
    I18N_ORIG_ATTR.set(el, store);
  });
}
async function setLanguage(lang){
  LANG = (lang === 'en') ? 'en' : 'ar';
  applyLangAttrs();
  await setData('language', LANG, false);
  await render();
  translateSubtree(document.body);
}

async function syncSessionFromAuth(){
  if(!supabaseClient){ state.session = null; return; }
  try{
    const { data } = await supabaseClient.auth.getSession();
    const authUser = data && data.session ? data.session.user : null;
    if(!authUser){ state.session = null; return; }
    const meta = authUser.user_metadata || {};
    const role = (authUser.app_metadata || {}).role; /* الدور يُقرأ من app_metadata فقط (لا يقدر المستخدم تعديله) */
    if(role === 'admin'){
      state.session = {
        type: 'admin',
        username: meta.username || (authUser.email||'').split('@')[0],
        name: meta.fullName || 'مشرف المنصة',
      };
    } else if(role === 'teacher'){
      state.session = {
        type: 'teacher',
        teacherId: authUser.id,
        username: meta.username || (authUser.email||'').split('@')[0],
        name: meta.fullName || 'مدرّس',
      };
    } else {
      const phone = meta.phone || (authUser.email||'').split('@')[0];
      const allowed = await enforceDeviceLock(phone, authUser.id);
      if(!allowed){ state.session = null; return; }
      state.session = {
        type: 'student',
        phone,
        name: meta.fullName || 'مستخدم',
        university: meta.university || null,
        major: meta.major || null,
        avatar: meta.avatar || null,
      };
      if(state.session.university) state.courseFilter = state.session.university;
      if(state.session.major) state.majorFilter = state.session.major;
      watchDeviceLock(phone);
    }
  }catch(e){ state.session = null; }
}

/* يدعم المحاضرات القديمة (رابط فيديو واحد + ملف واحد) ويحوّلها تلقائيًا
   لقوائم videos[] / files[] بحيث يقدر المشرف يضيف أكثر من فيديو أو ملف. */
function normalizeLecture(l){
  let videos = Array.isArray(l.videos) ? l.videos.filter(v=>v && v.url) : [];
  let files = Array.isArray(l.files) ? l.files.filter(f=>f && f.url) : [];
  if(!videos.length && l.videoUrl) videos = [{ label:'', url:l.videoUrl }];
  if(!files.length && l.fileUrl) files = [{ label:'', url:l.fileUrl }];
  const section = SECTIONS.includes(l.section) ? l.section : 'first';
  return Object.assign({}, l, { videos, files, section, hidden: !!l.hidden });
}

/* عدد محاضرات كورس معيّن — للطالب لا تُحتسب المحاضرات المخفية (hidden)،
   بينما المشرف/المدرّس (canSeeHidden=true) يشوف العدد الكامل شامل المخفي */
function courseLectureCount(courseId, canSeeHidden){
  return state.lectures.filter(l=>l.courseId===courseId && (canSeeHidden || !l.hidden)).length;
}

/* يبني خريطة أسعار لكل قسم (فيرست/ميد/فاينال) من بيانات الكورس، وقائمة الأقسام
   الفعلية المفعّلة لهذه المادة (بعض المواد فيها ميد وفاينال بس مثلًا بدون فيرست).
   للكورسات القديمة التي عندها isFree فقط أو بدون sections محفوظة، تُعتبر الأقسام الثلاثة كلها مفعّلة. */
function normalizeCourse(c){
  const legacy = !!c.isFree;
  const p = (c.pricing && typeof c.pricing === 'object') ? c.pricing : null;
  const pricing = {
    first: p ? !!p.first : legacy,
    mid:   p ? !!p.mid   : legacy,
    final: p ? !!p.final : legacy,
  };
  const sections = (Array.isArray(c.sections) && c.sections.length)
    ? c.sections.filter(s=>SECTIONS.includes(s))
    : SECTIONS.slice();
  return Object.assign({}, c, { pricing, sections: sections.length ? sections : SECTIONS.slice() });
}

/* الأقسام المفعّلة لهذه المادة بالتحديد (وليس كل الأقسام الثلاثة دائمًا) */
function courseSections(courseId){
  const course = state.courses.find(c=>c.id===courseId);
  if(!course) return SECTIONS;
  return (Array.isArray(course.sections) && course.sections.length) ? course.sections : SECTIONS;
}

/* كل هذه المفاتيح مخزّنة كصفوف منفصلة بنفس جدول medora_data (key/value)،
   فبدل 14 استعلام select منفصل (واحد لكل مفتاح عبر getData)، نجيبهم كلهم
   بطلب واحد via `.in('key', [...])` ثم نوزّع النتائج محليًا. */
const INIT_DATA_KEYS = ['courses','lectures',
  'content','design','notifications','teachers','books','store_settings','recall_settings'];
async function fetchInitDataBulk(){
  if(!supabaseClient) return {};
  try{
    const { data, error } = await supabaseClient.from('medora_data').select('key,value').in('key', INIT_DATA_KEYS);
    if(error || !data) return {};
    const map = {};
    data.forEach(row=>{ map[row.key] = row.value; });
    return map;
  }catch(e){ console.error('fetchInitDataBulk failed', e); return {}; }
}
async function initData(){
  const FALLBACKS = {
    courses: SEED_COURSES, lectures: SEED_LECTURES, questions: SEED_QUESTIONS,
    students: [], messages: [], enrollments: [], summaries: [], lectureProgress: [],
    content: {}, savedQuestions: [], design: DESIGN_DEFAULTS, coupons: [], notifications: [], teachers: [], books: []
  };
  const [bulk] = await Promise.all([
    fetchInitDataBulk(),
    syncSessionFromAuth(),
  ]);
  const pick = k => Object.prototype.hasOwnProperty.call(bulk, k) ? bulk[k] : FALLBACKS[k];
  state.courses = pick('courses').map(normalizeCourse); state.lectures = pick('lectures').map(normalizeLecture);
  state.questions = supabaseClient ? [] : SEED_QUESTIONS;   // بتتعبى فعليًا من loadQuestions() تحت
  state.students = []; state.messages = []; state.enrollments = []; state.enrollmentNotes = {}; state.summaries = []; state.summariesCount = null;
  state.teachers = Array.isArray(pick('teachers')) ? pick('teachers') : [];
  state.lectureProgress = [];
  state.savedQuestions = [];
  state.coupons = []; state.bankCoupons = []; state.bankAccess = [];
  state.notifications = Array.isArray(pick('notifications')) ? pick('notifications') : [];
  state.books = Array.isArray(pick('books')) ? pick('books') : [];
  state.recallSettings = Object.assign({ enabled:true }, pick('recall_settings') || {});
  state.storeSettings = Object.assign({ visible:false }, pick('store_settings') || {});   // MEDIX STORE: مخفي افتراضيًا
  state.content = Object.assign({}, CONTENT_DEFAULTS, pick('content'));
  state.design = Object.assign({}, DESIGN_DEFAULTS, pick('design'));
  await Promise.all([ loadUserData(), loadQuestionsTotal() ]);
  state.loaded = true;
}

/* =========================================================
   إشعارات المشرف للطلاب — تُخزَّن مشتركة (shared=true) في مفتاح 'notifications'.
   كل إشعار له هدف (target): all (كل الطلاب) / university / major / phones (أرقام محددة).
   حالة "مقروء" شخصية بحتة، فتُخزَّن محليًا على جهاز كل طالب فقط (shared=false). ========================================================= */
function notificationAppliesToStudent(n, session){
  if(!session || session.type !== 'student') return false;
  if(n.target === 'all') return true;
  if(n.target === 'university') return session.university && session.university === n.targetValue;
  if(n.target === 'major') return session.major && session.major === n.targetValue;
  if(n.target === 'phones') return Array.isArray(n.targetValue) && n.targetValue.includes(session.phone);
  if(n.target === 'course') return state.enrollments.some(e=> e.phone===session.phone && e.courseId===n.targetValue);
  return false;
}
function studentNotifications(){
  if(!state.session || state.session.type !== 'student') return [];
  return state.notifications
    .filter(n=> notificationAppliesToStudent(n, state.session))
    .slice().sort((a,b)=> b.createdAt - a.createdAt);
}
function readNotifIds(){
  if(!state.session || state.session.type !== 'student') return new Set();
  try{
    const raw = localStorage.getItem('medora_local_readNotifs_'+state.session.phone);
    return new Set(raw ? JSON.parse(raw) : []);
  }catch(e){ return new Set(); }
}
function markAllNotifsRead(ids){
  if(!state.session || state.session.type !== 'student' || !ids.length) return;
  const set = readNotifIds();
  ids.forEach(id=> set.add(id));
  localStorage.setItem('medora_local_readNotifs_'+state.session.phone, JSON.stringify([...set]));
}
function notifTargetLabel(n){
  if(n.target === 'all') return 'كل الطلاب';
  if(n.target === 'university') return `جامعة: ${n.targetValue}`;
  if(n.target === 'major') return `تخصص: ${n.targetValue}`;
  if(n.target === 'phones') return `${(n.targetValue||[]).length} رقم محدد`;
  if(n.target === 'course'){
    const c = state.courses.find(cc=>cc.id===n.targetValue);
    return `🎓 مشتركو مادة: ${c ? c.title : '(مادة محذوفة)'}`;
  }
  return '';
}
function renderNotifPanel(){
  const listEl = document.getElementById('notifDynamicList');
  const badgeEl = document.getElementById('notifBadge');
  if(!listEl) return;
  const isStudent = state.session && state.session.type === 'student';
  if(!isStudent){
    listEl.innerHTML = '';
    return;
  }
  const items = studentNotifications();
  const readSet = readNotifIds();
  const unread = items.filter(n=> !readSet.has(n.id));
  if(badgeEl) badgeEl.style.display = unread.length ? '' : 'none';
  listEl.innerHTML = items.length ? items.slice(0,20).map(n=> `
    <button class="notif-item" data-notif-id="${escapeHtml(n.id)}">
      <span class="notif-item-icon">${readSet.has(n.id) ? '🔔' : '🔴'}</span>
      <span class="notif-item-text">
        <span class="notif-item-title">${escapeHtml(n.title)}</span>
        <span class="notif-item-desc">${escapeHtml((n.body||'').slice(0,70))}${(n.body||'').length>70?'…':''}</span>
      </span>
    </button>`).join('') : '';
}
function openNotifItem(id){
  const n = state.notifications.find(x=>x.id===id);
  if(!n) return;
  markAllNotifsRead([id]);
  renderNotifPanel();
  openModal(`
    <h3>🔔 ${escapeHtml(n.title)}</h3>
    <p style="white-space:pre-wrap; color:var(--text); font-size:14.5px; margin:10px 0;">${escapeHtml(n.body)}</p>
    <p class="hint" style="font-size:12px;">${new Date(n.createdAt).toLocaleString('ar-JO',{dateStyle:'medium',timeStyle:'short'})}</p>
    <div class="modal-actions">${(n.link && n.link.startsWith('/')) ? `<a class="btn teal solid small" href="${escapeHtml(n.link)}" id="notifGo">⚔️ دخول</a>` : ''}<button type="button" class="btn small" id="cancelModal">إغلاق</button></div>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  const go = document.getElementById('notifGo'); if(go) go.addEventListener('click', closeModal);
}
(function bindNotifDelegation(){
  const listEl = document.getElementById('notifDynamicList');
  if(listEl) listEl.addEventListener('click', (e)=>{
    const btn = e.target.closest('[data-notif-id]');
    if(btn) openNotifItem(btn.dataset.notifId);
  });
})();

/* ---------------- Enrollment helpers ----------------
   كل تفعيل (enrollment) مرتبط بكورس + قسم (section) محدد، بحيث يقدر الطالب
   يشترك بقسم الفيرست بس مثلًا. الاشتراكات القديمة (بدون section) تُعتبر
   تفعيلًا للكورس بالكامل حفاظًا على وصول الطلاب المفعّلين مسبقًا. */
function isEnrolledSection(courseId, section){
  if(!state.session || state.session.type !== 'student') return false;
  const phone = state.session.phone;
  return state.enrollments.some(e=> e.courseId===courseId && e.phone===phone && (!e.section || e.section===section));
}
function sectionUnlocked(courseId, section){
  const isAdmin = state.session && state.session.type === 'admin';
  if(isAdmin) return true;
  if(isTeacherSession() && isCourseOwnerTeacher(state.courses.find(c=>c.id===courseId))) return true;
  return isEnrolledSection(courseId, section);
}
/* وصول بنك الأسئلة: اشتراك الكورس العادي أو وصول بنك فقط (من كوبون بنك أسئلة).
   وصول البنك لا يفتح المحاضرات ولا يظهر بصفحات الكورس. section فارغ = كل الأقسام. */
function isBankAccessSection(courseId, section){
  if(!state.session || state.session.type !== 'student') return false;
  const phone = state.session.phone;
  return state.bankAccess.some(b=> b.courseId===courseId && b.phone===phone && (!b.section || b.section===section));
}
function bankSectionUnlocked(courseId, section){
  return sectionUnlocked(courseId, section) || isBankAccessSection(courseId, section);
}
function bankCourseUnlocked(courseId){
  if(courseUnlocked(courseId)) return true;
  if(!state.session || state.session.type !== 'student') return false;
  return state.bankAccess.some(b=> b.courseId===courseId && b.phone===state.session.phone);
}
function enrollmentsForSection(courseId, section){
  return state.enrollments.filter(e=> e.courseId===courseId && (e.section===section || !e.section));
}
async function selfEnrollSection(courseId, section){
  if(!state.session || state.session.type !== 'student' || !supabaseClient) return;
  const phone = state.session.phone;
  if(isEnrolledSection(courseId, section)) return;
  try{
    const { data, error } = await supabaseClient.rpc('self_enroll', { p_course_id: courseId, p_section: section });
    if(error) throw error;
    if(!data || !data.ok){ alert((data && data.msg) || 'تعذّر الاشتراك بهذا القسم.'); return; }
    state.enrollments.push({ courseId, phone, section });
  }catch(e){ console.error('self_enroll failed', e); alert('تعذّر إتمام الاشتراك حاليًا، حاول مرة ثانية.'); return; }
  render();
}

/* تنظيف كود الكوبون: يشيل الكلمات العربية اللي ممكن الطالب ينسخها مع الكود
   (مثل "تفعيل الكوبون كود: ABC12345")، والمسافات والرموز الخفية، ويحوّل الأرقام العربية لإنجليزية. */
function normalizeCouponCode(raw){
  let s = String(raw == null ? '' : raw);
  s = s.replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '');
  s = s.replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660));
  s = s.replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0));
  s = s.replace(/تفعيل|الكوبون|كوبون|الكود|كود|الرمز|رمز/g, ' ');
  s = s.replace(/[:：=\-–—]+(?=\s|$)/g, ' ');
  const tokens = s.split(/\s+/).filter(Boolean);
  if(!tokens.length) return '';
  const latin = tokens.filter(t => /[A-Za-z0-9]/.test(t));
  return (latin.length ? latin.join('') : tokens.join('')).toUpperCase();
}

/* ---------------- كوبونات بنك الأسئلة ----------------
   تفتح قسمًا (أو كل الأقسام) من مادة أو أكثر داخل بنك الأسئلة فقط، بدون فتح المحاضرات. */
function findBankCouponByCode(code){
  const norm = normalizeCouponCode(code);
  return state.bankCoupons.find(c=>c.code===norm);
}
function bankTargetLabel(t){
  const course = state.courses.find(c=>c.id===t.courseId);
  const title = course ? course.title : t.courseId;
  return t.section ? `${title} — ${SECTION_LABELS[t.section] || t.section}` : `${title} — كل الأقسام`;
}
async function redeemBankCoupon(rawCode){
  if(!state.session || state.session.type !== 'student') return { ok:false, msg:'سجّل الدخول كطالب أولًا لاستخدام كوبون.' };
  const code = normalizeCouponCode(rawCode);
  if(!code) return { ok:false, msg:'أدخل كود الكوبون.' };
  const phone = state.session.phone;
  let res;
  try{
    const { data, error } = await supabaseClient.rpc('redeem_bank_coupon', { p_code: code });
    if(error){
      // الدالة غير موجودة بعد (ما انشغّل ملف SQL) → كأنه مش كوبون بنك، نكمل بالكوبونات العادية
      if(error.code === 'PGRST202' || error.code === '42883') return { ok:false, notFound:true };
      throw error;
    }
    res = data;
  }catch(e){ console.error('redeem_bank_coupon failed', e); return { ok:false, msg:'تعذّر الاتصال بالخادم حاليًا، حاول مرة ثانية بعد قليل.' }; }
  if(res && res.not_found) return { ok:false, notFound:true };
  if(!res || !res.ok) return { ok:false, msg:(res && res.msg) || 'تعذّر تفعيل الكوبون.' };
  const targets = (res.targets||[]).map(t=>({ courseId: t.course_id, section: t.section || null }));
  targets.forEach(t=>{
    if(!state.bankAccess.some(b=> b.courseId===t.courseId && b.phone===phone && b.section===t.section)){
      state.bankAccess.push({ courseId: t.courseId, phone, section: t.section });
    }
  });
  // الأسئلة تُسحب حسب الكورسات المتاحة، فنعيد تحميلها بعد فتح مواد جديدة
  await loadQuestions();
  const list = targets.map(t=>`• ${escapeHtml(bankTargetLabel(t))}`).join('<br>');
  return { ok:true, msg:`🎉 تم فتح بنك الأسئلة للمواد التالية في حسابك:<br>${list}<br><span style="font-size:13px;">ادخل على «بنك الأسئلة» وابدأ اختبارك.</span>` };
}
/* يجرّب كود بنك الأسئلة أولًا، وإذا الكود مش كوبون بنك يكمل بمسار الكوبونات العادية */
async function redeemAnyCoupon(rawCode){
  const bank = await redeemBankCoupon(rawCode);
  if(!bank.notFound) return bank;
  /* كوبون الباقات (السعر حسب عدد المواد): نفحصه قبل الكوبونات العادية */
  const bundle = await lookupBundleCoupon(rawCode);
  if(bundle && bundle.is_bundle){
    if(!bundle.ok) return { ok:false, msg: bundle.msg || 'تعذّر تفعيل الكوبون.' };
    return { ok:false, needsBundleChoice:true, bundle };
  }
  return redeemCoupon(rawCode);
}

/* ---------------- كوبون الباقات: السعر حسب عدد المواد ----------------
   الأدمن بيحدد جدول أسعار (1 مادة = X، 2 = Y، 3 = Z ...) والطالب بيختار مواده،
   والسعر بيتحدد تلقائيًا حسب عدد المواد المختارة. التفعيل يظل يدويًا من الدعم
   (نفس منطق بطاقة الخصم)، والبطاقة بتحمل المواد المختارة والسعر النهائي. */
/* عملة العرض بالرسائل (غيّرها إذا لزم) */
const BUNDLE_CURRENCY = 'دينار';
async function lookupBundleCoupon(rawCode){
  const code = normalizeCouponCode(rawCode);
  if(!code || !supabaseClient || !state.session || state.session.type !== 'student') return null;
  try{
    const { data, error } = await supabaseClient.rpc('get_bundle_coupon', { p_code: code });
    if(error){ return null; } /* الدالة غير موجودة بعد (ما انشغّل ملف SQL) → نكمل بالمسار العادي */
    return data;
  }catch(e){ return null; }
}
function bundleTierFor(tiers, n){
  return (tiers||[]).find(t=>Number(t.n)===Number(n)) || null;
}
async function redeemBundleCoupon(rawCode, courseIds){
  if(!state.session || state.session.type !== 'student') return { ok:false, msg:'سجّل الدخول كطالب أولًا لاستخدام كوبون.' };
  const code = normalizeCouponCode(rawCode);
  const phone = state.session.phone;
  let res;
  try{
    const { data, error } = await supabaseClient.rpc('redeem_bundle_coupon', { p_code: code, p_course_ids: courseIds });
    if(error) throw error;
    res = data;
  }catch(e){ console.error('redeem_bundle_coupon failed', e); return { ok:false, msg:'تعذّر الاتصال بالخادم حاليًا، حاول مرة ثانية بعد قليل.' }; }
  if(!res || !res.ok) return { ok:false, msg:(res && res.msg) || 'تعذّر تفعيل الكوبون.' };
  const titles = courseIds.map(id=>{ const c = state.courses.find(x=>x.id===id); return c ? c.title : ''; }).filter(Boolean);
  const sectionTxt = res.section ? ` (قسم ${SECTION_LABELS[res.section]} فقط)` : '';
  const orig = res.original_total != null ? Number(res.original_total) : null;
  const priceTxt = orig ? `بدل ${orig} صارت ${res.total_price}` : `${res.total_price}`;
  const msg = `📦 تم تفعيل كوبون الباقة: ${courseIds.length} ${courseIds.length===1?'مادة':'مواد'}${sectionTxt} بسعر ${priceTxt} ${BUNDLE_CURRENCY}. حمّل البطاقة أدناه وأرسلها للدعم الفني لإتمام تفعيل اشتراكك بالسعر المخفّض.`;
  const card = {
    bundle:true, studentName: state.session.name || '', phone,
    price: res.total_price, originalPrice: orig, count: courseIds.length,
    courseTitle: titles.join('، '),
    targetLabel: `${courseIds.length} ${courseIds.length===1?'مادة':'مواد'}${sectionTxt}: ${titles.join('، ')}`,
    serial: res.serial, code, issuedAt: Number(res.used_at),
  };
  return { ok:true, msg, card };
}

/* ---------------- Coupons (كوبونات الخصم/الفتح المجاني) ----------------
   كل كوبون مرتبط بكورس، وإما بقسم محدد ضمنه (فيرست/ميد/فاينال) أو بكل أقسامه.
   نوعان: free (يفتح الوصول تلقائيًا فور إدخال الكود) أو discount (رسالة توضيحية
   بنسبة خصم، لأن المنصة ما فيها دفع إلكتروني والتفعيل يصير يدويًا من الإدارة).
   maxUses=null تعني بدون حد أقصى لعدد مرات الاستخدام. usedBy تتبع كل طالب استخدم
   الكوبون (رقم هاتفه ووقت الاستخدام) لمنع نفس الطالب من استخدامه أكثر من مرة. */
function generateCouponCode(){
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for(let i=0;i<8;i++) code += chars[Math.floor(Math.random()*chars.length)];
  return code;
}
function findCouponByCode(code){
  const norm = normalizeCouponCode(code);
  return state.coupons.find(c=>c.code===norm);
}
function couponUsesLeft(coupon){
  if(coupon.maxUses==null) return Infinity;
  return Math.max(0, coupon.maxUses - (coupon.usedBy||[]).length);
}
function hasStudentUsedCoupon(coupon, phone){
  return (coupon.usedBy||[]).some(u=>u.phone===phone);
}
/* صلاحية الكوبون: expiresAt هو timestamp (مللي ثانية) أو null لكوبون بدون تاريخ انتهاء. */
function isCouponExpired(coupon){
  return coupon.expiresAt != null && Date.now() > coupon.expiresAt;
}
/* رقم تسلسلي فريد لبطاقة الخصم، مبني من كود الكوبون + رقم هاتف الطالب + لحظة
   الاستخدام بالضبط + "ملح" ثابت داخل الكود. لا يمكن لأحد توليد نفس الرقم بدون
   معرفة هذه القيم الثلاث، وأي رقم مزوَّر لن يطابق ما هو مخزَّن فعليًا ضمن سجل
   استخدامات الكوبون (usedBy) الذي يراه المشرف من لوحة التحكم — فتصبح عملية
   التحقق أن يقارن الدعم الفني الرقم الموجود على البطاقة المُرسلة مع الرقم
   المخزَّن في usedBy لنفس الكوبون. */
function computeCouponSerial(code, phone, usedAt){
  const raw = `${code}|${phone}|${usedAt}|MEDORA-CARD-SALT-v1`;
  let hash = 5381;
  for(let i=0;i<raw.length;i++){ hash = ((hash*33) ^ raw.charCodeAt(i)) >>> 0; }
  return 'MED-' + hash.toString(36).toUpperCase().padStart(7,'0');
}
async function redeemCoupon(rawCode, chosenCourseId){
  if(!state.session || state.session.type !== 'student') return { ok:false, msg:'سجّل الدخول كطالب أولًا لاستخدام كوبون.' };
  const code = normalizeCouponCode(rawCode);
  if(!code) return { ok:false, msg:'أدخل كود الكوبون.' };
  const phone = state.session.phone;
  let res;
  try{
    const { data, error } = await supabaseClient.rpc('redeem_coupon', { p_code: code, p_course_id: chosenCourseId || null });
    if(error) throw error;
    res = data;
  }catch(e){ console.error('redeem_coupon failed', e); return { ok:false, msg:'تعذّر الاتصال بالخادم حاليًا، حاول مرة ثانية بعد قليل.' }; }
  if(!res || !res.ok){
    if(res && res.needs_course_choice){
      return { ok:false, needsCourseChoice:true, msg:'هذا الكوبون يتيح لك اختيار المادة بنفسك — اختر المادة أدناه ثم أكمل التفعيل.' };
    }
    return { ok:false, msg:(res && res.msg) || 'تعذّر تفعيل الكوبون.' };
  }
  const course = state.courses.find(c=>c.id===res.course_id);
  const courseTitle = course ? course.title : '';
  const section = res.section || null;
  const targetLabel = section ? `قسم ${SECTION_LABELS[section]} من مادة "${courseTitle}"` : `مادة "${courseTitle}" بكل أقسامها`;
  let msg, card = null;
  if(res.type === 'free'){
    (res.added_sections || []).forEach(sec=>{
      if(!state.enrollments.some(e=> e.courseId===res.course_id && e.phone===phone && (!e.section || e.section===sec))){
        state.enrollments.push({ courseId: res.course_id, phone, section: sec });
      }
    });
    msg = `🎉 تم فتح ${targetLabel} مجانًا في حسابك مباشرة!`;
  } else {
    msg = `🏷️ كوبونك يمنحك خصم ${res.discount_percent}% على ${targetLabel}. حمّل بطاقة الخصم أدناه وأرسلها للدعم الفني لإتمام تفعيل اشتراكك بالخصم.`;
    card = {
      studentName: state.session.name || '', phone, discountPercent: res.discount_percent,
      courseTitle, targetLabel, serial: res.serial, code, issuedAt: Number(res.used_at),
    };
  }
  return { ok:true, msg, card };
}

/* يلفّ نصًا عربيًا داخل عرض أقصى معيّن على الكانفاس، سطرًا سطرًا (استخدام بسيط
   لكتابة الأسطر الطويلة مثل اسم المادة داخل بطاقة الخصم). */
function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight){
  const words = (text||'').split(' ');
  let line = '', curY = y;
  words.forEach(word=>{
    const test = line ? line + ' ' + word : word;
    if(line && ctx.measureText(test).width > maxWidth){
      ctx.fillText(line, x, curY);
      line = word; curY += lineHeight;
    } else {
      line = test;
    }
  });
  if(line) ctx.fillText(line, x, curY);
  return curY;
}

/* يبني بطاقة الخصم كصورة PNG عبر canvas (اسم الطالب، رقمه، نسبة الخصم، اسم
   المادة، شعار MEDORA أسفل يمين البطاقة، ونقش أمان قطري متكرر بشفافية خفيفة
   جدًا في الخلفية) ويعيد رابط الصورة (data URL) بدل تحميلها مباشرة، حتى يقدر
   الطالب يشوف البطاقة على الشاشة أولًا قبل تحميلها. الرقم التسلسلي المطبوع
   على البطاقة (card.serial) محسوب مسبقًا في redeemCoupon من كود الكوبون +
   رقم الهاتف + لحظة الاستخدام، ومخزَّن أيضًا في usedBy؛ فالمشرف يقارنه مع
   القيمة المخزَّنة قبل قبول أي بطاقة، ما يمنع تزوير بطاقات مشابهة. */
async function buildCouponCardDataUrl(card){
  try{ if(document.fonts && document.fonts.ready) await document.fonts.ready; }catch(e){}
  const W = 1000, H = 620;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  const bgGrad = ctx.createLinearGradient(0,0,W,H);
  bgGrad.addColorStop(0,'#0f2745');
  bgGrad.addColorStop(1,'#177a8c');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0,0,W,H);

  const pad = 30, radius = 24;
  const px=pad, py=pad, pw=W-pad*2, ph=H-pad*2;
  const roundRectPath = (x,y,w,h,r)=>{
    ctx.beginPath();
    ctx.moveTo(x+r,y);
    ctx.arcTo(x+w,y,x+w,y+h,r);
    ctx.arcTo(x+w,y+h,x,y+h,r);
    ctx.arcTo(x,y+h,x,y,r);
    ctx.arcTo(x,y,x+w,y,r);
    ctx.closePath();
  };

  ctx.save();
  roundRectPath(px,py,pw,ph,radius);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.clip();

  /* نقش أمان: كلمة MEDORA متكررة قطريًا بشفافية خفيفة جدًا فوق كامل البطاقة،
     نفس فكرة الهلامة المائية المستخدمة في حماية بنك الأسئلة داخل المنصة. */
  ctx.save();
  ctx.translate(px+pw/2, py+ph/2);
  ctx.rotate(-22*Math.PI/180);
  ctx.fillStyle = 'rgba(15,39,69,0.045)';
  ctx.font = '800 28px Cairo, sans-serif';
  ctx.textAlign = 'center';
  for(let yy=-ph; yy<=ph; yy+=58){
    for(let xx=-pw; xx<=pw; xx+=210){
      ctx.fillText('MEDORA', xx, yy);
    }
  }
  ctx.restore();

  ctx.fillStyle = '#177a8c';
  ctx.fillRect(px, py, pw, 64);
  ctx.direction = 'rtl'; ctx.textAlign = 'right';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 24px Cairo, sans-serif';
  ctx.fillText('🏷️ بطاقة خصم', px+pw-26, py+40);
  ctx.direction = 'ltr'; ctx.textAlign = 'left';
  ctx.font = '700 15px monospace';
  ctx.fillText(card.code, px+26, py+40);

  ctx.direction='rtl'; ctx.textAlign='right';
  ctx.fillStyle = '#0f2745';
  ctx.font = '800 30px Cairo, sans-serif';
  ctx.fillText(card.studentName || '—', px+pw-40, py+140);
  ctx.fillStyle = '#5c7185';
  ctx.font = '600 20px Cairo, sans-serif';
  ctx.direction='ltr'; ctx.textAlign='right';
  ctx.fillText(card.phone || '—', px+pw-40, py+175);

  const circR = 65, circX = px+125, circY = py+270;
  ctx.beginPath();
  ctx.arc(circX, circY, circR, 0, Math.PI*2);
  ctx.fillStyle = '#e6f4f6';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#177a8c';
  ctx.stroke();
  ctx.fillStyle = '#177a8c';
  ctx.textAlign = 'center'; ctx.direction='ltr';
  ctx.font = '800 32px Cairo, sans-serif';
  if(card.bundle){
    ctx.fillText(`${card.price}`, circX, circY+2);
    ctx.font = '700 15px Cairo, sans-serif';
    ctx.direction='rtl';
    ctx.fillText(card.originalPrice ? `بدل ${card.originalPrice}` : 'السعر النهائي', circX, circY+28);
  } else {
    ctx.fillText(`${card.discountPercent}%`, circX, circY+2);
    ctx.font = '700 15px Cairo, sans-serif';
    ctx.direction='rtl';
    ctx.fillText('خصم', circX, circY+28);
  }

  ctx.direction='rtl'; ctx.textAlign='right';
  ctx.fillStyle = '#16232f';
  ctx.font = '700 19px Cairo, sans-serif';
  wrapCanvasText(ctx, card.targetLabel, px+pw-40, py+(card.bundle?232:250), pw-280, card.bundle?24:26);

  ctx.fillStyle = '#5c7185';
  ctx.font = '600 15px Cairo, sans-serif';
  wrapCanvasText(ctx, 'حمّل هذه البطاقة وأرسلها إلى الدعم الفني لإتمام تفعيل اشتراكك بالخصم.', px+pw-40, py+400, pw-80, 22);

  ctx.strokeStyle = '#e1e8ee';
  ctx.beginPath();
  ctx.moveTo(px+26, py+ph-90);
  ctx.lineTo(px+pw-26, py+ph-90);
  ctx.stroke();

  ctx.direction='rtl'; ctx.textAlign='left';
  ctx.fillStyle = '#5c7185';
  ctx.font = '600 13px Cairo, sans-serif';
  ctx.fillText('الرقم التسلسلي للتحقق:', px+26, py+ph-56);
  ctx.fillStyle = '#0f2745';
  ctx.font = '800 20px monospace';
  ctx.direction='ltr'; ctx.textAlign='left';
  ctx.fillText(card.serial, px+26, py+ph-28);

  ctx.textAlign='right'; ctx.direction='ltr';
  ctx.fillStyle = '#177a8c';
  ctx.font = '800 24px "Playfair Display", serif';
  ctx.fillText('MEDORA', px+pw-26, py+ph-32);
  ctx.fillStyle = '#5c7185';
  ctx.font = '600 12px Cairo, sans-serif';
  ctx.direction='rtl';
  ctx.fillText('منصتك نحو التفوق', px+pw-26, py+ph-12);

  ctx.restore();

  roundRectPath(px,py,pw,ph,radius);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.stroke();

  return canvas.toDataURL('image/png');
}

/* يعرض بطاقة الخصم كصورة داخل صندوق الرسائل مباشرة بعد تفعيل الكوبون بنجاح،
   مع رابط تحميل حقيقي (a[download]) تحت الصورة كي يحفظها الطالب ويرسلها
   للدعم الفني. */
async function renderCouponCardPreview(card, container){
  if(!card || !container) return;
  container.insertAdjacentHTML('beforeend', `<div id="couponCardPreviewWrap" style="margin-top:14px; text-align:center;"><span class="loading-dot"></span> جارِ تجهيز البطاقة...</div>`);
  let dataUrl;
  try{
    dataUrl = await buildCouponCardDataUrl(card);
  }catch(err){
    const wrap = document.getElementById('couponCardPreviewWrap');
    if(wrap) wrap.innerHTML = `<div class="form-msg error">تعذّر إنشاء بطاقة الخصم. جرّب مرة أخرى.</div>`;
    return;
  }
  const wrap = document.getElementById('couponCardPreviewWrap');
  if(!wrap) return;
  wrap.innerHTML = `
    <img src="${dataUrl}" alt="بطاقة الخصم" style="max-width:100%; width:520px; border-radius:16px; box-shadow:0 8px 24px rgba(15,39,69,0.25);">
    <div style="margin-top:10px;">
      <a href="${dataUrl}" download="MEDORA-discount-card-${card.serial}.png" class="btn teal solid small">${ICONS.download} تحميل البطاقة</a>
    </div>`;
}
/* نسخة قديمة تبقى متاحة لأي استدعاء آخر يحتاج تحميلًا مباشرًا بدون معاينة. */
async function downloadCouponCard(card){
  if(!card) return;
  const dataUrl = await buildCouponCardDataUrl(card);
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `MEDORA-discount-card-${card.serial}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* ---------------- My Notes (الأسئلة المحفوظة) ----------------
   يقدر الطالب يحفظ أي سؤال أثناء حل الاختبار أو مراجعة النتيجة، وتنعرض له
   كل أسئلته المحفوظة في قسم "My Notes" بأعلى صفحة بنك الأسئلة. الحفظ مربوط
   برقم هاتف الطالب فقط، فكل طالب يشوف أسئلته المحفوظة هو بس. */
function isQuestionSaved(questionId){
  if(!state.session || state.session.type !== 'student') return false;
  const phone = state.session.phone;
  return state.savedQuestions.some(s=> s.phone===phone && s.questionId===questionId);
}
async function toggleSaveQuestion(questionId){
  if(!state.session || state.session.type !== 'student') return;
  const phone = state.session.phone;
  if(!supabaseClient) return;
  const idx = state.savedQuestions.findIndex(s=> s.phone===phone && s.questionId===questionId);
  if(idx > -1){
    const removed = state.savedQuestions.splice(idx, 1)[0];
    const { error } = await supabaseClient.from('saved_questions').delete().eq('question_id', questionId);
    if(error){ console.error('unsave failed', error); state.savedQuestions.push(removed); }
  } else {
    const item = { phone, questionId, savedAt: Date.now() };
    state.savedQuestions.push(item);
    const { error } = await supabaseClient.from('saved_questions').insert({ question_id: questionId, created_at: item.savedAt });
    if(error && error.code !== '23505'){ console.error('save failed', error); state.savedQuestions = state.savedQuestions.filter(x=>x!==item); }
  }
}
function mySavedQuestions(){
  if(!state.session || state.session.type !== 'student') return [];
  const phone = state.session.phone;
  const ids = state.savedQuestions.filter(s=> s.phone===phone).map(s=> s.questionId);
  return ids.map(id => state.questions.find(q=> q.id===id)).filter(Boolean);
}

/* الكورس "مفعّل" (لغايات كرت القوائم) إذا كان للطالب أي تفعيل ضمنه، بغض النظر عن القسم */
function isEnrolled(courseId){
  if(!state.session || state.session.type !== 'student') return false;
  return state.enrollments.some(e=> e.courseId===courseId && e.phone===state.session.phone);
}
function courseUnlocked(courseId){
  const isAdmin = state.session && state.session.type === 'admin';
  if(isAdmin) return true;
  if(isTeacherSession() && isCourseOwnerTeacher(state.courses.find(c=>c.id===courseId))) return true;
  return isEnrolled(courseId);
}
function courseFullyUnlocked(courseId){
  const isAdmin = state.session && state.session.type === 'admin';
  if(isAdmin) return true;
  return courseSections(courseId).every(s=>sectionUnlocked(courseId, s));
}
function enrollmentsFor(courseId){
  return state.enrollments.filter(e=>e.courseId===courseId);
}
function courseIsAllFree(course){
  return courseSections(course.id).every(s=>course.pricing[s]);
}
function courseIsAllPaid(course){
  return courseSections(course.id).every(s=>!course.pricing[s]);
}

/* ---------------- تتبّع تقدّم الطالب (المحاضرات التي "شاهدها") ----------------
   كل سجل: { phone, lectureId }. يحدّده الطالب بنفسه بزر "تمت المشاهدة" داخل المحاضرة،
   ويُستخدم لحساب نسبة التقدم في كل دورة ضمن صفحة "دوراتي". */
function isLectureWatched(lectureId){
  if(!state.session || state.session.type !== 'student') return false;
  const phone = state.session.phone;
  return state.lectureProgress.some(p=> p.phone===phone && p.lectureId===lectureId);
}
/* يخفي/يُظهر محاضرة عن الطلاب (يستخدمها المدرّس مالك المادة أو المشرف فقط).
   المحاضرة المخفية تبقى موجودة بالكامل (فيديوهاتها وملفاتها) لكن لا تظهر إطلاقًا
   لأي طالب في أي صفحة (تفاصيل الكورس، بنك الأسئلة/الاختبارات، تلخيص AI، أو عدّاد المحاضرات). */
async function toggleLectureHidden(lectureId){
  const lecture = state.lectures.find(l=>l.id===lectureId);
  if(!lecture) return;
  lecture.hidden = !lecture.hidden;
  await setData('lectures', state.lectures, true);
  render();
}
/* تحريك محاضرة لأعلى (dir=-1) أو لأسفل (dir=1) ضمن نفس الكورس ونفس القسم (فيرست/ميد/فاينال).
   الترتيب محفوظ بترتيب المصفوفة نفسها، فيطبّق تلقائيًا على الطلاب وبنك الأسئلة. */
async function moveLecture(lectureId, dir){
  const lec = state.lectures.find(l=>l.id===lectureId);
  if(!lec) return;
  const group = state.lectures.filter(l=>l.courseId===lec.courseId && l.section===lec.section);
  const gi = group.findIndex(l=>l.id===lectureId);
  const other = group[gi + dir];
  if(gi < 0 || !other) return;
  const a = state.lectures.indexOf(lec), b = state.lectures.indexOf(other);
  state.lectures[a] = other; state.lectures[b] = lec;
  await setData('lectures', state.lectures, true);
  render();
}
/* تقدّم الطالب صار بجدول مستقل lecture_progress (صف لكل طالب/محاضرة)، بدل مصفوفة مشتركة
   لكل الطلاب. الـ RLS بترجّع للطالب صفوفه فقط، وكل ضغطة = insert أو delete لصف واحد
   فما في تعارض ولا ضياع بيانات مع تعدّد الطلاب بنفس الوقت. */
async function loadMyProgress(){
  state.lectureProgress = [];
  if(!supabaseClient || !state.session || state.session.type !== 'student') return;
  try{
    const { data, error } = await supabaseClient.from('lecture_progress').select('lecture_id').limit(5000);
    if(error) throw error;
    const phone = state.session.phone;
    state.lectureProgress = (data || []).map(r=> ({ phone, lectureId: r.lecture_id }));
  }catch(e){ console.error('loadMyProgress failed', e); }
}
/* ---------- تحميل/كتابة التفعيلات والكوبونات (جداول مستقلة) ----------
   enrollments: الطالب يقرأ صفوفه فقط (RLS)، والأدمن/المدرّس يقرؤون الكل. الطالب ما بيكتب عليها مباشرة،
   بل عبر دوال السيرفر self_enroll و redeem_coupon اللي بتتحقق من كل شي.
   coupons/coupon_uses: للأدمن فقط، وأكواد الكوبونات ما بتوصل لمتصفح الطلاب أبدًا. */
async function fetchAllRows(table, columns, orderCol){
  const out = [], PAGE = 1000;
  for(let from = 0; ; from += PAGE){
    const { data, error } = await supabaseClient.from(table).select(columns).order(orderCol).range(from, from + PAGE - 1);
    if(error) throw error;
    out.push(...(data || []));
    if(!data || data.length < PAGE) break;
  }
  return out;
}
async function loadEnrollments(){
  state.enrollments = [];
  if(!supabaseClient || !state.session) return;
  try{
    const rows = await fetchAllRows('enrollments', 'id,phone,course_id,section', 'id');
    state.enrollments = rows.map(r=> ({ courseId: r.course_id, phone: r.phone, section: r.section || null }));
  }catch(e){ console.error('loadEnrollments failed', e); }
  /* ملاحظات المشرف على التفعيلات: جدول منفصل مقروء للمشرف فقط (الطالب ما بيشوفها أبدًا) */
  state.enrollmentNotes = {};
  if(isAdminSession()){
    try{
      const nrows = await fetchAllRows('enrollment_notes', 'id,course_id,phone,note', 'id');
      nrows.forEach(r=>{ if(r.note) state.enrollmentNotes[enrollmentNoteKey(r.course_id, r.phone)] = r.note; });
    }catch(e){ console.error('loadEnrollmentNotes failed (هل أنشأت جدول enrollment_notes؟)', e); }
  }
}
/* ---------- بنك الأسئلة: جدول questions حقيقي (بدل صف JSON واحد بـ medora_data) ----------
   كل جلسة تسحب بس الأسئلة يلي تخصّها: الطالب حسب كورساته المشترك فيها، المدرّس حسب
   موادّه، والأدمن يسحب البنك كامل لأغراض الإدارة. */
function mapQuestionRow(r){
  return { id: r.id, courseId: r.course_id, lectureId: r.lecture_id, nature: r.nature,
    question: r.question, type: r.type || 'mcq',
    options: r.options, correctIndex: r.correct_index,
    pairs: r.pairs, modelAnswer: r.model_answer,
    explanation: r.explanation,
    tags: r.tags ?? undefined };
}
function questionToRow(q){
  const row = { id: q.id, course_id: q.courseId, lecture_id: q.lectureId, nature: q.nature,
    question: q.question, explanation: q.explanation, type: q.type || 'mcq',
    options: q.options ?? null, correct_index: (q.correctIndex ?? null),
    pairs: q.pairs ?? null, model_answer: q.modelAnswer ?? null };
  if(Array.isArray(q.tags)) row.tags = q.tags; /* لا يُرسل العمود إلا إذا في ملاحظات */
  return row;
}
/* يحوّل خطأ Supabase إلى رسالة مفهومة (مع تلميح بالعربي + الكود + النص الأصلي) بدل رسالة عامة */
function describeDbError(error){
  const code = error && error.code ? String(error.code) : '';
  const raw = String((error && (error.message || error.details || error.hint)) || error || 'خطأ غير معروف');
  const hints = {
    'PGRST204': 'عمود ناقص في جدول questions (غالبًا type أو pairs أو model_answer). أضِف العمود من SQL Editor ثم نفّذ: notify pgrst, \'reload schema\';',
    '42703': 'عمود غير موجود في جدول questions.',
    '42501': 'ممنوع بسبب صلاحيات (RLS). عدّل policy الإدخال على جدول questions.',
    '22P02': 'نوع بيانات غير مطابق (مثلًا عمود id من نوع uuid والكود يرسل نصًا).',
    '23502': 'عمود مطلوب (NOT NULL) وصلت قيمته فارغة (مثل options أو correct_index لأنواع التوصيل/المقالي).',
    '23503': 'الكورس أو المحاضرة المختارة غير موجودة في قاعدة البيانات (Foreign Key).',
    '23505': 'رقم السؤال (id) مكرر، جرّب مرة ثانية.',
    '23514': 'قيمة مرفوضة بسبب check constraint (تحقّق من القيم المسموحة لـ type أو nature).',
    'PGRST301': 'انتهت الجلسة، سجّل الدخول من جديد.',
    'PGRST303': 'انتهت الجلسة، سجّل الدخول من جديد.'
  };
  let hint = hints[code] || '';
  if(!hint && /jwt|token/i.test(raw)) hint = 'مشكلة في الجلسة، سجّل الدخول من جديد.';
  if(!hint && /failed to fetch|networkerror|network request/i.test(raw)) hint = 'مشكلة في الاتصال بالإنترنت أو بالسيرفر.';
  return { code, raw, hint };
}
function dbErrorHtml(title, error){
  const d = describeDbError(error);
  return `<div class="form-msg error">${escapeHtml(title)}`
    + (d.hint ? `<br><b>السبب المحتمل:</b> ${escapeHtml(d.hint)}` : '')
    + `<br><small dir="ltr" style="display:block;text-align:left;opacity:.85;word-break:break-word;">${d.code ? '['+escapeHtml(d.code)+'] ' : ''}${escapeHtml(d.raw)}</small></div>`;
}
/* العدد الكلي الحقيقي لأسئلة البنك (للعرض بالصفحة الرئيسية لكل الزوار/الطلاب).
   الطالب بيتحمّل عنده فقط أسئلة كورساته، فما بنعتمد على state.questions.length.
   بنجرّب دالة السيرفر questions_total() (بتتخطى RLS وبترجّع رقم فقط)، وإذا مش موجودة
   بنجرّب عدّ مباشر من الجدول (حسب صلاحيات RLS). */
async function loadQuestionsTotal(){
  state.questionsTotal = null;
  if(!supabaseClient) return;
  try{
    const { data, error } = await supabaseClient.rpc('questions_total');
    if(!error && data != null && !isNaN(Number(data))){ state.questionsTotal = Number(data); return; }
  }catch(_){ /* الدالة غير موجودة بعد، نكمل بالطريقة البديلة */ }
  try{
    const { count, error } = await supabaseClient.from('questions').select('id', { count:'exact', head:true });
    if(!error && typeof count === 'number') state.questionsTotal = count;
  }catch(e){ console.error('loadQuestionsTotal failed', e); }
}
/* العدد التقريبي لأقرب مئة (أدنى حد 500) */
function approxQuestionsCount(){
  const n = Math.max(state.questionsTotal || 0, state.questions.length);
  return Math.max(500, Math.round(n / 100) * 100);
}
async function loadQuestions(){
  state.questions = [];
  if(!supabaseClient || !state.session) return;
  try{
    if(state.session.type === 'admin'){
      const rows = await fetchAllRows('questions', '*', 'created_at');
      state.questions = rows.map(mapQuestionRow);
    } else if(state.session.type === 'teacher'){
      const myCourseIds = state.courses.filter(c=>courseHasTeacher(c, state.session.teacherId)).map(c=>c.id);
      if(!myCourseIds.length) return;
      const { data, error } = await supabaseClient.from('questions').select('*').in('course_id', myCourseIds);
      if(error) throw error;
      state.questions = (data||[]).map(mapQuestionRow);
    } else if(state.session.type === 'student'){
      const { data: enr, error: e1 } = await supabaseClient.from('enrollments').select('course_id').eq('phone', state.session.phone);
      if(e1) throw e1;
      let bankCourseIds = [];
      try{
        const { data: ba, error: eb } = await supabaseClient.from('bank_access').select('course_id').eq('phone', state.session.phone);
        if(!eb) bankCourseIds = (ba||[]).map(r=>r.course_id);
      }catch(_){ /* جدول bank_access غير موجود بعد */ }
      const courseIds = [...new Set([...(enr||[]).map(r=>r.course_id), ...bankCourseIds])];
      if(!courseIds.length) return;
      const { data, error } = await supabaseClient.from('questions').select('*').in('course_id', courseIds);
      if(error) throw error;
      state.questions = (data||[]).map(mapQuestionRow);
    }
  }catch(e){ console.error('loadQuestions failed', e); }
}
async function loadCoupons(){
  state.coupons = [];
  if(!supabaseClient || !state.session || state.session.type !== 'admin') return;
  try{
    const [cps, uses] = await Promise.all([
      fetchAllRows('coupons', '*', 'created_at'),
      fetchAllRows('coupon_uses', '*', 'id'),
    ]);
    const byCoupon = {};
    uses.forEach(u=>{
      (byCoupon[u.coupon_id] = byCoupon[u.coupon_id] || []).push(
        Object.assign({ phone: u.phone, usedAt: Number(u.used_at), courseId: u.course_id, courseIds: u.course_ids || null, bundlePrice: u.bundle_price == null ? null : Number(u.bundle_price) }, u.serial ? { serial: u.serial } : {}));
    });
    state.coupons = cps.map(c=> ({
      id: c.id, code: c.code, type: c.type, discountPercent: c.discount_percent, courseId: c.course_id,
      bundleTiers: c.bundle_tiers || null, bundleCourseIds: c.bundle_course_ids || null,
      section: c.section, maxUses: c.max_uses, expiresAt: c.expires_at == null ? null : Number(c.expires_at),
      active: c.active, note: c.note || '', createdAt: Number(c.created_at), usedBy: byCoupon[c.id] || [],
    }));
  }catch(e){ console.error('loadCoupons failed', e); }
}
/* ---------- كوبونات بنك الأسئلة + وصول الطالب للبنك ----------
   bank_access: الطالب يقرأ صفوفه فقط (RLS). bank_coupons: للأدمن فقط.
   لو الجداول مش موجودة بعد (ما انشغّل ملف bank_coupons.sql) نتجاهل الخطأ بصمت. */
async function loadBankAccess(){
  state.bankAccess = [];
  if(!supabaseClient || !state.session || state.session.type !== 'student') return;
  try{
    const { data, error } = await supabaseClient.from('bank_access').select('course_id,section').eq('phone', state.session.phone);
    if(error) throw error;
    const phone = state.session.phone;
    state.bankAccess = (data||[]).map(r=> ({ courseId: r.course_id, phone, section: r.section || null }));
  }catch(e){ console.warn('loadBankAccess skipped', e); }
}
async function loadBankCoupons(){
  state.bankCoupons = [];
  if(!supabaseClient || !state.session || state.session.type !== 'admin') return;
  try{
    const [cps, uses] = await Promise.all([
      fetchAllRows('bank_coupons', '*', 'created_at'),
      fetchAllRows('bank_coupon_uses', '*', 'id'),
    ]);
    const byCoupon = {};
    uses.forEach(u=>{ (byCoupon[u.coupon_id] = byCoupon[u.coupon_id] || []).push({ phone: u.phone, usedAt: Number(u.used_at) }); });
    state.bankCoupons = cps.map(c=> ({
      id: c.id, code: c.code, targets: Array.isArray(c.targets) ? c.targets.map(t=>({ courseId: t.course_id, section: t.section || null })) : [],
      maxUses: c.max_uses, expiresAt: c.expires_at == null ? null : Number(c.expires_at),
      active: c.active, note: c.note || '', createdAt: Number(c.created_at), usedBy: byCoupon[c.id] || [],
    }));
  }catch(e){ console.warn('loadBankCoupons skipped', e); }
}
/* الطلاب: للأدمن/المدرّس فقط. الطالب ما بيحمّل أي قائمة طلاب. */
async function loadStudents(){
  state.students = [];
  if(!supabaseClient || !state.session || (state.session.type !== 'admin' && state.session.type !== 'teacher')) return;
  try{
    const rows = await fetchAllRows('students', 'user_id,phone,full_name,university,major,avatar', 'created_at');
    state.students = rows.map(r=> ({ phone: r.phone, fullName: r.full_name, university: r.university, major: r.major, avatar: r.avatar }));
  }catch(e){ console.error('loadStudents failed', e); }
}
async function loadMessages(){
  state.messages = [];
  if(!supabaseClient || !state.session || state.session.type !== 'admin') return;
  try{
    const rows = await fetchAllRows('messages', '*', 'created_at');
    state.messages = rows.map(r=> ({ id: r.id, name: r.name, email: r.email, message: r.message }));
  }catch(e){ console.error('loadMessages failed', e); }
}
/* الأسئلة المحفوظة والملخصات: الطالب يحمّل الخاص فيه فقط. الأدمن يحمّل عدد الملخصات فقط (بدون محتواها). */
async function loadMyStudentContent(){
  state.savedQuestions = []; state.summaries = []; state.summariesCount = null;
  if(!supabaseClient || !state.session) return;
  try{
    if(state.session.type === 'student'){
      const phone = state.session.phone;
      const [sq, sm] = await Promise.all([
        fetchAllRows('saved_questions', 'question_id,created_at', 'created_at'),
        fetchAllRows('summaries', '*', 'created_at'),
      ]);
      state.savedQuestions = sq.map(r=> ({ phone, questionId: r.question_id, savedAt: Number(r.created_at) }));
      state.summaries = sm.map(r=> ({ id: r.id, phone, title: r.title, content: r.content, createdAt: Number(r.created_at),
        aiGenerated: r.ai_generated || undefined, courseId: r.course_id || undefined, lectureId: r.lecture_id || undefined }));
    } else if(state.session.type === 'admin'){
      const { count, error } = await supabaseClient.from('summaries').select('id', { count:'exact', head:true });
      if(!error) state.summariesCount = count;
    }
  }catch(e){ console.error('loadMyStudentContent failed', e); }
}
async function loadUserData(){
  await Promise.all([ loadMyProgress(), loadEnrollments(), loadBankAccess(), loadCoupons(), loadBankCoupons(), loadStudents(), loadMessages(), loadMyStudentContent(), loadQuestions() ]);
}
/* ---------------- ملاحظات المشرف على تفعيل الطالب بالكورس (enrollment_notes) ----------------
   نفّذ هذا مرة واحدة في Supabase SQL Editor:

   create table if not exists public.enrollment_notes (
     id bigint generated always as identity primary key,
     course_id text not null,
     phone text not null,
     note text not null default '',
     updated_at timestamptz not null default now(),
     unique (course_id, phone)
   );
   alter table public.enrollment_notes enable row level security;
   -- المشرف فقط يقرأ/يكتب/يحذف الملاحظات (الطلاب ما إلهم أي صلاحية)
   create policy "admin all enrollment notes" on public.enrollment_notes
     for all using ( (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' )
     with check ( (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' );
*/
function enrollmentNoteKey(courseId, phone){ return courseId + '|' + phone; }
async function dbSaveEnrollmentNotes(courseId, phones, note){
  const rows = phones.map(phone=> ({ course_id: courseId, phone, note, updated_at: new Date().toISOString() }));
  const { error } = await supabaseClient.from('enrollment_notes').upsert(rows, { onConflict: 'course_id,phone' });
  return error || null;
}
async function dbAddEnrollments(list){
  const rows = list.map(e=> ({ phone: e.phone, course_id: e.courseId, section: e.section || '' }));
  const { error } = await supabaseClient.from('enrollments').upsert(rows, { onConflict: 'phone,course_id,section', ignoreDuplicates: true });
  return error || null;
}
async function dbRemoveEnrollments(courseId, phones, section){
  const secs = section ? [section, ''] : [''];
  const { error } = await supabaseClient.from('enrollments').delete().eq('course_id', courseId).in('phone', phones).in('section', secs);
  return error || null;
}
async function toggleLectureWatched(lectureId){
  if(!state.session || state.session.type !== 'student' || !supabaseClient) return;
  const phone = state.session.phone;
  const idx = state.lectureProgress.findIndex(p=> p.phone===phone && p.lectureId===lectureId);
  if(idx > -1){
    state.lectureProgress.splice(idx, 1);
    const { error } = await supabaseClient.from('lecture_progress').delete().eq('lecture_id', lectureId);
    if(error){ console.error('progress delete failed', error); state.lectureProgress.push({ phone, lectureId }); }
  } else {
    state.lectureProgress.push({ phone, lectureId });
    const { error } = await supabaseClient.from('lecture_progress').insert({ lecture_id: lectureId, phone });
    // 23505 = مسجّل مسبقًا (ضغطة مكررة) فنعتبره نجاح
    if(error && error.code !== '23505'){
      console.error('progress insert failed', error);
      state.lectureProgress = state.lectureProgress.filter(p=> !(p.phone===phone && p.lectureId===lectureId));
    }
  }
}
/* نسبة تقدّم الطالب الحالي بدورة معيّنة: عدد المحاضرات المشاهَدة من إجمالي محاضرات الدورة */
function courseProgress(courseId){
  if(!state.session || state.session.type !== 'student') return { watched:0, total:0, pct:0 };
  const phone = state.session.phone;
  const courseLectures = state.lectures.filter(l=>l.courseId===courseId && !l.hidden);
  const total = courseLectures.length;
  const watched = courseLectures.filter(l=> state.lectureProgress.some(p=> p.phone===phone && p.lectureId===l.id)).length;
  const pct = total ? Math.round((watched/total)*100) : 0;
  return { watched, total, pct };
}

/* =========================================================
   STUDENT STATS — إحصائياتي (مساحة الطالب)
   - الأسئلة: كل إجابة تُسجَّل بجدول question_attempts، والسيرفر هو اللي بيحدد is_first (أول محاولة للطالب على هالسؤال).
   - الاختبارات: من الدالة my_exam_stats (بترجّع فقط اختبارات الطالب المسلَّمة، والدرجة ما بتظهر إلا بعد ما المشرف يعلن النتائج).
   - الملخصات: من state.summaries (ملخصات الطالب نفسه).
   - الترتيب: من الدالة my_stats_rank، لكل دورة من دورات الطالب لحالها (نسب مئوية مجهولة الهوية، بدون أسماء).
   - السلسلة 🔥 ومنحنى الدقة: محسوبان من نفس البيانات (تواريخ النشاط ومحاولات أول مرة).
   - النشاط: محاضرات منتهية + محاولات الأسئلة + اختبارات مسلَّمة + ملخصات مضافة، موزّعة على أيام الأسبوع.
   ========================================================= */
function recordQuizAttempt(q){
  try{
    if(!supabaseClient || !state.session || state.session.type !== 'student') return;
    if((q.type || 'mcq') === 'written') return;
    quiz.recorded = quiz.recorded || {};
    if(quiz.recorded[q.id]) return;
    if(!isQuestionAnswered(q)) return;
    const ok = isQuestionCorrect(q);
    if(ok === null) return;
    quiz.recorded[q.id] = true;
    supabaseClient.from('question_attempts').insert({
      question_id: String(q.id), course_id: q.courseId || null, lecture_id: q.lectureId || null, is_correct: !!ok
    }).then(({ error })=>{ if(error) console.error('record attempt failed', error); });
  }catch(e){ console.error('recordQuizAttempt failed', e); }
}

async function loadStudentStats(){
  let attempts = [], attemptsFailed = false;
  try{
    attempts = await fetchAllRows('question_attempts', 'question_id,course_id,lecture_id,is_correct,is_first,created_at', 'id');
  }catch(e){ console.error('load attempts failed (هل شغّلت ملف student-stats.sql؟)', e); attemptsFailed = true; }
  let progress = [];
  let r = await supabaseClient.from('lecture_progress').select('lecture_id,created_at').limit(5000);
  if(r.error) r = await supabaseClient.from('lecture_progress').select('lecture_id').limit(5000);
  progress = r.data || [];
  let exams = [], examsFailed = false;
  try{
    const er = await supabaseClient.rpc('my_exam_stats');
    if(er.error) throw er.error;
    exams = er.data || [];
  }catch(e){ console.error('load exam stats failed (هل شغّلت ملف student-stats.sql؟)', e); examsFailed = true; }
  let rank = null, rankFailed = false;
  try{
    const rr = await supabaseClient.rpc('my_stats_rank');
    if(rr.error) throw rr.error;
    rank = rr.data || [];
  }catch(e){ console.error('load rank failed (هل شغّلت ملف student-stats.sql؟)', e); rankFailed = true; }
  return { attempts, attemptsFailed, progress, exams, examsFailed, rank, rankFailed };
}

const ST_RANK_MIN = 5;   /* أقل عدد أسئلة بالدورة لتدخل بترتيب الدقة */
const ST_DAY_ORDER = [6,0,1,2,3,4,5];
const ST_DAY_NAMES = { 6:'السبت', 0:'الأحد', 1:'الاثنين', 2:'الثلاثاء', 3:'الأربعاء', 4:'الخميس', 5:'الجمعة' };

function computeStudentStats(raw){
  const lecById = new Map(state.lectures.map(l=>[l.id, l]));
  const courseById = new Map(state.courses.map(c=>[c.id, c]));
  const lecCount = {};
  state.lectures.forEach(l=>{ if(!l.hidden) lecCount[l.courseId] = (lecCount[l.courseId]||0) + 1; });

  const myCourseIds = [...new Set(state.enrollments.filter(e=>e.phone===state.session.phone).map(e=>e.courseId))];
  const totalLectures = myCourseIds.reduce((s,id)=> s + (lecCount[id]||0), 0);

  let lecturesDone = 0;
  (raw.progress||[]).forEach(p=>{
    const l = lecById.get(p.lecture_id);
    if(l && !l.hidden) lecturesDone++;
  });

  const att = raw.attempts || [];
  const first = att.filter(a=>a.is_first);
  const firstCorrect = first.filter(a=>a.is_correct).length;
  const firstPct = first.length ? Math.round(firstCorrect / first.length * 100) : null;
  const allCorrect = att.filter(a=>a.is_correct).length;
  const allPct = att.length ? Math.round(allCorrect / att.length * 100) : null;

  /* نقاط القوة/الضعف حسب المحاضرة (أو الدورة إن كان السؤال بدون محاضرة) */
  const groups = {};
  att.forEach(a=>{
    const key = a.lecture_id ? 'l:'+a.lecture_id : 'c:'+(a.course_id||'');
    const g = groups[key] || (groups[key] = { key, lectureId:a.lecture_id, courseId:a.course_id, total:0, correct:0 });
    g.total++; if(a.is_correct) g.correct++;
  });
  const labelOf = (g)=>{
    const l = g.lectureId ? lecById.get(g.lectureId) : null;
    const c = courseById.get(g.courseId || (l && l.courseId));
    if(l) return (l.title || 'محاضرة') + (c ? ' — ' + c.title : '');
    return c ? 'أسئلة عامة — ' + c.title : 'أسئلة عامة';
  };
  const ranked = Object.values(groups).filter(g=>g.total >= 3)
    .map(g=>({ ...g, pct: Math.round(g.correct/g.total*100), label: labelOf(g) }));
  const weak = ranked.filter(g=>g.pct < 70).sort((a,b)=>a.pct-b.pct || b.total-a.total).slice(0,5);
  const strong = ranked.slice().sort((a,b)=>b.pct-a.pct || b.total-a.total)[0] || null;

  /* الأسئلة الأكثر خطأً */
  const wrongBy = {};
  att.forEach(a=>{ if(!a.is_correct) wrongBy[a.question_id] = (wrongBy[a.question_id]||0) + 1; });
  const qById = new Map(state.questions.map(q=>[String(q.id), q]));
  const missed = Object.entries(wrongBy).map(([id,n])=>({ id, n, q: qById.get(id) }))
    .filter(x=>x.q).sort((a,b)=>b.n-a.n).slice(0,5);

  /* الاختبارات: الدرجة تظهر فقط للاختبارات اللي أعلن المشرف نتائجها */
  const exams = (raw.exams || []).slice().sort((a,b)=> Date.parse(b.submitted_at) - Date.parse(a.submitted_at));
  const examsReleased = exams.filter(x=>x.released && x.score !== null && x.score !== undefined);
  const examAvg = examsReleased.length ? Math.round(examsReleased.reduce((t,x)=>t+Number(x.score),0) / examsReleased.length) : null;
  const examBest = examsReleased.length ? Math.max(...examsReleased.map(x=>Number(x.score))) : null;
  const examsPending = exams.length - examsReleased.length;

  /* الملخصات */
  const sums = state.summaries || [];
  const sumAi = sums.filter(x=>x.aiGenerated).length;
  const sumLast = sums.length ? Math.max(...sums.map(x=>Number(x.createdAt)||0)) : 0;

  /* النشاط حسب أيام الأسبوع */
  const days = [0,0,0,0,0,0,0];
  const dayNum = (d)=> Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  const daySet = new Set();
  const bump = (iso)=>{ if(!iso) return; const d = new Date(iso); if(!isNaN(d)){ days[d.getDay()]++; daySet.add(dayNum(d)); } };
  att.forEach(a=>bump(a.created_at));
  (raw.progress||[]).forEach(p=>bump(p.created_at));
  exams.forEach(x=>bump(x.submitted_at));
  sums.forEach(x=>bump(x.createdAt));
  /* سلسلة الأيام المتتالية: أي نشاط (سؤال، محاضرة، اختبار، ملخص) بيحسب اليوم. إذا ما دخل اليوم بعدها، السلسلة تبقى حيّة من أمس */
  const sortedDays = [...daySet].sort((a,b)=>a-b);
  let longestStreak = 0, run = 0, prevDay = null;
  sortedDays.forEach(n=>{ run = (prevDay !== null && n - prevDay === 1) ? run + 1 : 1; if(run > longestStreak) longestStreak = run; prevDay = n; });
  const todayN = dayNum(new Date());
  const activeToday = daySet.has(todayN);
  let streak = 0, cursor = activeToday ? todayN : todayN - 1;
  while(daySet.has(cursor)){ streak++; cursor--; }

  /* منحنى تطوّر الدقة: نسبة الصح من أول مرة لكل أسبوع (يبدأ الأسبوع يوم السبت)، آخر 8 أسابيع فيها أسئلة */
  const weekStart = (d)=>{ const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 1) % 7)); return x; };
  const wk = {};
  first.forEach(a=>{
    if(!a.created_at) return;
    const d = new Date(a.created_at); if(isNaN(d)) return;
    const t = weekStart(d).getTime();
    const g = wk[t] || (wk[t] = { t, total:0, correct:0 });
    g.total++; if(a.is_correct) g.correct++;
  });
  const trend = Object.values(wk).sort((a,b)=>a.t-b.t).slice(-8).map(g=>({ ...g, pct: Math.round(g.correct/g.total*100) }));

  /* الترتيب بين طلاب كل دورة من دوراتي (نسب مئوية فقط، والدالة بالسيرفر ما بترجّع أسماء) */
  const rankRows = (Array.isArray(raw.rank) ? raw.rank : (raw.rank ? [raw.rank] : [])).map(r=>{
    const myTotal = Number(r.my_total), others = Math.max(0, Number(r.cohort) - 1);
    const accOthers = Math.max(0, Number(r.acc_cohort) - (myTotal >= ST_RANK_MIN ? 1 : 0));
    const mine = first.filter(a=>a.course_id === r.course_id);
    return {
      courseId: r.course_id, title: (courseById.get(r.course_id) || {}).title || 'دورة', myTotal,
      myAcc: mine.length ? Math.round(mine.filter(a=>a.is_correct).length / mine.length * 100) : null,
      actPct: others >= 4 ? Math.round(Number(r.act_below) / others * 100) : null,
      accPct: (myTotal >= ST_RANK_MIN && accOthers >= 4) ? Math.round(Number(r.acc_below) / accOthers * 100) : null,
      needMore: myTotal < ST_RANK_MIN
    };
  }).sort((x,y)=>y.myTotal - x.myTotal);

  const maxDay = Math.max(...days);
  const topDay = maxDay > 0 ? days.indexOf(maxDay) : null;

  return { lecturesDone, totalLectures, firstTotal:first.length, firstCorrect, firstPct, allPct,
    attemptsTotal: att.length, weak, strong, missed, days, maxDay, topDay, attemptsFailed: !!raw.attemptsFailed,
    exams, examsReleased, examAvg, examBest, examsPending, examsFailed: !!raw.examsFailed,
    sumTotal: sums.length, sumAi, sumManual: sums.length - sumAi, sumLast,
    streak, longestStreak, activeToday, trend, rank: rankRows, rankFailed: !!raw.rankFailed };
}

function stTrendSvg(trend){
  const W = 320, H = 160, padX = 28, padT = 20, padB = 30;
  const innerW = W - padX*2, innerH = H - padT - padB;
  const step = trend.length > 1 ? innerW / (trend.length - 1) : 0;
  const pt = (t,i)=>({ x: W - padX - i*step, y: padT + innerH * (1 - t.pct/100) });   /* الأقدم يمين، مثل اتجاه القراءة بالعربي */
  const pts = trend.map(pt);
  const grid = [0,50,100].map(v=>{ const y = padT + innerH*(1 - v/100); return `<line x1="${padX}" x2="${W-padX}" y1="${y}" y2="${y}" stroke="currentColor" stroke-opacity=".14"/><text x="${padX-6}" y="${y+3}" font-size="9" text-anchor="end" fill="currentColor" fill-opacity=".6">${v}%</text>`; }).join('');
  const line = pts.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const dots = trend.map((t,i)=>{
    const p = pts[i], d = new Date(t.t);
    return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="var(--teal)"><title>${t.correct} صح من ${t.total}</title></circle>
      <text x="${p.x.toFixed(1)}" y="${(p.y-8).toFixed(1)}" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">${t.pct}%</text>
      <text x="${p.x.toFixed(1)}" y="${H-10}" font-size="9" text-anchor="middle" fill="currentColor" fill-opacity=".65">${d.getDate()}/${d.getMonth()+1}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="تطور نسبة الصح من أول مرة" style="width:100%; max-width:560px; display:block; margin:0 auto; color:var(--muted); direction:ltr;">${grid}<polyline points="${line}" fill="none" stroke="var(--teal)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
}
function stMoreQs(n){ return n === 1 ? 'حلّ سؤال واحد إضافي' : (n === 2 ? 'حلّ سؤالين إضافيين' : 'حلّ ' + n + ' أسئلة إضافية'); }
function stBarColor(p){ return p < 50 ? '#ef4444' : (p < 70 ? '#f59e0b' : 'var(--teal)'); }

function studentStatsInsights(s){
  const out = [];
  if(s.firstTotal < 5){
    out.push('حلّ على الأقل ٥ أسئلة من بنك الأسئلة حتى يظهر لك تحليل أدق لمستواك.');
  } else {
    const lvl = s.firstPct >= 80 ? 'ممتاز 👏' : (s.firstPct >= 60 ? 'جيد، وفيه مجال للتحسين' : 'يحتاج مراجعة أكثر قبل حل الأسئلة');
    out.push(`نسبة إجاباتك الصحيحة من أول مرة <b>${s.firstPct}%</b> — مستواك ${lvl}.`);
    if(s.allPct !== null && s.allPct - s.firstPct >= 5) out.push('أداؤك يتحسّن عند إعادة المحاولة، يعني المراجعة بتفيدك — كرّر الأسئلة اللي غلطت فيها.');
  }
  if(s.weak.length) out.push(`أضعف نقطة: <b>${escapeHtml(s.weak[0].label)}</b> (${s.weak[0].pct}% صح من ${s.weak[0].total} محاولة). ابدأ مراجعتك منها.`);
  else if(s.firstTotal >= 5) out.push('ما في محاضرة نسبتك فيها أقل من 70% — استمر!');
  if(s.strong && s.strong.pct >= 70) out.push(`أقوى نقطة: <b>${escapeHtml(s.strong.label)}</b> (${s.strong.pct}%).`);
  if(s.examAvg !== null) out.push(`متوسط نتائجك بالاختبارات <b>${s.examAvg}%</b>${s.examBest !== null ? ` وأعلى نتيجة <b>${s.examBest}%</b>` : ''}${s.firstPct !== null && s.firstTotal >= 5 ? (s.examAvg >= s.firstPct ? ' — أداؤك بالاختبارات الرسمية أفضل من تدريبك بالبنك 👏' : ' — أداؤك بالاختبارات أقل من تدريبك بالبنك، جرّب تتدرب بوضع الاختبار.') : ''}.`);
  if(s.sumTotal) out.push(`عندك <b>${s.sumTotal}</b> ملخص${s.sumAi ? ` (منها ${s.sumAi} بالذكاء الاصطناعي)` : ''}. ${s.sumManual ? 'ملخصاتك اللي كتبتها بنفسك بتثبّت المعلومة أكثر.' : 'جرّب تكتب ملخص بنفسك لأي محاضرة، بيثبّت المعلومة أكثر.'}`);
  if(s.streak >= 2) out.push(`سلسلتك الحالية <b>${s.streak}</b> أيام متتالية 🔥${s.longestStreak > s.streak ? ` (أطول سلسلة: ${s.longestStreak})` : ' — وهاي أطول سلسلة عندك!'}${s.activeToday ? '' : ' ادخل اليوم لتحافظ عليها.'}`);
  else if(s.streak === 1) out.push(`سلسلتك يوم واحد — كمّل بكرا لتبني سلسلة 🔥${s.activeToday ? '' : ' (ادخل اليوم لتحافظ عليها)'}.`);
  else if(s.longestStreak > 0) out.push('ما في نشاط اليوم ولا أمس — ابدأ سلسلة جديدة اليوم 🔥 (أطول سلسلة سابقة: ' + s.longestStreak + ' يوم).');
  if(s.trend.length >= 2){
    const a = s.trend[0].pct, b = s.trend[s.trend.length-1].pct, d = b - a;
    out.push(d >= 5 ? `دقتك بتتحسّن 📈 من <b>${a}%</b> إلى <b>${b}%</b> خلال ${s.trend.length} أسابيع.`
      : (d <= -5 ? `دقتك نزلت من <b>${a}%</b> إلى <b>${b}%</b> — راجع نقاط ضعفك قبل ما تكمّل أسئلة جديدة.` : `دقتك مستقرة تقريبًا حول <b>${b}%</b>.`));
  }
  const ranked = (s.rank || []).filter(r=>r.accPct !== null);
  if(ranked.length){
    const best = ranked.slice().sort((x,y)=>y.accPct - x.accPct)[0];
    const low = ranked.slice().sort((x,y)=>x.accPct - y.accPct)[0];
    out.push(`بدورة <b>${escapeHtml(best.title)}</b> دقتك أفضل من <b>${best.accPct}%</b> من طلاب الدورة.`);
    if(low !== best && low.accPct < 50) out.push(`بدورة <b>${escapeHtml(low.title)}</b> مستواك أقل من أغلب الطلاب (أفضل من ${low.accPct}% فقط) — ركّز عليها.`);
  }
  if(s.topDay !== null) out.push(`أكثر يوم بتنشط فيه: <b>${ST_DAY_NAMES[s.topDay]}</b>.`);
  return out;
}

function studentStatsHtml(s){
  const card = (icon, val, label, sub) => `<div class="st-card"><div class="st-ic">${icon}</div><b>${val}</b><span>${label}</span>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const firstSub = s.firstTotal ? `${s.firstCorrect} من ${s.firstTotal} سؤال` : 'لا توجد أسئلة محلولة بعد';
  /* المقدمة: ترحيب + جملة عن المستوى + السلسلة */
  const firstName = String((state.session && state.session.name) || '').trim().split(/\s+/)[0];
  const lead = s.firstTotal < 5 ? 'حلّ كم سؤال من بنك الأسئلة وبيبدأ تحليل مستواك يظهر هون.'
    : (s.firstPct >= 80 ? 'مستواك ممتاز، حافظ على نفس الوتيرة.'
    : (s.firstPct >= 60 ? 'مستواك جيد، وشوية مراجعة لنقاط ضعفك بترفعه أكثر.'
    : 'ابدأ بمراجعة نقاط ضعفك وبعدها ارجع للأسئلة، وبتلاحظ الفرق.'));
  const intro = `<div class="st-intro">
    <div><h3>أهلًا${firstName ? ` <span class="i18n-skip">${escapeHtml(firstName)}</span>` : ''} 👋</h3><p>${lead}</p></div>
    <div class="st-streak"><b>🔥 ${s.streak}</b><span>يوم متتالي</span>
      <small>${s.longestStreak ? `أطول سلسلة: ${s.longestStreak}${s.streak && !s.activeToday ? '، ادخل اليوم لتحافظ عليها' : ''}` : 'ابدأ اليوم أول يوم'}</small></div>
  </div>`;

  /* مربع كبير يسار + أربع مربعات يمين */
  const lecPct = s.totalLectures ? Math.min(100, Math.round(s.lecturesDone / s.totalLectures * 100)) : 0;
  const cards = `<div class="st-bento">
    ${card('🎬', s.lecturesDone, 'محاضرة منجزة', s.totalLectures ? `من أصل ${s.totalLectures} (${lecPct}%)` : '')}
    ${card('📝', s.firstTotal, 'سؤال مختلف تم حلّه', s.attemptsTotal > s.firstTotal ? `${s.attemptsTotal} محاولة بالمجموع` : '')}
    ${card('🏆', s.examAvg === null ? '—' : s.examAvg + '%', 'متوسط الاختبارات', s.exams.length ? `${s.exams.length} اختبار مسلَّم${s.examsPending ? `، ${s.examsPending} بانتظار النتيجة` : ''}` : 'لم تسلّم أي اختبار بعد')}
    ${card('📄', s.sumTotal, 'ملخص', s.sumTotal ? `${s.sumManual} كتبتها بنفسك${s.sumAi ? ` + ${s.sumAi} بالذكاء الاصطناعي` : ''}` : 'لم تضف ملخصات بعد')}
    <div class="st-card st-big">
      <span>صح من أول مرة</span>
      <div class="st-ring" style="--p:${s.firstPct || 0}"><b>${s.firstPct === null ? '—' : s.firstPct + '%'}</b></div>
      <small>${firstSub}</small>
    </div>
  </div>`;

  const examRows = s.exams.slice(0,6).map(x=>{
    const shown = x.released && x.score !== null && x.score !== undefined;
    const pct = shown ? Math.round(Number(x.score)) : 0;
    const d = x.submitted_at ? new Date(x.submitted_at).toLocaleDateString('ar-JO') : '';
    return `<div class="st-row"><div class="st-row-top"><span class="i18n-skip">${escapeHtml(x.title || 'اختبار')}</span><b>${shown ? pct + '%' : '⏳'}</b></div>
      ${shown ? `<div class="st-track"><i style="width:${pct}%; background:${stBarColor(pct)};"></i></div>` : ''}
      <small>${shown ? `${x.correct} صح من ${x.gradable}` : 'بانتظار إعلان النتيجة'}${d ? ' · ' + d : ''}</small></div>`;
  }).join('');
  const examPanel = `<div class="card-panel st-panel"><h3>📝 نتائجك بالاختبارات</h3>${
    s.examsFailed ? `<p class="sub" style="margin:0;">تعذّر تحميل نتائج الاختبارات حاليًا.</p>`
    : (examRows || `<p class="sub" style="margin:0;">ما سلّمت أي اختبار بعد. نتائجك بتظهر هون بعد ما المشرف يعلنها.</p>`)}</div>`;
  const sumPanel = `<div class="card-panel st-panel"><h3>📄 إنجازك بالملخصات</h3>${
    s.sumTotal ? `<p style="margin:0; font-size:14.5px; line-height:1.9;">أضفت <b>${s.sumTotal}</b> ملخص${s.sumLast ? ` — آخر واحد بتاريخ <b>${new Date(s.sumLast).toLocaleDateString('ar-JO')}</b>` : ''}.<br>✍️ كتبتها بنفسك: <b>${s.sumManual}</b> &nbsp;·&nbsp; 🤖 بالذكاء الاصطناعي: <b>${s.sumAi}</b></p>`
    : `<p class="sub" style="margin:0;">لسا ما أضفت ملخصات. من <a href="/my-summaries" style="color:var(--teal); font-weight:800;">ملخصاتي</a> ابدأ بأول ملخص.</p>`}</div>`;

  const trendPanel = `<div class="card-panel st-panel"><h3>📈 تطوّر دقتك</h3>
    <p class="sub" style="margin:0 0 12px;">نسبة الإجابات الصحيحة من أول مرة، أسبوعًا بعد أسبوع (كل أسبوع يبدأ يوم السبت)</p>
    ${s.trend.length >= 2 ? stTrendSvg(s.trend) : `<p class="sub" style="margin:0;">بيظهر المنحنى بعد ما تحل أسئلة بأسبوعين مختلفين على الأقل.</p>`}</div>`;

  const rankRow = (label, pct, desc) => `<div class="st-row"><div class="st-row-top"><span>${label}</span><b>أفضل من ${pct}%</b></div>
    <div class="st-track"><i style="width:${pct}%; background:var(--teal);"></i></div><small>${desc}</small></div>`;
  let rankBody;
  if(s.rankFailed) rankBody = `<p class="sub" style="margin:0;">تعذّر تحميل الترتيب حاليًا.</p>`;
  else if(!s.rank.length) rankBody = `<p class="sub" style="margin:0;">حلّ أسئلة من بنك الأسئلة لإحدى دوراتك وبيظهر ترتيبك بين طلاب الدورة.</p>`;
  else{
    rankBody = s.rank.map(r=>{
      const rows = [];
      if(r.accPct !== null) rows.push(rankRow('🎯 الدقة (صح من أول مرة)', r.accPct, `${r.myAcc}% بهالدورة — مقارنة بالطلاب اللي حلّوا ${ST_RANK_MIN} أسئلة أو أكثر منها`));
      if(r.actPct !== null) rows.push(rankRow('⚡ النشاط (عدد الأسئلة المحلولة)', r.actPct, `${r.myTotal} سؤال مختلف بهالدورة`));
      const note = rows.length ? '' : `<p class="sub" style="margin:0;">لسا ما في عدد كافي من الطلاب بهالدورة لعرض المقارنة.</p>`;
      const more = (r.needMore && rows.length) ? `<p class="sub" style="margin:0 0 8px; font-size:12.5px;">${stMoreQs(ST_RANK_MIN - r.myTotal)} على الأقل لتظهر مرتبتك بالدقة.</p>` : '';
      const more2 = (r.needMore && !rows.length) ? `<p class="sub" style="margin:6px 0 0; font-size:12.5px;">${stMoreQs(ST_RANK_MIN - r.myTotal)} على الأقل لتظهر مرتبتك بالدقة.</p>` : '';
      return `<div class="st-rank-course"><h4 class="st-sub" style="margin:0 0 10px;">📘 ${escapeHtml(r.title)}</h4>${rows.join('')}${note}${more}${more2}</div>`;
    }).join('') + `<p class="sub" style="margin:12px 0 0; font-size:12px;">المقارنة مجهولة الهوية — ما بنعرض أسماء أو علامات أي طالب.</p>`;
  }
  const rankPanel = `<div class="card-panel st-panel"><h3>👥 ترتيبك بين طلاب دوراتك</h3>${rankBody}</div>`;

  const failNote = s.attemptsFailed ? `<div class="form-msg error" style="margin-bottom:14px;">تعذّر تحميل إحصائيات الأسئلة حاليًا. حاول مرة ثانية لاحقًا.</div>` : '';

  const weakHtml = s.weak.length ? s.weak.map(g=>`
    <div class="st-row"><div class="st-row-top"><span class="i18n-skip">${escapeHtml(g.label)}</span><b>${g.pct}%</b></div>
    <div class="st-track"><i style="width:${g.pct}%; background:${stBarColor(g.pct)};"></i></div>
    <small>${g.correct} صح من ${g.total} محاولة</small></div>`).join('')
    : `<p class="sub" style="margin:0;">${s.attemptsTotal >= 3 ? 'ما في نقاط ضعف واضحة حاليًا 👌' : 'تظهر نقاط الضعف بعد ما تحل ٣ محاولات على الأقل من نفس المحاضرة.'}</p>`;

  const missedHtml = s.missed.length ? s.missed.map(m=>`
    <div class="st-miss"><span class="st-miss-n">${m.n}×</span>
    <span class="i18n-skip" dir="ltr" style="text-align:left;">${escapeHtml(String(m.q.question || '').slice(0, 110))}${String(m.q.question||'').length > 110 ? '…' : ''}</span></div>`).join('') : '';

  const bars = ST_DAY_ORDER.map(d=>{
    const v = s.days[d];
    const h = s.maxDay ? Math.max(v ? 6 : 0, Math.round(v / s.maxDay * 100)) : 0;
    return `<div class="st-day ${d===s.topDay ? 'top' : ''}"><em>${v}</em><div class="st-day-track"><i style="height:${h}%"></i></div><span>${ST_DAY_NAMES[d]}</span></div>`;
  }).join('');

  return `
    ${failNote}
    ${intro}
    ${cards}
    <h3 class="st-heading">🧠 تحليل أدائك</h3>
    <ul class="st-insights">${studentStatsInsights(s).map(t=>`<li>${t}</li>`).join('')}</ul>
    <div class="st-two">${trendPanel}${rankPanel}</div>
    <div class="st-two">
      <div class="card-panel st-panel">
        <h3>🎯 نقاط الضعف حسب المحاضرة</h3>
        ${weakHtml}
        ${missedHtml ? `<h4 class="st-sub">الأسئلة الأكثر خطأً</h4>${missedHtml}` : ''}
      </div>
      <div class="card-panel st-panel">
        <h3>📅 أكثر الأيام نشاطًا</h3>
        <p class="sub" style="margin:0 0 14px;">محاضرات وأسئلة واختبارات وملخصات حسب يوم الأسبوع</p>
        ${s.maxDay ? `<div class="st-days">${bars}</div>` : `<p class="sub" style="margin:0;">لا يوجد نشاط مسجّل بعد. ابدأ بحل أسئلة أو إنهاء محاضرة وسيظهر الرسم هنا.</p>`}
      </div>
    </div>
    <div class="st-two">${examPanel}${sumPanel}</div>`;
}

function injectStudentStatsStyles(){
  if(document.getElementById('studentStatsStyles')) return;
  const style = document.createElement('style');
  style.id = 'studentStatsStyles';
  style.textContent = `
    .st-intro{ display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:16px; padding:24px; margin-bottom:14px; border-radius:20px; color:#fff; background:color-mix(in srgb, var(--teal) 70%, #06141f); }
    .st-intro h3{ margin:0 0 6px; font-size:22px; color:inherit; }
    .st-intro p{ margin:0; font-size:14.5px; line-height:1.8; color:inherit; }
    .st-streak{ display:flex; flex-direction:column; align-items:center; text-align:center; padding:12px 22px; border-radius:16px; background:rgba(255,255,255,.14); }
    .st-streak b{ font-size:28px; }
    .st-streak span{ font-weight:800; font-size:13px; }
    .st-streak small{ font-size:11.5px; }
    .st-bento{ display:grid; grid-template-columns:1fr 1fr 1.5fr; grid-template-areas:"a b big" "c d big"; gap:14px; }
    .st-bento > :nth-child(1){ grid-area:a; }
    .st-bento > :nth-child(2){ grid-area:b; }
    .st-bento > :nth-child(3){ grid-area:c; }
    .st-bento > :nth-child(4){ grid-area:d; }
    .st-card{ background:var(--card); border:1px solid var(--border); border-radius:18px; padding:18px 16px; display:flex; flex-direction:column; gap:4px; min-width:0; }
    .st-card .st-ic{ font-size:24px; }
    .st-card b{ font-size:30px; line-height:1.2; color:var(--teal); }
    .st-card span{ font-weight:800; font-size:14px; }
    .st-card small{ color:var(--muted); font-size:12px; line-height:1.6; }
    .st-big{ grid-area:big; align-items:center; justify-content:center; text-align:center; gap:14px; }
    .st-big span{ font-size:17px; }
    .st-ring{ width:180px; height:180px; border-radius:50%; display:grid; place-items:center; background:radial-gradient(closest-side, var(--card) 78%, transparent 79%), conic-gradient(var(--teal) calc(var(--p) * 1%), color-mix(in srgb, var(--muted) 18%, var(--card)) 0); }
    .st-ring b{ font-size:44px; }
    .st-heading{ font-size:17px; margin:26px 0 12px; }
    .st-insights{ list-style:none; margin:0; padding:0; display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:14px; line-height:1.9; }
    .st-insights li{ background:var(--card); border:1px solid var(--border); border-inline-start:4px solid var(--teal); border-radius:12px; padding:12px 16px; }
    .st-insights li:last-child:nth-child(odd){ grid-column:1 / -1; }
    .st-two{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; margin-top:14px; }
    .st-two > .st-panel{ margin:0; padding:22px; min-width:0; }
    .st-panel h3{ font-size:17px; margin:0 0 14px; }
    .st-sub{ font-size:14px; margin:20px 0 10px; }
    .st-insights{ margin:0; padding:0 18px 0 0; display:flex; flex-direction:column; gap:10px; font-size:14.5px; line-height:1.9; }
    .st-row{ margin-bottom:14px; }
    .st-row-top{ display:flex; justify-content:space-between; gap:10px; font-size:14px; margin-bottom:6px; }
    .st-track{ height:10px; border-radius:99px; background:color-mix(in srgb, var(--muted) 18%, var(--card)); overflow:hidden; }
    .st-track i{ display:block; height:100%; border-radius:99px; }
    .st-row small{ color:var(--muted); font-size:12px; }
    .st-rank-course{ margin-bottom:20px; }
    .st-rank-course:last-of-type{ margin-bottom:0; }
    .st-miss{ display:flex; gap:10px; align-items:flex-start; padding:9px 0; border-top:1px solid var(--border); font-size:13.5px; line-height:1.7; }
    .st-miss-n{ flex-shrink:0; font-weight:800; color:#ef4444; min-width:34px; }
    .st-days{ display:flex; gap:8px; align-items:flex-end; height:210px; }
    .st-day{ flex:1; display:flex; flex-direction:column; align-items:center; gap:6px; height:100%; min-width:0; }
    .st-day em{ font-style:normal; font-size:12px; font-weight:800; color:var(--muted); }
    .st-day-track{ flex:1; width:100%; display:flex; align-items:flex-end; }
    .st-day-track i{ display:block; width:100%; border-radius:8px 8px 0 0; background:color-mix(in srgb, var(--teal) 35%, var(--card)); min-height:0; }
    .st-day.top .st-day-track i{ background:var(--teal); }
    .st-day.top em{ color:var(--teal); }
    .st-day span{ font-size:11.5px; font-weight:700; white-space:nowrap; }
    @media (max-width:760px){
      .st-bento{ grid-template-columns:1fr 1fr; grid-template-areas:"big big" "a b" "c d"; }
      .st-insights, .st-two{ grid-template-columns:minmax(0,1fr); }
    }
    @media (max-width:520px){ .st-days{ gap:4px; } .st-day span{ font-size:10px; } }
  `;
  document.head.appendChild(style);
}

function pageStudentStats(){
  if(!state.session || state.session.type !== 'student'){
    return `<section class="section"><div class="container"><div class="empty-state"><h3>سجّل الدخول أولًا</h3><p>الإحصائيات متاحة فقط للطلاب المسجّلين. <a href="/login" style="color:var(--teal); font-weight:800;">تسجيل الدخول</a></p></div></div></section>`;
  }
  return `
  <section class="section">
    <div class="container">
      <div style="margin-bottom:18px;"><a href="/student-space" class="btn small">→ العودة إلى مساحة الطالب</a></div>
      <div class="toolbar"><h2>📊 إحصائياتي</h2></div>
      <div id="studentStatsBody"><div class="empty-state"><p>جارِ تحميل إحصائياتك...</p></div></div>
    </div>
  </section>`;
}

async function bindStudentStats(){
  injectStudentStatsStyles();
  if(!supabaseClient || !document.getElementById('studentStatsBody')) return;
  let html;
  try{
    html = studentStatsHtml(computeStudentStats(await loadStudentStats()));
  }catch(e){
    console.error('student stats failed', e);
    html = `<div class="empty-state"><h3>تعذّر تحميل الإحصائيات</h3><p>حاول مرة ثانية بعد قليل.</p></div>`;
  }
  const box = document.getElementById('studentStatsBody');
  if(box) box.innerHTML = html;
}

function majorEmblem(major){
  return major === 'طب الأسنان' ? '🦷' : '🩺';
}

/* مكتبة التمريض متاحة لكل الزوّار (بدون أي قيد جامعة/تخصص/تسجيل دخول)،
   إلا إذا عطّلها المشرف من "تصميم الموقع" (designVal('libraryEnabled')).
   المشرف نفسه يقدر يدخلها دايمًا حتى وهي مخفية عن الطلاب، عشان يقدر يديرها. */
function isLibraryAllowed(){
  if(isAdminSession()) return true;
  return designVal('libraryEnabled') !== false;
}

/* ---------------- MEDIX STORE ----------------
   الكود كله بملف مستقل store.js (بيتحمّل كسوليًا عند فتح /store فقط).
   الإظهار/الإخفاء: state.storeSettings.visible (بيتحكم فيه المشرف من صفحة المتجر)،
   والأدمن دائمًا بيشوفه. */
function isStoreAllowed(){
  if(isAdminSession()) return true;
  return !!(state.storeSettings && state.storeSettings.visible === true);
}
let storeModuleFailed = false;
function ensureStoreModule(){ return loadScriptOnce('/store.js?v=2', ()=>!!window.MedixStore); }
function pageStore(){
  if(!isStoreAllowed()){
    return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>هذه الصفحة غير متاحة حاليًا</h3><p><a href="/home" style="color:var(--teal); font-weight:800;">العودة للرئيسية</a></p></div></div></section>`;
  }
  if(window.MedixStore) return window.MedixStore.page();
  if(storeModuleFailed){
    return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>تعذّر تحميل المتجر</h3><p>تأكد من اتصالك بالإنترنت ثم أعد تحميل الصفحة.</p></div></div></section>`;
  }
  ensureStoreModule().then(()=>{ if(currentRoute()==='store') render(); }).catch(()=>{ storeModuleFailed = true; if(currentRoute()==='store') render(); });
  return `<div style="min-height:60vh; display:flex; align-items:center; justify-content:center;"><span class="loading-dot"></span> جارِ التحميل...</div>`;
}

function priceBadgeHtml(c, isAdmin){
  if(isAdmin){
    if(courseIsAllFree(c)) return `<span class="lecture-tier-tag">🆓 مجاني</span>`;
    if(courseIsAllPaid(c)) return `<span class="lecture-tier-tag locked">💳 مدفوع</span>`;
    return `<span class="lecture-tier-tag locked">🆓💳 أسعار متعددة حسب القسم</span>`;
  }
  if(courseFullyUnlocked(c.id)) return `<span class="lecture-tier-tag">✅ مفعّل بالكامل</span>`;
  if(courseUnlocked(c.id)) return `<span class="lecture-tier-tag">✅ مفعّل جزئيًا</span>`;
  if(courseIsAllFree(c)) return `<span class="lecture-tier-tag">🆓 مجاني</span>`;
  if(courseIsAllPaid(c)) return `<span class="lecture-tier-tag locked">💳 مدفوع</span>`;
  return `<span class="lecture-tier-tag locked">🆓💳 أسعار متعددة حسب القسم</span>`;
}

/* الاشتراك صار على مستوى كل قسم (فيرست/ميد/فاينال) وليس الكورس ككل،
   فزر الاشتراك بيوجّه الطالب لصفحة الكورس ليختار القسم المطلوب من هناك. */
function courseSubscribeActionHtml(c, isAdmin){
  if(isAdmin) return '';
  if(courseFullyUnlocked(c.id)) return '';
  if(!state.session || state.session.type !== 'student'){
    return `<a href="/login" class="btn small">سجّل الدخول للاشتراك</a>`;
  }
  return '';
}

/* ---------------- Quiz wizard state ---------------- */
let quiz = { step:'setup', university:null, major:null, courseId:null, selectedLectures:null, count:10, nature:'both', mode:'study', pool:[], idx:0, answers:{}, revealed:{}, revealedWritten:{}, flagged:{}, stats:{} };
function resetQuiz(){ quiz = { step:'setup', university:null, major:null, courseId:null, selectedLectures:null, count:10, nature:'both', mode:'study', pool:[], idx:0, answers:{}, revealed:{}, revealedWritten:{}, flagged:{}, stats:{} }; }

/* ---------------- Router ---------------- */
function currentRoute(){
  const path = location.pathname.replace(/^\/+/, '');
  return path || 'home';
}
function navigate(route){
  const target = '/' + route;
  if(location.pathname !== target){
    history.pushState(null, '', target);
  }
  render();
}
/* اعتراض كل نقرات الروابط الداخلية (href="/...") ومنع تحميل الصفحة بالكامل،
   لتبقى التنقلات سريعة عبر History API بدل ريلود من السيرفر في كل مرة.
   الروابط الخارجية، وروابط mailto/tel، والروابط التي فيها target="_blank"
   أو data-external أو Ctrl/Cmd/Shift/middle-click تُترك لسلوكها الطبيعي. */
document.addEventListener('click', function(e){
  const a = e.target.closest('a[href]');
  if(!a) return;
  if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if(a.target && a.target !== '' && a.target !== '_self') return;
  if(a.hasAttribute('download') || a.hasAttribute('data-external')) return;
  const href = a.getAttribute('href') || '';
  if(!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
  let url;
  try{ url = new URL(href, location.href); }catch(err){ return; }
  if(url.origin !== location.origin) return;
  e.preventDefault();
  navigate(url.pathname.replace(/^\/+/, '') + url.search);
});
/* زر الرجوع بالمتصفح/الجوال داخل مكتبة التمريض: يرجّع الطالب مستوى واحد (مجلد) بدل ما يطلّعه من المكتبة كلها */
function libraryPushHistory(){
  try{ history.pushState({ libPath: (Array.isArray(state.libraryOpenPath) ? state.libraryOpenPath : []).slice() }, '', location.href); }catch(e){}
}
window.addEventListener('popstate', (e)=>{
  if(currentRoute() === 'library'){
    state.libraryOpenPath = (e.state && Array.isArray(e.state.libPath)) ? e.state.libPath.slice() : [];
  }
  Promise.resolve(render()).then(()=>{ if(currentRoute() === 'library') scrollToLibraryTop(); });
});
function scrollToCourseCanvas(){
  const el = document.getElementById('courseCanvas') || document.querySelector('.courses-hero');
  if(el) el.scrollIntoView({ behavior:'smooth', block:'start' });
}
function scrollToLibraryTop(){
  const el = document.querySelector('.lib-back-btn') || document.querySelector('.lib-breadcrumb') || document.querySelector('.courses-hero');
  if(el) el.scrollIntoView({ behavior:'smooth', block:'start' });
  else window.scrollTo({top:0, behavior:'smooth'});
}
function scrollToQuizTop(){
  const el = document.querySelector('.wizard-card') || document.querySelector('.wizard-wrap');
  if(el) el.scrollIntoView({ behavior:'smooth', block:'start' });
  else window.scrollTo({top:0, behavior:'smooth'});
}
window.addEventListener('hashchange', render);

/* ---------------- Render: shell (nav state) ---------------- */
function renderNavState(){
  const route = currentRoute();
  const navRoute = route.startsWith('course/') ? 'courses' : route;
  document.querySelectorAll('nav.links a').forEach(a=> a.classList.remove('active'));
  const activeLink = document.querySelector(`nav.links a[data-route="${navRoute}"]`);
  if(activeLink) activeLink.classList.add('active');

  const userArea = document.getElementById('navUserArea');
  const loginLink = document.getElementById('navLoginLink');
  const myCoursesLink = document.getElementById('navMyCoursesLink');
  const myTeachCoursesLink = document.getElementById('navMyTeachCoursesLink');
  const bankLink = document.getElementById('navBankLink');
  const studentSpaceLink = document.getElementById('navStudentSpaceLink');
  const analyticsLink = document.getElementById('navAnalyticsLink');
  const couponsLink = document.getElementById('navCouponsLink');
  const examsLink = document.getElementById('navExamsLink');

  if(state.session && state.session.type === 'student'){
    loginLink.classList.add('hidden');
    myCoursesLink.classList.add('hidden');
    myTeachCoursesLink.classList.add('hidden');
    bankLink.classList.add('hidden');
    studentSpaceLink.classList.remove('hidden');
    analyticsLink.classList.add('hidden');
    couponsLink.classList.add('hidden');
    if(examsLink) examsLink.classList.add('hidden');
    const uniSuffix = state.session.university ? ` — ${state.session.university}` : '';
    const avatarImg = state.session.avatar ? `<img src="${state.session.avatar}" class="user-pill-avatar" alt="">` : '👋';
    userArea.innerHTML = `<span class="user-pill">${avatarImg} <span>${escapeHtml(state.session.name + uniSuffix)}</span></span><button class="btn small" id="logoutBtn">خروج</button>`;
  } else if(state.session && state.session.type === 'admin'){
    loginLink.classList.add('hidden');
    myCoursesLink.classList.add('hidden');
    myTeachCoursesLink.classList.add('hidden');
    bankLink.classList.remove('hidden');
    studentSpaceLink.classList.add('hidden');
    analyticsLink.classList.remove('hidden');
    couponsLink.classList.remove('hidden');
    if(examsLink) examsLink.classList.remove('hidden');
    userArea.innerHTML = `<span class="user-pill"><span>🛡️ ${escapeHtml(state.session.name)}</span> <span class="admin-tag">مشرف</span></span><button class="btn small" id="logoutBtn">خروج</button>`;
  } else if(state.session && state.session.type === 'teacher'){
    loginLink.classList.add('hidden');
    myCoursesLink.classList.add('hidden');
    myTeachCoursesLink.classList.remove('hidden');
    bankLink.classList.remove('hidden');
    studentSpaceLink.classList.add('hidden');
    analyticsLink.classList.add('hidden');
    couponsLink.classList.add('hidden');
    if(examsLink) examsLink.classList.add('hidden');
    userArea.innerHTML = `<span class="user-pill"><span>${escapeHtml(state.session.name)}</span> <span class="admin-tag">مدرّس</span></span><button class="btn small" id="logoutBtn">خروج</button>`;
  } else {
    loginLink.classList.remove('hidden');
    myCoursesLink.classList.add('hidden');
    myTeachCoursesLink.classList.add('hidden');
    bankLink.classList.add('hidden');
    studentSpaceLink.classList.add('hidden');
    analyticsLink.classList.add('hidden');
    couponsLink.classList.add('hidden');
    if(examsLink) examsLink.classList.add('hidden');
    userArea.innerHTML = '';
  }
  const lb = document.getElementById('logoutBtn');
  if(lb) lb.addEventListener('click', logout);

  // إخفاء روابط بنك الأسئلة في التذييل والصفحة الرئيسية للزوار غير المسجّلين
  const isLoggedIn = !!state.session;
  const footerBankLinkEl = document.getElementById('footerBankLink');
  if(footerBankLinkEl) footerBankLinkEl.classList.toggle('hidden', !isLoggedIn);
  const heroBankLinkEl = document.getElementById('heroBankLink');
  if(heroBankLinkEl) heroBankLinkEl.classList.toggle('hidden', !isLoggedIn);

  const footerDesc = document.getElementById('footerDescText');

  // مكتبة التمريض: صارت متاحة للجميع، فرابط الفوتر بيظهر دايمًا لكل الزوّار
  const libAllowed = isLibraryAllowed();
  const footerLibraryLinkEl = document.getElementById('footerLibraryLink');
  if(footerLibraryLinkEl) footerLibraryLinkEl.classList.toggle('hidden', !libAllowed);

  // MEDIX STORE: الروابط بتظهر فقط إذا المتجر مفعّل (أو للمشرف)
  const storeAllowedNow = isStoreAllowed();
  ['navStoreLink','footerStoreLink'].forEach(id => { const el = document.getElementById(id); if(el) el.classList.toggle('hidden', !storeAllowedNow); });

  if(footerDesc) footerDesc.innerHTML = `${cval('footer_desc')}${editBtn('footer_desc')}`;
  const footerCopy = document.getElementById('footerCopyText');
  if(footerCopy) footerCopy.innerHTML = `${cval('footer_copy')}${editBtn('footer_copy')}`;

  const bannerWrap = document.getElementById('adminBannerWrap');
  if(state.session && state.session.type === 'admin'){
    bannerWrap.innerHTML = `<div class="admin-banner">
        <span>🛡️ أنت الآن في وضع المشرف — يمكنك إضافة أو حذف الدورات والمحاضرات والأسئلة مباشرة من الصفحات.</span>
        <a href="/admin-analytics" class="btn small" style="border-color:#fff;color:#fff;">📊 التحليلات</a>
        <a href="/admin-coupons" class="btn small" style="border-color:#fff;color:#fff;">🎟️ الكوبونات</a>
        <a href="/admin-exams" class="btn small" style="border-color:#fff;color:#fff;">📝 الاختبارات</a>
        <a href="/admin-highyield" class="btn small" style="border-color:#fff;color:#fff;">🔥 High Yield</a>
        <a href="/admin-hubs" class="btn small" style="border-color:#fff;color:#fff;">📁 المجلدات</a>
        <a href="/admin-feedback" class="btn small" style="border-color:#fff;color:#fff;">💬 الفيدباك</a>
        <a href="/admin-recall" class="btn small" style="border-color:#fff;color:#fff;">📝 متذكر سؤال</a>
        <a href="/admin-squad" class="btn small" style="border-color:#fff;color:#fff;">⚔️ Squad Challenge</a>
        <a href="/store" class="btn small" style="border-color:#fff;color:#fff;">🛍️ المتجر</a>
        <button class="btn small" style="border-color:#fff;color:#fff;" id="bannerDesignBtn">🎨 تصميم الموقع${getHomeTheme() ? ' · ' + getHomeTheme().emoji + ' ' + getHomeTheme().name : ''}</button>
        <button class="btn small" style="border-color:#fff;color:#fff;" id="bannerLogout">تسجيل الخروج</button>
      </div>`;
    document.getElementById('bannerDesignBtn').addEventListener('click', modalEditDesign);
    document.getElementById('bannerLogout').addEventListener('click', logout);
  } else { bannerWrap.innerHTML = ''; state.homeThemePreview = null; removeThemePreviewBar(); }
}

async function logout(){
  stopDeviceLockWatch();
  if(supabaseClient) await supabaseClient.auth.signOut();
  state.session = null;
  state.lectureProgress = [];
  state.enrollments = [];
  state.enrollmentNotes = {};
  state.coupons = []; state.bankCoupons = []; state.bankAccess = [];
  state.students = []; state.messages = []; state.summaries = []; state.savedQuestions = []; state.summariesCount = null;
  hyRun = null; hyAdmin = { loaded:false, loading:false, items:[], error:'' };
  fbAdmin = Object.assign(fbAdmin, { loaded:false, forms:[], stats:{}, formId:null, entries:[], error:'' });
  examStopTimers(); examRun = null; examAdmin = Object.assign(examAdmin, { loaded:false, exams:[], attempts:[], view:'list', examId:null, search:'' });
  navigate('home'); render();
}

/* توحيد النص العربي للبحث/المقارنة: يشيل التشكيل والتطويل، ويوحّد أ/إ/آ -> ا، ى -> ي، ة -> ه، ؤ -> و، ئ -> ي،
   ويحوّل الأرقام العربية لإنجليزية، ويشيل "ال" التعريف من بداية كل كلمة. فـ "أولي" = "الأولى" = "اولى". */
function arNorm(str){
  return String(str == null ? '' : str).toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/(^|\s)ال(?=\S{2,})/g, '$1')
    .replace(/\s+/g, ' ').trim();
}
function escapeHtml(str){ const d = document.createElement('div'); d.textContent = str ?? ''; return d.innerHTML; }
/* يعرض محتوى نص السؤال/التفسير: إن كان يحوي وسوم HTML فعليًا (من المحرر الغني، ومُطهَّر
   مسبقًا وقت الحفظ عبر sanitizeSummaryHtml) يُعرض كما هو، وإلا (نص قديم من قبل دعم
   المحرر الغني) يُعامل كنص عادي ويُهرَّب لمنع أي أحرف خاصة من كسر الصفحة */
function renderRichContent(str){
  const val = str ?? '';
  return /<[a-z][\s\S]*>/i.test(val) ? val : escapeHtml(val);
}
function shuffleArr(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

const ICONS = { book:'📘', quiz:'📝', users:'🎓', trash:'🗑️', plus:'➕', edit:'✏️', shield:'🛡️', play:'▶️', download:'⬇️', mail:'✉️', phone:'📞', pin:'📍',
  whatsapp:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.9c0 1.77.46 3.5 1.34 5.02L2.05 22l5.2-1.36a9.94 9.94 0 0 0 4.78 1.22h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.13-2.9-7C17.16 3.03 14.68 2 12.04 2m0 1.67c2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.81c0 4.53-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.18-1.15l-.3-.17-3.09.81.82-3-.2-.32a8.15 8.15 0 0 1-1.25-4.4c0-4.53 3.7-8.23 8.21-8.23m-4.5 4.73c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02s.87 2.34 1 2.5c.12.17 1.7 2.69 4.19 3.7 2.32.9 2.32.6 2.74.56.42-.04 1.36-.55 1.55-1.09.19-.54.19-1 .13-1.09-.06-.1-.22-.15-.46-.27-.24-.12-1.4-.7-1.62-.77-.22-.08-.37-.12-.53.12s-.62.77-.75.93c-.14.15-.28.17-.52.05-.24-.12-1.01-.37-1.92-1.19-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.02-.36.1-.48.11-.11.24-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.53-1.3-.73-1.78-.19-.46-.39-.4-.53-.41z"/></svg>',
  facebook:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z"/></svg>',
  youtube:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M23.5 6.2s-.23-1.64-.94-2.36c-.9-.94-1.9-.95-2.36-1C16.9 2.5 12 2.5 12 2.5h-.01s-4.9 0-8.19.34c-.46.05-1.46.06-2.36 1C.73 4.56.5 6.2.5 6.2S.25 8.14.25 10.07v1.75c0 1.93.25 3.87.25 3.87s.23 1.64.94 2.36c.9.94 2.08.91 2.6 1.01 1.89.18 8.06.35 8.06.35s4.9-.01 8.19-.35c.46-.05 1.46-.07 2.36-1 .71-.72.94-2.36.94-2.36s.25-1.93.25-3.87v-1.75c0-1.93-.25-3.87-.25-3.87zM9.75 14.9V7.98l6.5 3.46-6.5 3.46z"/></svg>',
  instagram:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>',
  telegram:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>',
  lock:'🔒', gear:'⚙️', camera:'📷', note:'🗒️', magic:'✨' };

const SOCIAL_LINKS = [
  { key:'whatsapp', label:'واتساب', href:'https://wa.me/962781492144' },
  { key:'facebook', label:'فيسبوك', href:'https://web.facebook.com/profile.php?id=61591931514506&locale=ar_AR' },
  { key:'youtube', label:'يوتيوب', href:'https://www.youtube.com/@MEDORA_Academy' },
  { key:'instagram', label:'انستغرام', href:'https://www.instagram.com/medora___academy' },
  { key:'telegram', label:'تيليجرام', href:'https://t.me/MEDORACADEMY' },
];
function socialIconsRow(){
  return `<div class="footer-social">${SOCIAL_LINKS.map(s=>`<a href="${s.href}" target="_blank" rel="noopener" class="social-ic ${s.key}" aria-label="${s.label}" title="${s.label}">${ICONS[s.key]}</a>`).join('')}</div>`;
}

function stethDivider(){
  return `<div class="steth-divider"><svg viewBox="0 0 340 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 4 Q 60 20 120 4 T 240 4" stroke="#177a8c" stroke-width="2" stroke-linecap="round"/>
    <circle cx="240" cy="4" r="4" fill="#0f2745"/>
    <path d="M244 4 Q 300 4 330 11" stroke="#0f2745" stroke-width="2" stroke-linecap="round"/>
    <circle cx="330" cy="11" r="5" fill="#177a8c"/>
  </svg></div>`;
}

/* ---------------- Editable site content (admin can edit every field) ---------------- */
const CONTENT_DEFAULTS = {
  hero_title: 'رفيقك الأكاديمي في مسيرة <em>التمريض وطب الأسنان</em>',
  hero_lead: 'MEDORA منصة تعليمية موحّدة لطلاب التمريض وطب الأسنان من عدّة جامعات أردنية، تجمع الدورات والمحاضرات وبنك الأسئلة في تجربة واحدة سهلة ومنظّمة.',
  hero_card_title: 'الجامعات المشمولة بالمنصة',
  stat_partners_value: '3',
  stat_partners_label: 'جامعات شريكة',
  why_eyebrow: 'لماذا MEDORA',
  why_title: 'كل ما يحتاجه طالب التمريض وطب الأسنان في مكان واحد',
  why_desc: 'محتوى مركّز، منظّم حسب المقرر، ومحدّث باستمرار من قبل فريق المنصة.',
  feature1_title: 'كورسات ومحاضرات',
  feature1_desc: 'كل كورس يحتوي على محاضراته الخاصة، مع إمكانية المشاهدة والتحميل مباشرة.',
  feature2_title: 'بنك أسئلة تفاعلي',
  feature2_desc: 'اختبارات ذكية حسب الكورس، بنمط دراسي أو نمط اختبار حقيقي مع نتيجة نهائية.',
  feature3_title: 'لطلاب التمريض وطب الأسنان',
  feature3_desc: 'منصّة موحّدة تخدم طلاب مؤتة والعلوم التطبيقية الخاصة والعلوم والتكنولوجيا الأردنية، في تخصصي التمريض وطب الأسنان.',
  cta_eyebrow: 'جاهز تبدأ؟',
  cta_title: 'سجّل الدخول وابدأ رحلتك التعليمية',
  cta_desc: 'أنشئ حسابك الآن لتتابع الدورات وتحلّ أسئلة بنك المراجعة.',
  about_title: 'MEDORA — منصة طلاب التمريض وطب الأسنان',
  about_text: 'MEDORA منصة تعليمية إلكترونية متخصصة، صُممت خصيصًا لخدمة طلاب كليتي التمريض وطب الأسنان في أكثر من جامعة أردنية. تجمع المنصة بين المحتوى الدراسي المنظّم، المحاضرات المسجّلة والملفات القابلة للتحميل، وبنك أسئلة مراجعة شامل، بهدف تسهيل رحلة الطالب الأكاديمية وتوفير مصدر موحّد وموثوق للمراجعة والاستعداد للامتحانات.',
  mission1_title: '🎯 رسالتنا',
  mission1_desc: 'تمكين طلاب التمريض وطب الأسنان من الوصول لمحتوى تعليمي عالي الجودة ومنظّم، بغض النظر عن الجامعة أو التخصص الذي ينتمون إليه.',
  mission2_title: '👁️ رؤيتنا',
  mission2_desc: 'أن نكون المرجع الرقمي الأول لطلاب التمريض وطب الأسنان في الأردن، من خلال محتوى محدّث باستمرار ومبني على احتياجات الطلاب الفعلية.',
  mission3_title: '📚 المحتوى',
  mission3_desc: 'كورسات مصنّفة حسب المقرر والجامعة، مع محاضرات قابلة للمشاهدة والتحميل.',
  mission4_title: '❓ بنك الأسئلة',
  mission4_desc: 'اختبارات تفاعلية بنمط دراسي أو نمط اختبار حقيقي، لمساعدة الطالب على المراجعة الذاتية.',
  contact_eyebrow: 'تواصل معنا',
  contact_title: 'نسعد بتواصلك مع فريق MEDORA',
  contact_desc: 'لأي استفسار أو اقتراح أو مشكلة تقنية، راسلنا وسنعاود التواصل بأقرب وقت ممكن.',
  contact_email: 'medoraacademy2026@gmail.com',
  contact_phone: '+962 78 149 2144',
  contact_location: 'الأردن — عمّان',
  footer_desc: 'منصة تعليمية متخصصة لطلاب التمريض وطب الأسنان، تجمع الدورات، المحاضرات، وبنك الأسئلة في مكان واحد لدعم رحلتكم الأكاديمية.',
  footer_copy: '© 2026 MEDORA — جميع الحقوق محفوظة',
  app_title: 'حمّل تطبيق MEDORA',
  app_desc: 'تابع كورساتك وبنك الأسئلة من هاتفك في أي وقت.',
  app_ios_url: '#',
  app_android_url: 'https://drive.google.com/file/d/12SB2OeQ49irLS1H39WqxIZwpHg3JJHxx/view?usp=drive_link',
  library_promo_title: 'مكتبة التمريض — جامعة مؤتة',
  library_promo_desc: 'مرجعك الدائم لكتب وملخصات مادة التمريض بجامعة مؤتة، منظّمة داخل مجلدات لكل مادة لتسهيل المراجعة والوصول السريع.',
};
const CONTENT_LABELS = {
  hero_title: 'عنوان الصفحة الرئيسية', hero_lead: 'وصف الصفحة الرئيسية', hero_card_title: 'عنوان بطاقة الجامعات',
  stat_partners_value: 'رقم إحصائية الجامعات الشريكة', stat_partners_label: 'نص إحصائية الجامعات الشريكة',
  why_eyebrow: 'شارة قسم "لماذا MEDORA"', why_title: 'عنوان قسم "لماذا MEDORA"', why_desc: 'وصف قسم "لماذا MEDORA"',
  feature1_title: 'عنوان الميزة الأولى', feature1_desc: 'وصف الميزة الأولى',
  feature2_title: 'عنوان الميزة الثانية', feature2_desc: 'وصف الميزة الثانية',
  feature3_title: 'عنوان الميزة الثالثة', feature3_desc: 'وصف الميزة الثالثة',
  cta_eyebrow: 'شارة قسم الدعوة لإنشاء حساب', cta_title: 'عنوان قسم الدعوة لإنشاء حساب', cta_desc: 'وصف قسم الدعوة لإنشاء حساب',
  about_title: 'عنوان صفحة من نحن', about_text: 'نص صفحة من نحن',
  mission1_title: 'عنوان بطاقة الرسالة', mission1_desc: 'وصف بطاقة الرسالة',
  mission2_title: 'عنوان بطاقة الرؤية', mission2_desc: 'وصف بطاقة الرؤية',
  mission3_title: 'عنوان بطاقة المحتوى', mission3_desc: 'وصف بطاقة المحتوى',
  mission4_title: 'عنوان بطاقة بنك الأسئلة', mission4_desc: 'وصف بطاقة بنك الأسئلة',
  contact_eyebrow: 'شارة صفحة التواصل', contact_title: 'عنوان صفحة التواصل', contact_desc: 'وصف صفحة التواصل',
  contact_email: 'البريد الإلكتروني', contact_phone: 'رقم الهاتف', contact_location: 'الموقع',
  footer_desc: 'وصف الفوتر', footer_copy: 'نص حقوق النشر',
  app_title: 'عنوان نافذة تحميل التطبيق', app_desc: 'وصف نافذة تحميل التطبيق',
  app_ios_url: 'رابط App Store', app_android_url: 'رابط Google Play',
  library_promo_title: 'عنوان قسم مكتبة التمريض بالصفحة الرئيسية', library_promo_desc: 'وصف قسم مكتبة التمريض بالصفحة الرئيسية',
};
function cval(key){ return (state.content && state.content[key] !== undefined) ? state.content[key] : CONTENT_DEFAULTS[key]; }
function isAdminSession(){ return !!(state.session && state.session.type === 'admin'); }
/* حساب "مدرّس": صلاحيات محدودة بكورسه هو بس — إدارة واجهة فقط (متل الأدمن تمامًا)،
   وليست حماية حقيقية على مستوى قاعدة البيانات. */
function isTeacherSession(){ return !!(state.session && state.session.type === 'teacher'); }
/* ---- أكثر من مدرّس للمادة الواحدة ----
   المادة صار فيها teacherIds (مصفوفة). نقرأ كمان teacherId القديم (لو موجود) للتوافق مع البيانات المحفوظة. */
function courseTeacherIds(c){
  if(!c) return [];
  const ids = Array.isArray(c.teacherIds) ? c.teacherIds.slice() : [];
  if(c.teacherId && !ids.includes(c.teacherId)) ids.push(c.teacherId);
  return ids;
}
function courseHasTeacher(c, teacherId){ return !!teacherId && courseTeacherIds(c).includes(teacherId); }
function setCourseTeacher(c, teacherId, on){
  const ids = courseTeacherIds(c).filter(id=>id!==teacherId);
  if(on) ids.push(teacherId);
  c.teacherIds = ids;
  delete c.teacherId;
}
function isCourseOwnerTeacher(course){ return isTeacherSession() && !!course && courseHasTeacher(course, state.session.teacherId); }
function editBtn(key){
  if(!isAdminSession()) return '';
  return `<button type="button" class="content-edit-btn" data-edit-content="${key}" title="تعديل هذا النص">${ICONS.edit}</button>`;
}

/* ---------------- إعدادات تصميم الموقع (يتحكم بها المشرف فقط) ----------------
   اللون الأساسي (وتُشتق منه درجاته الفاتحة/الغامقة تلقائيًا)، عرض المحتوى،
   وحجم الخط الافتراضي لكل زوار المنصة. تُخزَّن بشكل مشترك (Supabase) بحيث
   يراها كل مستخدم بنفس الشكل الذي يضبطه المشرف. */
const DESIGN_DEFAULTS = { color:'#177a8c', width:1180, fontScale:'medium', libraryEnabled:true, homeTheme:'official', homeThemeTexts:{} };

/* =========================================================
   ستايلات الصفحة الرئيسية (المناسبات)
   - 'official' هو التصميم الرسمي الحالي ولا يتغيّر أبدًا.
   - باقي الستايلات مناسبات يفعّلها المشرف ويلغيها من "🎨 تصميم الموقع".
   - الألوان والزخارف الفعلية في styles.css تحت الأصناف .hero.ht-<id>
   - swatch هنا فقط لعرض معاينة الألوان داخل نافذة المشرف.
   - الستايل يؤثر على قسم الهيرو بالصفحة الرئيسية فقط، وباقي الموقع ثابت.
   ========================================================= */
const HOME_THEMES = [
  { id:'official', name:'الرسمي', emoji:'🏛️', desc:'التصميم الأساسي للمنصة', swatch:['#0a2036','#153b60','#0f7a8c'] },
  { id:'ramadan', name:'رمضان', emoji:'🌙', desc:'أجواء رمضانية بنفسجي وذهبي', swatch:['#1d1245','#3a2a78','#c9992e'],
    decor:['🌙','✨','🏮','⭐','🏮','✨'],
    greeting:'رمضان كريم 🌙 كل عام وأنتم بخير',
    title:'رمضان كريم.. ورحلتك الأكاديمية <em>مستمرة</em>',
    lead:'شهر مبارك على طلابنا وأهلهم. في MEDORA ننظّم لك وقتك بين العبادة والدراسة بدورات ومحاضرات وبنك أسئلة تعينك على تحقيق أهدافك.' },
  { id:'eidfitr', name:'عيد الفطر', emoji:'🌙', desc:'قلعة الكرك وهلال العيد — ستايل فاتح بصورة خلفية', swatch:['#86aedb','#dbe8f4','#b3202a'],
    display:true, bg:'/eid-fitr-bg.jpg', decor:[],
    greeting:'عيد الفطر المبارك',
    title:'رفيقك الأكاديمي في مسيرتك <em>الطبية</em>',
    lead:'تقبّل الله طاعاتكم، وكل عام وأنتم بخير' },
  { id:'karak', name:'قلعة الكرك', emoji:'🏰', desc:'صورة قلعة الكرك بخلفية كاملة — لوحة زجاجية وشريط جامعات عائم', swatch:['#2f8cf0','#bfe0ff','#c8102e'],
    display:true, decor:[],
    greeting:'أهلاً بك في ميدورا',
    title:'رفيقك الأكاديمي في مسيرتك <em>الطبية</em>',
    lead:'شرح ودورات ومحاضرات وبنك أسئلة تفاعلي لطلاب التخصصات الطبية في الأردن' },
  { id:'eid', name:'العيد', emoji:'🎉', desc:'عيد الفطر وعيد الأضحى — أخضر وذهبي', swatch:['#0b3d2e','#14684c','#d4a63a'],
    decor:['🎉','🌙','✨','🎊','⭐','✨'],
    greeting:'عيد مبارك 🎉 تقبّل الله طاعاتكم',
    title:'كل عام وأنتم بخير.. <em>عيد مبارك</em>',
    lead:'يسعد فريق MEDORA أن يهنّئ طلابنا وأهاليهم بالعيد، ونتمنى لكم أيامًا مليئة بالفرح والراحة قبل العودة بهمّة جديدة.' },
  { id:'independence', name:'يوم الاستقلال', emoji:'🇯🇴', desc:'ألوان العلم الأردني — أسود وأحمر وأخضر', swatch:['#0c0c0c','#1b5e3a','#c1272d'],
    decor:['🇯🇴','⭐','🇯🇴','✨','⭐','🇯🇴'],
    greeting:'كل عام والأردن بخير 🇯🇴 عيد الاستقلال',
    title:'عاش الأردن.. بعلمنا وعلمكم <em>نبني المستقبل</em>',
    lead:'بمناسبة عيد الاستقلال، نهنّئ الوطن وقيادته وأبناءه، ونفخر بكل طالب وطالبة يساهمون في بناء قطاع صحي أقوى.' },
  { id:'exams', name:'موسم الامتحانات', emoji:'📝', desc:'ألوان دافئة محفّزة للتركيز', swatch:['#3b1d08','#8a4a12','#f2994a'],
    decor:['📝','📚','⏰','✨','📖','🎯'],
    greeting:'موسم الامتحانات 📝 بالتوفيق للجميع',
    title:'وقت التركيز.. استعد <em>للامتحانات</em> بثقة',
    lead:'راجع بنك الأسئلة، وركّز على المحاضرات المهمة، وخلّي MEDORA رفيقك في هالفترة. بالتوفيق لكل طالب وطالبة.' },
  { id:'graduation', name:'التخرج', emoji:'🎓', desc:'كحلي وذهبي احتفالي', swatch:['#0a1a33','#1c3560','#d8b04a'],
    decor:['🎓','✨','🏅','⭐','🎓','✨'],
    greeting:'مبروك التخرج 🎓 ألف مبروك لخريجينا',
    title:'ألف مبروك للخريجين.. <em>بداية الطريق</em> فقط',
    lead:'نبارك لخريجي وخريجات التمريض وطب الأسنان، ونتمنى لهم مسيرة مهنية مليئة بالنجاح والعطاء في خدمة المجتمع.' },
  { id:'newyear', name:'رأس السنة', emoji:'🎆', desc:'ليلي مع لمسات فضية وذهبية', swatch:['#080c1f','#1a2250','#a9b4d6'],
    decor:['🎆','✨','🎇','⭐','🎆','✨'],
    greeting:'سنة جديدة سعيدة 🎆 Happy New Year',
    title:'سنة جديدة.. وأهداف أكاديمية <em>أكبر</em>',
    lead:'كل عام وأنتم بخير! نبدأ العام الجديد بطاقة متجددة ودورات ومحاضرات وبنك أسئلة يدعمون طريقك نحو التفوق.' },
  { id:'newsemester', name:'بداية الفصل', emoji:'🌱', desc:'أخضر وأزرق منعش لبداية جديدة', swatch:['#063b3f','#0f6b73','#7fd1a4'],
    decor:['🌱','📚','✨','🎒','⭐','📖'],
    greeting:'فصل دراسي جديد 🌱 بداية موفقة',
    title:'فصل جديد.. <em>انطلاقة قوية</em> من اليوم الأول',
    lead:'سجّل في دوراتك مبكرًا ونظّم جدولك مع MEDORA، وابدأ الفصل وأنت مستعد بكل ما تحتاجه من شرح ومحاضرات وأسئلة.' }
];
function getHomeTheme(){
  /* وضع المعاينة: يظهر للمشرف فقط وبذاكرة الصفحة (غير محفوظ) إلى أن يعتمده */
  const pv = (state.homeThemePreview && isAdminSession()) ? state.homeThemePreview : null;
  const id = pv ? pv.id : designVal('homeTheme');
  if(!id || id === 'official') return null;
  return HOME_THEMES.find(t=>t.id===id) || null;
}
function homeThemeFormat(txt){ return escapeHtml(txt).replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
function homeThemeText(theme, field){
  const pv = (state.homeThemePreview && isAdminSession()) ? state.homeThemePreview : null;
  const all = (pv ? pv.texts : designVal('homeThemeTexts')) || {};
  const custom = all[theme.id] && typeof all[theme.id][field] === 'string' ? all[theme.id][field].trim() : '';
  if(custom) return homeThemeFormat(custom);
  return field === 'greeting' ? escapeHtml(theme.greeting) : theme[field];
}
function homeThemeDecorHtml(theme){
  if(!theme.decor || !theme.decor.length) return '';
  const tops = [10, 64, 22, 72, 12, 56];
  const n = theme.decor.length;
  return '<div class="ht-decor" aria-hidden="true">' + theme.decor.map((e,i)=>{
    const left = Math.round(((i + 0.5) / n) * 100);
    const size = 22 + (i % 3) * 10;
    return `<span style="left:${left}%; top:${tops[i % tops.length]}%; font-size:${size}px; animation-delay:${(i*0.7).toFixed(1)}s;">${e}</span>`;
  }).join('') + '</div>';
}
const DESIGN_FONT_SCALE_MAP = { small:0.92, medium:1, large:1.14 };
function clampNum(n, min, max){ return Math.min(max, Math.max(min, n)); }
function shadeHexColor(hex, percent){
  hex = (hex||'').replace('#','');
  if(hex.length === 3) hex = hex.split('').map(c=>c+c).join('');
  if(!/^[0-9a-fA-F]{6}$/.test(hex)) return '#177a8c';
  const num = parseInt(hex, 16);
  let r = (num >> 16) + Math.round(255 * percent);
  let g = ((num >> 8) & 0x00FF) + Math.round(255 * percent);
  let b = (num & 0x0000FF) + Math.round(255 * percent);
  r = clampNum(r, 0, 255); g = clampNum(g, 0, 255); b = clampNum(b, 0, 255);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
function designVal(key){ return (state.design && state.design[key] !== undefined) ? state.design[key] : DESIGN_DEFAULTS[key]; }
function applyDesignVars(design){
  const d = Object.assign({}, DESIGN_DEFAULTS, design||{});
  const root = document.documentElement.style;
  root.setProperty('--teal', d.color);
  root.setProperty('--teal-2', shadeHexColor(d.color, 0.12));
  root.setProperty('--teal-light', shadeHexColor(d.color, 0.85));
  root.setProperty('--content-width', clampNum(parseInt(d.width,10)||1180, 960, 1440) + 'px');
  document.body.style.zoom = DESIGN_FONT_SCALE_MAP[d.fontScale] || 1;
}
function modalEditDesign(){
  if(!isAdminSession()) return;
  const pvDraft = state.homeThemePreview || null;
  const d = Object.assign({}, DESIGN_DEFAULTS, state.design||{}, pvDraft ? pvDraft.other : {});
  if(pvDraft){ d.homeTheme = pvDraft.id; d.homeThemeTexts = pvDraft.texts; }
  const selTheme = HOME_THEMES.some(t=>t.id===d.homeTheme) ? d.homeTheme : 'official';
  openModal(`
    <h3>🎨 تصميم الموقع</h3>
    <p style="color:var(--muted); font-size:13.5px; margin-bottom:16px;">هذه الإعدادات تنطبق على كل زوار المنصة.</p>
    <form id="designEditForm">
      <div class="field">
        <label>اللون الأساسي للمنصة</label>
        <input type="color" name="color" value="${escapeHtml(d.color)}" style="width:100%; height:44px; padding:4px; border:1.5px solid var(--border); border-radius:10px; cursor:pointer;">
      </div>
      <div class="field">
        <label>عرض المحتوى (<span id="widthPreview">${d.width}</span>px)</label>
        <input type="range" name="width" min="960" max="1440" step="20" value="${d.width}" style="width:100%;" oninput="document.getElementById('widthPreview').textContent=this.value">
      </div>
      <div class="field">
        <label>حجم الخط الافتراضي</label>
        <select name="fontScale">
          <option value="small" ${d.fontScale==='small'?'selected':''}>صغير</option>
          <option value="medium" ${d.fontScale==='medium'?'selected':''}>متوسط</option>
          <option value="large" ${d.fontScale==='large'?'selected':''}>كبير</option>
        </select>
      </div>
      <div class="field">
        <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
          <input type="checkbox" name="libraryEnabled" ${d.libraryEnabled !== false ? 'checked' : ''} style="width:auto;">
          <span>إظهار مكتبة التمريض للطلاب والزوّار</span>
        </label>
        <p style="color:var(--muted); font-size:12.5px; margin-top:4px;">عند إلغاء التفعيل، تختفي المكتبة من الفوتر والصفحة الرئيسية ولا يقدر أي طالب أو زائر يدخلها، وتبقى متاحة للمشرف فقط لإدارتها.</p>
      </div>
      <div class="field">
        <label>🎭 ستايل الصفحة الرئيسية</label>
        <p style="color:var(--muted); font-size:12.5px; margin-bottom:10px;">اختر ستايل المناسبة لتفعيله على الصفحة الرئيسية، وارجع لـ"الرسمي" متى ما بدك لإلغائه. باقي صفحات الموقع ما بتتأثر.</p>
        <div class="ht-picker" id="htPicker">
          ${HOME_THEMES.map(t=>`
            <label class="ht-pick ${selTheme===t.id?'active':''}" data-theme="${t.id}">
              <input type="radio" name="homeTheme" value="${t.id}" ${selTheme===t.id?'checked':''}>
              <span class="ht-pick-swatch" style="background:linear-gradient(135deg, ${t.swatch[0]}, ${t.swatch[1]} 55%, ${t.swatch[2]});"><span>${t.emoji}</span></span>
              <span class="ht-pick-name">${t.name}${t.id==='official' ? ' <small>(الحالي)</small>' : ''}</span>
              <span class="ht-pick-desc">${t.desc}</span>
            </label>`).join('')}
        </div>
      </div>
      <div class="field" id="htTextsBox" style="display:${selTheme==='official'?'none':'block'};">
        <label>نصوص الستايل (اختياري — اتركها فاضية لاستخدام النص الجاهز)</label>
        <input type="text" id="htGreeting" placeholder="رسالة التهنئة (الشريط العلوي)" style="margin-bottom:8px;">
        <input type="text" id="htTitle" placeholder="العنوان الرئيسي" style="margin-bottom:8px;">
        <textarea id="htLead" rows="3" placeholder="الوصف تحت العنوان"></textarea>
        <p style="color:var(--muted); font-size:12.5px; margin-top:4px;">لتلوين كلمة بالعنوان حطها بين نجمتين، مثال: <b>رمضان *كريم*</b></p>
      </div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="button" class="btn small" id="previewThemeBtn">👁️ معاينة قبل الحفظ</button><button type="submit" class="btn teal solid small">حفظ</button></div>
    </form>`, true);
  /* منطق اختيار الستايل: نحتفظ بالنصوص المخصّصة لكل ستايل بنسخة مؤقتة لحين الحفظ */
  const htTexts = JSON.parse(JSON.stringify(d.homeThemeTexts || {}));
  let htCurrent = selTheme;
  const htG = document.getElementById('htGreeting'), htT = document.getElementById('htTitle'), htL = document.getElementById('htLead');
  const htStash = ()=>{
    if(htCurrent === 'official') return;
    const o = { greeting: htG.value.trim(), title: htT.value.trim(), lead: htL.value.trim() };
    if(o.greeting || o.title || o.lead) htTexts[htCurrent] = o; else delete htTexts[htCurrent];
  };
  const htLoad = ()=>{
    const o = htTexts[htCurrent] || {};
    htG.value = o.greeting || ''; htT.value = o.title || ''; htL.value = o.lead || '';
    const th = HOME_THEMES.find(t=>t.id===htCurrent);
    if(th && th.id !== 'official'){
      htG.placeholder = th.greeting;
      htT.placeholder = th.title.replace(/<\/?em>/g, '*');
      htL.placeholder = th.lead;
    }
    document.getElementById('htTextsBox').style.display = htCurrent === 'official' ? 'none' : 'block';
  };
  htLoad();
  document.querySelectorAll('#htPicker input[name="homeTheme"]').forEach(r=>{
    r.addEventListener('change', ()=>{
      htStash();
      htCurrent = r.value;
      document.querySelectorAll('#htPicker .ht-pick').forEach(el=> el.classList.toggle('active', el.dataset.theme === htCurrent));
      htLoad();
    });
  });
  document.getElementById('cancelModal').addEventListener('click', ()=>{
    if(state.homeThemePreview){ exitThemePreview(); } else closeModal();
  });
  document.getElementById('previewThemeBtn').addEventListener('click', ()=>{
    const fd = new FormData(document.getElementById('designEditForm'));
    htStash();
    state.homeThemePreview = {
      id: fd.get('homeTheme') || 'official',
      texts: JSON.parse(JSON.stringify(htTexts)),
      other: { color: fd.get('color'), width: parseInt(fd.get('width'),10) || 1180, fontScale: fd.get('fontScale') || 'medium', libraryEnabled: fd.get('libraryEnabled') === 'on' }
    };
    closeModal();
    navigate('home'); render();
    showThemePreviewBar();
    window.scrollTo({ top:0, behavior:'smooth' });
  });
  document.getElementById('designEditForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    htStash();
    state.design = Object.assign({}, state.design, {
      color: fd.get('color'), width: parseInt(fd.get('width'),10) || 1180, fontScale: fd.get('fontScale') || 'medium', libraryEnabled: fd.get('libraryEnabled') === 'on',
      homeTheme: fd.get('homeTheme') || 'official', homeThemeTexts: htTexts
    });
    await setData('design', state.design, true);
    applyDesignVars(state.design);
    state.homeThemePreview = null; removeThemePreviewBar();
    closeModal(); render();
  });
}
/* ---- شريط المعاينة العائم (مشرف فقط) ---- */
function removeThemePreviewBar(){ const b = document.getElementById('themePreviewBar'); if(b) b.remove(); }
function showThemePreviewBar(){
  removeThemePreviewBar();
  const pv = state.homeThemePreview; if(!pv) return;
  const th = HOME_THEMES.find(t=>t.id===pv.id);
  const bar = document.createElement('div');
  bar.id = 'themePreviewBar'; bar.className = 'theme-preview-bar'; bar.setAttribute('translate','no');
  bar.innerHTML = `<span class="tpb-label">👁️ معاينة: <b>${th ? th.emoji + ' ' + th.name : ''}</b> — لا يراها الزوار حتى تعتمدها</span>
    <button type="button" class="tpb-btn solid" id="tpbCommit">✅ اعتماد وحفظ</button>
    <button type="button" class="tpb-btn" id="tpbEdit">✏️ رجوع للتعديل</button>
    <button type="button" class="tpb-btn" id="tpbCancel">✖ إلغاء المعاينة</button>`;
  document.body.appendChild(bar);
  document.getElementById('tpbCommit').addEventListener('click', async ()=>{
    const pvNow = state.homeThemePreview; if(!pvNow) return;
    state.design = Object.assign({}, state.design, pvNow.other, { homeTheme: pvNow.id, homeThemeTexts: pvNow.texts });
    await setData('design', state.design, true);
    applyDesignVars(state.design);
    state.homeThemePreview = null; removeThemePreviewBar(); render();
  });
  document.getElementById('tpbEdit').addEventListener('click', ()=> modalEditDesign());
  document.getElementById('tpbCancel').addEventListener('click', exitThemePreview);
}
function exitThemePreview(){
  state.homeThemePreview = null; removeThemePreviewBar(); closeModal(); render();
}
/* الحقول التالية روابط (URL) وليست نصًا معروضًا، فتُحرَّر كحقل نص عادي بلا تلوين */
const CONTENT_URL_KEYS = new Set(['app_ios_url','app_android_url']);

/* يسمح فقط بعناصر <span style="color:..."> و<br>، ويحوّل أي وسم <font color> أو
   عناصر كتلة (div/p) من اللصق إلى نفس الصيغة الآمنة، ويتجاهل أي شيء آخر (بدون سكربتات
   أو وسوم غير متوقعة)، حفاظًا على أمان المحتوى المخزَّن. */
function sanitizeRichText(html){
  const isValidColor = c => /^(#[0-9a-fA-F]{3}$|#[0-9a-fA-F]{6}$|rgb\([\d\s,]+\)$)/.test((c||'').trim());
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  const out = document.createElement('div');
  function walk(srcNode, destNode){
    srcNode.childNodes.forEach(child=>{
      if(child.nodeType === Node.TEXT_NODE){ destNode.appendChild(document.createTextNode(child.nodeValue)); return; }
      if(child.nodeType !== Node.ELEMENT_NODE) return;
      const tag = child.tagName.toLowerCase();
      if(tag === 'br'){ destNode.appendChild(document.createElement('br')); return; }
      if(tag === 'span' && child.style && child.style.color && isValidColor(child.style.color)){
        const span = document.createElement('span'); span.style.color = child.style.color;
        walk(child, span); destNode.appendChild(span); return;
      }
      if(tag === 'font' && child.color && isValidColor(child.color)){
        const span = document.createElement('span'); span.style.color = child.color;
        walk(child, span); destNode.appendChild(span); return;
      }
      if(tag === 'div' || tag === 'p'){
        if(destNode.lastChild) destNode.appendChild(document.createElement('br'));
        walk(child, destNode); return;
      }
      walk(child, destNode); // وسم غير معروف: يُفكّ ويُبقى نصّه فقط
    });
  }
  walk(tmp, out);
  while(out.firstChild && out.firstChild.nodeName === 'BR') out.removeChild(out.firstChild);
  while(out.lastChild && out.lastChild.nodeName === 'BR') out.removeChild(out.lastChild);
  return out.innerHTML.trim();
}
function applyColorToRange(range, color){
  if(!range || range.collapsed) return;
  const span = document.createElement('span'); span.style.color = color;
  try{ range.surroundContents(span); }
  catch(e){ const content = range.extractContents(); span.appendChild(content); range.insertNode(span); }
}
function clearColorsInEditor(editorEl){
  editorEl.querySelectorAll('span[style*="color"], font[color]').forEach(el=>{
    const parent = el.parentNode;
    while(el.firstChild) parent.insertBefore(el.firstChild, el);
    parent.removeChild(el);
  });
}
function modalEditContent(key){
  const label = CONTENT_LABELS[key] || key;
  const current = cval(key);
  if(CONTENT_URL_KEYS.has(key)){
    openModal(`
      <h3>${ICONS.edit} تعديل: ${escapeHtml(label)}</h3>
      <form id="contentEditForm">
        <div class="field"><label>${escapeHtml(label)}</label><input type="text" name="val" required value="${escapeHtml(current)}"></div>
        <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ</button></div>
      </form>`);
    document.getElementById('cancelModal').addEventListener('click', closeModal);
    document.getElementById('contentEditForm').addEventListener('submit', async (e)=>{
      e.preventDefault();
      const fd = new FormData(e.target);
      state.content[key] = fd.get('val').trim();
      await setData('content', state.content, true);
      closeModal(); render();
    });
    return;
  }
  openModal(`
    <h3>${ICONS.edit} تعديل: ${escapeHtml(label)}</h3>
    <form id="contentEditForm">
      <div class="field">
        <label>${escapeHtml(label)}</label>
        <div class="rte-toolbar" style="border-radius:10px 10px 0 0; justify-content:flex-start;">
          <input type="color" id="contentColorPicker" title="لوّن الكلمات المحدَّدة" value="${escapeHtml(designVal('color'))}" style="width:32px;height:32px;padding:2px;border:1px solid var(--border);border-radius:8px;cursor:pointer;">
          <button type="button" class="rte-btn" id="clearColorsBtn" title="مسح كل الألوان من النص">⌫</button>
          <span style="font-size:11.5px; color:var(--muted); margin-inline-start:6px;">حدّد الكلمة بالماوس ثم اختر لونها</span>
        </div>
        <div class="rte-editor" id="contentEditorField" contenteditable="true">${current}</div>
      </div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ</button></div>
    </form>`);
  const editorEl = document.getElementById('contentEditorField');
  let savedRange = null;
  function captureRange(){
    const sel = window.getSelection();
    if(sel.rangeCount){
      const r = sel.getRangeAt(0);
      if(editorEl.contains(r.commonAncestorContainer) && !r.collapsed) savedRange = r.cloneRange();
    }
  }
  editorEl.addEventListener('mouseup', captureRange);
  editorEl.addEventListener('keyup', captureRange);
  document.getElementById('contentColorPicker').addEventListener('change', (e)=>{
    if(savedRange){ applyColorToRange(savedRange.cloneRange(), e.target.value); savedRange = null; }
  });
  document.getElementById('clearColorsBtn').addEventListener('click', ()=> clearColorsInEditor(editorEl));
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('contentEditForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    state.content[key] = sanitizeRichText(editorEl.innerHTML);
    await setData('content', state.content, true);
    closeModal(); render();
  });
}
function modalDownloadApp(){
  openModal(`
    <h3>📱 ${cval('app_title')}${editBtn('app_title')}</h3>
    <p style="color:var(--muted); margin-bottom:20px;">${cval('app_desc')}${editBtn('app_desc')}</p>
    <div class="modal-actions" style="justify-content:flex-start; flex-wrap:wrap;">
      <a href="${escapeHtml(cval('app_ios_url'))}" target="_blank" rel="noopener" class="btn teal solid small"> App Store</a>${editBtn('app_ios_url')}
      <a href="${escapeHtml(cval('app_android_url'))}" target="_blank" rel="noopener" class="btn solid small"> Google Play</a>${editBtn('app_android_url')}
    </div>
    <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إغلاق</button></div>
  `);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
}

/* =========================================================
   PAGE: HOME
   ========================================================= */
function pageHome(){
  const uniRows = UNIVERSITIES.map(u => `<div class="uni-row"><div class="uni-dot"></div><div><span class="uni-name">${u.name}</span><span class="uni-loc">${u.loc}</span></div></div>`).join('');
  const ht = getHomeTheme();   // null = التصميم الرسمي
  const heroTitleHtml = ht ? homeThemeText(ht,'title') : `${cval('hero_title')}${editBtn('hero_title')}`;
  const heroLeadHtml = ht ? homeThemeText(ht,'lead') : `${cval('hero_lead')}${editBtn('hero_lead')}`;
  const themeRibbon = (ht && !(ht.display && !isAdminSession())) ? `<div class="ht-ribbon-wrap"><div class="ht-ribbon">${ht.display ? '' : `<span>${homeThemeText(ht,'greeting')}</span>`}${isAdminSession() ? '<button type="button" class="ht-ribbon-btn" onclick="modalEditDesign()">⚙️ تغيير الستايل</button>' : ''}</div></div>` : '';
  return `
  <section class="hero${ht ? ' ht-'+ht.id : ''}">
    ${ht ? homeThemeDecorHtml(ht) : ''}
    ${themeRibbon}
    <div class="hero-inner">
      <div>
        <h1>${heroTitleHtml}</h1>
        ${ht && ht.display ? `<div class="ht-display"><i></i><span>${homeThemeText(ht,'greeting')}</span><i></i></div>` : ''}
        <p class="lead">${heroLeadHtml}</p>
        <div class="hero-actions">
          <a href="/courses" class="btn solid">تصفّح الدورات</a>
          <a href="/bank" class="btn" id="heroBankLink">بنك الأسئلة</a>
        </div>
      </div>
      <div class="hero-card"><h3>${cval('hero_card_title')}${editBtn('hero_card_title')}</h3>${uniRows}</div>
    </div>
  </section>
  <div class="stats-strip">
    <div class="stat"><b>${state.courses.length}+</b><span>كورس متاح</span></div>
    <div class="stat"><b>${approxQuestionsCount().toLocaleString('en')}+</b><span>سؤال في البنك</span></div>
    <div class="stat"><b>${cval('stat_partners_value')}${editBtn('stat_partners_value')}</b><span>${cval('stat_partners_label')}${editBtn('stat_partners_label')}</span></div>
  </div>
  <section class="section">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">${cval('why_eyebrow')}${editBtn('why_eyebrow')}</span>
        <h2>${cval('why_title')}${editBtn('why_title')}</h2>
        <p>${cval('why_desc')}${editBtn('why_desc')}</p>
      </div>
      <div class="grid-3">
        <div class="feature-card">
          <div class="feature-card-inner">
            <div class="feature-icon" style="background:#fdece1;"><svg viewBox="0 0 24 24" fill="none" stroke="#f2994a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 10v6"/></svg></div>
            <h3>${cval('feature1_title')}${editBtn('feature1_title')}</h3>
            <p>${cval('feature1_desc')}${editBtn('feature1_desc')}</p>
          </div>
        </div>
        <div class="feature-card">
          <div class="feature-card-inner">
            <div class="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="var(--teal-2)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></div>
            <h3>${cval('feature2_title')}${editBtn('feature2_title')}</h3>
            <p>${cval('feature2_desc')}${editBtn('feature2_desc')}</p>
          </div>
        </div>
        <div class="feature-card">
          <div class="feature-card-inner">
            <div class="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="var(--teal-2)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>
            <h3>${cval('feature3_title')}${editBtn('feature3_title')}</h3>
            <p>${cval('feature3_desc')}${editBtn('feature3_desc')}</p>
          </div>
        </div>
      </div>
      ${isLibraryAllowed() || isAdminSession() ? `
      <div class="library-promo-box">
        <div class="library-promo-info">
          <div class="library-promo-icon">${ICONS.book}</div>
          <div class="library-promo-text">
            <span class="eyebrow">لطلاب التمريض في جامعة مؤتة</span>
            <h2>${cval('library_promo_title')}${editBtn('library_promo_title')}</h2>
            <p>${cval('library_promo_desc')}${editBtn('library_promo_desc')}</p>
            ${isAdminSession() && !isLibraryAllowed() ? `<p style="color:var(--red,#d33); font-size:13px; font-weight:700; margin-top:6px;">⚠️ المكتبة مخفية حاليًا عن الطلاب</p>` : ''}
          </div>
        </div>
        <div class="library-promo-btn-wrap">
          <a href="/library" class="btn teal solid">${ICONS.book} تصفّح المكتبة</a>
        </div>
      </div>` : ''}
    </div>
  </section>
  <section class="app-download-section">
    <div class="app-download-box">
      <div class="app-download-info">
        <div class="app-download-icon">📱</div>
        <div class="app-download-text">
          <span class="eyebrow">متوفر لأجهزة الأندرويد فقط</span>
          <h2>${cval('app_title')}${editBtn('app_title')}</h2>
          <p>${cval('app_desc')}${editBtn('app_desc')}</p>
        </div>
      </div>
      <div class="app-download-btn-wrap">
        <a href="${escapeHtml(cval('app_android_url'))}" target="_blank" rel="noopener" class="btn solid app-download-btn">
          <svg viewBox="0 0 24 24"><path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-2.86-1.21-6.08-1.21-8.94 0L5.65 5.67c-.19-.29-.58-.38-.87-.2-.28.18-.37.54-.22.83L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52zM7 15.25c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25zm10 0c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z"/></svg>
          تحميل التطبيق للأندرويد
        </a>${editBtn('app_android_url')}
        <span class="app-download-note">لأجهزة الأندرويد فقط، غير متاح حاليًا على iOS</span>
      </div>
    </div>
  </section>
  ${stethDivider()}
  <section class="section" style="padding-top:40px;">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">${cval('cta_eyebrow')}${editBtn('cta_eyebrow')}</span>
        <h2>${cval('cta_title')}${editBtn('cta_title')}</h2>
        <p>${cval('cta_desc')}${editBtn('cta_desc')}</p>
      </div>
      <div style="text-align:center;"><a href="/login" class="btn teal solid">إنشاء حساب / تسجيل الدخول</a></div>
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: COURSES (list)
   ========================================================= */
function pageCourses(){
  const filters = ['الكل', ...UNIVERSITIES.map(u=>u.name), 'عام'];
  const majorFilters = ['الكل', ...MAJORS.map(m=>m.name)];
  const isAdmin = state.session && state.session.type === 'admin';
  let courses = state.courses;
  if(state.courseFilter !== 'الكل') courses = courses.filter(c => c.university === state.courseFilter);
  if(state.majorFilter !== 'الكل') courses = courses.filter(c => (c.major || 'التمريض') === state.majorFilter);
  const search = arNorm(state.courseSearch);
  if(search) courses = courses.filter(c => arNorm(c.title).includes(search) || arNorm(c.university).includes(search));

  const PAGE_SIZE = 10;
  const totalPages = Math.max(1, Math.ceil(courses.length / PAGE_SIZE));
  if(!state.coursePage || state.coursePage < 1) state.coursePage = 1;
  if(state.coursePage > totalPages) state.coursePage = totalPages;
  const currentPage = state.coursePage;
  const pageCourseList = courses.slice((currentPage-1)*PAGE_SIZE, currentPage*PAGE_SIZE);

  const uniOptions = filters.map(f => `<option value="${escapeHtml(f)}" ${state.courseFilter===f?'selected':''}>${escapeHtml(f)}</option>`).join('');
  const majorOptions = majorFilters.map(f => `<option value="${escapeHtml(f)}" ${state.majorFilter===f?'selected':''}>${escapeHtml(f)}</option>`).join('');

  const cards = pageCourseList.map(c => {
    const lectureCount = courseLectureCount(c.id, isAdmin);
    return `
    <div class="course-card">
      <div class="course-top"></div>
      <div class="course-body">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:8px;">
          <div class="course-emblem">${majorEmblem(c.major || 'التمريض')}</div>
          ${priceBadgeHtml(c, isAdmin)}
        </div>
        <div class="course-uni">${escapeHtml(c.university)}</div>
        <h3 class="i18n-skip">${escapeHtml(c.title)}</h3>
        <p class="i18n-skip">${escapeHtml(c.description || '')}</p>
        <div class="course-stats-row">
          <span class="course-stat-chip">⏱ ${c.hours} ساعات</span>
          <span class="course-stat-chip">🎬 ${lectureCount} محاضرة</span>
        </div>
        <div class="course-actions">
          <a href="/course/${c.id}" class="btn teal small">الانتقال للدورة</a>
          ${courseSubscribeActionHtml(c, isAdmin)}
          ${isAdmin ? `<button class="btn edit small" data-edit-course="${c.id}">${ICONS.edit} تعديل</button>` : ''}
          ${isAdmin ? `<button class="btn danger small" data-del-course="${c.id}">${ICONS.trash} حذف</button>` : ''}
        </div>
      </div>
    </div>`;
  }).join('');

  const paginationHtml = courses.length ? `
    <div class="course-pagination">
      <button type="button" class="btn small" id="coursePagePrev" ${currentPage<=1?'disabled':''}>السابق</button>
      <span class="course-pagination-info">القسم ${currentPage} من ${totalPages}</span>
      ${currentPage < totalPages
        ? `<button type="button" class="btn teal solid small" id="coursePageNext">الانتقال للقسم التالي ${ICONS.play}</button>`
        : `<button type="button" class="btn small" id="coursePageNext" disabled>الانتقال للقسم التالي</button>`}
    </div>
  ` : '';

  const activeUni = state.courseFilter !== 'الكل' ? state.courseFilter : '';
  const activeMajor = state.majorFilter !== 'الكل' ? state.majorFilter : '';
  /* سطر سياقي يظهر بس لما يكون في فلتر جامعة/تخصص فعّال: مفيد للزائر (بيأكد له
     شو عم يتصفح) وبنفس الوقت بيحتوي عبارات بحث طويلة (long-tail) بمنافسة أقل
     زي "دورات تمريض جامعة مؤتة" بدل الاكتفاء بعبارة عامة "دورات". */
  const coverageLine = (activeUni || activeMajor)
    ? `<p class="courses-coverage-line">تغطية شاملة لدورات ${[activeMajor, activeUni].filter(Boolean).join(' في ')} على منصة MEDORA: محاضرات، ملخصات، وبنك أسئلة سنوات سابقة.</p>`
    : '';

  return `
  <section class="section">
    <div class="container">
      <div class="courses-hero">
        <div class="courses-hero-inner">
          <h2>الدورات التعليمية</h2>
          <p>تصفّح الدورات المتاحة، فلتر حسب تخصصك وجامعتك، أو ابحث مباشرة</p>
          <div class="courses-search">
            <span class="search-icon">🔍</span>
            <input type="text" id="courseSearchInput" placeholder="ابحث عن مادة أو جامعة..." value="${escapeHtml(state.courseSearch||'')}">
          </div>
        </div>
      </div>
      ${coverageLine}
      ${isAdmin ? `<div class="toolbar" style="justify-content:flex-end;"><button class="btn teal solid" id="addCourseBtn">${ICONS.plus} إضافة كورس جديد</button></div>` : ''}
      <div class="filter-dropdown-bar">
        <div class="filter-dropdown">
          <label>الجامعة</label>
          <select id="uniFilterSelect">${uniOptions}</select>
        </div>
        <div class="filter-dropdown">
          <label>التخصص</label>
          <select id="majorFilterSelect">${majorOptions}</select>
        </div>
      </div>
      ${courses.length ? `<div class="course-canvas" id="courseCanvas"><div class="course-grid">${cards}</div></div>${paginationHtml}` : `<div class="empty-state"><h3>لا توجد كورسات ضمن هذا التصنيف</h3><p>جرّب تصنيفًا آخر${isAdmin ? '، أو أضف كورسًا جديدًا.' : '.'}</p></div>`}
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: MY COURSES (enrolled courses for the logged-in student)
   ========================================================= */
/* =========================================================
   PAGE: STUDENT SPACE (hub shown after student login)
   ========================================================= */
function injectSpaceStyles(){
  injectAboutStyles();
  if(document.getElementById('spaceStyles')) return;
  const el = document.createElement('style');
  el.id = 'spaceStyles';
  el.textContent = `
    .sp-head{ display:flex; align-items:center; flex-wrap:wrap; gap:16px; background:var(--ab-bg); border-radius:28px; padding:24px; }
    .sp-avatar{ flex:none; width:68px; height:68px; border-radius:22px; object-fit:cover; background:var(--ab-ac); color:#fff; display:flex; align-items:center; justify-content:center; font-size:30px; }
    .sp-who{ flex:1; min-width:170px; }
    .ab .sp-who h1{ font-size:clamp(20px,4.5vw,30px); line-height:1.5; }
    .sp-who p{ font-size:13.5px; opacity:.8; }
    .sp-settings{ display:inline-flex; align-items:center; gap:6px; padding:10px 16px; border-radius:99px; background:var(--ab-card); border:1.5px solid var(--ab-line); color:var(--ab-ink); font-weight:700; font-size:13px; text-decoration:none; }
    .sp-settings svg{ width:16px; height:16px; }
    .sp-tiles{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
    @media (min-width:760px){ .sp-tiles{ grid-template-columns:repeat(4,minmax(0,1fr)); } }
    .sp-tile{ display:flex; flex-direction:column; gap:6px; padding:18px; background:var(--ab-card); border:1.5px solid var(--ab-line); border-radius:24px; text-decoration:none; color:var(--ab-txt); transition:.15s; }
    .sp-tile:hover{ border-color:var(--ab-ac); transform:translateY(-2px); }
    .sp-ic{ width:46px; height:46px; border-radius:16px; background:var(--ab-bg); color:var(--ab-ac); display:flex; align-items:center; justify-content:center; font-size:22px; margin-bottom:6px; }
    .sp-ic svg{ width:22px; height:22px; }
    .sp-tile b{ color:var(--ab-ink); font-size:16px; }
    .sp-tile small{ font-size:12px; line-height:1.7; opacity:.75; }
    .sp-tile.main{ background:#14606f; border-color:#14606f; color:#fff; }
    .sp-tile.main b{ color:#fff; }
    .sp-row{ display:flex; align-items:center; flex-wrap:wrap; gap:14px; }
    .sp-row > div:first-child{ flex:1; min-width:220px; }
    .sp-row p{ font-size:13px; opacity:.8; }
    .ab .sp-row h3,.ab .sp-coupon h3{ font-size:17px; margin-bottom:4px; }
    .sp-coupon p{ font-size:13px; opacity:.8; margin-bottom:14px; }
    .sp-coupon form{ display:flex; flex-wrap:wrap; gap:10px; }
    .sp-coupon input{ flex:1; min-width:190px; direction:ltr; font-family:monospace; letter-spacing:1px; text-transform:uppercase; padding:13px 16px; border-radius:99px; border:1.5px solid var(--ab-line); background:var(--ab-bg); color:var(--ab-txt); }
    .sp-coupon button{ cursor:pointer; font-family:inherit; }
    :is(.sp-tile,.sp-settings,.sp-coupon input):focus-visible{ outline:3px solid var(--ab-ac); outline-offset:2px; }
  `;
  document.head.appendChild(el);
}

function pageStudentSpace(){
  if(!state.session || state.session.type !== 'student'){
    return `<section class="section"><div class="container"><div class="empty-state"><h3>سجّل الدخول أولًا</h3><p>مساحة الطالب متاحة فقط للطلاب المسجّلين. <a href="/login" style="color:var(--teal); font-weight:800;">تسجيل الدخول</a></p></div></div></section>`;
  }
  injectSpaceStyles();
  const uni = state.session.university || '—';
  const major = state.session.major || '—';
  const myEnrollments = state.enrollments.filter(e=>e.phone===state.session.phone);
  const myCourseCount = new Set(myEnrollments.map(e=>e.courseId)).size;
  const tile = (href, icon, title, desc, extra='') => `<a href="${href}" class="sp-tile${extra}"><span class="sp-ic" aria-hidden="true">${icon}</span><b>${title}</b><small>${desc}</small></a>`;

  return `
  <section class="section">
    <div class="container ab">
      <div class="sp-head">
        ${state.session.avatar
          ? `<img class="sp-avatar" src="${state.session.avatar}" alt="الصورة الشخصية">`
          : `<div class="sp-avatar">${majorEmblem(major)}</div>`}
        <div class="sp-who">
          <h1>أهلًا، ${escapeHtml(state.session.name)}</h1>
          <p>${escapeHtml(uni)} — ${escapeHtml(major)}</p>
        </div>
        <a href="/student-settings" class="sp-settings">${ICONS.gear} الإعدادات</a>
      </div>

      <div class="sp-tiles">
        ${tile('/my-courses', '📘', 'دوراتي', `${myCourseCount} دورة مفعّلة`, ' main')}
        ${tile('/bank', '❓', 'بنك الأسئلة', 'اختبر نفسك حسب دوراتك')}
        ${tile('/my-summaries', ICONS.note, 'ملخصاتي', 'ملخصاتك الخاصة محفوظة بحسابك')}
        ${tile('/student-stats', '📊', 'إحصائياتي', 'تقدّمك ودقّتك ونتائجك')}
      </div>

      ${isRecallEnabled() ? `<div class="ab-box sp-row">
        <div><h3>متذكر سؤال من الامتحان؟</h3><p>شاركنا اللي بتذكره، وعن كل سؤال بنعتمده بتنزل نقطة على حسابك.</p></div>
        <a class="ab-btn main" href="/recall">شارك سؤال</a>
        <a class="ab-btn" href="/my-recall">مساهماتي ونقاطي</a>
      </div>` : ''}

      <div class="ab-box sp-coupon">
        <h3>عندك كود كوبون؟</h3>
        <p>أدخل الكود للحصول على فتح مجاني أو خصم على إحدى المواد، أو لفتح مواد داخل بنك الأسئلة.</p>
        <form id="couponRedeemForm">
          <input type="text" name="couponCode" required placeholder="مثال: ABC12345" aria-label="كود الكوبون">
          <button type="submit" class="ab-btn main">تفعيل الكوبون</button>
        </form>
        <div id="couponRedeemMsg" style="margin-top:12px;"></div>
      </div>
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: STUDENT SETTINGS (edit profile photo)
   ========================================================= */
function pageStudentSettings(){
  if(!state.session || state.session.type !== 'student'){
    return `<section class="section"><div class="container"><div class="empty-state"><h3>سجّل الدخول أولًا</h3><p>الإعدادات متاحة فقط للطلاب المسجّلين. <a href="/login" style="color:var(--teal); font-weight:800;">تسجيل الدخول</a></p></div></div></section>`;
  }
  const avatar = state.session.avatar || '';
  const uni = state.session.university || '—';
  const major = state.session.major || '—';
  const myEnrollments = state.enrollments.filter(e=>e.phone===state.session.phone);
  const myCourseTitles = [...new Set(myEnrollments.map(e=>e.courseId))]
    .map(id => state.courses.find(c=>c.id===id)?.title).filter(Boolean);
  const statusText = myCourseTitles.length
    ? `مفعّل — مشترك بمادة ${myCourseTitles.join('، ')}`
    : 'مفعّل — غير مشترك بأي مادة بعد';
  return `
  <section class="section">
    <div class="auth-wrap">
      <div class="card-panel">
        <h2>${ICONS.gear} إعدادات الحساب</h2>
        <p class="sub">تحكّم بصورتك وبياناتك وطريقة عرض المنصة</p>
        <div id="settingsMsg"></div>

        <h3 class="settings-section-title">الصورة الشخصية</h3>
        <div class="avatar-upload-wrap">
          <div class="avatar-preview" id="avatarPreview">${avatar ? `<img src="${avatar}" alt="الصورة الشخصية" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">` : majorEmblem(state.session.major)}</div>
          <div class="avatar-actions">
            <input type="file" id="avatarInput" accept="image/*" style="display:none;">
            <button type="button" class="btn teal small" id="chooseAvatarBtn">${ICONS.camera} ${avatar ? 'تغيير الصورة' : 'إضافة صورة شخصية'}</button>
            ${avatar ? `<button type="button" class="btn danger small" id="removeAvatarBtn">${ICONS.trash} إزالة الصورة</button>` : ''}
            <p class="hint">يفضّل صورة مربعة، الحجم الأقصى 2MB (JPG أو PNG)</p>
          </div>
        </div>

        <hr class="settings-divider">
        <h3 class="settings-section-title">بيانات الطالب</h3>
        <div class="field"><label>الاسم الكامل</label><input type="text" value="${escapeHtml(state.session.name)}" disabled></div>
        <div class="field"><label>الجامعة</label><input type="text" value="${escapeHtml(uni)}" disabled></div>
        <div class="field"><label>التخصص</label><input type="text" value="${escapeHtml(major)}" disabled></div>

        <hr class="settings-divider">
        <h3 class="settings-section-title">إعدادات العرض</h3>
        <div class="field">
          <label>اللغة</label>
          <select id="languageSelect">
            <option value="ar">العربية</option>
            <option value="en">English</option>
          </select>
        </div>
        <div class="field">
          <label>حجم الخط</label>
          <select id="fontSizeSelect">
            <option value="small">صغير</option>
            <option value="medium">متوسط</option>
            <option value="large">كبير</option>
          </select>
        </div>

        <hr class="settings-divider">
        <h3 class="settings-section-title">بيانات الحساب</h3>
        <div class="field">
          <label>حالة الحساب</label>
          <input type="text" value="${escapeHtml(statusText)}" disabled>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
          <button type="button" class="btn teal small" id="resetPasswordBtn">${ICONS.lock} إعادة تعيين كلمة المرور</button>
          <button type="button" class="btn danger small" id="deleteAccountBtn">${ICONS.trash} حذف الحساب</button>
        </div>

        <hr class="settings-divider">
        <button type="button" class="btn teal solid" id="saveSettingsBtn" style="width:100%; justify-content:center;">حفظ التعديلات</button>
      </div>
    </div>
  </section>`;
}

/* صفحة "موادي" لحساب المدرّس: تعرض فقط المواد التي هو مدرّسها (teacherId مطابق)،
   وكل بطاقة مادة تفتح على صفحة تفاصيل الكورس حيث يملك صلاحيات كاملة للتحكم بها
   (إضافة/تعديل/حذف محاضرات) ويشاهد جميع المحاضرات كأنه مشترك بالمادة كاملة. */
function pageMyTeachCourses(){
  if(!isTeacherSession()){
    return `<section class="section"><div class="container"><div class="empty-state"><h3>سجّل الدخول أولًا</h3><p>هذه الصفحة مخصصة لحسابات المدرّسين. <a href="/login" style="color:var(--teal); font-weight:800;">تسجيل الدخول</a></p></div></div></section>`;
  }
  const myCourses = state.courses.filter(c=>courseHasTeacher(c, state.session.teacherId));
  const rows = myCourses.map(c => {
    const lectureCount = courseLectureCount(c.id, true);
    const studentCount = enrollmentsFor(c.id).length;
    return `
    <a href="/course/${c.id}" class="my-course-row">
      <div class="course-emblem">${majorEmblem(c.major || 'التمريض')}</div>
      <div class="my-course-info">
        <div class="my-course-row-top">
          <h3>${escapeHtml(c.title)}</h3>
          <span class="chip" style="cursor:default; padding:4px 10px; font-size:12px;">${escapeHtml(c.major || 'التمريض')}</span>
        </div>
        <div class="course-uni">${escapeHtml(c.university)}</div>
        <div class="course-stats-row" style="margin-bottom:0;">
          <span class="course-stat-chip">⏱ ${c.hours} ساعات</span>
          <span class="course-stat-chip">🎬 ${lectureCount} محاضرة</span>
          <span class="course-stat-chip">🎓 ${studentCount} طالب مشترك</span>
        </div>
      </div>
      <div class="my-course-actions">
        <span class="btn teal small">${ICONS.edit} إدارة المادة</span>
      </div>
    </a>`;
  }).join('');

  return `
  <section class="section">
    <div class="container">
      <div class="toolbar"><h2>👨‍🏫 موادي</h2></div>
      ${myCourses.length ? `<div class="my-course-list">${rows}</div>` : `<div class="empty-state"><h3>لا يوجد كورس مرتبط بحسابك بعد</h3><p>تواصل مع إدارة المنصة لربط حسابك بالمادة التي تدرّسها.</p></div>`}
    </div>
  </section>
  `;
}

function pageMyCourses(){
  if(isTeacherSession()) return pageMyTeachCourses();
  if(!state.session || state.session.type !== 'student'){
    return `<section class="section"><div class="container"><div class="empty-state"><h3>سجّل الدخول أولًا</h3><p>هذه الصفحة مخصصة للطلاب لعرض الدورات المفعّلة لديهم. <a href="/login" style="color:var(--teal); font-weight:800;">تسجيل الدخول</a></p></div></div></section>`;
  }
  const myEnrollments = state.enrollments.filter(e=>e.phone===state.session.phone);
  const myCourseIds = myEnrollments.map(e=>e.courseId);
  const courses = state.courses.filter(c=>myCourseIds.includes(c.id));
  const rows = courses.map(c => {
    const lectureCount = courseLectureCount(c.id, false);
    const myEntries = myEnrollments.filter(e=>e.courseId===c.id);
    const sectionsLabel = myEntries.some(e=>!e.section) ? 'الكورس بالكامل' : myEntries.map(e=>SECTION_LABELS[e.section]).join(' + ');
    const { watched, total, pct } = courseProgress(c.id);
    return `
    <a href="/course/${c.id}" class="my-course-row">
      <div class="course-emblem">${majorEmblem(c.major || 'التمريض')}</div>
      <div class="my-course-info">
        <div class="my-course-row-top">
          <h3>${escapeHtml(c.title)}</h3>
          <span class="chip" style="cursor:default; padding:4px 10px; font-size:12px;">${escapeHtml(c.major || 'التمريض')}</span>
        </div>
        <div class="course-uni">${escapeHtml(c.university)}</div>
        <div class="course-stats-row" style="margin-bottom:0;">
          <span class="course-stat-chip">⏱ ${c.hours} ساعات</span>
          <span class="course-stat-chip">🎬 ${lectureCount} محاضرة</span>
          <span class="course-stat-chip">✅ ${escapeHtml(sectionsLabel)}</span>
        </div>
      </div>
      <div class="my-course-progress">
        <div class="my-course-progress-head"><span>مستوى التقدم</span><b>${pct}%</b></div>
        <div class="my-course-progress-track"><div class="my-course-progress-fill" style="width:${pct}%;"></div></div>
        <span class="my-course-progress-sub">${total ? `${watched} من ${total} محاضرة تمت مشاهدتها` : 'لا توجد محاضرات بعد'}</span>
      </div>
      <div class="my-course-actions">
        <span class="btn teal small">عرض المحاضرات</span>
      </div>
    </a>`;
  }).join('');

  return `
  <section class="section">
    <div class="container">
      <div style="margin-bottom:18px;"><a href="/student-space" class="btn small">→ العودة إلى مساحة الطالب</a></div>
      <div class="toolbar"><h2>دوراتي</h2></div>
      ${courses.length ? `<div class="my-course-list">${rows}</div>` : `<div class="empty-state"><h3>لا توجد كورسات مفعّلة بعد</h3><p>تواصل مع الإدارة لتفعيل الدورات التي تحتاجها.</p></div>`}
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: MY SUMMARIES (بطاقات ملخصات يضيفها الطالب بنفسه وتُحفظ في حسابه)
   ========================================================= */
function pageMySummaries(){
  if(!state.session || state.session.type !== 'student'){
    return `<section class="section"><div class="container"><div class="empty-state"><h3>سجّل الدخول أولًا</h3><p>هذه الصفحة مخصصة للطلاب لإضافة ملخصاتهم الخاصة. <a href="/login" style="color:var(--teal); font-weight:800;">تسجيل الدخول</a></p></div></div></section>`;
  }
  const phone = state.session.phone;
  const mySummaries = state.summaries.filter(s=>s.phone===phone).sort((a,b)=> (b.createdAt||0) - (a.createdAt||0));
  const cards = mySummaries.map(s => `
    <div class="summary-card">
      <div class="summary-card-head">
        <h4><img class="summary-brand-mark" src="${MEDORA_LOGO_SM}" alt="MEDORA">${s.aiGenerated ? `<span class="ai-summary-badge" style="margin-inline-end:6px; vertical-align:middle;">${ICONS.magic} AI</span>` : ''}${escapeHtml(s.title)}</h4>
        <div class="summary-card-actions">
          <button type="button" class="content-edit-btn" data-pdf-summary="${s.id}" title="Download PDF">${ICONS.download}</button>
          <button type="button" class="content-edit-btn" data-edit-summary="${s.id}" title="تعديل">${ICONS.edit}</button>
          <button type="button" class="content-edit-btn" data-del-summary="${s.id}" title="حذف" style="border-color:var(--danger); background:transparent; color:var(--danger);">${ICONS.trash}</button>
        </div>
      </div>
      <div class="summary-card-body">${s.content}</div>
      <div class="summary-card-foot"><img src="${MEDORA_LOGO_SM}" alt=""> MEDORA</div>
    </div>
  `).join('');

  return `
  <section class="section">
    <div class="container">
      <div class="toolbar">
        <h2>${ICONS.note} ملخصاتي</h2>
        <div class="toolbar-actions">
          <a href="/ai-summary" class="btn small" style="background:linear-gradient(135deg, var(--teal), var(--navy)); color:#fff; border-color:transparent;">${ICONS.magic} تلخيص محاضرة بالذكاء الاصطناعي</a>
          <button type="button" class="btn teal solid small" id="addSummaryBtn">${ICONS.plus} إضافة ملخص</button>
        </div>
      </div>
      ${mySummaries.length ? `<div class="summary-grid">${cards}</div>` : `<div class="empty-state"><h3>لا توجد ملخصات بعد</h3><p>ابدأ بإضافة أول ملخص خاص بك ليبقى محفوظًا في حسابك.</p></div>`}
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: تلخيص محاضرة بالذكاء الاصطناعي (High-Yield)
   الطالب يختار المادة (ومحاضرة اختياريًا) ويرفع ملف المحاضرة (PDF/صورة).
   نجمع تلقائيًا أسئلة الامتحانات السابقة (nature:'past') من بنك الأسئلة
   الخاصة بنفس المادة/المحاضرة، ونرسلها مع الملف لطلب Anthropic API
   (عبر Supabase Edge Function آمنة تحمل مفتاح الـ API) لإنتاج ملخص
   High-Yield يركّز على النقاط الأكثر تكرارًا في الامتحانات.
   ========================================================= */
function pageAiSummary(){
  if(!state.session || state.session.type !== 'student'){
    return `<section class="section"><div class="container"><div class="empty-state"><h3>سجّل الدخول أولًا</h3><p>هذه الميزة متاحة فقط للطلاب المسجّلين. <a href="/login" style="color:var(--teal); font-weight:800;">تسجيل الدخول</a></p></div></div></section>`;
  }
  const myEnrollments = state.enrollments.filter(e=>e.phone===state.session.phone);
  const myCourseIds = [...new Set(myEnrollments.map(e=>e.courseId))];
  const myCourses = state.courses.filter(c=>myCourseIds.includes(c.id));
  const courseOptions = myCourses.map(c=>`<option value="${c.id}">${escapeHtml(c.title)}</option>`).join('');

  return `
  <section class="section">
    <div class="container" style="max-width:760px;">
      <div class="toolbar">
        <h2><span class="ai-summary-badge">${ICONS.magic} AI</span> تلخيص محاضرة Highyield</h2>
      </div>
      <div class="card-panel" style="padding:26px;">
        <p class="sub" style="margin-bottom:18px;">ارفع ملف المحاضرة (PDF أو صورة للشرائح)، اختر المادة والمحاضرة، وسنحلل تلقائيًا أسئلة الامتحانات السابقة الخاصة بها من بنك الأسئلة لنبني لك ملخصًا مركّزًا يبرز أكثر النقاط تكرارًا.</p>

        ${!myCourses.length ? `<div class="empty-state"><h3>لا توجد مواد مفعّلة بعد</h3><p>يجب أن تكون مشتركًا في مادة واحدة على الأقل لاستخدام هذه الميزة.</p></div>` : `
        <form id="aiSummaryForm">
          <div class="field">
            <label>المادة</label>
            <select name="courseId" id="aiCourseSelect" required>
              <option value="" disabled selected>اختر المادة</option>
              ${courseOptions}
            </select>
          </div>
          <div class="field">
            <label>المحاضرة (اختياري — اتركها فارغة لملخص عام على مستوى المادة)</label>
            <select name="lectureId" id="aiLectureSelect">
              <option value="">بدون تحديد (عام)</option>
            </select>
          </div>
          <div id="aiBankHint" class="ai-bank-hint" style="display:none;"></div>

          <div class="field" style="margin-top:16px;">
            <label>ملف المحاضرة (PDF أو صورة)</label>
            <div class="ai-upload-box" id="aiUploadBox">
              <div class="ai-upload-icon">📎</div>
              <div><b>اضغط لرفع ملف المحاضرة</b></div>
              <div class="hint" style="margin-top:4px;">PDF أو صورة (JPG/PNG) — بحد أقصى تقريبي 20MB</div>
              <div class="ai-upload-filename" id="aiUploadFilename"></div>
            </div>
            <input type="file" id="aiFileInput" accept=".pdf,image/*" style="display:none;">
          </div>

          <div id="aiSummaryMsg"></div>
          <div class="modal-actions" style="justify-content:flex-start;">
            <button type="submit" class="btn teal solid" id="aiGenerateBtn">${ICONS.magic} توليد الملخص</button>
          </div>
        </form>

        <div id="aiLoadingBox" class="ai-loading-box" style="display:none;">
          <div class="ai-spinner"></div>
          <div><b>جارٍ تحليل الملف وبنك الأسئلة...</b></div>
          <p style="font-size:13px;">قد يستغرق هذا حتى دقيقة حسب حجم الملف</p>
        </div>

        <div id="aiResultBox" class="ai-result-box" style="display:none;">
          <h3 style="font-size:16px; margin-bottom:12px;">✅ راجع الملخص وعدّله ثم احفظه</h3>
          <form id="aiSaveForm">
            <div class="field"><label>عنوان الملخص</label><input type="text" name="title" id="aiResultTitle" required maxlength="80"></div>
            <div class="field"><label>محتوى الملخص</label>${rteToolbarHtml('aiResultEditor')}<div class="rte-editor" id="aiResultEditor" contenteditable="true"></div></div>
            <div id="aiSaveMsg"></div>
            <div class="modal-actions" style="justify-content:flex-start;">
              <button type="submit" class="btn teal solid">حفظ في ملخصاتي</button>
              <button type="button" class="btn" id="aiDownloadPdfBtn">${ICONS.download} Download PDF</button>
            </div>
          </form>
        </div>
        `}
      </div>
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: COURSE DETAIL (lectures)
   ========================================================= */
function pageCourseDetail(courseId){
  const course = state.courses.find(c=>c.id===courseId);
  const isAdmin = state.session && state.session.type === 'admin';
  const isOwnerTeacher = isCourseOwnerTeacher(course);
  const canManageLectures = isAdmin || isOwnerTeacher;
  if(!course){
    return `<section class="section"><div class="container"><div class="empty-state"><h3>الكورس غير موجود</h3><p>ربما تم حذفه. <a href="/courses" style="color:var(--teal); font-weight:800;">عودة إلى الدورات</a></p></div></div></section>`;
  }
  const lectures = state.lectures.filter(l=>l.courseId===courseId && (canManageLectures || !l.hidden));
  /* الأدمن يشوف الأقسام المفعّلة لهذه المادة تحديدًا (بعض المواد فيها ميد وفاينال بس مثلًا)،
     والطالب يشوف الأقسام اللي فيها محاضرات فعليًا، وكمان الأقسام المجانية حتى لو فاضية
     (عشان يقدر يشترك فيها مسبقًا وتنفتح له المحاضرات أول ما تنزل) */
  const courseSecs = courseSections(courseId);
  const sectionsToShow = canManageLectures ? courseSecs : courseSecs.filter(s => lectures.some(l=>l.section===s) || !!course.pricing[s]);

  function lectureRowHtml(l, i, unlocked, lockMsg){
    const videos = l.videos || [];
    const files = l.files || [];
    const videoRowsHtml = videos.map((v,idx)=>{
      const label = v.label ? escapeHtml(v.label) : ('مشاهدة الفيديو' + (videos.length>1 ? ' '+(idx+1) : ''));
      if(v.bunnyGuid){
        // فيديو مرفوع على Bunny: يحتاج توكن مشاهدة، فبيفتح جوا الصفحة بدل رابط مباشر
        const libMatch = v.url.match(/\/embed\/(\d+)\//);
        const libraryId = libMatch ? libMatch[1] : '';
        return `
          <button type="button" class="lecture-action-btn watch watch-secure"
            data-library-id="${escapeHtml(libraryId)}" data-video-guid="${escapeHtml(v.bunnyGuid)}" data-embed-url="${escapeHtml(v.url)}">
            <span class="action-icon">${ICONS.play}</span>
            <span><span class="label-main">${label}</span><span class="label-sub">تشغيل الفيديو</span></span>
          </button>
          <div class="video-player-slot" data-player-for="${escapeHtml(v.bunnyGuid)}"></div>`;
      }
      // رابط فيديو خارجي (مش Bunny): يفتح بنافذة جديدة زي ما كان
      return `
        <a class="lecture-action-btn watch" href="${escapeHtml(v.url)}" target="_blank" rel="noopener">
          <span class="action-icon">${ICONS.play}</span>
          <span><span class="label-main">${label}</span><span class="label-sub">تشغيل الفيديو</span></span>
        </a>`;
    }).join('');
    const fileRowsHtml = files.map((f,idx)=>`
      <a class="lecture-action-btn download" href="${escapeHtml(f.url)}" target="_blank" rel="noopener">
        <span class="action-icon">${ICONS.download}</span>
        <span><span class="label-main">${f.label ? escapeHtml(f.label) : ('تحميل الملف' + (files.length>1 ? ' '+(idx+1) : ''))}</span><span class="label-sub">نسخة PDF</span></span>
      </a>`).join('');
    const hasMedia = videos.length || files.length;
    const isStudent = state.session && state.session.type === 'student';
    const watched = isStudent && isLectureWatched(l.id);
    return `
    <details data-keep-open="lec:${l.id}" class="lecture-row ${unlocked?'':'locked'} ${watched?'watched':''} ${l.hidden?'lecture-hidden':''}">
      <summary class="lecture-row-summary">
        <div class="lecture-num">${watched ? '✓' : (i+1)}</div>
        <div class="lecture-row-main">
          <h4>${escapeHtml(l.title)}</h4>
        </div>
        ${canManageLectures && l.hidden ? `<span class="lecture-tier-tag locked">مخفية عن الطلاب</span>` : ''}
        ${canManageLectures ? (()=>{
          const grp = lectures.filter(x=>x.section===l.section);
          const gi = grp.findIndex(x=>x.id===l.id);
          const btnStyle = 'border:1.5px solid var(--border); background:var(--card); color:var(--text); border-radius:8px; width:30px; height:30px; font-size:14px; line-height:1; cursor:pointer; padding:0;';
          return `<span class="lecture-reorder" style="display:inline-flex; gap:4px; margin-inline-start:8px;">
            <button type="button" title="تحريك لأعلى" data-move-lecture-up="${l.id}" style="${btnStyle} ${gi<=0?'opacity:.35; cursor:default;':''}" ${gi<=0?'disabled':''}>▲</button>
            <button type="button" title="تحريك لأسفل" data-move-lecture-down="${l.id}" style="${btnStyle} ${gi>=grp.length-1?'opacity:.35; cursor:default;':''}" ${gi>=grp.length-1?'disabled':''}>▼</button>
          </span>`;
        })() : ''}
        <span class="lecture-toggle-icon"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 10l5 5 5-5z" fill="currentColor"/></svg></span>
      </summary>
      <div class="lecture-row-content">
        ${l.description ? `<p style="font-size:13.5px; color:var(--muted); margin-bottom:12px;">${escapeHtml(l.description)}</p>` : ''}
        ${unlocked && isStudent ? `
        <label class="watch-toggle">
          <input type="checkbox" data-watch-toggle="${l.id}" ${watched ? 'checked' : ''}>
          <span>${watched ? 'تمت مشاهدتها ✓' : 'وسمّها كمشاهَدة بعد الانتهاء'}</span>
        </label>` : ''}
        ${unlocked ? `
        <div class="lecture-actions">
          ${hasMedia ? (videoRowsHtml + fileRowsHtml) : `<div class="lecture-lock-msg">${ICONS.play} لم تتم إضافة فيديو أو ملف لهذه المحاضرة بعد</div>`}
        </div>` : `
        <div class="lecture-lock-msg">${ICONS.lock} ${lockMsg}</div>`}
        ${canManageLectures ? `<div class="lecture-row-admin">
          <button class="btn ${l.hidden?'teal':''} small" data-toggle-lecture-hidden="${l.id}">${l.hidden ? '👁️ إظهار للطلاب' : 'إخفاء عن الطلاب'}</button>
          <button class="btn ${l.shareToken?'teal solid':''} small" data-share-lecture="${l.id}">🔗 ${l.shareToken ? 'رابط المحاضرة المجانية' : 'رابط مجاني للمشاركة'}</button>
          <button class="btn edit small" data-edit-lecture="${l.id}">${ICONS.edit} تعديل</button>
          <button class="btn danger small" data-del-lecture="${l.id}">${ICONS.trash} حذف المحاضرة</button>
        </div>` : ''}
      </div>
    </details>
  `;
  }

  const sectionGroupsHtml = sectionsToShow.map(section=>{
    const secLectures = lectures.filter(l=>l.section===section);
    const unlocked = sectionUnlocked(courseId, section);
    const isFree = !!course.pricing[section];

    let statusBadge, actionHtml = '';
    if(canManageLectures){
      statusBadge = `<span class="lecture-tier-tag ${isFree?'':'locked'}">${isFree ? '🆓 مجاني' : '💳 مدفوع'}</span>`;
    } else if(unlocked){
      statusBadge = `<span class="lecture-tier-tag">✅ مفعّل</span>`;
    } else if(isFree){
      statusBadge = `<span class="lecture-tier-tag">🆓 مجاني</span>`;
      actionHtml = state.session && state.session.type==='student'
        ? `<div class="lecture-lock-msg">${ICONS.lock} اشترك مجانًا لفتح محاضرات ${SECTION_LABELS[section]} <button class="btn teal solid small" data-self-enroll-section="${courseId}|${section}" style="margin-inline-start:8px;">${ICONS.plus} اشترك الآن</button></div>`
        : `<div class="lecture-lock-msg">${ICONS.lock} سجّل الدخول للاشتراك المجاني بهذا القسم — <a href="/login" style="color:var(--teal); font-weight:800;">تسجيل الدخول</a></div>`;
    } else {
      statusBadge = `<span class="lecture-tier-tag locked">💳 مدفوع</span>`;
      actionHtml = `<div class="lecture-lock-msg">${ICONS.lock} قسم ${SECTION_LABELS[section]} مدفوع، يتم التفعيل من قبل الإدارة</div>`;
    }

    const lockMsg = unlocked ? '' : (isFree ? `اشترك مجانًا بقسم ${SECTION_LABELS[section]} لفتح هذه المحاضرة` : 'قسم مدفوع');
    const rowsHtml = secLectures.length
      ? `${!canManageLectures && actionHtml ? actionHtml : ''}<div class="lecture-list">${secLectures.map((l,i)=>lectureRowHtml(l,i,unlocked,lockMsg)).join('')}</div>`
      : `${!canManageLectures && actionHtml ? actionHtml : ''}<div class="section-group-empty">${canManageLectures ? 'لا توجد محاضرات بهذا القسم بعد.' : 'سيتم إضافة محاضرات هذا القسم قريبًا.'}</div>`;

    return `
    <details data-keep-open="sec:${section}" class="section-group">
      <summary class="section-group-summary">
        <div class="section-num-badge">${SECTION_NUM[section]}</div>
        <div class="section-group-title">
          <div>
            <h3>${SECTION_LABELS[section]}</h3>
            <p>${secLectures.length} محاضرة</p>
          </div>
        </div>
        <div class="section-group-status">${statusBadge}</div>
        <span class="lecture-toggle-icon"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 10l5 5 5-5z" fill="currentColor"/></svg></span>
      </summary>
      <div class="section-group-content">${rowsHtml}</div>
    </details>`;
  }).join('');

  let sideAction = '';
  let sideStatus = '';
  if(isAdmin){
    sideStatus = priceBadgeHtml(course, true);
    sideAction = `
      <button class="btn edit small" id="editCourseBtn">${ICONS.edit} تعديل بيانات الكورس</button>
      <button class="btn teal solid small" id="enrollStudentBtn">${ICONS.plus} تفعيل للطلاب</button>
      <button class="btn small" id="exportEnrollBtn">📊 تحميل قائمة المسجلين (إكسيل)</button>
      <button class="btn small" id="importEnrollBtn">📥 استيراد / مزامنة من ملف إكسيل</button>
      <button class="btn danger small" id="resetDeviceBtn">${ICONS.lock} إعادة تعيين أجهزة الطالب</button>
    `;
  } else if(isOwnerTeacher){
    const teacherEnrolledCount = enrollmentsFor(courseId).length;
    sideStatus = `<span class="lecture-tier-tag">👨‍🏫 أنت مدرّس هذه المادة</span>`;
    sideAction = `
      <div class="hint" style="margin-top:2px;">عدد الطلاب المشتركين بهذه المادة: <b>${teacherEnrolledCount}</b></div>
      <button class="btn teal solid small" id="manageBankBtn">🛠 إدارة بنك أسئلة هذه المادة</button>
      <button class="btn small" id="sendCourseNotifBtn">📢 إرسال إشعار للمشتركين</button>
    `;
  } else if(courseFullyUnlocked(courseId)){
    sideStatus = `<span class="lecture-tier-tag">✅ الكورس مفعّل بالكامل لديك</span>`;
  } else if(courseUnlocked(courseId)){
    sideStatus = `<span class="lecture-tier-tag">✅ مفعّل جزئيًا — افتح الأقسام أدناه لمعرفة التفاصيل</span>`;
  } else {
    sideStatus = `<span class="lecture-tier-tag locked">🔒 غير مفعّل — الاشتراك يكون لكل قسم على حدة (فيرست/ميد/فاينال) من القائمة أدناه</span>`;
  }

  const enrollAdminBox = isAdmin ? `
    <div class="enroll-box">
      <h4>الطلاب المفعّلين حسب القسم</h4>
      ${courseSecs.map(section=>{
        const list = enrollmentsForSection(courseId, section);
        return `
        <p style="font-size:12.5px; font-weight:800; color:var(--navy-2); margin:10px 0 4px;">${SECTION_LABELS[section]} (${list.length})</p>
        ${list.length ? `<div class="enroll-list">${list.map(e=>`<span class="enroll-chip">🎓 ${(()=>{ const st = state.students.find(s=>s.phone===e.phone); const nt = state.enrollmentNotes[enrollmentNoteKey(courseId, e.phone)]; return (st && st.fullName ? '<b>'+escapeHtml(st.fullName)+'</b> ' : '') + '<span dir="ltr">'+escapeHtml(e.phone)+'</span>' + (nt ? ' <span style="color:var(--muted);">📝 '+escapeHtml(nt)+'</span>' : ''); })()}${!e.section ? ' (تفعيل كامل قديم)' : ''} <button data-unenroll="${escapeHtml(e.phone)}" data-unenroll-section="${section}" title="إلغاء التفعيل">✕</button></span>`).join('')}</div>` : `<p style="color:var(--muted); font-size:13px;">لا يوجد طلاب مفعّلين بعد.</p>`}
        `;
      }).join('')}
    </div>` : '';

  /* سجل الإشعارات المرسلة لمشتركي هذه المادة تحديدًا (المدرّس بس يشوف/يحذف إشعارات مادته) */
  const courseNotifBox = isOwnerTeacher ? (()=>{
    const sent = state.notifications.filter(n=>n.target==='course' && n.targetValue===courseId).sort((a,b)=>b.createdAt-a.createdAt);
    return `
    <div class="enroll-box">
      <h4>الإشعارات المرسلة لهذه المادة</h4>
      ${sent.length ? sent.map(n=>`
        <div class="message-card" style="margin-bottom:10px;">
          <div class="m-head">
            <b>${escapeHtml(n.title)}</b>
            <button class="btn danger small" data-del-course-notif="${escapeHtml(n.id)}">${ICONS.trash} حذف</button>
          </div>
          <p style="margin-top:4px; font-size:13.5px;">${escapeHtml(n.body)}</p>
          <p style="margin-top:6px; font-size:12px; color:var(--muted);">${new Date(n.createdAt).toLocaleString('ar-JO',{dateStyle:'medium',timeStyle:'short'})}</p>
        </div>`).join('') : `<p style="color:var(--muted); font-size:13px;">لم تُرسِل أي إشعار لطلاب هذه المادة بعد.</p>`}
    </div>`;
  })() : '';

  return `
  <section class="section">
    <div class="container">
      <div class="breadcrumb"><a href="/courses">الدورات</a> / <span class="i18n-skip">${escapeHtml(course.title)}</span></div>

      <div class="course-hero-banner">
        <div class="course-hero-banner-inner">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <div class="course-uni">${escapeHtml(course.university)}</div>
            <span class="chip" style="cursor:default; padding:4px 10px; font-size:12px;">${escapeHtml(course.major || 'التمريض')}</span>
          </div>
          <h1 class="i18n-skip">${escapeHtml(course.title)}</h1>
          <p class="i18n-skip">${escapeHtml(course.description)}</p>
          <p class="course-coverage-line i18n-skip">تغطية شاملة لمادة ${escapeHtml(course.title)} لطلاب ${escapeHtml(course.major || 'التمريض')} في ${escapeHtml(course.university)}: محاضرات، ملخصات، وأسئلة سنوات سابقة على منصة MEDORA.</p>
          <div class="course-detail-meta">
            <span>⏱ <b>${course.hours}</b> ساعات معتمدة</span>
            <span>🎬 <b>${lectures.length}</b> محاضرة</span>
          </div>
        </div>
      </div>

      <div class="course-detail-layout">
        <div class="course-detail-main">
          <div class="toolbar">
            <h2 style="font-size:22px;">محاضرات الكورس</h2>
            ${canManageLectures ? `<button class="btn teal solid" id="addLectureBtn">${ICONS.plus} إضافة محاضرة</button>` : ''}
          </div>
          ${sectionsToShow.length ? `<div class="section-group-list">${sectionGroupsHtml}</div>` : `<div class="empty-state"><h3>لا توجد محاضرات بعد</h3><p>${canManageLectures ? 'أضف أول محاضرة لهذا الكورس.' : 'سيتم إضافة المحاضرات قريبًا.'}</p></div>`}
        </div>

        <div class="course-detail-side">
          <div class="course-side-card">
            <h4>حالة الاشتراك</h4>
            <div style="display:flex; flex-direction:column; gap:12px; align-items:flex-start;">
              ${sideStatus}
              ${sideAction}
            </div>
            ${enrollAdminBox}
            ${courseNotifBox}
          </div>
          <div class="course-side-card">
            <h4>مواصفات الدورة</h4>
            <div class="course-spec-row"><span>⏱ الساعات المعتمدة</span><b>${course.hours}</b></div>
            <div class="course-spec-row"><span>🎬 عدد المحاضرات</span><b>${lectures.length}</b></div>
            <div class="course-spec-row"><span>🏫 الجامعة</span><b>${escapeHtml(course.university)}</b></div>
            <div class="course-spec-row"><span>📚 التخصص</span><b>${escapeHtml(course.major || 'التمريض')}</b></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: QUESTION BANK — admin management view
   ========================================================= */
function natureLabel(n){ return n === 'ref' ? 'أسئلة مراجع' : 'أسئلة سنوات سابقة'; }

/* ---------------- تصميم بنك الأسئلة: شارات دائرية ملوّنة للخيارات + صندوق تفسير بأيقونة ----------------
   نحقن CSS مرة وحدة عند تحميل التطبيق بدل الاعتماد على styles.css، حتى يبقى التصميم
   شغّال بغض النظر عن الملف الخارجي. يستخدم نفس متغيرات الألوان الموجودة بالموقع
   (--teal, --good, --danger, --border...) حتى ينسجم مع باقي الواجهة تلقائيًا. */
function injectBankQuestionStyles(){
  if(document.getElementById('bankQuestionStyles')) return;
  const style = document.createElement('style');
  style.id = 'bankQuestionStyles';
  style.textContent = `
    .quiz-q-text, .q-text{
      background: color-mix(in srgb, var(--teal) 6%, var(--card));
      border: 1px solid var(--teal-light);
      border-radius: 16px;
      padding: 16px 18px;
      font-weight: 700;
      font-size: 15.5px;
      line-height: 1.75;
      margin-bottom: 14px;
    }
    .q-options.quiz-options, .quiz-options{
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .q-opt-badge{
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 13px 16px;
      border-radius: 14px;
      border: 1.5px solid var(--border);
      background: var(--card);
      font-family: inherit;
      font-size: 14.5px;
      line-height: 1.6;
      color: var(--ink);
      text-align: left;
      transition: border-color .15s, background-color .15s;
      cursor: default;
      margin-bottom: 10px;
    }
    .q-opt-badge:last-child{ margin-bottom: 0; }
    .q-opt-badge.clickable{ cursor: pointer; }
    .q-opt-badge.clickable:hover{ border-color: var(--teal); }
    .q-opt-badge .opt-letter{
      flex-shrink: 0;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 13px;
      border: 2px solid var(--border);
      color: var(--muted);
      background: var(--bg);
    }
    .q-opt-badge .opt-text{ flex: 1; }
    .q-opt-badge.selected{
      border-color: var(--teal);
      background: color-mix(in srgb, var(--teal) 8%, var(--card));
    }
    .q-opt-badge.selected .opt-letter{
      background: var(--teal); border-color: var(--teal); color: #fff;
    }
    .q-opt-badge.correct{
      border-color: var(--good);
      background: color-mix(in srgb, var(--good) 10%, var(--card));
    }
    .q-opt-badge.correct .opt-letter{
      background: var(--good); border-color: var(--good); color: #fff;
    }
    .q-opt-badge.wrong{
      border-color: var(--danger);
      background: color-mix(in srgb, var(--danger) 10%, var(--card));
    }
    .q-opt-badge.wrong .opt-letter{
      background: var(--danger); border-color: var(--danger); color: #fff;
    }
    .q-explain-box{
      background: color-mix(in srgb, var(--teal) 5%, var(--card));
      border: 1px solid var(--teal-light);
      border-radius: 16px;
      padding: 16px 18px;
      margin-top: 14px;
    }
    .q-explain-box .q-explain-head{
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 800;
      color: var(--teal-2, var(--teal));
      font-size: 14.5px;
      margin-bottom: 8px;
    }
    .q-explain-box .q-explain-body{
      font-size: 14px;
      line-height: 1.75;
      color: var(--ink);
      max-width: 100%;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }
    .q-explain-box table, .q-text table, .quiz-q-text table{
      border-collapse: collapse;
      width: max-content;
      min-width: 100%;
      margin: 10px 0;
    }
    .q-explain-box table td, .q-explain-box table th,
    .q-text table td, .q-text table th,
    .quiz-q-text table td, .quiz-q-text table th{
      border: 1px solid var(--border);
      padding: 7px 10px;
      text-align: left;
    }
    .q-explain-box table th{
      background: color-mix(in srgb, var(--teal) 12%, var(--card));
      font-weight: 800;
    }
    .q-opt-badge{ position:relative; overflow:hidden; isolation:isolate; }
    .q-opt-badge .opt-bar{ position:absolute; inset:0 auto 0 0; width:var(--p); background:currentColor; opacity:.08; z-index:-1; pointer-events:none; }
    .q-opt-badge.correct .opt-bar{ background:var(--good); opacity:.18; }
    .q-opt-badge.wrong .opt-bar{ background:var(--danger); opacity:.18; }
    .q-opt-badge .opt-pct{ margin-inline-start:auto; font-weight:800; font-size:13px; color:var(--muted); }
    .option-card .mode-new-badge{ display:inline-block !important; margin:0; margin-inline-start:6px; padding:1px 10px; border-radius:999px; background:rgba(20,184,166,.18); color:inherit !important; opacity:1; font-size:12px; font-weight:800; line-height:1.8; vertical-align:middle; }
  `;
  document.head.appendChild(style);
}
injectBankQuestionStyles();

/* شارة الخيار الدائرية (A/B/C/D) — تُستخدم بكل مكان تُعرض فيه خيارات سؤال اختيار من متعدد */
function quizOptionBadgeHtml(i, optText, stateCls){
  const letter = String.fromCharCode(65 + i);
  return `<span class="opt-letter">${letter}</span><span class="opt-text">${escapeHtml(optText)}</span>`;
}

/* ================= صندوق التفسير العصري (Medora Insight) =================
   - بطاقة بتدرّج وخط علوي ملوّن وأيقونة مضيئة، وقابلة للطي بنقرة على الرأس.
   - الأقسام المفصّلة (✅ ❌ 📊 🧠 🎯) تتحوّل لبطاقات ملوّنة وقت العرض فقط (xpEnhance)،
     فلا يتأثر المحتوى المخزَّن ولا يضيع التنسيق عند التعديل بالمحرر (المطهِّر يحذف الكلاسات).
   - يستخدم نفس متغيرات الموقع (--teal, --good, --danger, --card, --ink, --border) مع قيم احتياطية. */
function injectExplainStyles(){
  if(document.getElementById('xpExplainStyles')) return;
  const st = document.createElement('style');
  st.id = 'xpExplainStyles';
  st.textContent = `
    .q-explain-box.xp{
      --xp-c: var(--teal, #0d9488);
      position:relative; overflow:hidden; isolation:isolate;
      margin-top:16px; padding:0; border-radius:20px;
      border:1px solid color-mix(in srgb, var(--xp-c) 30%, var(--border, #d9e2e1));
      background:
        radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, var(--xp-c) 13%, transparent) 0%, transparent 60%),
        linear-gradient(160deg, color-mix(in srgb, var(--xp-c) 6%, var(--card, #fff)) 0%, var(--card, #fff) 70%);
      box-shadow: 0 10px 30px -14px color-mix(in srgb, var(--xp-c) 55%, transparent), 0 1px 0 rgba(255,255,255,.04) inset;
      animation: xpIn .5s cubic-bezier(.2,.8,.2,1) both;
    }
    .q-explain-box.xp::before{
      content:""; position:absolute; inset:0 0 auto 0; height:4px; z-index:1;
      background: linear-gradient(90deg, var(--xp-c), var(--teal-light, #5eead4), var(--good, #0f9f6e));
    }
    .q-explain-box.xp.xp-model{ --xp-c:#7c3aed; }
    .q-explain-box.xp.xp-model::before{ background: linear-gradient(90deg,#7c3aed,#a78bfa,#2563eb); }
    .xp-head{
      display:flex; align-items:center; gap:12px; padding:18px 18px 10px; cursor:pointer;
      user-select:none; -webkit-tap-highlight-color:transparent;
    }
    .xp-ico{
      flex:none; width:38px; height:38px; border-radius:12px; display:grid; place-items:center;
      color:#fff; font-size:19px;
      background: linear-gradient(145deg, var(--xp-c), color-mix(in srgb, var(--xp-c) 55%, #000));
      box-shadow: 0 6px 16px -4px color-mix(in srgb, var(--xp-c) 70%, transparent), 0 0 0 4px color-mix(in srgb, var(--xp-c) 14%, transparent);
      animation: xpGlow 2.6s ease-in-out 1;
    }
    .xp-ico svg{ width:20px; height:20px; }
    .xp-title{ display:flex; flex-direction:column; gap:1px; min-width:0; }
    .xp-title b{ font-size:15.5px; font-weight:800; color:var(--ink, inherit); letter-spacing:.1px; }
    .xp-title small{
      font-size:10.5px; font-weight:800; letter-spacing:1.6px; text-transform:uppercase;
      background: linear-gradient(90deg, var(--xp-c), var(--good, #0f9f6e));
      -webkit-background-clip:text; background-clip:text; color:transparent;
    }
    .xp-chev{
      margin-inline-start:auto; flex:none; width:30px; height:30px; border-radius:50%;
      display:grid; place-items:center; font-size:12px; color:var(--xp-c);
      background: color-mix(in srgb, var(--xp-c) 10%, transparent);
      transition: transform .3s ease, background .2s;
    }
    .xp-head:hover .xp-chev{ background: color-mix(in srgb, var(--xp-c) 20%, transparent); }
    .xp-head:focus-visible{ outline:2px solid var(--xp-c); outline-offset:-4px; border-radius:18px; }
    .q-explain-box.xp.xp-collapsed .xp-chev{ transform: rotate(-90deg); }
    .xp-wrap{ display:grid; grid-template-rows:1fr; transition: grid-template-rows .35s ease; }
    .q-explain-box.xp.xp-collapsed .xp-wrap{ grid-template-rows:0fr; }
    .xp-collapse{ min-height:0; overflow:hidden; }
    .q-explain-box.xp .q-explain-body{ padding:2px 18px 18px; font-size:14.5px; line-height:1.85; }
    .q-explain-box.xp .q-explain-body > p:first-child{ margin-top:0; }
    .q-explain-box.xp .q-explain-body img{ max-width:100%; border-radius:12px; }

    /* أقسام التفسير المفصّل */
    .q-explain-box.xp .xp-sec{
      --c:var(--teal, #0d9488);
      margin:12px 0 0; padding:12px 14px 12px; border-radius:14px;
      border-inline-start:4px solid var(--c);
      background: color-mix(in srgb, var(--c) 8%, var(--card, #fff));
      box-shadow: 0 1px 0 color-mix(in srgb, var(--c) 12%, transparent);
    }
    .q-explain-box.xp .xp-sec.xp-ok{ --c:var(--good, #0f9f6e); }
    .q-explain-box.xp .xp-sec.xp-bad{ --c:var(--danger, #dc2626); }
    .q-explain-box.xp .xp-sec.xp-tbl{ --c:#2563eb; }
    .q-explain-box.xp .xp-sec.xp-mne{ --c:#7c3aed; }
    .q-explain-box.xp .xp-sec.xp-con{ --c:var(--teal, #0d9488); }
    .q-explain-box.xp .xp-sec.xp-warn{
      --c:var(--danger, #dc2626);
      margin-top:4px; padding:14px 16px; border-radius:16px;
      border:1.5px solid color-mix(in srgb, var(--c) 55%, transparent);
      border-inline-start:6px solid var(--c);
      background: linear-gradient(135deg, color-mix(in srgb, var(--c) 15%, var(--card, #fff)), color-mix(in srgb, var(--c) 5%, var(--card, #fff)));
      box-shadow: 0 8px 22px -14px color-mix(in srgb, var(--c) 80%, transparent);
      font-weight:600;
    }
    .q-explain-box.xp .xp-sec.xp-warn > h4{ font-size:13.5px; text-transform:uppercase; letter-spacing:.6px; display:flex; align-items:center; gap:10px; }
    /* رمز التنبيه (مثلث تحذير) في بداية صندوق التنبيه الأحمر */
    .q-explain-box.xp .xp-sec.xp-warn > h4::before{
      content:""; flex:none; width:30px; height:30px; border-radius:10px;
      background:#dc2626 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3.6 2.6 19.8h18.8z'/%3E%3Cpath d='M12 10v4.4'/%3E%3Cpath d='M12 17.3h.01'/%3E%3C/svg%3E") center/20px 20px no-repeat;
      box-shadow:0 0 0 4px color-mix(in srgb, #dc2626 18%, transparent);
      animation:xpWarnPulse 2.2s ease-in-out infinite;
    }
    @keyframes xpWarnPulse{ 0%,100%{ box-shadow:0 0 0 4px color-mix(in srgb, #dc2626 18%, transparent); } 50%{ box-shadow:0 0 0 8px color-mix(in srgb, #dc2626 6%, transparent); } }
    @media (prefers-reduced-motion: reduce){ .q-explain-box.xp .xp-sec.xp-warn > h4::before{ animation:none; } }
    /* نصيحة سريرية / NCLEX */
    .q-explain-box.xp .xp-sec.xp-pearl{ --c:#0284c7; }
    /* الخط الغامق: تظليل خفيف بلون القسم ليبرز أهم الكلمات */
    .q-explain-box.xp .xp-sec b, .q-explain-box.xp .xp-sec strong{
      font-weight:800;
      background:none; padding:0;
    }
    .q-explain-box.xp .xp-sec.xp-warn{ font-weight:700; font-size:15px; }
    .q-explain-box.xp .xp-sec.xp-warn b, .q-explain-box.xp .xp-sec.xp-warn strong{
      font-weight:900; color:var(--c);
      background:linear-gradient(transparent 52%, color-mix(in srgb, var(--c) 28%, transparent) 52%);
    }
    .q-explain-box.xp .xp-sec.xp-key{ font-weight:700; }
    .q-explain-box.xp .xp-sec.xp-bad li b{ background:none; padding:0; }
    /* المرجع */
    .q-explain-box.xp .xp-sec.xp-src{ --c:#64748b; font-size:13px; opacity:.92; }
    /* خطوات مرقّمة داخل الأقسام */
    .q-explain-box.xp .xp-sec ol{ margin:6px 0 0; padding:0; padding-inline-start:22px; display:grid; gap:6px; }
    .q-explain-box.xp .xp-sec ol li::marker{ color:var(--c); font-weight:800; }
    .q-explain-box.xp .xp-sec table + table{ margin-top:12px; }
    .q-explain-box.xp .xp-sec.xp-warn ul{ margin-top:6px; }
    .q-explain-box.xp .xp-sec.xp-warn li{
      position:relative; padding-inline-start:20px;
    }
    .q-explain-box.xp .xp-sec.xp-warn li::before{
      content:"!"; position:absolute; inset-inline-start:0; top:4px; width:15px; height:15px; display:grid; place-items:center;
      border-radius:50%; font-size:10px; font-weight:900; color:#fff; background:var(--danger, #dc2626);
    }
    .q-explain-box.xp .xp-sec > div + div{ margin-top:8px; }
    .q-explain-box.xp .xp-sec:not(.xp-bad):not(.xp-warn) ul{ list-style:none; margin:6px 0 0; padding:0; display:grid; gap:6px; }
    .q-explain-box.xp .xp-sec:not(.xp-bad):not(.xp-warn) li{ position:relative; padding-inline-start:18px; }
    .q-explain-box.xp .xp-sec:not(.xp-bad):not(.xp-warn) li::before{
      content:""; position:absolute; inset-inline-start:3px; top:.78em; width:6px; height:6px; border-radius:50%; background:var(--c);
    }
    .q-explain-box.xp .xp-sec.xp-key{
      --c:#d97706;
      background: linear-gradient(135deg, color-mix(in srgb, #f59e0b 16%, var(--card, #fff)), color-mix(in srgb, #f59e0b 5%, var(--card, #fff)));
    }
    .q-explain-box.xp .xp-sec > h4{
      margin:0 0 6px; font-size:13px; font-weight:800; letter-spacing:.2px; color:var(--c) !important;
    }
    .q-explain-box.xp .xp-sec ul{ list-style:none; margin:4px 0 0; padding:0; display:grid; gap:7px; }
    .q-explain-box.xp .xp-sec.xp-bad li{
      position:relative; padding:8px 10px; padding-inline-start:32px; border-radius:10px;
      background: color-mix(in srgb, var(--danger, #dc2626) 6%, var(--card, #fff));
    }
    .q-explain-box.xp .xp-sec.xp-bad li::before{
      content:"✕"; position:absolute; inset-inline-start:9px; top:8px; width:16px; height:16px;
      display:grid; place-items:center; border-radius:50%; font-size:9px; font-weight:900;
      color:#fff; background:var(--danger, #dc2626);
    }
    .q-explain-box.xp .xp-sec.xp-key{ font-weight:600; }
    .q-explain-box.xp .xp-sec.xp-mne > div{ font-style:italic; }
    .q-explain-box.xp .xp-sec table{ margin:6px 0 2px; border-radius:10px; overflow:hidden; }
    .q-explain-box.xp .xp-sec th{ background: color-mix(in srgb, var(--c) 16%, var(--card, #fff)) !important; }

    @keyframes xpIn{ from{ opacity:0; transform:translateY(10px) scale(.985); } to{ opacity:1; transform:none; } }
    @keyframes xpGlow{ 0%,100%{ filter:none; } 50%{ filter:brightness(1.18) saturate(1.2); } }
    @media (prefers-reduced-motion: reduce){
      .q-explain-box.xp, .xp-ico{ animation:none; }
      .xp-wrap, .xp-chev{ transition:none; }
    }
    @media (max-width:520px){
      .xp-head{ padding:16px 14px 8px; }
      .q-explain-box.xp .q-explain-body{ padding:2px 14px 16px; font-size:14px; }
    }
  `;
  document.head.appendChild(st);
}
injectExplainStyles();

/* يحوّل أقسام <h4> (✅ ❌ 📊 🧠 🎯) إلى بطاقات ملوّنة وقت العرض فقط، دون تعديل المحتوى المخزَّن */
function xpEnhance(html){
  if(!/<h4[\s>]/i.test(html || '')) return html;
  try{
    const doc = new DOMParser().parseFromString('<div id="xpr">' + html + '</div>', 'text/html');
    const root = doc.getElementById('xpr');
    const out = doc.createElement('div');
    const kinds = { '⚠':'warn', '📖':'con', '✅':'ok', '❌':'bad', '📊':'tbl', '🧠':'mne', '🎯':'key', '💡':'pearl', '📚':'src' };
    let cur = null;
    Array.from(root.childNodes).forEach(n=>{
      if(n.nodeType === 1 && n.tagName === 'H4'){
        const t = (n.textContent || '').trim();
        const kind = kinds[Array.from(t)[0]] || 'gen';
        /* يشيل الإيموجي من بداية العنوان وقت العرض (الإيموجي المخزَّن يبقى فقط كعلامة لنوع القسم) */
        const tn = n.firstChild;
        if(tn && tn.nodeType === 3) tn.nodeValue = tn.nodeValue.replace(/^[\s\p{Extended_Pictographic}\uFE0F\u200D]+/u, '');
        cur = doc.createElement('section');
        cur.className = 'xp-sec xp-' + kind;
        out.appendChild(cur);
        cur.appendChild(n);
      } else if(cur){ cur.appendChild(n); }
      else { out.appendChild(n); }
    });
    return out.innerHTML;
  }catch(e){ return html; }
}

/* صندوق التفسير الموحّد (تفسير الإجابة الصحيحة، أو نموذج الإجابة للأسئلة الكتابية) */
function explainBoxHtml(contentHtml, label){
  label = String(label || 'Explanation:').replace(/:\s*$/, '');
  const isModel = /model/i.test(label);
  const icon = isModel
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"/></svg>';
  const tag = isModel ? 'Medora Reference' : 'Medora Insight';
  return `<div class="q-explain-box q-explain xp ${isModel ? 'xp-model' : ''} i18n-skip" dir="ltr" style="text-align:left;">`
    + `<div class="xp-head" role="button" tabindex="0" aria-expanded="true"><span class="xp-ico">${icon}</span><span class="xp-title"><b>${label}</b><small>${tag}</small></span><span class="xp-chev" aria-hidden="true">▼</span></div>`
    + `<div class="xp-wrap"><div class="xp-collapse"><div class="q-explain-body">${xpEnhance(contentHtml)}</div></div></div>`
    + `</div>`;
}
/* طيّ/فتح التفسير بنقرة على الرأس (تفويض أحداث واحد يشتغل على كل الصناديق حتى لو أُعيد رسمها) */
(function(){
  if(window.__xpToggleBound) return; window.__xpToggleBound = true;
  const toggle = head => {
    const box = head.closest('.q-explain-box.xp'); if(!box) return;
    const c = box.classList.toggle('xp-collapsed');
    head.setAttribute('aria-expanded', String(!c));
  };
  document.addEventListener('click', e => { const h = e.target.closest && e.target.closest('.xp-head'); if(h) toggle(h); });
  document.addEventListener('keydown', e => {
    if((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('xp-head')){ e.preventDefault(); toggle(e.target); }
  });
})();

/* واجهة توليد عشوائي مستقر (نفس السؤال يعطي نفس الترتيب دائمًا)، تُستخدم لخلط خيارات
   الطرف الأيمن في سؤال التوصيل بحيث ما تكون بنفس ترتيب اليسار */
function shuffledIndices(n, seed){
  const arr = Array.from({length:n}, (_,i)=>i);
  let s = 0; for(const ch of String(seed||'')) s = (s*31 + ch.charCodeAt(0)) % 233280;
  for(let i=arr.length-1;i>0;i--){
    s = (s*9301+49297) % 233280;
    const j = Math.floor((s/233280)*(i+1));
    [arr[i],arr[j]] = [arr[j],arr[i]];
  }
  return arr;
}

/* عرض محتوى السؤال (نص فقط، بدون تفاعل) حسب نمطه — تُستخدم في بطاقة إدارة بنك
   الأسئلة و My Notes، حيث الإجابة الصحيحة تظهر دائمًا */
/* ---------- ملاحظات اختيارية فوق السؤال (المستوى، المصدر...) ---------- */
const QNOTE_COLORS = [['#ede9fe','#5b21b6'], ['#ffedd5','#9a3412'], ['#dbeafe','#1e40af'], ['#fce7f3','#9d174d'], ['#dcfce7','#166534'], ['#fef9c3','#854d0e']];
function parseQNotes(v){
  return (Array.isArray(v) ? v : String(v ?? '').split('|')).map(t => String(t ?? '').trim()).filter(Boolean);
}
function qNotesHtml(q){
  const notes = parseQNotes(q && q.tags);
  if(!notes.length) return '';
  return `<div class="i18n-skip" style="display:flex; flex-wrap:wrap; gap:6px; margin:6px 0;">${notes.map((t,i)=>{ const [bg, fg] = QNOTE_COLORS[i % QNOTE_COLORS.length]; return `<span class="q-tag" dir="auto" style="background:${bg}; color:${fg};">${escapeHtml(t)}</span>`; }).join('')}</div>`;
}
function qNotesFieldHtml(tags, cls){
  return `<div class="field"><label>ملاحظات فوق السؤال (اختياري — افصل بينها بـ | )</label><input type="text" name="tags" class="${cls || 'q-notes-input'}" dir="auto" value="${escapeHtml(parseQNotes(tags).join(' | ')).replace(/"/g,'&quot;')}" placeholder="مستوى: صعب | المصدر: Guyton"></div>`;
}

function questionContentHtml(q){
  const type = q.type || 'mcq';
  if(type === 'written'){
    return `<div class="q-type-tag">✍️ سؤال كتابي</div>${q.modelAnswer ? explainBoxHtml(escapeHtml(q.modelAnswer), 'Model Answer:') : `<p class="hint" style="margin:0;">بدون نموذج إجابة محفوظ.</p>`}`;
  }
  if(type === 'matching'){
    const rows = (q.pairs||[]).map((p,i)=>`<div class="q-opt" style="display:flex; justify-content:space-between; gap:10px;"><span><b>${i+1}.</b> ${escapeHtml(p.left)}</span><span>↔ ${escapeHtml(p.right)}</span></div>`).join('');
    return `<div class="q-type-tag">🔗 سؤال توصيل</div><div class="q-options i18n-skip" dir="ltr" style="text-align:left; grid-template-columns:1fr;">${rows}</div>`;
  }
  return `<div class="q-options i18n-skip" dir="ltr" style="text-align:left;">${(q.options||[]).map((opt,i)=>`<div class="q-opt-badge ${i===q.correctIndex?'correct':''}">${quizOptionBadgeHtml(i, opt)}</div>`).join('')}</div>`;
}

function bankManageQuestionCard(q){
  const lec = q.lectureId ? state.lectures.find(l=>l.id===q.lectureId) : null;
  return `
  <div class="q-card">
    <span class="q-tag ${q.nature==='ref'?'ref':'past'}">${natureLabel(q.nature)}</span>
    ${lec ? `<span class="q-tag" style="background:var(--teal-light); color:var(--teal);">${escapeHtml(lec.title)}</span>` : `<span class="q-tag" style="background:var(--bg); color:var(--muted);">سؤال عام</span>`}
    ${qNotesHtml(q)}
    <div class="q-text i18n-skip" dir="ltr" style="text-align:left;">${renderRichContent(q.question)}</div>
    ${questionContentHtml(q)}
    ${q.explanation ? explainBoxHtml(renderRichContent(q.explanation)) : ''}
    <div class="q-card-foot"><button class="btn edit small" data-edit-question="${q.id}">${ICONS.edit} تعديل</button><button class="btn danger small" data-del-question="${q.id}">${ICONS.trash} حذف السؤال</button></div>
  </div>
`;
}

/* شريط الفلترة أعلى إدارة بنك الأسئلة: يختار المشرف المادة ثم المحاضرة من قائمتين
   منسدلتين، فتُعرض أسئلة تلك المحاضرة فقط بدل كل أسئلة المادة دفعة واحدة */
function bankManageFilteredQuestions(){
  const courseId = state.bankManageCourseId;
  if(!courseId) return [];
  let qs = state.questions.filter(q => q.courseId === courseId);
  const lecFilter = state.bankManageLectureId;
  if(lecFilter === '__none__') qs = qs.filter(q => !q.lectureId);
  else if(lecFilter) qs = qs.filter(q => q.lectureId === lecFilter);
  return qs;
}

function pageBankManage(){
  /* المدرّس يدير بنك أسئلة كورسه هو فقط — حماية واجهة، لا فرق DB بين الكورسات فعليًا */
  const manageableCourses = isTeacherSession()
    ? state.courses.filter(c=>courseHasTeacher(c, state.session.teacherId))
    : state.courses;
  if(!state.bankManageCourseId || !manageableCourses.some(c=>c.id===state.bankManageCourseId)){
    state.bankManageCourseId = manageableCourses[0] ? manageableCourses[0].id : null;
    state.bankManageLectureId = '';
  }
  const courseOptions = manageableCourses.map(c=>`<option class="i18n-skip" value="${c.id}" ${state.bankManageCourseId===c.id?'selected':''}>${escapeHtml(c.title)}</option>`).join('');
  const courseLectures = state.lectures.filter(l=>l.courseId===state.bankManageCourseId);
  const lectureOptions = `<option value="" ${!state.bankManageLectureId?'selected':''}>كل المحاضرات</option>`
    + `<option value="__none__" ${state.bankManageLectureId==='__none__'?'selected':''}>أسئلة عامة (غير مرتبطة بمحاضرة)</option>`
    + courseLectures.map(l=>`<option value="${l.id}" ${state.bankManageLectureId===l.id?'selected':''}>${escapeHtml(l.title)}</option>`).join('');

  const filterBar = `
    <div class="card-panel" style="padding:20px 22px; margin-bottom:20px;">
      <div style="display:flex; gap:16px; flex-wrap:wrap;">
        <div class="field" style="flex:1; min-width:220px; margin-bottom:0;">
          <label>المادة</label>
          <select id="bankManageCourseSelect" class="bank-select">${courseOptions}</select>
        </div>
        <div class="field" style="flex:1; min-width:220px; margin-bottom:0;">
          <label>المحاضرة</label>
          <select id="bankManageLectureSelect" class="bank-select">${lectureOptions}</select>
        </div>
      </div>
    </div>`;

  let body;
  if(!manageableCourses.length){
    body = isTeacherSession()
      ? `<div class="empty-state"><h3>لا يوجد كورس مرتبط بحسابك بعد</h3><p>تواصل مع إدارة المنصة لربط حسابك بالمادة التي تدرّسها.</p></div>`
      : `<div class="empty-state"><h3>لا يوجد كورسات بعد</h3><p>أضف كورسات أولًا من صفحة الدورات.</p></div>`;
  } else {
    const qs = bankManageFilteredQuestions();
    const title = state.bankManageLectureId === '__none__' ? 'الأسئلة العامة'
      : state.bankManageLectureId ? (courseLectures.find(l=>l.id===state.bankManageLectureId)?.title || '')
      : 'كل أسئلة هذه المادة';
    body = `<div class="qbank-group"><div class="qbank-group-title"><span class="i18n-skip">${escapeHtml(title)}</span> <span class="count">${qs.length} سؤال</span></div>${qs.length ? qs.map(bankManageQuestionCard).join('') : `<div class="empty-state" style="padding:26px;"><p>لا توجد أسئلة هنا بعد.</p></div>`}</div>`;
  }

  return `
  <section class="section">
    <div class="container">
      <div class="toolbar">
        <h2>إدارة بنك الأسئلة</h2>
        <div class="toolbar-actions">
          <button class="btn small" id="toExamModeBtn">↩ الانتقال لواجهة الاختبار</button>
          <button class="btn small" id="importQuestionsBtn">📄 استيراد أسئلة (JSON/PDF/Word)</button>
          <button class="btn teal solid" id="addQuestionBtn">${ICONS.plus} إضافة سؤال جديد</button>
        </div>
      </div>
      ${manageableCourses.length ? filterBar : ''}
      ${body}
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: QUESTION BANK — exam wizard + runner
   ========================================================= */
function isLectureIncluded(lid){
  if(quiz.selectedLectures === null) return true;
  return quiz.selectedLectures.includes(lid);
}
/* تتأكد أن محاضرة معيّنة تنتمي لقسم (فيرست/ميد/فاينال) مفعّل فعليًا لدى الطالب
   قبل حساب أو تضمين أسئلتها في بنك الأسئلة، حتى لا تظهر أسئلة أقسام غير مفتوحة. */
function isLectureAccessibleForBank(lid){
  const l = state.lectures.find(x=>x.id===lid);
  if(!l) return false;
  const course = state.courses.find(c=>c.id===l.courseId);
  if(l.hidden && !isAdminSession() && !isCourseOwnerTeacher(course)) return false;
  return bankSectionUnlocked(l.courseId, l.section);
}

function pageBankSetup(){
  const isAdmin = state.session && state.session.type === 'admin';
  const canManageBank = isAdmin || isTeacherSession();
  const adminToggle = canManageBank ? `<div style="text-align:center; margin-bottom:22px;"><button class="btn small" id="toManageBtn">🛠 إدارة بنك الأسئلة (إضافة / تعديل / حذف)</button></div>` : '';
  const isStudent = state.session && state.session.type === 'student';
  const notesCount = isStudent ? mySavedQuestions().length : 0;
  const notesToggle = isStudent ? `<div style="text-align:center; margin-bottom:22px;"><button class="btn teal small" id="toMyNotesBtn" dir="ltr">📌 My Notes${notesCount ? ` <span class="count" style="background:rgba(255,255,255,0.25); color:inherit; padding:2px 8px; border-radius:999px; margin-inline-start:4px;">${notesCount}</span>` : ''}</button></div>` : '';

  let universityBlock = '';
  let majorBlock = '';
  let eligibleCourses = state.courses;
  if(!isAdmin){
    const studentUni = (state.session && state.session.type === 'student') ? state.session.university : null;
    if(studentUni){
      quiz.university = studentUni;
      universityBlock = `
      <div class="bank-block">
        <div class="bank-block-label">الجامعة</div>
        <div class="bank-select" style="display:flex; align-items:center; justify-content:space-between; gap:10px; cursor:default;">
          <span>🎓 ${escapeHtml(studentUni)}</span>
          <span class="lecture-tier-tag">جامعتك</span>
        </div>
      </div>`;
    } else {
      const uniOptions = `<option value="">— اختر الجامعة —</option>` + UNIVERSITIES.map(u=>`<option value="${escapeHtml(u.name)}" ${quiz.university===u.name?'selected':''}>${escapeHtml(u.name)}</option>`).join('');
      universityBlock = `
      <div class="bank-block">
        <div class="bank-block-label">الجامعة</div>
        <select id="bankUniversitySelect" class="bank-select">${uniOptions}</select>
      </div>`;
    }

    const studentMajor = (state.session && state.session.type === 'student') ? state.session.major : null;
    if(studentMajor){
      quiz.major = studentMajor;
      majorBlock = `
      <div class="bank-block">
        <div class="bank-block-label">التخصص</div>
        <div class="bank-select" style="display:flex; align-items:center; justify-content:space-between; gap:10px; cursor:default;">
          <span>🦷 ${escapeHtml(studentMajor)}</span>
          <span class="lecture-tier-tag">تخصصك</span>
        </div>
      </div>`;
    } else {
      const majorOptions = `<option value="">— اختر التخصص —</option>` + MAJORS.map(m=>`<option value="${escapeHtml(m.name)}" ${quiz.major===m.name?'selected':''}>${escapeHtml(m.name)}</option>`).join('');
      majorBlock = `
      <div class="bank-block">
        <div class="bank-block-label">التخصص</div>
        <select id="bankMajorSelect" class="bank-select">${majorOptions}</select>
      </div>`;
    }
    eligibleCourses = (quiz.university && quiz.major)
      ? state.courses.filter(c => (c.university === quiz.university || c.university === 'عام') && (c.major || 'التمريض') === quiz.major && bankCourseUnlocked(c.id))
      : [];
  }

  const courseSelectDisabled = (!isAdmin && !(quiz.university && quiz.major)) ? 'disabled' : '';
  const courseOptions = `<option value="">— اختر المادة —</option>` + eligibleCourses.map(c=>`<option value="${c.id}" ${quiz.courseId===c.id?'selected':''}>${escapeHtml(c.title)} — ${escapeHtml(c.university)} / ${escapeHtml(c.major || 'التمريض')}</option>`).join('');
  const courseCardsHtml = `<select id="bankCourseSelect" class="bank-select i18n-skip" ${courseSelectDisabled?'disabled':''}>${courseOptions}</select>`;
  const noEligibleHint = (!isAdmin && quiz.university && quiz.major && eligibleCourses.length===0)
    ? `<p class="hint" style="margin:10px 0 0;">لا توجد لديك مواد مشترك بها ضمن هذا التخصص والجامعة. اشترك بكورس من صفحة الدورات أولًا.</p>` : '';

  let natureBlock = '', lecturesBlock = '', countBlock = '', modeBlock = '', startBlock = '';

  if(quiz.courseId){
    const natureOptions = [
      {v:'past', label:'أسئلة سنوات سابقة'},
      {v:'ref', label:'أسئلة مراجع'},
      {v:'both', label:'كلاهما معًا'},
    ];
    natureBlock = `
    <div class="bank-block">
      <div class="bank-block-label">طبيعة الأسئلة</div>
      <div class="option-cards small">
        ${natureOptions.map(o=>`<div class="option-card ${quiz.nature===o.v?'selected':''}" data-nature="${o.v}" style="cursor:pointer;"><b>${o.label}</b></div>`).join('')}
      </div>
    </div>`;

    /* الطالب لا يرى إلا محاضرات الأقسام (فيرست/ميد/فاينال) المفعّلة لديه فعليًا لهذا الكورس؛
       الأدمن يرى الجميع لأن sectionUnlocked تعتبره مفعّلًا بكل الأقسام دائمًا. */
    const allCourseLectures = state.lectures.filter(l=>l.courseId===quiz.courseId && (isAdmin || !l.hidden));
    const lectures = allCourseLectures.filter(l=> bankSectionUnlocked(quiz.courseId, l.section));
    const lockedLecturesCount = allCourseLectures.length - lectures.length;
    const countFor = (lid) => state.questions.filter(q=>q.courseId===quiz.courseId && q.lectureId===lid && (quiz.nature==='both' || (q.nature||'past')===quiz.nature)).length;
    const generalCount = state.questions.filter(q=>q.courseId===quiz.courseId && !q.lectureId && (quiz.nature==='both' || (q.nature||'past')===quiz.nature)).length;

    const sectionsWithLectures = SECTIONS.filter(s=>lectures.some(l=>l.section===s));
    const lectureGroupsHtml = sectionsWithLectures.map(section=>{
      const secLectures = lectures.filter(l=>l.section===section);
      const rows = secLectures.map(l=>{
        const c = countFor(l.id);
        const included = isLectureIncluded(l.id);
        return `<label class="lecture-select-row ${c===0?'muted':''}">
          <span><input type="checkbox" data-lecture-toggle="${l.id}" ${included?'checked':''} ${c===0?'disabled':''}> ${escapeHtml(l.title)}</span>
          <span class="count-badge">${c} سؤال</span>
        </label>`;
      }).join('');
      return `
      <div class="bank-section-group">
        <div class="bank-section-group-head">
          <span class="section-num-badge">${SECTION_NUM[section]}</span>
          <b>${SECTION_LABELS[section]}</b>
          <span class="hint">(${secLectures.length} محاضرة)</span>
        </div>
        <div class="lecture-select-list">${rows}</div>
      </div>`;
    }).join('');

    lecturesBlock = `
    <div class="bank-block">
      <div class="bank-block-label">المحاضرات <button type="button" class="link-btn" id="toggleAllLectures">تحديد / إلغاء الكل</button></div>
      ${lectures.length ? lectureGroupsHtml : `<p class="hint" style="margin:0;">لا توجد محاضرات متاحة لك بعد ضمن الأقسام المفعّلة لهذا الكورس.</p>`}
      ${generalCount ? `<p class="hint" style="margin:12px 0 0; text-align:start;">+ ${generalCount} سؤال عام غير مرتبط بمحاضرة محددة (يُضاف تلقائيًا)</p>` : ''}
      ${!isAdmin && lockedLecturesCount ? `<p class="hint" style="margin:12px 0 0; text-align:start;">🔒 توجد ${lockedLecturesCount} محاضرة ضمن أقسام غير مفعّلة لديك، اشترك بقسمها من صفحة الكورس أو فعّل كوبون بنك أسئلة لتظهر أسئلتها هنا.</p>` : ''}
    </div>`;

    const available = state.questions.filter(q=>q.courseId===quiz.courseId)
      .filter(q=> quiz.nature==='both' || (q.nature||'past')===quiz.nature)
      .filter(q=> !q.lectureId || (isLectureIncluded(q.lectureId) && isLectureAccessibleForBank(q.lectureId)))
      .length;

    countBlock = `
    <div class="bank-block">
      <div class="bank-block-label">عدد الأسئلة <span style="font-weight:600; color:var(--muted); font-size:13px;">المتاح: ${available}</span></div>
      <div class="count-input-row"><input type="number" id="customCountInput" class="count-chip" style="width:120px; text-align:center;" min="1" max="100" placeholder="مثال: 10" value="${quiz.count || ''}"></div>
      <p class="hint" style="margin:8px 0 0; text-align:center;">اكتب عدد الأسئلة الذي تريده (الحد الأقصى 100 سؤال)</p>
    </div>`;

    modeBlock = `
    <div class="bank-block">
      <div class="bank-block-label">طبيعة الاختبار</div>
      <div class="option-cards">
        <div class="option-card ${quiz.mode==='study'?'selected':''}" data-mode="study" style="cursor:pointer;"><b>📖 نظام دراسي</b><span>شاهد الإجابة الصحيحة والتفسير مباشرة بعد كل سؤال</span></div>
        <div class="option-card ${quiz.mode==='exam'?'selected':''}" data-mode="exam" style="cursor:pointer;"><b>⏱ نظام اختبار</b><span>أجب عن جميع الأسئلة، ثم شاهد نتيجتك النهائية</span></div>
        <div class="option-card ${quiz.mode==='browse'?'selected':''}" data-mode="browse" style="cursor:pointer;"><b>👀 نظام التصفح <span class="mode-new-badge">جديد</span></b><span>اقرأ الأسئلة تحت بعضها مع الإجابات والتفسير، بدون حل</span></div>
      </div>
    </div>`;

    startBlock = `
    <div style="text-align:center; margin-top:6px;">
      <button class="btn teal solid" id="startQuizBtn" ${available===0?'disabled':''}>${quiz.mode === 'browse' ? 'ابدأ التصفح' : 'ابدأ الاختبار'}</button>
      ${available===0 ? `<p class="hint" style="margin-top:10px;">لا توجد أسئلة مطابقة لهذا الاختيار حاليًا.</p>` : ''}
    </div>`;
  }

  return adminToggle + notesToggle + `
  <section class="section">
    <div class="wizard-wrap">
      ${isStudent ? `<div style="margin-bottom:18px;"><a href="/student-space" class="btn small">→ العودة إلى مساحة الطالب</a></div>` : ''}
      <div class="wizard-card">
        <h3>ابدأ اختبارًا من بنك الأسئلة</h3>
        <p class="hint">حدد ${(isAdmin || (state.session && state.session.type==='student' && state.session.university && state.session.major)) ? '' : 'الجامعة والتخصص ثم '}المادة، ثم طبيعة الأسئلة والمحاضرات، ونمط الاختبار، ثم ابدأ — كل ذلك في هذه الصفحة</p>
        ${universityBlock}
        ${majorBlock}
        <div class="bank-block">
          <div class="bank-block-label">المادة</div>
          <div style="display:flex; flex-direction:column; gap:8px;">${courseCardsHtml}</div>
          ${noEligibleHint}
        </div>
        ${natureBlock}
        ${lecturesBlock}
        ${countBlock}
        ${modeBlock}
        ${startBlock}
      </div>
    </div>
  </section>`;
}

/* ---------------- My Notes: صفحة مستقلة تظهر لما الطالب يضغط زر My Notes ----------------
   فيها كل الأسئلة اللي حفظها الطالب أثناء الاختبار أو مراجعة النتيجة. */
function pageMyNotes(){
  const savedQs = mySavedQuestions();
  const cards = savedQs.map(q=>{
    const course = state.courses.find(c=>c.id===q.courseId);
    return `
    <div class="q-card">
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:4px;">
        ${course ? `<span class="q-tag i18n-skip" style="background:var(--teal-light); color:var(--teal);">${escapeHtml(course.title)}</span>` : '<span></span>'}
        <button type="button" class="btn danger small" data-toggle-save="${q.id}">${ICONS.trash} Remove</button>
      </div>
      ${qNotesHtml(q)}
      <div class="q-text i18n-skip" dir="ltr" style="text-align:left;">${renderRichContent(q.question)}</div>
      ${questionContentHtml(q)}
      ${q.explanation ? explainBoxHtml(renderRichContent(q.explanation)) : ''}
    </div>`;
  }).join('');

  return `
  <section class="section">
    <div class="wizard-wrap">
      <div style="margin-bottom:18px;"><button class="btn small" id="backFromNotesBtn">→ رجوع لبنك الأسئلة</button></div>
      <div class="section-head" style="margin-bottom:24px;">
        <div class="eyebrow">MY NOTES</div>
        <h2 dir="ltr">📌 My Notes</h2>
        <p>Questions you save while practicing show up here for quick review, in English.</p>
      </div>
      ${savedQs.length ? cards : `<div class="empty-state"><h3 dir="ltr">No saved questions yet</h3><p dir="ltr">Tap "Save to My Notes" on any question during a quiz or in your results to add it here.</p></div>`}
    </div>
  </section>`;
}

/* ---------------- نظام التصفح: كل الأسئلة تحت بعض، مجاوبة ومع التفسير (قراءة فقط) ----------------
   ما بتسجّل أي محاولة، فلا تأثر على إحصائيات الطالب. */
function pageBankBrowse(){
  const isStudent = state.session && state.session.type === 'student';
  const total = quiz.pool.length;
  const cards = quiz.pool.map((q,i) => {
    const saved = isStudent && isQuestionSaved(q.id);
    const saveBtnHtml = isStudent
      ? `<button type="button" class="btn small ${saved?'teal solid':''}" data-toggle-save="${q.id}">${saved ? '★ Saved to My Notes' : '☆ Save to My Notes'}</button>`
      : '';
    const answerHtml = (q.type || 'mcq') === 'mcq'
      ? `<div class="quiz-options i18n-skip" dir="ltr" style="text-align:left;">${(q.options||[]).map((opt,oi)=>`<div class="q-opt-badge ${oi===q.correctIndex?'correct':''}">${quizOptionBadgeHtml(oi, opt)}</div>`).join('')}</div>`
      : questionContentHtml(q);
    return `
    <div class="q-card">
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
        <span style="display:flex; align-items:center; gap:8px;">
          <b dir="ltr">${i+1} / ${total}</b>
          <span class="q-tag ${q.nature==='ref'?'ref':'past'}">${natureLabel(q.nature)}</span>
        </span>
        ${saveBtnHtml}
      </div>
      ${qNotesHtml(q)}
      <div class="q-text i18n-skip" dir="ltr" style="text-align:left;">${renderRichContent(q.question)}</div>
      ${answerHtml}
      ${q.explanation ? explainBoxHtml(renderRichContent(q.explanation)) : ''}
    </div>`;
  }).join('');

  return `
  <section class="section">
    <div class="wizard-wrap">
      <div class="quiz-topline">
        <button type="button" class="btn small" data-browse-back>→ رجوع لإعدادات الاختبار</button>
        <span class="quiz-mode-badge">👀 نظام التصفح</span>
      </div>
      ${cards}
      <div style="text-align:center; margin-top:22px;">
        <button type="button" class="btn teal solid small" data-browse-back>رجوع لإعدادات الاختبار</button>
      </div>
    </div>
  </section>`;
}

function pageBankNoQuestions(){
  return `<section class="section"><div class="wizard-wrap"><div class="empty-state">
    <h3>لا توجد أسئلة مطابقة</h3>
    <p>لا يوجد أسئلة كافية لهذا الاختيار. جرّب تغيير طبيعة الأسئلة أو المادة.</p>
    <div style="margin-top:18px;"><button class="btn teal solid small" id="backToCourseBtn">رجوع لإعدادات الاختبار</button></div>
  </div></div></section>`;
}

/* هل الطالب أجاب على هذا السؤال (بأي نمط كان)؟ تُستخدم لتفعيل زر "التالي" */
function isQuestionAnswered(q){
  const type = q.type || 'mcq';
  const a = quiz.answers[q.id];
  if(type === 'written') return typeof a === 'string' && a.trim().length > 0;
  if(type === 'matching') return !!a && (q.pairs||[]).length>0 && (q.pairs||[]).every((_,i)=> a[i] !== undefined);
  return a !== undefined;
}

const STATS_MIN = 1;
async function fetchQuestionStats(q, choice){
  quiz.stats = quiz.stats || {};
  if(quiz.stats[q.id] !== undefined) return;
  quiz.stats[q.id] = null;
  try{
    const { data, error } = await supabaseClient.rpc('record_answer', { p_question: String(q.id), p_choice: choice });
    if(error || !data){ delete quiz.stats[q.id]; return; }
    quiz.stats[q.id] = data;
  }catch(e){ delete quiz.stats[q.id]; return; }
  if(quiz.step === 'running' && quiz.pool[quiz.idx] === q) render();
}
function optionPercent(q, i){
  const st = quiz.stats && quiz.stats[q.id];
  if(!st || !st.total || st.total < STATS_MIN) return null;
  return Math.round(((st.counts && st.counts[i]) || 0) / st.total * 100);
}
function optionBarHtml(q, i){
  const p = optionPercent(q, i);
  return p === null ? '' : `<span class="opt-bar" style="--p:${p}%"></span>`;
}
function optionPctHtml(q, i){
  const p = optionPercent(q, i);
  return p === null ? '' : `<span class="opt-pct">${p}%</span>`;
}

function pageBankRunning(){
  const q = quiz.pool[quiz.idx];
  const total = quiz.pool.length;
  const type = q.type || 'mcq';
  const answered = quiz.answers[q.id];
  const canProceed = isQuestionAnswered(q);
  const pct = Math.round(((quiz.idx) / total) * 100);

  let bodyHtml = '';
  let revealed = false;

  if(type === 'mcq'){
    revealed = quiz.mode === 'study' && answered !== undefined;
    const optionsHtml = (q.options||[]).map((opt, i) => {
      let cls = 'q-opt-badge clickable';
      if(revealed){
        cls = 'q-opt-badge';
        if(i === q.correctIndex) cls += ' correct';
        else if(i === answered) cls += ' wrong';
      } else if(answered === i){
        cls += ' selected';
      }
      return `<button type="button" class="${cls} i18n-skip" data-answer="${i}" dir="ltr" ${revealed ? 'disabled' : ''}>${revealed ? optionBarHtml(q,i) : ''}${quizOptionBadgeHtml(i, opt)}${revealed ? optionPctHtml(q,i) : ''}</button>`;
    }).join('');
    bodyHtml = `<div class="quiz-options i18n-skip" dir="ltr">${optionsHtml}</div>`;
  } else if(type === 'written'){
    const showModel = !!(quiz.revealedWritten && quiz.revealedWritten[q.id]);
    bodyHtml = `
      <div class="written-answer-box">
        <textarea id="writtenAnswerInput" class="i18n-skip" dir="ltr" style="text-align:left;" placeholder="Type your answer here...">${escapeHtml(typeof answered==='string' ? answered : '')}</textarea>
      </div>
      ${q.modelAnswer ? `<button type="button" class="btn small" id="revealWrittenBtn">${showModel ? 'إخفاء نموذج الإجابة' : '👁 إظهار نموذج الإجابة'}</button>` : ''}
      ${showModel && q.modelAnswer ? explainBoxHtml(escapeHtml(q.modelAnswer), 'Model Answer:') : ''}
      <div style="margin-bottom:10px;"></div>
    `;
  } else if(type === 'matching'){
    const a = answered || {};
    revealed = quiz.mode === 'study' && canProceed;
    const rightOrder = shuffledIndices((q.pairs||[]).length, q.id);
    const rows = (q.pairs||[]).map((p,i)=>{
      const selVal = a[i];
      let rowCls = 'match-answer-row';
      if(revealed) rowCls += (selVal === i) ? ' correct' : ' wrong';
      const options = `<option value="">— اختر —</option>` + rightOrder.map(j=>`<option value="${j}" ${selVal===j?'selected':''}>${escapeHtml(q.pairs[j].right)}</option>`).join('');
      return `<div class="${rowCls}"><span style="min-width:140px; font-weight:700;">${i+1}. ${escapeHtml(p.left)}</span><select class="match-answer-select" data-left-index="${i}" ${revealed?'disabled':''}>${options}</select>${revealed ? (selVal===i ? ' ✅' : ' ❌') : ''}</div>`;
    }).join('');
    bodyHtml = `<div class="match-answer-list">${rows}</div>`;
  }

  const isLast = quiz.idx === total - 1;
  quiz.flagged = quiz.flagged || {};
  const answeredCount = quiz.pool.filter(isQuestionAnswered).length;
  const flaggedCount = quiz.pool.filter(x => quiz.flagged[x.id]).length;
  const isFlagged = !!quiz.flagged[q.id];
  const navResultCls = (x)=>{
    if(quiz.mode !== 'study' || !isQuestionAnswered(x)) return '';
    const ok = isQuestionCorrect(x);          // null للأسئلة الكتابية (مراجعة ذاتية) فتبقى "مُجاب" عادي
    return ok === true ? 'q-correct' : ok === false ? 'q-wrong' : '';
  };
  const navGrid = quiz.pool.map((x, i) => `<button type="button" class="exam-nb ${isQuestionAnswered(x) ? 'answered' : ''} ${navResultCls(x)} ${quiz.flagged[x.id] ? 'flagged' : ''} ${i === quiz.idx ? 'current' : ''}" data-quiz-goto="${i}" aria-label="السؤال ${i+1}">${i+1}</button>`).join('');

  const isStudent = state.session && state.session.type === 'student';
  const saved = isStudent && isQuestionSaved(q.id);
  const saveBtnHtml = isStudent
    ? `<button type="button" class="btn small ${saved?'teal solid':''}" data-toggle-save="${q.id}" style="margin-inline-start:8px;">${saved ? '★ Saved to My Notes' : '☆ Save to My Notes'}</button>`
    : '';

  return `
  <section class="section">
    <div class="exam-wrap">
      <div class="quiz-topline">
        <span>السؤال ${quiz.idx+1} من ${total}</span>
        <span class="quiz-mode-badge">${quiz.mode === 'study' ? '📖 نظام دراسي' : '⏱ نظام اختبار'}</span>
      </div>
      <div class="quiz-progress-bar"><div style="width:${pct}%;"></div></div>
      <div class="exam-layout">
      <div class="wizard-card">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <span class="q-tag ${q.nature==='ref'?'ref':'past'}">${natureLabel(q.nature)}</span>
          <span style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn small exam-flag-btn ${isFlagged ? 'on' : ''}" id="quizFlagBtn">${isFlagged ? '🚩 مُعلَّم للمراجعة' : '⚑ علّم السؤال (مشكوك فيه)'}</button>
            ${saveBtnHtml}
          </span>
        </div>
        ${qNotesHtml(q)}
        <div class="quiz-q-text i18n-skip" dir="ltr" style="text-align:left;">${renderRichContent(q.question)}</div>
        ${bodyHtml}
        ${revealed && q.explanation ? explainBoxHtml(renderRichContent(q.explanation)) : ''}
        <div class="wizard-nav">
          <button class="btn small" id="quizPrevBtn" ${quiz.idx === 0 ? 'disabled' : ''}>→ السابق</button>
          <button class="btn teal solid" id="quizNextBtn" ${canProceed ? '' : 'disabled'}>${isLast ? 'إنهاء وعرض النتيجة' : 'السؤال التالي'}</button>
        </div>
      </div>
      <aside class="exam-nav-card">
        <h4><span>🗂 الأسئلة</span><span class="exam-meta">${answeredCount} / ${total} مُجاب</span></h4>
        <div class="exam-nav-grid">${navGrid}</div>
        <div class="exam-legend">${quiz.mode === 'study'
          ? '<span><i class="g"></i>صحيحة</span><span><i class="r"></i>خاطئة</span><span><i></i>غير مُجاب</span>'
          : '<span><i class="a"></i>مُجاب</span><span><i></i>غير مُجاب</span>'}<span>🚩 مشكوك فيه (${flaggedCount})</span></div>
        <button class="btn teal solid small" id="quizFinishBtn" style="width:100%; justify-content:center;">إنهاء وتسليم</button>
      </aside>
      </div>
    </div>
  </section>
  `;
}

/* تُرجع true/false للأسئلة القابلة للتصحيح التلقائي (اختيار متعدد/توصيل)، و null للأسئلة الكتابية
   التي تحتاج مراجعة ذاتية من الطالب نفسه */
function bankConfirmFinish(){
  const unanswered = quiz.pool.map((q, i) => ({ q, i })).filter(x => !isQuestionAnswered(x.q));
  const flagged = quiz.pool.map((q, i) => ({ q, i })).filter(x => quiz.flagged && quiz.flagged[x.q.id]);
  const chips = (list) => list.map(x => `<button type="button" class="exam-nb" style="width:40px; display:inline-block; margin:3px;" data-quiz-jump="${x.i}">${x.i + 1}</button>`).join('');
  openModal(`
    <h3>تسليم الأسئلة؟</h3>
    <p style="font-size:14.5px; line-height:1.9; color:var(--muted);">أجبت عن <b style="color:var(--ink);">${quiz.pool.length - unanswered.length}</b> من ${quiz.pool.length} سؤال.</p>
    ${unanswered.length ? `<div class="form-msg error" style="text-align:start;">أسئلة بدون إجابة (${unanswered.length}):<div>${chips(unanswered)}</div></div>` : ''}
    ${flagged.length ? `<div class="form-msg" style="text-align:start; background:#fef3c7; color:#92400e;">🚩 أسئلة علّمتها للمراجعة (${flagged.length}):<div>${chips(flagged)}</div></div>` : ''}
    <div class="modal-actions"><button class="btn small" id="quizBackToQuiz">العودة للأسئلة</button><button class="btn teal solid small" id="quizConfirmSubmit">تسليم الآن</button></div>`);
  document.getElementById('quizBackToQuiz').addEventListener('click', closeModal);
  document.getElementById('quizConfirmSubmit').addEventListener('click', ()=>{
    quiz.pool.forEach(recordQuizAttempt);
    closeModal(); quiz.step = 'results'; render().then(()=> scrollToQuizTop());
  });
  document.querySelectorAll('[data-quiz-jump]').forEach(b => b.addEventListener('click', ()=>{
    closeModal(); quiz.idx = Number(b.dataset.quizJump); render().then(()=> scrollToQuizTop());
  }));
}

function isQuestionCorrect(q){
  const type = q.type || 'mcq';
  const a = quiz.answers[q.id];
  if(type === 'written') return null;
  if(type === 'matching'){
    if(!a || !(q.pairs||[]).length) return false;
    return q.pairs.every((_,i)=> a[i] === i);
  }
  return a === q.correctIndex;
}

function pageBankResults(){
  const total = quiz.pool.length;
  const gradable = quiz.pool.filter(q => (q.type||'mcq') !== 'written');
  const writtenCount = total - gradable.length;
  const correct = gradable.filter(q => isQuestionCorrect(q) === true).length;
  const pctScore = gradable.length ? Math.round((correct/gradable.length)*100) : 0;
  const isStudent = state.session && state.session.type === 'student';

  const review = quiz.pool.map((q,i) => {
    const type = q.type || 'mcq';
    const saved = isStudent && isQuestionSaved(q.id);
    const saveBtnHtml = isStudent
      ? `<button type="button" class="btn small ${saved?'teal solid':''}" data-toggle-save="${q.id}">${saved ? '★ Saved' : '☆ Save'}</button>`
      : '';

    let statusTag = '', bodyHtml = '';
    if(type === 'written'){
      const a = quiz.answers[q.id];
      statusTag = `<span class="ans-tag review">مراجعة ذاتية</span>`;
      bodyHtml = `<div class="i18n-skip" style="font-size:13.5px; color:var(--muted); direction:ltr; text-align:left;">إجابتك: ${a && a.trim() ? escapeHtml(a) : 'لم تُجب'}</div>
        ${q.modelAnswer ? explainBoxHtml(escapeHtml(q.modelAnswer), 'Model Answer:') : ''}`;
    } else if(type === 'matching'){
      const a = quiz.answers[q.id] || {};
      const isRight = isQuestionCorrect(q);
      statusTag = `<span class="ans-tag ${isRight?'right':'wrong'}">${isRight ? 'صحيح' : 'خاطئ'}</span>`;
      bodyHtml = (q.pairs||[]).map((p,pi)=>{
        const chosenIdx = a[pi];
        const chosenText = (chosenIdx!==undefined && q.pairs[chosenIdx]) ? q.pairs[chosenIdx].right : 'لم تُجب';
        const rowRight = chosenIdx === pi;
        return `<div class="i18n-skip" style="font-size:13px; color:${rowRight?'var(--good)':'var(--danger-dark)'}; direction:ltr; text-align:left;">${escapeHtml(p.left)} → ${escapeHtml(chosenText)}${!rowRight ? ' (الصحيح: ' + escapeHtml(p.right) + ')' : ''}</div>`;
      }).join('');
    } else {
      const chosen = quiz.answers[q.id];
      const isRight = chosen === q.correctIndex;
      statusTag = `<span class="ans-tag ${isRight?'right':'wrong'}">${isRight ? 'صحيح' : 'خاطئ'}</span>`;
      const optsHtml = (q.options||[]).map((opt,oi)=>{
        let cls = 'q-opt-badge';
        if(oi === q.correctIndex) cls += ' correct';
        else if(oi === chosen) cls += ' wrong';
        return `<div class="${cls}">${quizOptionBadgeHtml(oi, opt)}</div>`;
      }).join('');
      bodyHtml = `<div class="quiz-options i18n-skip" dir="ltr" style="margin-top:8px;">${optsHtml}</div>`;
    }

    return `
    <div class="review-item">
      ${qNotesHtml(q)}
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:10px;">
        <b class="i18n-skip" style="color:var(--ink); font-size:14px; direction:ltr; text-align:left;">${i+1}. ${renderRichContent(q.question)}</b>
        <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
          ${statusTag}
          ${saveBtnHtml}
        </div>
      </div>
      ${bodyHtml}
      ${q.explanation ? explainBoxHtml(renderRichContent(q.explanation)) : ''}
    </div>`;
  }).join('');

  return `
  <section class="section">
    <div class="wizard-wrap">
      <div class="wizard-card" style="text-align:center;">
        <h3>نتيجة الاختبار</h3>
        <div class="score-circle"><b>${pctScore}%</b><span>${correct} من ${gradable.length}</span></div>
        ${writtenCount ? `<p class="hint" style="margin-top:-14px; margin-bottom:14px;">+ ${writtenCount} سؤال كتابي يحتاج مراجعة ذاتية (غير محتسب ضمن النسبة)</p>` : ''}
        <p style="color:var(--muted); font-size:14.5px; margin-bottom:24px;">${pctScore>=70 ? 'أداء ممتاز! استمر بالمراجعة 👏' : 'لا بأس، راجع الأسئلة أدناه وحاول مجددًا 💪'}</p>
        <button class="btn teal solid small" id="newQuizBtn">بدء اختبار جديد</button>
      </div>
      <div style="margin-top:26px; text-align:start;">${review}</div>
    </div>
  </section>
  `;
}

function pageBank(){
  const isAdmin = state.session && state.session.type === 'admin';
  if((isAdmin || isTeacherSession()) && state.bankAdminView) return pageBankManage();
  if(!state.session){
    return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>سجّل الدخول أولًا</h3><p>بنك الأسئلة متاح فقط للطلاب المسجّلين. <a href="/login" style="color:var(--teal); font-weight:800;">تسجيل الدخول</a></p></div></div></section>`;
  }
  if(state.session.type === 'student' && state.bankNotesView) return pageMyNotes();
  switch(quiz.step){
    case 'no-questions': return pageBankNoQuestions();
    case 'running': return pageBankRunning();
    case 'browse': return pageBankBrowse();
    case 'results': return pageBankResults();
    default: return pageBankSetup();
  }
}

/* =========================================================
   PAGE: ADMIN ANALYTICS — لوحة إحصائيات للمشرف فقط
   (عدد الطلاب/الكورسات، توزيعهم حسب الجامعة والتخصص، أكثر الكورسات
   تفعيلًا، وتركيبة المحتوى بين مجاني/مدفوع)
   ========================================================= */
function pageAdminAnalytics(){
  if(!isAdminSession()){
    return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>غير مصرّح</h3><p>هذه الصفحة مخصّصة للمشرف فقط. <a href="/admin-login" style="color:var(--teal); font-weight:800;">تسجيل دخول المشرف</a></p></div></div></section>`;
  }

  const totalStudents = state.students.length;
  const totalCourses = state.courses.length;
  const totalLectures = state.lectures.length;
  const totalQuestions = state.questions.length;
  const totalEnrollments = state.enrollments.length;
  const totalSummaries = state.summariesCount != null ? state.summariesCount : state.summaries.length;

  const engagedPhones = new Set(state.enrollments.map(e=>e.phone));
  const engagedCount = state.students.filter(s=>engagedPhones.has(s.phone)).length;
  const engagedPct = totalStudents ? Math.round((engagedCount/totalStudents)*100) : 0;

  const uniCounts = UNIVERSITIES.map(u => ({ name:u.name, count: state.students.filter(s=>s.university===u.name).length }));
  const knownUniTotal = uniCounts.reduce((a,b)=>a+b.count,0);
  const otherUniCount = totalStudents - knownUniTotal;
  if(otherUniCount > 0) uniCounts.push({ name:'أخرى/غير محدد', count: otherUniCount });
  const maxUni = Math.max(1, ...uniCounts.map(u=>u.count));

  const majorCounts = MAJORS.map(m => ({ name:m.name, count: state.students.filter(s=>s.major===m.name).length }));
  const maxMajor = Math.max(1, ...majorCounts.map(m=>m.count));

  const courseEnrollCounts = state.courses
    .map(c => ({ title:c.title, count: enrollmentsFor(c.id).length }))
    .sort((a,b)=>b.count-a.count)
    .slice(0,5);
  const maxCourseEnroll = Math.max(1, ...courseEnrollCounts.map(c=>c.count));

  const freeCourses = state.courses.filter(c=>courseIsAllFree(c)).length;
  const paidCourses = state.courses.filter(c=>courseIsAllPaid(c)).length;
  const mixedCourses = totalCourses - freeCourses - paidCourses;

  const refQuestions = state.questions.filter(q=>q.nature==='ref').length;
  const pastQuestions = totalQuestions - refQuestions;

  const barRow = (label, count, max) => `
    <div class="analytics-row">
      <div class="analytics-row-head"><span>${escapeHtml(label)}</span><b>${count}</b></div>
      <div class="analytics-bar"><div style="width:${max ? Math.round((count/max)*100) : 0}%;"></div></div>
    </div>`;

  return `
  <section class="section">
    <div class="container">
      <div class="toolbar">
        <h2>لوحة التحليلات</h2>
        <button class="btn small" id="addTeacherBtn">👨‍🏫 إنشاء حساب مدرّس</button>
      </div>
      ${state.teachers && state.teachers.length ? `
      <div class="card-panel" style="padding:18px 20px; margin-bottom:24px;">
        <h3 style="margin-bottom:10px;">المدرّسون المسجّلون</h3>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${state.teachers.map(t=>{
            const myCourses = state.courses.filter(c=>courseHasTeacher(c, t.id));
            return `<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap; font-size:13.5px; padding-bottom:10px; border-bottom:1px solid var(--border);">
              <div>
                <div>👨‍🏫 <b>${escapeHtml(t.fullName||t.username)}</b> <span style="color:var(--muted);">(${escapeHtml(t.username)})</span></div>
                <div style="color:var(--muted); margin-top:4px;">${myCourses.length ? myCourses.map(c=>'📚 '+escapeHtml(c.title)).join(' • ') : 'غير مرتبط بأي مادة حاليًا'}</div>
              </div>
              <div style="display:flex; gap:8px; flex-shrink:0;">
                <button class="btn edit small" data-edit-teacher="${t.id}">${ICONS.edit} تعديل</button>
                <button class="btn danger small" data-del-teacher="${t.id}">${ICONS.trash} حذف</button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>` : ''}

      <div class="card-panel" style="padding:18px 20px; margin-bottom:24px;">
        <div class="toolbar" style="margin-bottom:12px;">
          <h3 style="margin:0;">الطلاب المسجّلون (${totalStudents})</h3>
          <button class="btn danger small" id="resetDeviceBtn">${ICONS.lock} إعادة تعيين أجهزة الطلاب</button>
          <input type="text" id="studentSearchInput" placeholder="🔍 ابحث بالاسم أو رقم الهاتف..." style="max-width:260px;">
        </div>
        <div id="studentsListWrap" style="display:flex; flex-direction:column; gap:10px; max-height:420px; overflow-y:auto;">
          ${totalStudents ? state.students.slice().sort((a,b)=>(a.fullName||'').localeCompare(b.fullName||'','ar')).map(s=>`
            <div class="student-row" data-student-search="${escapeHtml((s.fullName||'')+' '+s.phone)}" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; font-size:13.5px; padding-bottom:10px; border-bottom:1px solid var(--border);">
              <div>
                <div>🧑‍🎓 <b>${escapeHtml(s.fullName||'—')}</b> <span style="color:var(--muted);">(${escapeHtml(s.phone||'')})</span></div>
                <div style="color:var(--muted); margin-top:4px;">${escapeHtml(s.university||'جامعة غير محددة')} • ${escapeHtml(s.major||'تخصص غير محدد')}</div>
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn teal small" data-reset-student-pw="${escapeHtml(s.phone)}">${ICONS.lock} تعيين كلمة سر جديدة</button>
                <button class="btn small" data-reset-student-device="${escapeHtml(s.phone)}">${ICONS.lock} إعادة تعيين الجهاز</button>
                <button class="btn danger small" data-del-student="${escapeHtml(s.phone)}">${ICONS.trash} حذف</button>
              </div>
            </div>`).join('') : `<p style="color:var(--muted); font-size:13.5px;">لا يوجد طلاب مسجّلون بعد.</p>`}
        </div>
      </div>

      <div class="analytics-grid">
        <div class="analytics-kpi"><b>${totalStudents}</b><span>طالب مسجّل</span></div>
        <div class="analytics-kpi"><b>${totalCourses}</b><span>كورس</span></div>
        <div class="analytics-kpi"><b>${totalLectures}</b><span>محاضرة</span></div>
        <div class="analytics-kpi"><b>${totalQuestions}</b><span>سؤال في البنك</span></div>
        <div class="analytics-kpi"><b>${totalEnrollments}</b><span>تفعيل/اشتراك</span></div>
        <div class="analytics-kpi"><b>${engagedPct}%</b><span>نسبة الطلاب المفعّلين</span></div>
        <div class="analytics-kpi"><b>${totalSummaries}</b><span>ملخص من الطلاب</span></div>
        <div class="analytics-kpi"><b>${state.messages.length}</b><span>رسالة واردة</span></div>
      </div>

      <div class="analytics-cols">
        <div class="analytics-card">
          <h3>الطلاب حسب الجامعة</h3>
          ${uniCounts.filter(u=>u.count>0).length
            ? uniCounts.filter(u=>u.count>0).sort((a,b)=>b.count-a.count).map(u=>barRow(u.name,u.count,maxUni)).join('')
            : `<p style="color:var(--muted); font-size:13.5px;">لا يوجد طلاب مسجّلون بعد.</p>`}
        </div>
        <div class="analytics-card">
          <h3>الطلاب حسب التخصص</h3>
          ${totalStudents
            ? majorCounts.map(m=>barRow(m.name,m.count,maxMajor)).join('')
            : `<p style="color:var(--muted); font-size:13.5px;">لا يوجد طلاب مسجّلون بعد.</p>`}
        </div>
      </div>

      <div class="analytics-cols">
        <div class="analytics-card">
          <h3>الأكثر تفعيلًا (Top 5 كورسات)</h3>
          ${courseEnrollCounts.filter(c=>c.count>0).length
            ? courseEnrollCounts.filter(c=>c.count>0).map(c=>barRow(c.title,c.count,maxCourseEnroll)).join('')
            : `<p style="color:var(--muted); font-size:13.5px;">لا توجد تفعيلات بعد.</p>`}
        </div>
        <div class="analytics-card">
          <h3>تركيبة المحتوى</h3>
          ${barRow('كورسات مجانية بالكامل', freeCourses, totalCourses || 1)}
          ${barRow('كورسات مدفوعة بالكامل', paidCourses, totalCourses || 1)}
          ${barRow('كورسات بأسعار متعددة حسب القسم', mixedCourses, totalCourses || 1)}
          ${totalQuestions ? barRow('أسئلة مراجع', refQuestions, totalQuestions) : ''}
          ${totalQuestions ? barRow('أسئلة سنوات سابقة', pastQuestions, totalQuestions) : ''}
        </div>
      </div>

      <div class="toolbar" style="margin-top:30px;">
        <h2>🔔 إشعارات الطلاب</h2>
        <button class="btn teal solid small" id="sendNotifBtn">${ICONS.plus} إرسال إشعار جديد</button>
      </div>
      <div class="messages-list">
        ${state.notifications.length ? state.notifications.slice().sort((a,b)=>b.createdAt-a.createdAt).map(n=>`
          <div class="message-card">
            <div class="m-head">
              <b>${escapeHtml(n.title)}</b>
              <button class="btn danger small" data-del-notif="${escapeHtml(n.id)}">${ICONS.trash} حذف</button>
            </div>
            <p style="margin-top:4px;">${escapeHtml(n.body)}</p>
            <p style="margin-top:6px; font-size:13px; color:var(--muted);">🎯 ${escapeHtml(notifTargetLabel(n))} • ${new Date(n.createdAt).toLocaleString('ar-JO',{dateStyle:'medium',timeStyle:'short'})}</p>
          </div>`).join('') : `<p style="color:var(--muted); font-size:13.5px;">لم تُرسَل أي إشعارات بعد.</p>`}
      </div>
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: ADMIN COUPONS (كوبونات الفتح المجاني والخصم)
   ========================================================= */
function couponTargetLabel(coupon){
  if(coupon.type==='bundle'){
    const names = (coupon.bundleCourseIds||[]).map(id=>{ const c = state.courses.find(x=>x.id===id); return c ? c.title : 'مادة محذوفة'; }).join('، ');
    const scope = coupon.section ? ` — قسم ${SECTION_LABELS[coupon.section]} فقط` : '';
    if(names) return `📦 باقة تشمل: ${names}${scope}`;
    return coupon.section ? `📦 باقة — المواد من اختيار الطالب — قسم ${SECTION_LABELS[coupon.section]} فقط` : '📦 باقة — المواد من اختيار الطالب — كل الأقسام';
  }
  if(!coupon.courseId){
    return coupon.section ? `🧑‍🎓 من اختيار الطالب — قسم ${SECTION_LABELS[coupon.section]} فقط` : '🧑‍🎓 المادة من اختيار الطالب — كل الأقسام';
  }
  const course = state.courses.find(c=>c.id===coupon.courseId);
  const courseTitle = course ? course.title : 'كورس محذوف';
  return coupon.section ? `${courseTitle} — قسم ${SECTION_LABELS[coupon.section]}` : `${courseTitle} — كل الأقسام`;
}
function couponCardHtml(coupon){
  const usesLeft = couponUsesLeft(coupon);
  const usesText = coupon.maxUses==null ? `${(coupon.usedBy||[]).length} استخدام (بدون حد أقصى)` : `${(coupon.usedBy||[]).length} / ${coupon.maxUses} استخدام`;
  const typeTag = coupon.type==='free' ? `<span class="lecture-tier-tag">🆓 فتح مجاني</span>`
    : coupon.type==='bundle' ? `<span class="lecture-tier-tag locked">📦 باقة: ${(coupon.bundleTiers||[]).map(t=>`${t.n}←${t.price}`).join(' • ')}</span>`
    : `<span class="lecture-tier-tag locked">🏷️ خصم ${coupon.discountPercent}%</span>`;
  const expired = isCouponExpired(coupon);
  const expiryTag = coupon.expiresAt ? (expired
      ? `<span class="lecture-tier-tag locked" style="background:var(--danger); color:#fff;">⏰ منتهي الصلاحية</span>`
      : `<span class="lecture-tier-tag" style="margin-inline-start:6px;">⏳ ينتهي: ${new Date(coupon.expiresAt).toLocaleString('ar-JO',{dateStyle:'medium',timeStyle:'short'})}</span>`)
    : '';
  const serials = (coupon.usedBy||[]).filter(u=>u.serial);
  const serialsHtml = serials.length ? `
      <details style="margin-top:8px;">
        <summary style="cursor:pointer; font-size:13px; color:var(--teal); font-weight:700;">🔎 عرض الأرقام التسلسلية للبطاقات الصادرة (${serials.length})</summary>
        <div style="margin-top:8px; display:flex; flex-direction:column; gap:4px;">
          ${serials.map(u=>`<div style="font-size:12.5px; color:var(--muted); direction:ltr; text-align:right;">${escapeHtml(u.serial)} — ${escapeHtml(u.phone)} — ${new Date(u.usedAt).toLocaleDateString('ar-JO')}${u.courseIds ? ` — ${escapeHtml((u.courseIds||[]).map(id=>{ const c = state.courses.find(x=>x.id===id); return c ? c.title : id; }).join('، '))} — ${u.bundlePrice}` : ''}</div>`).join('')}
        </div>
        <p class="hint" style="margin-top:6px; font-size:12px;">قارن هذا الرقم مع الرقم المكتوب على بطاقة الخصم التي أرسلها الطالب؛ إن لم يتطابق فالبطاقة مزوَّرة.</p>
      </details>` : '';
  return `
    <div class="message-card">
      <div class="m-head">
        <b style="direction:ltr; font-family:monospace; letter-spacing:1px;">${escapeHtml(coupon.code)}</b>
        <div style="display:flex; gap:8px; align-items:center;">
          <button class="btn small ${coupon.active?'teal':''}" data-toggle-coupon="${coupon.id}">${coupon.active ? '✅ مفعّل' : '⏸️ متوقف'}</button>
          <button class="btn danger small" data-del-coupon="${coupon.id}">${ICONS.trash} حذف</button>
        </div>
      </div>
      <p style="margin-top:4px;">${typeTag}${expiryTag} <span class="m-email" style="margin-inline-start:8px;">${escapeHtml(couponTargetLabel(coupon))}</span></p>
      <p style="margin-top:6px; font-size:13px; color:var(--muted);">الاستخدام: ${usesText}${coupon.note ? ` • ${escapeHtml(coupon.note)}` : ''}</p>
      ${serialsHtml}
    </div>`;
}
function bankCouponCardHtml(coupon){
  const usesText = coupon.maxUses==null ? `${(coupon.usedBy||[]).length} استخدام (بدون حد أقصى)` : `${(coupon.usedBy||[]).length} / ${coupon.maxUses} استخدام`;
  const expired = isCouponExpired(coupon);
  const expiryTag = coupon.expiresAt ? (expired
      ? `<span class="lecture-tier-tag locked" style="background:var(--danger); color:#fff;">⏰ منتهي الصلاحية</span>`
      : `<span class="lecture-tier-tag" style="margin-inline-start:6px;">⏳ ينتهي: ${new Date(coupon.expiresAt).toLocaleString('ar-JO',{dateStyle:'medium',timeStyle:'short'})}</span>`)
    : '';
  return `
    <div class="message-card">
      <div class="m-head">
        <b style="direction:ltr; font-family:monospace; letter-spacing:1px;">${escapeHtml(coupon.code)}</b>
        <div style="display:flex; gap:8px; align-items:center;">
          <button class="btn small ${coupon.active?'teal':''}" data-toggle-bank-coupon="${coupon.id}">${coupon.active ? '✅ مفعّل' : '⏸️ متوقف'}</button>
          <button class="btn danger small" data-del-bank-coupon="${coupon.id}">${ICONS.trash} حذف</button>
        </div>
      </div>
      <p style="margin-top:4px;"><span class="lecture-tier-tag">🏦 بنك الأسئلة</span>${expiryTag}</p>
      <div class="i18n-skip" style="margin-top:8px; display:flex; flex-direction:column; gap:3px; font-size:13.5px;">
        ${(coupon.targets||[]).map(t=>`<span>• ${escapeHtml(bankTargetLabel(t))}</span>`).join('')}
      </div>
      <p style="margin-top:6px; font-size:13px; color:var(--muted);">الاستخدام: ${usesText}${coupon.note ? ` • ${escapeHtml(coupon.note)}` : ''}</p>
    </div>`;
}

function modalCreateBankCoupon(){
  if(!state.courses.length){ alert('أضف مادة واحدة على الأقل أولًا.'); return; }
  const courseOptionsHtml = state.courses.map(c=>`<option class="i18n-skip" value="${c.id}">${escapeHtml(c.title)} — ${escapeHtml(c.university)} / ${escapeHtml(c.major || 'التمريض')}</option>`).join('');
  const sectionOptionsFor = (courseId)=> `<option value="">كل الأقسام</option>` + courseSections(courseId).map(s=>`<option value="${s}">${SECTION_LABELS[s]}</option>`).join('');
  const rowHtml = ()=> `
    <div class="bank-target-row" style="display:flex; gap:8px; align-items:center; margin-bottom:8px; flex-wrap:wrap;">
      <select class="bt-course" style="flex:2; min-width:180px;">${courseOptionsHtml}</select>
      <select class="bt-section" style="flex:1; min-width:110px;">${sectionOptionsFor(state.courses[0].id)}</select>
      <button type="button" class="btn danger small bt-remove" title="إزالة">✕</button>
    </div>`;
  openModal(`
    <h3>🏦 إنشاء كوبون بنك أسئلة</h3>
    <form id="bankCouponForm">
      <div class="field">
        <label>كود الكوبون</label>
        <div style="display:flex; gap:8px;">
          <input type="text" name="code" id="bankCouponCodeInput" required value="${generateCouponCode()}" style="direction:ltr; font-family:monospace; letter-spacing:1px; text-transform:uppercase;">
          <button type="button" class="btn small" id="regenBankCouponCodeBtn">🎲 توليد</button>
        </div>
      </div>
      <div class="field">
        <label>المواد والأقسام اللي بينفتح لها بنك الأسئلة</label>
        <div id="bankTargetsList">${rowHtml()}</div>
        <button type="button" class="btn small" id="addBankTargetBtn">${ICONS.plus} إضافة مادة / قسم آخر</button>
        <p class="hint" style="margin-top:6px;">يفتح الأسئلة فقط (بدون محاضرات). اختر «كل الأقسام» لفتح كل أقسام المادة.</p>
      </div>
      <div class="field">
        <label>الحد الأقصى لعدد مرات الاستخدام (اتركه فارغًا لعدد غير محدود)</label>
        <input type="number" name="maxUses" min="1" placeholder="بدون حد أقصى">
      </div>
      <div class="field">
        <label>تاريخ ووقت انتهاء الصلاحية (اختياري)</label>
        <input type="datetime-local" name="expiresAt">
      </div>
      <div class="field"><label>ملاحظة داخلية (اختياري)</label><input type="text" name="note" placeholder="مثال: باقة بنك الفاينال"></div>
      <div id="bankCouponMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ الكوبون</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  const codeInput = document.getElementById('bankCouponCodeInput');
  document.getElementById('regenBankCouponCodeBtn').addEventListener('click', ()=>{ codeInput.value = generateCouponCode(); });
  const list = document.getElementById('bankTargetsList');
  document.getElementById('addBankTargetBtn').addEventListener('click', ()=> list.insertAdjacentHTML('beforeend', rowHtml()));
  list.addEventListener('change', (e)=>{
    if(e.target.classList.contains('bt-course')){
      const row = e.target.closest('.bank-target-row');
      row.querySelector('.bt-section').innerHTML = sectionOptionsFor(e.target.value);
    }
  });
  list.addEventListener('click', (e)=>{
    const btn = e.target.closest('.bt-remove');
    if(!btn) return;
    if(list.querySelectorAll('.bank-target-row').length > 1) btn.closest('.bank-target-row').remove();
  });
  document.getElementById('bankCouponForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const msgBox = document.getElementById('bankCouponMsg');
    const code = (fd.get('code')||'').trim().toUpperCase();
    if(!code){ msgBox.innerHTML = `<div class="form-msg error">أدخل كود الكوبون.</div>`; return; }
    if(findCouponByCode(code) || findBankCouponByCode(code)){ msgBox.innerHTML = `<div class="form-msg error">هذا الكود مستخدم مسبقًا لكوبون آخر، اختر كودًا مختلفًا.</div>`; return; }
    const seen = new Set();
    const targets = [];
    list.querySelectorAll('.bank-target-row').forEach(row=>{
      const courseId = row.querySelector('.bt-course').value;
      const section = row.querySelector('.bt-section').value || null;
      const key = courseId + '|' + (section || '');
      if(courseId && !seen.has(key)){ seen.add(key); targets.push({ courseId, section }); }
    });
    if(!targets.length){ msgBox.innerHTML = `<div class="form-msg error">اختر مادة واحدة على الأقل.</div>`; return; }
    const maxUsesRaw = fd.get('maxUses');
    const maxUses = maxUsesRaw ? Number(maxUsesRaw) : null;
    const expiresAtRaw = fd.get('expiresAt');
    const expiresAt = expiresAtRaw ? new Date(expiresAtRaw).getTime() : null;
    if(expiresAtRaw && expiresAt <= Date.now()){ msgBox.innerHTML = `<div class="form-msg error">تاريخ انتهاء الصلاحية يجب أن يكون في المستقبل.</div>`; return; }
    const newCoupon = { id:'bcp'+Date.now(), code, targets, maxUses, expiresAt, usedBy:[], active:true, note:(fd.get('note')||'').trim(), createdAt: Date.now() };
    const { error } = await supabaseClient.from('bank_coupons').insert({
      id: newCoupon.id, code, targets: targets.map(t=>({ course_id: t.courseId, section: t.section || '' })),
      max_uses: maxUses, expires_at: expiresAt, active: true, note: newCoupon.note, created_at: newCoupon.createdAt,
    });
    if(error){
      msgBox.innerHTML = `<div class="form-msg error">${error.code==='23505' ? 'هذا الكود مستخدم مسبقًا، اختر كودًا مختلفًا.' : (error.code==='42P01' || error.code==='PGRST205') ? 'جداول كوبونات البنك غير موجودة بعد — شغّل ملف bank_coupons.sql من Supabase أولًا.' : 'تعذّر حفظ الكوبون، تأكد من صلاحياتك وحاول مرة ثانية.'}</div>`;
      console.error('bank coupon insert failed', error); return;
    }
    state.bankCoupons.push(newCoupon);
    closeModal(); navigate('admin-coupons'); render();
  });
}

function pageAdminCoupons(){
  if(!isAdminSession()){
    return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>غير مصرّح</h3><p>هذه الصفحة مخصّصة للمشرف فقط. <a href="/admin-login" style="color:var(--teal); font-weight:800;">تسجيل دخول المشرف</a></p></div></div></section>`;
  }
  const coupons = state.coupons.slice().sort((a,b)=> (b.createdAt||0)-(a.createdAt||0));
  const bankCoupons = state.bankCoupons.slice().sort((a,b)=> (b.createdAt||0)-(a.createdAt||0));
  return `
  <section class="section">
    <div class="container">
      <div class="toolbar">
        <h2>🎟️ كوبونات الخصم والفتح المجاني</h2>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn teal solid" id="addCouponBtn">${ICONS.plus} إنشاء كوبون جديد</button>
          <button class="btn teal solid" id="addBankCouponBtn">🏦 إنشاء كوبون بنك أسئلة</button>
        </div>
      </div>
      <p class="hint" style="margin:-10px 0 20px;">كوبون "الفتح المجاني" يفعّل الوصول للطالب مباشرة عند إدخاله. كوبون "الخصم بنسبة" لا يخصم مبلغًا آليًا (لا يوجد دفع إلكتروني بالمنصة)، بل يولّد للطالب بطاقة خصم فيها اسمه ورقمه ونسبة الخصم ورقم تسلسلي فريد، ليحمّلها ويرسلها للدعم الفني فيتحقق المشرف من الرقم التسلسلي (من قائمة "الأرقام التسلسلية" أسفل كل كوبون) ويكمل التفعيل يدويًا. يمكن أيضًا ضبط تاريخ انتهاء صلاحية لأي كوبون.</p>
      ${coupons.length ? coupons.map(couponCardHtml).join('') : `<div class="empty-state" style="padding:26px;"><p>لا توجد كوبونات بعد.</p></div>`}
      <h2 style="margin:34px 0 8px; font-size:20px;">🏦 كوبونات بنك الأسئلة</h2>
      <p class="hint" style="margin:0 0 16px;">تفتح للطالب قسمًا (أو كل الأقسام) من مادة أو أكثر داخل بنك الأسئلة فقط، بدون فتح المحاضرات.</p>
      ${bankCoupons.length ? bankCoupons.map(bankCouponCardHtml).join('') : `<div class="empty-state" style="padding:26px;"><p>لا توجد كوبونات بنك أسئلة بعد.</p></div>`}
    </div>
  </section>`;
}

function modalCreateCoupon(){
  const courseOptions = state.courses.map(c=>`<option class="i18n-skip" value="${c.id}">${escapeHtml(c.title)} — ${escapeHtml(c.university)} / ${escapeHtml(c.major || 'التمريض')}</option>`).join('');
  const firstCourseId = state.courses[0] ? state.courses[0].id : '';
  const sectionOptionsFor = (courseId)=>{
    const secs = courseId ? courseSections(courseId) : SECTIONS;
    return `<option value="">كل الأقسام</option>` + secs.map(s=>`<option value="${s}">${SECTION_LABELS[s]}</option>`).join('');
  };
  openModal(`
    <h3>${ICONS.plus} إنشاء كوبون جديد</h3>
    <form id="couponForm">
      <div class="field">
        <label>كود الكوبون</label>
        <div style="display:flex; gap:8px;">
          <input type="text" name="code" id="couponCodeInput" required value="${generateCouponCode()}" style="direction:ltr; font-family:monospace; letter-spacing:1px; text-transform:uppercase;">
          <button type="button" class="btn small" id="regenCouponCodeBtn">🎲 توليد</button>
        </div>
      </div>
      <div class="field">
        <label>نوع الكوبون</label>
        <select name="type" id="couponTypeSelect">
          <option value="free">🆓 فتح مجاني (يفتح مباشرة عند الاستخدام)</option>
          <option value="discount">🏷️ خصم بنسبة (رسالة توضيحية فقط، التفعيل يدوي)</option>
          <option value="bundle">📦 باقة — السعر حسب عدد المواد (الطالب يختار مواده)</option>
        </select>
      </div>
      <div class="field" id="couponBundleField" style="display:none;">
        <label>جدول أسعار الباقة (السعر حسب عدد المواد التي يختارها الطالب)</label>
        <div id="bundleTierRows"></div>
        <button type="button" class="btn small" id="addBundleTierBtn">➕ إضافة صف (مادة إضافية)</button>
        <p class="hint" style="margin-top:6px;">"السعر الأصلي" اختياري ويُستخدم فقط لعرض "بدل X" على بطاقة الطالب. أقصى عدد مواد يقدر الطالب يختارها = عدد الصفوف.</p>
      </div>
      <div class="field" id="couponBundleCoursesField" style="display:none;">
        <label style="display:flex; justify-content:space-between; align-items:center;">
          <span>المواد المشمولة بالعرض (الطالب يختار من هذه المواد فقط)</span>
          <button type="button" class="btn small" id="bundleSelectAllBtn">تحديد الكل</button>
        </label>
        <div style="display:flex; flex-direction:column; gap:6px; margin-top:8px; max-height:240px; overflow:auto; padding:4px;">
          ${state.courses.map(c=>`
            <label style="display:flex; align-items:center; gap:10px; cursor:pointer; padding:8px 10px; border-radius:10px; border:1.5px solid var(--border); background:var(--card);">
              <input type="checkbox" data-bundle-allowed="${c.id}" style="width:18px; height:18px; accent-color:var(--teal);">
              <span class="i18n-skip"><b>${escapeHtml(c.title)}</b> <span style="font-size:12px; color:var(--muted);">— ${escapeHtml(c.university)} / ${escapeHtml(c.major || 'التمريض')}</span></span>
            </label>`).join('')}
        </div>
      </div>
      <div class="field" id="couponDiscountField" style="display:none;">
        <label>نسبة الخصم %</label>
        <input type="number" name="discountPercent" min="1" max="100" value="20">
      </div>
      <div class="field">
        <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:700;">
          <input type="checkbox" id="couponStudentChooseCourse" style="width:18px; height:18px; accent-color:var(--teal);">
          اترك المادة ليختارها الطالب بنفسه عند تفعيل الكوبون
        </label>
        <p class="hint" style="margin-top:6px;">بدل تحديد كورس معيّن الآن، يقدر أي طالب يستخدم هذا الكود على المادة التي يختارها هو وقت التفعيل.</p>
      </div>
      <div id="couponCourseFieldWrap" class="field">
        <label>الكورس</label>
        <select name="courseId" id="couponCourseSelect">${courseOptions}</select>
      </div>
      <div class="field">
        <label>النطاق (الأقسام المشمولة بالكوبون)</label>
        <select name="section" id="couponSectionSelect">${sectionOptionsFor(firstCourseId)}</select>
        <p class="hint" id="couponSectionHint" style="margin-top:6px; display:none;">بما أن المادة من اختيار الطالب، اختر هنا القسم (فيرست/ميد/فاينال) الذي عليه الخصم أو الفتح، وسيُطبَّق على أي مادة يختارها — بشرط أن يكون هذا القسم موجودًا فيها.</p>
      </div>
      <div class="field">
        <label>الحد الأقصى لعدد مرات الاستخدام (اتركه فارغًا لعدد غير محدود)</label>
        <input type="number" name="maxUses" min="1" placeholder="بدون حد أقصى">
      </div>
      <div class="field">
        <label>تاريخ ووقت انتهاء الصلاحية (اختياري — اتركه فارغًا لكوبون بدون تاريخ انتهاء)</label>
        <input type="datetime-local" name="expiresAt">
      </div>
      <div class="field"><label>ملاحظة داخلية (اختياري)</label><input type="text" name="note" placeholder="مثال: كوبون حملة سناب شات"></div>
      <div id="couponMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ الكوبون</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  const codeInput = document.getElementById('couponCodeInput');
  document.getElementById('regenCouponCodeBtn').addEventListener('click', ()=>{ codeInput.value = generateCouponCode(); });
  const typeSelect = document.getElementById('couponTypeSelect');
  const discountField = document.getElementById('couponDiscountField');
  typeSelect.addEventListener('change', ()=>{ discountField.style.display = typeSelect.value==='discount' ? '' : 'none'; });
  const courseSelect = document.getElementById('couponCourseSelect');
  const sectionSelect = document.getElementById('couponSectionSelect');
  courseSelect.addEventListener('change', ()=>{ sectionSelect.innerHTML = sectionOptionsFor(courseSelect.value); });
  const studentChooseCheckbox = document.getElementById('couponStudentChooseCourse');
  const courseFieldWrap = document.getElementById('couponCourseFieldWrap');
  const sectionHint = document.getElementById('couponSectionHint');
  studentChooseCheckbox.addEventListener('change', ()=>{
    const studentChooses = studentChooseCheckbox.checked;
    courseFieldWrap.style.display = studentChooses ? 'none' : '';
    courseSelect.required = !studentChooses;
    sectionHint.style.display = studentChooses ? '' : 'none';
    // في وضع اختيار الطالب، الأقسام المعروضة عامة (فيرست/ميد/فاينال) وليست تابعة لكورس محدد
    sectionSelect.innerHTML = studentChooses ? sectionOptionsFor(null) : sectionOptionsFor(courseSelect.value);
  });
  /* ---- نوع "باقة": جدول أسعار حسب عدد المواد ---- */
  const bundleField = document.getElementById('couponBundleField');
  const bundleRowsEl = document.getElementById('bundleTierRows');
  let bundleRows = [ {orig:12, price:8}, {orig:20, price:15}, {orig:24, price:20} ];
  const renderBundleRows = ()=>{
    bundleRowsEl.innerHTML = bundleRows.map((r,i)=>`
      <div style="display:flex; gap:8px; align-items:center; margin-bottom:8px;">
        <b style="min-width:72px;">${i+1} ${i===0?'مادة':'مواد'}</b>
        <input type="number" min="0" step="0.01" data-bundle-orig="${i}" value="${r.orig==null?'':r.orig}" placeholder="السعر الأصلي" style="flex:1; direction:ltr;">
        <span>←</span>
        <input type="number" min="0" step="0.01" data-bundle-price="${i}" value="${r.price==null?'':r.price}" placeholder="السعر بالكوبون" style="flex:1; direction:ltr;">
        ${(i===bundleRows.length-1 && bundleRows.length>1) ? `<button type="button" class="btn danger small" data-bundle-del="1">✕</button>` : '<span style="width:38px;"></span>'}
      </div>`).join('');
    bundleRowsEl.querySelectorAll('[data-bundle-orig]').forEach(inp=> inp.addEventListener('input', ()=>{ bundleRows[Number(inp.dataset.bundleOrig)].orig = inp.value; }));
    bundleRowsEl.querySelectorAll('[data-bundle-price]').forEach(inp=> inp.addEventListener('input', ()=>{ bundleRows[Number(inp.dataset.bundlePrice)].price = inp.value; }));
    bundleRowsEl.querySelectorAll('[data-bundle-del]').forEach(btn=> btn.addEventListener('click', ()=>{ bundleRows.pop(); renderBundleRows(); }));
  };
  renderBundleRows();
  document.getElementById('addBundleTierBtn').addEventListener('click', ()=>{ bundleRows.push({orig:'', price:''}); renderBundleRows(); });
  const syncCouponTypeUI = ()=>{
    const t = typeSelect.value;
    const isBundle = t==='bundle';
    discountField.style.display = t==='discount' ? '' : 'none';
    bundleField.style.display = isBundle ? '' : 'none';
    document.getElementById('couponBundleCoursesField').style.display = isBundle ? '' : 'none';
    const chooseField = studentChooseCheckbox.closest('.field');
    if(isBundle){
      if(chooseField) chooseField.style.display = 'none';
      courseFieldWrap.style.display = 'none';
      courseSelect.required = false;
      sectionHint.style.display = '';
      sectionSelect.innerHTML = sectionOptionsFor(null);
    } else {
      if(chooseField) chooseField.style.display = '';
      studentChooseCheckbox.dispatchEvent(new Event('change'));
    }
  };
  typeSelect.addEventListener('change', syncCouponTypeUI);
  document.getElementById('bundleSelectAllBtn').addEventListener('click', ()=>{
    const boxes = Array.from(document.querySelectorAll('[data-bundle-allowed]'));
    const allOn = boxes.every(b=>b.checked);
    boxes.forEach(b=>{ b.checked = !allOn; });
  });

  document.getElementById('couponForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const msgBox = document.getElementById('couponMsg');
    const code = (fd.get('code')||'').trim().toUpperCase();
    if(!code){ msgBox.innerHTML = `<div class="form-msg error">أدخل كود الكوبون.</div>`; return; }
    if(findCouponByCode(code) || findBankCouponByCode(code)){ msgBox.innerHTML = `<div class="form-msg error">هذا الكود مستخدم مسبقًا لكوبون آخر، اختر كودًا مختلفًا.</div>`; return; }
    const isBundle = fd.get('type')==='bundle';
    const studentChooses = isBundle || studentChooseCheckbox.checked;
    let courseId = null;
    if(!studentChooses){
      courseId = fd.get('courseId');
      if(!courseId){ msgBox.innerHTML = `<div class="form-msg error">اختر الكورس المستهدف، أو فعّل خيار "اترك المادة ليختارها الطالب".</div>`; return; }
    }
    const section = fd.get('section') || null;
    const type = fd.get('type');
    const discountPercent = type==='discount' ? Number(fd.get('discountPercent')) : null;
    if(type==='discount' && (!discountPercent || discountPercent<1 || discountPercent>100)){
      msgBox.innerHTML = `<div class="form-msg error">أدخل نسبة خصم صحيحة بين 1 و100.</div>`; return;
    }
    let bundleTiers = null, bundleCourseIds = null;
    if(type==='bundle'){
      bundleTiers = [];
      for(let i=0;i<bundleRows.length;i++){
        const priceRaw = bundleRows[i].price, origRaw = bundleRows[i].orig;
        if(priceRaw==='' || priceRaw==null || isNaN(Number(priceRaw)) || Number(priceRaw)<0){
          msgBox.innerHTML = `<div class="form-msg error">أدخل سعرًا صحيحًا في صف ${i+1} ${i===0?'مادة':'مواد'}.</div>`; return;
        }
        const tier = { n:i+1, price:Number(priceRaw) };
        if(origRaw!=='' && origRaw!=null && !isNaN(Number(origRaw)) && Number(origRaw)>0) tier.original = Number(origRaw);
        bundleTiers.push(tier);
      }
      if(!bundleTiers.length){ msgBox.innerHTML = `<div class="form-msg error">أضف صفًّا واحدًا على الأقل.</div>`; return; }
      bundleCourseIds = Array.from(document.querySelectorAll('[data-bundle-allowed]:checked')).map(b=>b.dataset.bundleAllowed);
      if(!bundleCourseIds.length){ msgBox.innerHTML = `<div class="form-msg error">اختر المواد المشمولة بالعرض.</div>`; return; }
      if(bundleTiers.length > bundleCourseIds.length){
        msgBox.innerHTML = `<div class="form-msg error">جدول الأسعار فيه ${bundleTiers.length} صفوف لكن اخترت ${bundleCourseIds.length} مواد فقط؛ احذف صفوفًا زائدة أو أضف مواد.</div>`; return;
      }
    }
    const maxUsesRaw = fd.get('maxUses');
    const maxUses = maxUsesRaw ? Number(maxUsesRaw) : null;
    const expiresAtRaw = fd.get('expiresAt');
    const expiresAt = expiresAtRaw ? new Date(expiresAtRaw).getTime() : null;
    if(expiresAtRaw && expiresAt <= Date.now()){
      msgBox.innerHTML = `<div class="form-msg error">تاريخ انتهاء الصلاحية يجب أن يكون في المستقبل.</div>`; return;
    }
    const newCoupon = {
      id:'cp'+Date.now(), code, type, discountPercent, courseId, section, bundleTiers, bundleCourseIds,
      maxUses, expiresAt, usedBy: [], active:true, note:(fd.get('note')||'').trim(), createdAt: Date.now(),
    };
    const { error: cpErr } = await supabaseClient.from('coupons').insert({
      id: newCoupon.id, code, type, discount_percent: discountPercent, course_id: courseId, section,
      ...(bundleTiers ? { bundle_tiers: bundleTiers, bundle_course_ids: bundleCourseIds } : {}),
      max_uses: maxUses, expires_at: expiresAt, active: true, note: newCoupon.note, created_at: newCoupon.createdAt,
    });
    if(cpErr){
      msgBox.innerHTML = `<div class="form-msg error">${cpErr.code==='23505' ? 'هذا الكود مستخدم مسبقًا، اختر كودًا مختلفًا.' : (bundleTiers && (cpErr.code==='PGRST204' || cpErr.code==='23514')) ? 'قاعدة البيانات غير جاهزة لكوبونات الباقات — شغّل ملف bundle_coupons.sql من Supabase SQL Editor أولًا.' : 'تعذّر حفظ الكوبون، تأكد من صلاحياتك وحاول مرة ثانية.'}</div>`;
      console.error('coupon insert failed', cpErr); return;
    }
    state.coupons.push(newCoupon);
    closeModal(); navigate('admin-coupons'); render();
  });
}

/* عميل Supabase مؤقّت ومستقل (بدون حفظ جلسة) لإنشاء حساب المدرّس دون التأثير على
   جلسة تسجيل دخول الأدمن الحالية — إنشاء مستخدم جديد عبر signUp بالعميل الرئيسي
   كان سيستبدل جلسة الأدمن بجلسة المدرّس الجديد، لذلك نستخدم عميلًا منفصلًا. */
function getTempAuthClient(){
  return supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession:false, autoRefreshToken:false } });
}

/* إنشاء حساب مدرّس جديد وربطه مباشرة بكورس محدد. صلاحيات المدرّس بعدها محدودة
   واجهيًا فقط (إضافة/تعديل/حذف محاضرات وبنك أسئلة كورسه، ورؤية عدد المشتركين)،
   دون أي حماية فعلية على مستوى قاعدة البيانات (نفس أسلوب حساب الأدمن الحالي). */
/* قائمة checkboxes لاختيار مادة واحدة أو أكثر يرتبط بها المدرّس. selectedIds تحدد
   أي المواد تكون محددة مسبقًا (تُستخدم في التعديل)، وexcludeTeacherId (إن وُجد) يوضّح
   بجانب أي مادة فيها مدرّسون آخرون أسماءهم (المادة تقدر يكون لها أكثر من مدرّس). */
function teacherCoursesCheckboxesHtml(selectedIds, excludeTeacherId){
  if(!state.courses.length) return `<p class="hint">لا توجد مواد بعد، أنشئ كورسًا أولًا.</p>`;
  return `<div style="display:flex; flex-direction:column; gap:8px; max-height:220px; overflow:auto; border:1px solid var(--border); border-radius:10px; padding:10px;">
    ${state.courses.map(c=>{
      const checked = selectedIds.includes(c.id) ? 'checked' : '';
      const otherNames = courseTeacherIds(c).filter(id=>id!==excludeTeacherId).map(id=>(state.teachers.find(t=>t.id===id)||{}).fullName).filter(Boolean);
      const otherTeacherName = otherNames.length ? otherNames.join('، ') : null;
      return `<label style="display:flex; align-items:center; gap:8px; font-size:13.5px; cursor:pointer;">
        <input type="checkbox" name="courseIds" value="${c.id}" ${checked}>
        <span>${escapeHtml(c.title)} — ${escapeHtml(c.university)} ${otherTeacherName ? `<span style="color:var(--muted);">(يدرّسها حاليًا: ${escapeHtml(otherTeacherName)} — رح يشتركون معه فيها)</span>` : ''}</span>
      </label>`;
    }).join('')}
  </div>`;
}

function modalCreateTeacher(){
  openModal(`
    <h3>${ICONS.plus} إنشاء حساب مدرّس</h3>
    <form id="teacherForm">
      <div class="field"><label>الاسم الكامل</label><input type="text" name="fullName" required></div>
      <div class="field"><label>اسم المستخدم (للدخول)</label><input type="text" name="username" required style="direction:ltr;"></div>
      <div class="field"><label>كلمة المرور</label><input type="password" name="password" required minlength="6" style="direction:ltr;"></div>
      <div class="field">
        <label>المواد المرتبطة بهذا المدرّس (يمكن اختيار أكثر من مادة)</label>
        ${teacherCoursesCheckboxesHtml([], null)}
        <p class="hint" style="margin-top:6px;">سيقدر المدرّس إدارة محاضرات وبنك أسئلة المواد المحددة فقط، ويشوف عدد المشتركين فيها.</p>
      </div>
      <div id="teacherMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">إنشاء الحساب والربط</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('teacherForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const msgBox = document.getElementById('teacherMsg');
    const fullName = (fd.get('fullName')||'').trim();
    const username = (fd.get('username')||'').trim();
    const password = fd.get('password');
    const courseIds = fd.getAll('courseIds');
    if(!fullName || !username || !password){
      msgBox.innerHTML = `<div class="form-msg error">عبّي كل الحقول أولًا.</div>`; return;
    }
    if(!supabaseClient){ msgBox.innerHTML = `<div class="form-msg error">إعدادات الاتصال بقاعدة البيانات غير مكتملة.</div>`; return; }
    const pseudoEmail = username.toLowerCase()+'@medora.app';
    const tempClient = getTempAuthClient();
    const { data, error } = await tempClient.auth.signUp({
      email: pseudoEmail, password,
      options: { data: { username, fullName } }
    });
    if(error){
      const already = /already|registered|exists/i.test(error.message||'');
      msgBox.innerHTML = `<div class="form-msg error">${already ? 'اسم المستخدم هذا محجوز بحساب موجود في نظام الدخول (Supabase Auth). إذا كنت حذفت مدرّسًا بنفس الاسم قبل، يعني حذفه الفعلي ما تم؛ احذفه من Authentication → Users في Supabase أو تأكد من نشر دالة delete-teacher.' : 'تعذّر إنشاء الحساب: ' + escapeHtml(error.message||'')}</div>`; return;
    }
    if(!data.user){ msgBox.innerHTML = `<div class="form-msg error">تعذّر إنشاء الحساب.</div>`; return; }
    /* منح دور المدرّس يتم من السيرفر عبر دالة محمية (تتحقق إن المستدعي أدمن) وبجلسة الأدمن، مو بجلسة الحساب المؤقت */
    const { error: roleErr } = await supabaseClient.rpc('set_teacher_role', { p_user: data.user.id });
    if(roleErr){ msgBox.innerHTML = `<div class="form-msg error">تم إنشاء الحساب لكن تعذّر منحه صلاحية المدرّس: ${escapeHtml(roleErr.message||'')}</div>`; return; }
    state.teachers.push({ id: data.user.id, username, fullName });
    await setData('teachers', state.teachers, true);
    state.courses.forEach(c=>{ if(courseIds.includes(c.id)) setCourseTeacher(c, data.user.id, true); });
    await setData('courses', state.courses, true);
    closeModal(); navigate('admin-analytics'); render();
  });
}

/* تعديل بيانات مدرّس موجود: الاسم الظاهر + المواد المرتبطة به.
   ملاحظة: تغيير اسم المستخدم/كلمة المرور غير متاح من هون لأنه يتطلب مفتاح
   إداري (service role) على سيرفر خلفي، وهذا الملف لا يحتوي على مفتاح كهذا
   عمدًا حفاظًا على أمان قاعدة البيانات (أي زائر يقدر يشوف كود الصفحة). */
function modalEditTeacher(teacherId){
  const teacher = state.teachers.find(t=>t.id===teacherId);
  if(!teacher) return;
  const currentCourseIds = state.courses.filter(c=>courseHasTeacher(c, teacherId)).map(c=>c.id);
  openModal(`
    <h3>${ICONS.edit} تعديل بيانات المدرّس</h3>
    <form id="editTeacherForm">
      <div class="field"><label>الاسم الكامل</label><input type="text" name="fullName" value="${escapeHtml(teacher.fullName||'')}" required></div>
      <p class="hint">اسم المستخدم: <b style="direction:ltr; display:inline-block;">${escapeHtml(teacher.username)}</b> — لتغيير اسم المستخدم أو كلمة المرور، احذف الحساب وأنشئ حسابًا جديدًا.</p>
      <div class="field">
        <label>المواد المرتبطة بهذا المدرّس</label>
        ${teacherCoursesCheckboxesHtml(currentCourseIds, teacherId)}
      </div>
      <div id="editTeacherMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ التعديلات</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('editTeacherForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const msgBox = document.getElementById('editTeacherMsg');
    const fullName = (fd.get('fullName')||'').trim();
    if(!fullName){ msgBox.innerHTML = `<div class="form-msg error">أدخل الاسم الكامل.</div>`; return; }
    const selectedCourseIds = fd.getAll('courseIds');
    teacher.fullName = fullName;
    await setData('teachers', state.teachers, true);
    state.courses.forEach(c=>{
      if(selectedCourseIds.includes(c.id)) setCourseTeacher(c, teacherId, true);
      else if(courseHasTeacher(c, teacherId)) setCourseTeacher(c, teacherId, false);
    });
    await setData('courses', state.courses, true);
    closeModal(); navigate('admin-analytics'); render();
  });
}

/* حذف حساب مدرّس: (1) إزالته من قائمة المدرّسين، (2) فك ربطه عن كل موادّه
   فورًا، (3) حذف حسابه الفعلي من نظام الدخول (Supabase Auth) عبر Edge
   Function خاصة (delete-teacher) تشتغل بمفتاح service role على السيرفر —
   هذا المفتاح لا يوضع أبدًا بهذا الملف الأمامي لأنه يعطي صلاحية كاملة على
   قاعدة البيانات، لهيك تم عزله بدالة سحابية منفصلة يتحقق فيها إنه المستخدم
   المتصل فعلًا هو admin قبل تنفيذ الحذف. بعد هذا الحذف الفعلي، يقدر أي حد
   يسجّل حساب مدرّس جديد بنفس اسم المستخدم من غير مشاكل "already registered". */
async function deleteTeacher(teacherId){
  /* أولًا نحذف حساب الدخول فعليًا من Supabase Auth. إذا فشل الحذف نوقف العملية ونبلّغ الأدمن،
     بدل ما نحذفه من القوائم ويضل محجوز بالـ Auth (وهاد سبب رسالة "already registered" عند إعادة إنشائه). */
  let authErr = '';
  try{
    const { data, error } = await supabaseClient.functions.invoke('delete-teacher', { body: { teacherId } });
    if(error || (data && data.error)){
      authErr = (data && data.error) || '';
      if(!authErr && error && error.context && typeof error.context.json === 'function'){
        try{ const b = await error.context.json(); authErr = b.error || b.message || JSON.stringify(b); }catch(_){}
      }
      if(!authErr && error) authErr = error.message || 'خطأ غير معروف';
    }
  }catch(e){
    authErr = 'خطأ اتصال: ' + (e && e.message ? e.message : e);
  }
  if(authErr){
    console.error('تعذّر حذف حساب الدخول فعليًا من Auth:', authErr);
    alert('تعذّر حذف حساب المدرّس من نظام الدخول، لذلك لم يتم الحذف.\nالسبب: ' + authErr);
    return;
  }
  state.teachers = state.teachers.filter(t=>t.id!==teacherId);
  await setData('teachers', state.teachers, true);
  let coursesChanged = false;
  state.courses.forEach(c=>{ if(courseHasTeacher(c, teacherId)){ setCourseTeacher(c, teacherId, false); coursesChanged = true; } });
  if(coursesChanged) await setData('courses', state.courses, true);
}

/* تعيين كلمة سر مؤقتة جديدة لطالب نسي كلمة سره (من لوحة الأدمن).
   كلمات السر مخزّنة مشفّرة (hash) في Supabase Auth ولا يمكن قراءتها أبدًا،
   لذلك الحل الصحيح هو تعيين كلمة جديدة عبر Edge Function (admin-reset-student-password)
   تعمل بمفتاح service role على السيرفر وتتحقق أن المتصل أدمن. */
function modalAdminResetStudentPassword(phone){
  const student = state.students.find(s=>s.phone===phone);
  const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rnd = new Uint32Array(8); crypto.getRandomValues(rnd);
  const suggested = Array.from(rnd).map(n=>chars[n % chars.length]).join('');
  openModal(`
    <h3>${ICONS.lock} تعيين كلمة سر جديدة</h3>
    <p style="color:var(--muted); font-size:14.5px;">الطالب: <b>${escapeHtml(student ? (student.fullName||phone) : phone)}</b> (${escapeHtml(phone)})</p>
    <form id="adminResetPwForm">
      <div class="field"><label>كلمة السر الجديدة</label><input type="text" name="newPassword" value="${suggested}" required minlength="6" style="direction:ltr;"></div>
      <div id="adminResetPwMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('adminResetPwForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const newPassword = new FormData(e.target).get('newPassword').trim();
    const msgBox = document.getElementById('adminResetPwMsg');
    if(newPassword.length < 6){ msgBox.innerHTML = `<div class="form-msg error">كلمة السر يجب أن تكون 6 أحرف على الأقل.</div>`; return; }
    msgBox.innerHTML = `<div class="form-msg">جارٍ الحفظ...</div>`;
    try{
      const { data, error } = await supabaseClient.functions.invoke('admin-reset-student-password', { body: { phone, newPassword } });
      if(error || (data && data.error)){
        let reason = (data && data.error) || '';
        if(!reason && error && error.context && typeof error.context.json === 'function'){
          try{ const b = await error.context.json(); reason = b.error || b.message || JSON.stringify(b); }catch(_){}
        }
        if(!reason && error) reason = error.message || '';
        msgBox.innerHTML = `<div class="form-msg error">تعذّر التعيين: ${escapeHtml(reason)}</div>`; return;
      }
      msgBox.innerHTML = `<div class="form-msg success">تم ✅ أرسل للطالب كلمة السر هاي: <b style="direction:ltr; display:inline-block; user-select:all;">${escapeHtml(newPassword)}</b><br>ويقدر يغيّرها بعد الدخول من إعدادات حسابه.</div>`;
      e.target.querySelector('button[type=submit]').style.display = 'none';
    }catch(err){
      msgBox.innerHTML = `<div class="form-msg error">خطأ في الاتصال، حاول مرة أخرى.</div>`;
    }
  });
}

/* حذف حساب طالب من لوحة تحكم الأدمن: (1) إزالته فورًا من مصفوفة الطلاب
   (medora_data/students) — وهذا هو المصدر اللي تُبنى منه أعداد لوحة
   التحليلات، فالعدد بينحدّث فورًا بمجرد الحذف، (2) فك ربطه عن كل تفعيلاته
   وملخصاته المحفوظة محليًا حتى ما تضل بيانات يتيمة، (3) حذف حسابه الفعلي
   من نظام الدخول (Supabase Auth) عبر Edge Function خاصة (delete-student)
   تشتغل بمفتاح service role على السيرفر — نفس أسلوب حذف المدرّس تمامًا،
   لأن مفتاح service role لا يوضع أبدًا بهذا الملف الأمامي. */
async function deleteStudent(phone){
  state.students = state.students.filter(s=>s.phone!==phone);
  try{ await supabaseClient.from('students').delete().eq('phone', phone); }catch(e){ console.error(e); }
  // الملخصات والأسئلة المحفوظة والتقدّم بتنحذف تلقائيًا (on delete cascade) مع حذف حساب الطالب من Auth
  state.summaries = state.summaries.filter(s=>s.phone!==phone);
  state.savedQuestions = state.savedQuestions.filter(q=>q.phone!==phone);
  state.enrollments = state.enrollments.filter(e=>e.phone!==phone);
  try{ await supabaseClient.from('enrollments').delete().eq('phone', phone); }catch(e){ console.error(e); }
  try{ await supabaseClient.from('enrollment_notes').delete().eq('phone', phone); }catch(e){ console.error(e); }
  Object.keys(state.enrollmentNotes || {}).forEach(k=>{ if(k.endsWith('|'+phone)) delete state.enrollmentNotes[k]; });
  state.lectureProgress = state.lectureProgress.filter(p=>p.phone!==phone);
  try{
    const { data, error } = await supabaseClient.functions.invoke('deleteStudent-phone-', { body: { phone } });
    if(error || (data && data.error)){
      let reason = (data && data.error) || '';
      if(!reason && error && error.context && typeof error.context.json === 'function'){
        try{ const b = await error.context.json(); reason = b.error || b.message || JSON.stringify(b); }catch(_){}
      }
      if(!reason && error) reason = error.message || 'خطأ غير معروف';
      console.error('تعذّر حذف حساب الدخول فعليًا من Auth:', reason);
      alert('تنبيه: تم حذف الطالب من قوائم الموقع، لكن حسابه الفعلي على Supabase Auth لم يُحذف (خطأ: ' + reason + '). راجعي الأمر يدويًا.');
    }
  }catch(e){
    console.error('تعذّر حذف حساب الدخول فعليًا من Auth:', e);
    alert('تنبيه: تم حذف الطالب من قوائم الموقع، لكن حسابه الفعلي على Supabase Auth لم يُحذف (خطأ اتصال). راجعي الأمر يدويًا.');
  }
}

/* =========================================================
   PAGE: ABOUT
   ========================================================= */
/* =========================================================
   PAGE: مكتبة التمريض (Books Library) — بنية شجرية
   state.books[] عبارة عن عقد (nodes) بنوعين:
     - type:'folder' → parentId=null تعتبر "مادة" (المستوى الجذري)،
       وparentId مش null تعتبر مجلد فرعي جوا مادة/مجلد آخر (تعشيش بلا حد).
     - type:'file'   → ملف فعلي (رابط PDF) جوا أي مادة/مجلد.
   نفس نمط التخزين المستخدم بباقي المشروع: setData('books', ..., true).
   التنقّل بين المجلدات محلي بالواجهة (state.libraryOpenPath: سلسلة id لكل مستوى مفتوح) بدون
   تغيير الرابط، بنفس فكرة معالج بنك الأسئلة (quiz state). */
function libraryNode(id){ return (state.books||[]).find(n=>n.id===id); }
/* بترجع أولاد مستوى معيّن مرتّبين حسب حقل order (وإذا مش موجود، حسب تاريخ الإنشاء كخيار احتياطي)
   عشان يقدر الأدمن يتحكّم بترتيب المجلدات/الملفات (زر تحريك لأعلى/لأسفل). */
function libraryChildren(parentId){
  const arr = (state.books||[]).filter(n=>(n.parentId||null)===(parentId||null));
  arr.sort((a,b)=> (a.order ?? a.createdAt ?? 0) - (b.order ?? b.createdAt ?? 0));
  return arr;
}
/* بتبدّل ترتيب عنصر مع جاره (لأعلى dir=-1 أو لأسفل dir=1) بين إخوته بنفس المستوى فقط. */
function moveLibraryNodeOrder(id, dir){
  const node = libraryNode(id); if(!node) return false;
  const siblings = libraryChildren(node.parentId||null);
  const idx = siblings.findIndex(n=>n.id===id);
  const swapIdx = idx + dir;
  if(idx<0 || swapIdx<0 || swapIdx>=siblings.length) return false;
  siblings.forEach((n,i)=>{ if(typeof n.order !== 'number') n.order = i; });
  const other = siblings[swapIdx];
  const tmp = node.order; node.order = other.order; other.order = tmp;
  return true;
}
/* بترجع قائمة كل المجلدات (بنية شجرية مسطّحة مع depth للمسافات البادئة) لاستخدامها
   بقائمة اختيار "الوجهة" عند نقل عنصر. excludeIds بتستثني العنصر نفسه وكل أحفاده
   (عشان ما نقدر ننقل مجلد جوا نفسه أو جوا مجلد فرعي تابع له). */
function libraryFolderOptionsTree(excludeIds){
  const acc = [];
  function walk(parentId, depth){
    libraryChildren(parentId).filter(n=>n.type==='folder' && !excludeIds.has(n.id)).forEach(f=>{
      acc.push({ id:f.id, title:f.title, depth });
      walk(f.id, depth+1);
    });
  }
  walk(null, 0);
  return acc;
}
function libraryBreadcrumb(id){
  const trail = [];
  let cur = id ? libraryNode(id) : null;
  while(cur){ trail.unshift(cur); cur = cur.parentId ? libraryNode(cur.parentId) : null; }
  return trail;
}
function libraryDescendantIds(id){
  const direct = (state.books||[]).filter(n=>n.parentId===id);
  let all = direct.map(n=>n.id);
  direct.forEach(n=>{ if(n.type==='folder') all = all.concat(libraryDescendantIds(n.id)); });
  return all;
}
function deleteLibraryNode(id){
  const idsToRemove = new Set([id, ...libraryDescendantIds(id)]);
  state.books = state.books.filter(n=>!idsToRemove.has(n.id));
}

/* نافذة نقل مجلد/ملف إلى مجلد آخر (أو إلى الجذر إذا كان مجلد). تبني قائمة اختيار
   بكل المجلدات المتاحة كوجهة (باستثناء العنصر نفسه وأي مجلد فرعي تابع له، منعًا لحلقة لا نهائية). */
function modalMoveNode(id){
  const n = libraryNode(id); if(!n) return;
  const excludeIds = new Set([id, ...(n.type==='folder' ? libraryDescendantIds(id) : [])]);
  const folderOptions = libraryFolderOptionsTree(excludeIds);
  const currentParentId = n.parentId || '';

  const rootOptionHtml = n.type==='folder'
    ? `<option value="" ${currentParentId===''?'selected':''}>📁 (الجذر — مستوى المواد الرئيسي)</option>`
    : '';
  const optionsHtml = folderOptions.map(f=>
    `<option value="${f.id}" ${f.id===currentParentId?'selected':''}>${'&nbsp;&nbsp;'.repeat(f.depth)}📁 ${escapeHtml(f.title)}</option>`
  ).join('');

  if(!rootOptionHtml && !optionsHtml){
    openModal(`<h3>${ICONS.edit} نقل ${n.type==='folder'?'المجلد':'الملف'}</h3><div class="empty-state"><h3>لا توجد وجهة متاحة</h3><p>أضف مجلدًا آخر أولًا حتى تقدر تنقل الملف إليه.</p></div><div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إغلاق</button></div>`);
    document.getElementById('cancelModal').addEventListener('click', closeModal);
    return;
  }

  openModal(`
    <h3>${ICONS.edit} نقل ${n.type==='folder'?'المجلد':'الملف'} "${escapeHtml(n.title)}"</h3>
    <form id="moveNodeForm">
      <div class="field"><label>اختر الوجهة الجديدة</label>
        <select name="destination">${rootOptionHtml}${optionsHtml}</select>
      </div>
      <div id="moveMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">نقل</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('moveNodeForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const destRaw = fd.get('destination');
    const dest = destRaw ? destRaw : null;
    n.parentId = dest;
    n.order = Date.now(); // نحطّه بآخر ترتيب بالوجهة الجديدة
    await setData('books', state.books, true);
    state.libraryOpenPath = []; // نصفّر مسار الفتح لأن بنية الشجرة تغيّرت
    closeModal(); render();
  });
}

/* حقن تنسيقات صفوف الأكورديون (مرة واحدة فقط) — لا يوجد ملف CSS خارجي بمتناولنا هنا */
function libraryEnsureAccordionStyles(){
  if(document.getElementById('libAccordionStyles')) return;
  const style = document.createElement('style');
  style.id = 'libAccordionStyles';
  style.textContent = `
    /* ====== شريط المسار (Breadcrumb) ====== */
    .lib-breadcrumb{ display:flex; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:20px; }
    .lib-crumb{ padding:7px 16px; border-radius:999px; background:rgba(20,184,201,.08); border:1px solid rgba(20,184,201,.18); font-weight:700; font-size:13.5px; color:var(--muted,#7c93a3); cursor:pointer; transition:background .15s ease, color .15s ease, border-color .15s ease; white-space:nowrap; }
    .lib-crumb:hover{ background:rgba(20,184,201,.16); color:var(--teal,#0f9d8f); }
    .lib-crumb.home{ color:var(--teal,#0f9d8f); }
    .lib-crumb.active{ background:var(--teal,#0f9d8f); border-color:var(--teal,#0f9d8f); color:#fff; cursor:default; }
    .lib-crumb-sep{ color:var(--muted,#7c93a3); opacity:.5; font-size:14px; }

    /* ====== زر الرجوع + عنوان المكان الحالي ====== */
    .lib-back-btn{ display:inline-flex; align-items:center; gap:10px; padding:11px 20px; border-radius:14px; border:1.5px solid var(--teal,#0f9d8f); background:rgba(20,184,201,.1); color:var(--teal,#0f9d8f); font:inherit; font-weight:800; font-size:15px; cursor:pointer; margin-bottom:14px; max-width:100%; transition:background .15s ease, transform .15s ease; }
    .lib-back-btn:hover{ background:rgba(20,184,201,.2); transform:translateX(3px); }
    [dir="ltr"] .lib-back-btn:hover{ transform:translateX(-3px); }
    .lib-back-btn .lib-back-arrow{ display:inline-block; font-size:18px; line-height:1; }
    [dir="ltr"] .lib-back-btn .lib-back-arrow{ transform:scaleX(-1); }
    .lib-back-btn .lib-back-label{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .lib-back-bottom{ margin:6px 0 0; }
    .lib-current{ display:flex; align-items:center; gap:12px; margin:2px 0 18px; padding:14px 16px; border-radius:16px; background:linear-gradient(160deg, rgba(124,92,246,.1), rgba(124,92,246,.03)); border:1px solid rgba(124,92,246,.2); }
    .lib-current-ic{ font-size:26px; }
    .lib-current-title{ font-weight:800; font-size:18px; line-height:1.3; }
    .lib-current-hint{ font-size:13px; font-weight:700; color:var(--muted,#7c93a3); margin-top:3px; }
    body.dark .lib-back-btn{ background:rgba(20,184,201,.14); }
    body.dark .lib-current{ background:rgba(124,92,246,.12); }

    /* ====== شبكة المجلدات (بطاقات) ====== */
    .lib-section-label{ font-size:13px; font-weight:800; color:var(--muted,#7c93a3); margin:4px 2px 12px; letter-spacing:.2px; }
    .lib-grid{ display:grid; grid-template-columns:repeat(auto-fill, minmax(168px, 1fr)); gap:16px; margin-bottom:28px; }
    .lib-card{ position:relative; border-radius:20px; padding:26px 14px 18px; display:flex; flex-direction:column; align-items:center; gap:10px; text-align:center; cursor:pointer; background:var(--card,#fff); border:1px solid rgba(20,184,201,.16); box-shadow:0 1px 3px rgba(15,23,42,.04); transition:transform .18s ease, box-shadow .18s ease, border-color .18s ease; overflow:hidden; }
    .lib-card::before{ content:''; position:absolute; inset-inline-start:0; top:0; width:38%; height:8px; background:rgba(20,184,201,.35); border-radius:0 0 10px 0; }
    .lib-card:hover{ transform:translateY(-5px); box-shadow:0 12px 28px rgba(20,184,201,.18); border-color:rgba(20,184,201,.4); }
    .lib-card-folder::before{ background:rgba(124,92,246,.35); }
    .lib-card-folder{ border-color:rgba(124,92,246,.18); }
    .lib-card-folder:hover{ box-shadow:0 12px 28px rgba(124,92,246,.18); border-color:rgba(124,92,246,.4); }
    .lib-card-icon-wrap{ width:60px; height:60px; border-radius:18px; display:flex; align-items:center; justify-content:center; font-size:26px; background:linear-gradient(160deg, rgba(20,184,201,.18), rgba(20,184,201,.06)); color:var(--teal,#0f9d8f); }
    .lib-card-folder .lib-card-icon-wrap{ background:linear-gradient(160deg, rgba(124,92,246,.18), rgba(124,92,246,.06)); color:#7c5cf6; }
    .lib-card-title{ font-weight:800; font-size:14.5px; line-height:1.35; }
    .lib-card-count{ font-size:11.5px; font-weight:700; color:var(--muted,#7c93a3); background:rgba(124,150,166,.12); padding:2px 10px; border-radius:999px; }
    .lib-card-admin{ position:absolute; inset-inline-start:8px; top:8px; display:flex; gap:4px; opacity:0; transform:translateY(-4px); transition:opacity .15s ease, transform .15s ease; }
    .lib-card:hover .lib-card-admin, .lib-card:focus-within .lib-card-admin{ opacity:1; transform:translateY(0); }
    .lib-card-admin .btn{ padding:3px 7px; font-size:12px; }

    /* ====== قائمة الملفات ====== */
    .lib-files-list{ display:flex; flex-direction:column; gap:10px; }
    .lib-file-item{ display:flex; align-items:center; justify-content:space-between; gap:14px; padding:13px 16px; border-radius:14px; background:var(--card,#fff); border:1px solid rgba(124,92,246,.16); cursor:pointer; transition:box-shadow .15s ease, border-color .15s ease, transform .15s ease; }
    .lib-file-item:hover{ box-shadow:0 8px 20px rgba(124,92,246,.14); border-color:rgba(124,92,246,.4); transform:translateX(-2px); }
    [dir="rtl"] .lib-file-item:hover{ transform:translateX(2px); }
    .lib-file-main{ display:flex; align-items:center; gap:12px; min-width:0; }
    .lib-file-icon-wrap{ width:40px; height:40px; flex:none; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:17px; background:linear-gradient(160deg, rgba(124,92,246,.18), rgba(124,92,246,.06)); color:#7c5cf6; }
    .lib-file-text{ min-width:0; }
    .lib-file-title{ font-weight:700; font-size:14.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .lib-file-author{ font-size:12px; color:var(--muted,#7c93a3); font-weight:600; direction:ltr; unicode-bidi:plaintext; text-align:left; margin-top:2px; }
    .lib-file-actions{ display:flex; align-items:center; gap:6px; flex:none; }
    .lib-file-open-hint{ font-size:12.5px; font-weight:700; color:var(--teal,#0f9d8f); display:flex; align-items:center; gap:4px; }

    body.dark .lib-crumb{ background:rgba(20,184,201,.1); border-color:rgba(20,184,201,.25); }
    body.dark .lib-card, body.dark .lib-file-item{ background:rgba(255,255,255,.03); }
    body.dark .lib-card{ border-color:rgba(20,184,201,.2); }
    body.dark .lib-card-folder{ border-color:rgba(124,92,246,.25); }
    body.dark .lib-file-item{ border-color:rgba(124,92,246,.22); }
    body.dark .lib-card-count{ background:rgba(255,255,255,.06); }
  `;
  document.head.appendChild(style);
}

/* أزرار التحكّم بترتيب/نقل عنصر (أدمن فقط) — نفس الشكل لأي عنصر (مجلد أو ملف) */
function libraryOrderMoveButtonsHtml(id){
  return `
    <button class="btn small" data-move-node-up="${id}" title="تحريك لأعلى">⬆️</button>
    <button class="btn small" data-move-node-down="${id}" title="تحريك لأسفل">⬇️</button>
    <button class="btn small" data-move-node="${id}" title="نقل إلى مجلد آخر">📦</button>
  `;
}

function libraryFileRowHtml(f, isAdmin){
  return `
  <div class="lib-file-item" data-open-file="${escapeHtml(f.fileUrl)}">
    <div class="lib-file-main">
      <span class="lib-file-icon-wrap">${ICONS.book}</span>
      <div class="lib-file-text">
        <div class="lib-file-title i18n-skip">${escapeHtml(f.title)}</div>
        ${f.author ? `<div class="lib-file-author i18n-skip">✍️ ${escapeHtml(f.author)}</div>` : ''}
      </div>
    </div>
    <div class="lib-file-actions">
      ${isAdmin ? `
        ${libraryOrderMoveButtonsHtml(f.id)}
        <button class="btn edit small" data-edit-file="${f.id}">${ICONS.edit}</button>
        <button class="btn danger small" data-del-node="${f.id}">${ICONS.trash}</button>
      ` : `<span class="lib-file-open-hint">فتح ⟵</span>`}
    </div>
  </div>`;
}

function pageLibrary(){
  const isAdmin = state.session && state.session.type === 'admin';
  if(!isAdmin && !isLibraryAllowed()){
    return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>المكتبة غير متاحة حاليًا</h3><p>تم إيقاف مكتبة التمريض مؤقتًا من قبل الإدارة، حاول لاحقًا.</p></div></div></section>`;
  }
  libraryEnsureAccordionStyles();

  const openPath = Array.isArray(state.libraryOpenPath) ? state.libraryOpenPath : [];
  const currentId = openPath.length ? openPath[openPath.length - 1] : null;
  const trail = currentId ? libraryBreadcrumb(currentId) : []; // عقد الأسلاف + العنصر الحالي، من الجذر للأعمق
  const depthForNewChild = trail.length; // العمق الذي ستُفتح عنده أي بطاقة مجلد ضمن هذا المستوى

  /* شريط المسار: الرئيسية دائمًا، ثم كل مستوى تحته قابل للنقر للرجوع له مباشرة */
  const breadcrumbHtml = `
    <div class="lib-breadcrumb">
      <span class="lib-crumb home${!currentId ? ' active' : ''}" data-lib-crumb-depth="0">🏠 مكتبة التمريض</span>
      ${trail.map((n, idx) => `
        <span class="lib-crumb-sep">‹</span>
        <span class="lib-crumb${idx === trail.length - 1 ? ' active' : ''}" data-lib-crumb-depth="${idx+1}">${escapeHtml(n.title)}</span>
      `).join('')}
    </div>`;

  /* زر رجوع واضح: يوضّح للطالب وين راح يرجع (المجلد الأب أو الصفحة الرئيسية للمكتبة) */
  const parentNode = trail.length >= 2 ? trail[trail.length - 2] : null;
  const backBtnHtml = (extraCls) => `
    <button type="button" class="lib-back-btn${extraCls ? ' ' + extraCls : ''}" data-lib-back>
      <span class="lib-back-arrow">→</span>
      <span class="lib-back-label">رجوع إلى ${parentNode ? `<span class="i18n-skip">${escapeHtml(parentNode.title)}</span>` : 'مكتبة التمريض'}</span>
    </button>`;

  const searchTerm = arNorm(state.librarySearch);

  let folders, files;
  if(!currentId){
    // المستوى الجذري: مواد (مجلدات) فقط، قابلة للفلترة بالبحث
    const allSubjects = libraryChildren(null).filter(n=>n.type==='folder');
    folders = searchTerm ? allSubjects.filter(s => arNorm(s.title).includes(searchTerm)) : allSubjects;
    files = [];
  } else {
    const children = libraryChildren(currentId);
    folders = children.filter(n=>n.type==='folder');
    files = children.filter(n=>n.type==='file');
  }

  const isRoot = !currentId;
  const currentNode = currentId ? libraryNode(currentId) : null;
  const currentHeaderHtml = currentNode ? `
    <div class="lib-current">
      <span class="lib-current-ic">📂</span>
      <div>
        <div class="lib-current-title"><span class="i18n-skip">${escapeHtml(currentNode.title)}</span></div>
        ${folders.length ? '<div class="lib-current-hint">اختر مجلدًا للمتابعة 👇</div>' : (files.length ? '<div class="lib-current-hint">اضغط على الملف لفتحه</div>' : '')}
      </div>
    </div>` : '';

  const foldersGridHtml = folders.length ? `
    ${!isRoot ? `<div class="lib-section-label">📁 المجلدات</div>` : ''}
    <div class="lib-grid">
      ${folders.map(f=>{
        const itemCount = libraryChildren(f.id).length;
        return `
        <div class="lib-card${isRoot ? '' : ' lib-card-folder'}" data-toggle-node="${f.id}" data-depth="${depthForNewChild}">
          ${isAdmin ? `<div class="lib-card-admin">
            ${libraryOrderMoveButtonsHtml(f.id)}
            <button class="btn edit small" data-edit-folder="${f.id}">${ICONS.edit}</button>
            <button class="btn danger small" data-del-node="${f.id}">${ICONS.trash}</button>
          </div>` : ''}
          <span class="lib-card-icon-wrap">📁</span>
          <span class="lib-card-title i18n-skip">${escapeHtml(f.title)}</span>
          <span class="lib-card-count">${itemCount} عنصر</span>
        </div>`;
      }).join('')}
    </div>` : '';

  const filesListHtml = files.length ? `
    ${!isRoot && folders.length ? `<div class="lib-section-label">📄 الملفات</div>` : ''}
    <div class="lib-files-list">${files.map(f=>libraryFileRowHtml(f, isAdmin)).join('')}</div>` : '';

  const addSubjectHtml = (isAdmin && isRoot) ? `
    <div class="toolbar" style="justify-content:flex-end;">
      <button class="btn teal solid" id="addSubjectBtn">${ICONS.plus} إضافة مادة جديدة</button>
    </div>` : '';

  const addToolbarHtml = (isAdmin && !isRoot) ? `
    <div class="toolbar" style="justify-content:flex-end; gap:10px;">
      <button class="btn small" data-add-folder-to="${currentId}">${ICONS.plus} إضافة مجلد</button>
      <button class="btn teal solid small" data-add-file-to="${currentId}">${ICONS.plus} إضافة ملف</button>
    </div>` : '';

  const isEmpty = !folders.length && !files.length;
  const emptyHtml = isEmpty ? (
    isRoot && searchTerm
      ? `<div class="empty-state"><h3>لا توجد نتائج</h3><p>ما لقينا مادة باسم "${escapeHtml(state.librarySearch.trim())}"، جرّب اسمًا آخر.</p></div>`
      : isRoot
        ? `<div class="empty-state"><h3>لا توجد مواد بعد</h3><p>${isAdmin ? 'أضف مادة جديدة لتبدأ.' : 'لا يوجد محتوى هنا حتى الآن.'}</p></div>`
        : `<div class="empty-state"><h3>هذا المجلد فارغ</h3><p>${isAdmin ? 'أضف مجلدًا أو ملفًا جديدًا.' : 'لا يوجد محتوى هنا حتى الآن.'}</p></div>`
  ) : '';

  return `
  <section class="section">
    <div class="container">
      <div class="courses-hero">
        <div class="courses-hero-inner">
          <h2>مكتبة التمريض</h2>
          <p>مرجعك الدائم من كتب وملفات المواد، منظّمة داخل مجلدات لكل مادة</p>
          ${isRoot ? `
          <div class="courses-search">
            <span class="search-icon">🔍</span>
            <input type="text" id="librarySearchInput" placeholder="ابحث عن مادة..." value="${escapeHtml(state.librarySearch||'')}">
          </div>` : ''}
        </div>
      </div>
      ${addSubjectHtml}
      ${!isRoot ? backBtnHtml() : ''}
      ${!isRoot ? breadcrumbHtml : ''}
      ${!isRoot ? currentHeaderHtml : ''}
      ${!isRoot ? addToolbarHtml : ''}
      ${isEmpty ? emptyHtml : (foldersGridHtml + filesListHtml)}
      ${(!isRoot && (folders.length + files.length) > 8) ? backBtnHtml('lib-back-bottom') : ''}
    </div>
  </section>
  `;
}

function modalAddFolder(parentId){
  openModal(`
    <h3>${ICONS.plus} ${parentId ? 'إضافة مجلد جديد' : 'إضافة مادة جديدة'}</h3>
    <form id="folderForm">
      <div class="field"><label>${parentId ? 'اسم المجلد' : 'اسم المادة'}</label><input type="text" name="title" required maxlength="100" placeholder="${parentId ? 'مثال: الفصل الأول' : 'مثال: تمريض صحة الأم والطفل'}"></div>
      <div id="folderMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('folderForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = fd.get('title').trim();
    if(!title){ document.getElementById('folderMsg').innerHTML = `<div class="form-msg error">يرجى إدخال الاسم.</div>`; return; }
    state.books.push({ id:'fld'+Date.now(), type:'folder', parentId: parentId||null, title, createdAt: Date.now(), order: Date.now() });
    await setData('books', state.books, true);
    closeModal(); render();
  });
}

function modalEditFolder(id){
  const n = libraryNode(id); if(!n) return;
  openModal(`
    <h3>${ICONS.edit} تعديل ${n.parentId ? 'المجلد' : 'المادة'}</h3>
    <form id="folderEditForm">
      <div class="field"><label>الاسم</label><input type="text" name="title" required maxlength="100" value="${escapeHtml(n.title)}"></div>
      <div id="folderMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ التعديلات</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('folderEditForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = fd.get('title').trim();
    if(!title){ document.getElementById('folderMsg').innerHTML = `<div class="form-msg error">يرجى إدخال الاسم.</div>`; return; }
    n.title = title;
    await setData('books', state.books, true);
    closeModal(); render();
  });
}

function modalAddFile(parentId){
  openModal(`
    <h3>${ICONS.book} إضافة ملف جديد</h3>
    <form id="fileForm">
      <div class="field"><label>عنوان الملف</label><input type="text" name="title" required maxlength="120" placeholder="مثال: ملخص المحاضرة الأولى"></div>
      <div class="field"><label>المؤلف (اختياري)</label><input type="text" name="author" maxlength="80" placeholder="اسم المؤلف"></div>
      <div class="field">
        <label>إرفاق ملف من جهازك</label>
        <input type="file" name="fileAttach" id="libFileAttach" accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,image/jpeg,image/png,image/heic,.pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.heic">
        <div class="upload-progress hidden" id="libUploadProgress"><div class="upload-progress-fill" id="libUploadProgressFill"></div></div>
        <div class="upload-status" id="libUploadStatus"></div>
      </div>
      <div class="field"><label>أو أدخل رابط ملف جاهز (اختياري إذا أرفقت ملفًا أعلاه)</label><input type="url" name="fileUrl" id="libFileUrlInput" placeholder="https://..." style="direction:ltr; text-align:start;"></div>
      <div id="fileMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small" id="fileFormSubmitBtn">حفظ الملف</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);

  const fileInput = document.getElementById('libFileAttach');
  const titleInput = document.querySelector('#fileForm input[name="title"]');
  fileInput.addEventListener('change', ()=>{
    if(fileInput.files[0] && !titleInput.value.trim()){
      titleInput.value = fileInput.files[0].name.replace(/\.[^.]+$/, '');
    }
  });

  document.getElementById('fileForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = fd.get('title').trim();
    const manualUrl = fd.get('fileUrl').trim();
    const attached = fileInput.files[0];
    const msgBox = document.getElementById('fileMsg');
    if(!title){ msgBox.innerHTML = `<div class="form-msg error">يرجى إدخال عنوان الملف.</div>`; return; }
    if(!attached && !manualUrl){ msgBox.innerHTML = `<div class="form-msg error">أرفق ملفًا من جهازك أو أدخل رابطًا جاهزًا.</div>`; return; }

    const submitBtn = document.getElementById('fileFormSubmitBtn');
    let fileUrl = manualUrl, driveFileId = null;
    try{
      if(attached){
        submitBtn.disabled = true;
        const progWrap = document.getElementById('libUploadProgress');
        const progFill = document.getElementById('libUploadProgressFill');
        const statusEl = document.getElementById('libUploadStatus');
        progWrap.classList.remove('hidden');
        statusEl.textContent = 'جارِ رفع الملف... 0%';
        const result = await uploadLibraryFileToDrive(attached, parentId, (pct)=>{
          progFill.style.width = pct+'%';
          statusEl.textContent = 'جارِ رفع الملف... '+pct+'%';
        });
        fileUrl = result.fileUrl;
        driveFileId = result.driveFileId;
        statusEl.textContent = 'اكتمل الرفع ✓';
      }
      state.books.push({ id:'file'+Date.now(), type:'file', parentId: parentId||null, title, author: fd.get('author').trim(), fileUrl, driveFileId, createdAt: Date.now(), order: Date.now() });
      await setData('books', state.books, true);
      closeModal(); render();
    }catch(err){
      console.error('فشل رفع ملف المكتبة', err);
      if(submitBtn) submitBtn.disabled = false;
      msgBox.innerHTML = `<div class="form-msg error">${escapeHtml(err.message || 'تعذّر رفع الملف، حاول مرة أخرى.')}</div>`;
    }
  });
}

function modalEditFile(id){
  const n = libraryNode(id); if(!n) return;
  openModal(`
    <h3>${ICONS.edit} تعديل الملف</h3>
    <form id="fileEditForm">
      <div class="field"><label>عنوان الملف</label><input type="text" name="title" required maxlength="120" value="${escapeHtml(n.title)}"></div>
      <div class="field"><label>المؤلف (اختياري)</label><input type="text" name="author" maxlength="80" value="${escapeHtml(n.author||'')}"></div>
      <div class="field">
        <label>استبدال الملف من جهازك (اختياري)</label>
        <input type="file" name="fileAttach" id="libFileAttachEdit" accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,image/jpeg,image/png,image/heic,.pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.heic">
        <div class="upload-progress hidden" id="libUploadProgressEdit"><div class="upload-progress-fill" id="libUploadProgressFillEdit"></div></div>
        <div class="upload-status" id="libUploadStatusEdit"></div>
      </div>
      <div class="field"><label>رابط الملف الحالي</label><input type="url" name="fileUrl" id="libFileUrlInputEdit" value="${escapeHtml(n.fileUrl||'')}" style="direction:ltr; text-align:start;"></div>
      <div id="fileMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small" id="fileEditSubmitBtn">حفظ التعديلات</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);

  const fileInput = document.getElementById('libFileAttachEdit');

  document.getElementById('fileEditForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = fd.get('title').trim();
    const manualUrl = fd.get('fileUrl').trim();
    const attached = fileInput.files[0];
    const msgBox = document.getElementById('fileMsg');
    if(!title){ msgBox.innerHTML = `<div class="form-msg error">يرجى إدخال عنوان الملف.</div>`; return; }
    if(!attached && !manualUrl){ msgBox.innerHTML = `<div class="form-msg error">لازم يبقى فيه رابط ملف أو ترفق ملفًا بديلًا.</div>`; return; }

    const submitBtn = document.getElementById('fileEditSubmitBtn');
    let fileUrl = manualUrl, driveFileId = n.driveFileId || null;
    try{
      if(attached){
        submitBtn.disabled = true;
        const progWrap = document.getElementById('libUploadProgressEdit');
        const progFill = document.getElementById('libUploadProgressFillEdit');
        const statusEl = document.getElementById('libUploadStatusEdit');
        progWrap.classList.remove('hidden');
        statusEl.textContent = 'جارِ رفع الملف... 0%';
        const result = await uploadLibraryFileToDrive(attached, n.parentId, (pct)=>{
          progFill.style.width = pct+'%';
          statusEl.textContent = 'جارِ رفع الملف... '+pct+'%';
        });
        fileUrl = result.fileUrl;
        driveFileId = result.driveFileId;
        statusEl.textContent = 'اكتمل الرفع ✓';
      }
      n.title = title; n.author = fd.get('author').trim(); n.fileUrl = fileUrl; n.driveFileId = driveFileId;
      await setData('books', state.books, true);
      closeModal(); render();
    }catch(err){
      console.error('فشل رفع ملف المكتبة', err);
      if(submitBtn) submitBtn.disabled = false;
      msgBox.innerHTML = `<div class="form-msg error">${escapeHtml(err.message || 'تعذّر رفع الملف، حاول مرة أخرى.')}</div>`;
    }
  });
}

function injectAboutStyles(){
  if(document.getElementById('aboutStyles')) return;
  const el = document.createElement('style');
  el.id = 'aboutStyles';
  el.textContent = `
    .ab{ --ab-bg:#eaf5f8; --ab-ink:#0f4c5c; --ab-ac:#1f7a8c; --ab-card:#fff; --ab-line:#d3e6eb; --ab-txt:#17394a;
      display:grid; gap:16px; color:var(--ab-txt); font-family:'Alexandria','Readex Pro',inherit,sans-serif; }
    body.dark .ab{ --ab-bg:#0f1f26; --ab-ink:#d9f1f6; --ab-ac:#35a9c0; --ab-card:#15262e; --ab-line:#24414c; --ab-txt:#d5e6ec; }
    .ab h1,.ab h2,.ab h3{ color:var(--ab-ink); font-weight:800; margin:0; }
    .ab p{ margin:0; line-height:1.95; }
    .ab-hero{ background:var(--ab-bg); border-radius:32px; padding:clamp(24px,5vw,56px); text-align:center; }
    .ab-logo{ width:84px; height:84px; border-radius:26px; object-fit:cover; background:#fff; border:1.5px solid var(--ab-line); }
    .ab-tag{ display:table; margin:14px auto; background:var(--ab-ac); color:#fff; font-weight:700; font-size:13px; padding:8px 18px; border-radius:99px; }
    .ab .ab-hero h1{ font-size:clamp(26px,5vw,44px); line-height:1.4; max-width:18em; margin:0 auto; }
    .ab-pulse{ display:block; width:min(440px,100%); height:48px; margin:10px auto; direction:ltr; }
    .ab-pulse path{ fill:none; stroke:var(--ab-ac); stroke-width:3; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:1; animation:abDraw 1.8s ease-out both; }
    @keyframes abDraw{ from{ stroke-dashoffset:1; } to{ stroke-dashoffset:0; } }
    @media (prefers-reduced-motion:reduce){ .ab-pulse path{ animation:none; } }
    .ab-hero p{ font-size:15.5px; max-width:640px; margin:0 auto; }
    .ab-actions{ display:flex; justify-content:center; flex-wrap:wrap; gap:10px; margin-top:24px; }
    .ab-btn{ padding:12px 26px; border-radius:99px; font-weight:700; font-size:14.5px; text-decoration:none; border:1.5px solid var(--ab-ac); color:var(--ab-ink); }
    .ab-btn.main{ background:var(--ab-ac); color:#fff; }
    .ab-btn:focus-visible{ outline:3px solid var(--ab-ink); outline-offset:3px; }
    .ab-stats{ display:flex; flex-wrap:wrap; gap:10px; }
    .ab-stat{ flex:1 1 90px; background:var(--ab-card); border:1.5px solid var(--ab-line); border-radius:24px; padding:18px 8px; text-align:center; }
    .ab-stat b{ display:block; font-size:32px; color:var(--ab-ac); }
    .ab-stat span{ font-size:13px; }
    .ab-two{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr)); gap:16px; }
    .ab-box{ background:var(--ab-card); border:1.5px solid var(--ab-line); border-radius:28px; padding:28px; }
    .ab-box h3{ font-size:20px; margin-bottom:10px; }
    .ab-box.solid{ background:#14606f; border-color:#14606f; color:#fff; }
    .ab-box.solid h3{ color:#fff; }
    .ab-unis{ background:var(--ab-bg); border-radius:28px; padding:28px; text-align:center; }
    .ab-unis h2{ font-size:22px; margin-bottom:20px; }
    .ab-uni-list{ display:flex; flex-wrap:wrap; gap:14px; justify-content:center; }
    .ab-uni{ flex:1 1 200px; max-width:300px; background:var(--ab-card); border-radius:22px; padding:20px; }
    .ab-uni-logo{ width:72px; height:72px; margin:0 auto 10px; border-radius:50%; background:#fff; border:1.5px solid var(--ab-line); display:flex; align-items:center; justify-content:center; overflow:hidden; font-weight:800; font-size:26px; color:#1f7a8c; }
    .ab-uni-logo img{ width:100%; height:100%; object-fit:contain; }
    .ab-uni h3{ font-size:15.5px; margin-bottom:4px; }
    .ab-uni small{ opacity:.7; }
  `;
  document.head.appendChild(el);
}

function pageAbout(){
  injectAboutStyles();
  const uniCards = UNIVERSITIES.map(u => `<div class="ab-uni"><div class="ab-uni-logo"><img src="${escapeHtml(u.logo||'')}" alt="${escapeHtml(u.name)}" onerror="this.replaceWith(document.createTextNode(this.alt.charAt(0)))"></div><h3>${u.name}</h3><small>${u.loc} — الأردن</small></div>`).join('');
  const questions = approxQuestionsCount();
  const stat = (value, label) => `<div class="ab-stat"><b>${value}</b><span>${label}</span></div>`;
  const box = (n, solid) => `<div class="ab-box${solid ? ' solid' : ''}"><h3>${cval(`mission${n}_title`)}${editBtn(`mission${n}_title`)}</h3><p>${cval(`mission${n}_desc`)}${editBtn(`mission${n}_desc`)}</p></div>`;

  return `
  <section class="section">
    <div class="container ab">
      <div class="ab-hero">
        <img class="ab-logo" src="${MEDORA_LOGO_SM}" alt="MEDORA">
        <span class="ab-tag">من نحن</span>
        <h1>${cval('about_title')}${editBtn('about_title')}</h1>
        <svg class="ab-pulse" viewBox="0 0 440 48" aria-hidden="true"><path pathLength="1" d="M4 26H150l12-8 12 8h16l10 16 16-38 16 32 10-10h24q14-18 28 0H436"/></svg>
        <p>${cval('about_text')}${editBtn('about_text')}</p>
        <div class="ab-actions">
          <a class="ab-btn main" href="/courses">تصفّح الدورات</a>
          <a class="ab-btn" href="/contact">تواصل معنا</a>
        </div>
      </div>
      <div class="ab-stats">
        ${state.courses.length ? stat(state.courses.length + '+', 'كورس متاح') : ''}
        ${questions ? stat(questions.toLocaleString('en') + '+', 'سؤال في البنك') : ''}
        ${stat(cval('stat_partners_value') + editBtn('stat_partners_value'), cval('stat_partners_label') + editBtn('stat_partners_label'))}
      </div>
      <div class="ab-two">${box(1, true)}${box(2)}</div>
      <div class="ab-two">${box(3)}${box(4)}</div>
      <div class="ab-unis">
        <h2>الجامعات المشمولة حاليًا</h2>
        <div class="ab-uni-list">${uniCards}</div>
      </div>
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: CONTACT
   ========================================================= */
function injectContactStyles(){
  injectAboutStyles();
  if(document.getElementById('contactStyles')) return;
  const el = document.createElement('style');
  el.id = 'contactStyles';
  el.textContent = `
    .ct-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr)); gap:16px; align-items:start; }
    .ct-list{ display:grid; gap:12px; }
    .ct-item{ display:flex; align-items:center; gap:14px; padding:18px; background:var(--ab-card); border:1.5px solid var(--ab-line); border-radius:22px; }
    .ct-ic{ flex:none; width:48px; height:48px; border-radius:16px; background:var(--ab-ac); color:#fff; display:flex; align-items:center; justify-content:center; }
    .ct-ic svg{ width:22px; height:22px; }
    .ct-item small{ display:block; opacity:.7; font-size:12px; margin-bottom:3px; }
    .ct-item a,.ct-item span{ color:var(--ab-ink); font-weight:700; font-size:14.5px; text-decoration:none; overflow-wrap:anywhere; }
    .ct-item > div:last-child{ min-width:0; }
    .ab .ct-form h2{ font-size:22px; margin-bottom:6px; }
    .ct-form .ct-sub{ font-size:13px; opacity:.75; margin-bottom:20px; }
    .ct-form .field input,.ct-form .field textarea{ width:100%; box-sizing:border-box; font-family:inherit; background:var(--ab-bg); color:var(--ab-txt); border:1.5px solid var(--ab-line); border-radius:16px; padding:13px 16px; }
    .ct-form .field textarea{ min-height:130px; resize:vertical; }
    .ct-form .field input:focus,.ct-form .field textarea:focus{ outline:2px solid var(--ab-ac); outline-offset:1px; }
    .ct-form .field{ margin-bottom:14px; }
    .ct-form .field label{ display:block; margin-bottom:6px; }
    .ct-send{ width:100%; border:0; cursor:pointer; font-family:inherit; font-weight:700; font-size:15px; padding:15px; border-radius:99px; background:var(--ab-ac); color:#fff; }
    .ct-send:focus-visible{ outline:3px solid var(--ab-ink); outline-offset:3px; }
  `;
  document.head.appendChild(el);
}

function pageContact(){
  injectContactStyles();
  const isAdmin = state.session && state.session.type === 'admin';
  const messagesHtml = isAdmin ? `
    <div class="messages-list ab-box">
      <h3>الرسائل الواردة (${state.messages.length})</h3>
      ${state.messages.length ? state.messages.slice().reverse().map(m => `
        <div class="message-card">
          <div class="m-head"><b>${escapeHtml(m.name)}</b><button class="btn danger small" data-del-message="${m.id}">${ICONS.trash} حذف</button></div>
          <span class="m-email">${escapeHtml(m.email)}</span>
          <p style="margin-top:8px;">${escapeHtml(m.message)}</p>
        </div>
      `).join('') : `<div class="empty-state" style="padding:26px;"><p>لا توجد رسائل بعد.</p></div>`}
    </div>
  ` : '';

  const email = String(cval('contact_email'));
  const phone = String(cval('contact_phone'));
  const item = (icon, label, value, key) => `<div class="ct-item"><div class="ct-ic">${icon}</div><div><small>${label}</small>${value}${editBtn(key)}</div></div>`;

  return `
  <section class="section">
    <div class="container ab">
      <div class="ab-hero">
        <span class="ab-tag">${cval('contact_eyebrow')}${editBtn('contact_eyebrow')}</span>
        <h1>${cval('contact_title')}${editBtn('contact_title')}</h1>
        <svg class="ab-pulse" viewBox="0 0 440 48" aria-hidden="true"><path pathLength="1" d="M4 26H150l12-8 12 8h16l10 16 16-38 16 32 10-10h24q14-18 28 0H436"/></svg>
        <p>${cval('contact_desc')}${editBtn('contact_desc')}</p>
      </div>
      <div class="ct-grid">
        <div class="ct-list">
          ${item(ICONS.mail, 'البريد الإلكتروني', `<a href="mailto:${escapeHtml(email)}" dir="ltr">${email}</a>`, 'contact_email')}
          ${item(ICONS.phone, 'الهاتف', `<a href="tel:${phone.replace(/[^\d+]/g,'')}" dir="ltr">${phone}</a>`, 'contact_phone')}
          ${item(ICONS.pin, 'الموقع', `<span>${cval('contact_location')}</span>`, 'contact_location')}
        </div>
        <div class="ab-box ct-form">
          <h2>أرسل رسالة</h2>
          <p class="ct-sub">سنقوم بالرد عليك عبر البريد الإلكتروني المُدخل</p>
          <div id="contactMsg"></div>
          <form id="contactForm">
            <div class="field"><label>الاسم</label><input type="text" name="name" required placeholder="اسمك الكامل"></div>
            <div class="field"><label>البريد الإلكتروني</label><input type="email" name="email" required placeholder="example@email.com" style="direction:ltr; text-align:start;"></div>
            <div class="field"><label>الرسالة</label><textarea name="message" required placeholder="اكتب رسالتك هنا..."></textarea></div>
            <button type="submit" class="ct-send">إرسال الرسالة</button>
          </form>
        </div>
      </div>
      ${messagesHtml}
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: PRIVACY POLICY
   ========================================================= */
function pagePrivacy(){
  const sections = [
    {
      title: 'مقدمة',
      body: `تحترم منصة MEDORA خصوصية مستخدميها من طلاب التمريض وطب الأسنان، وتلتزم بحماية بياناتهم الشخصية. توضّح هذه السياسة نوع البيانات التي نجمعها، وكيفية استخدامها وتخزينها، وحقوقك المتعلقة بها. استخدامك للمنصة يعني موافقتك على ما ورد في هذه السياسة.`
    },
    {
      title: 'البيانات التي نجمعها',
      body: `عند إنشاء حساب طالب، نجمع: الاسم الكامل، رقم الهاتف (يُستخدم كمعرّف دخول)، الجامعة والتخصص، وكلمة المرور (تُخزَّن بشكل مشفّر عبر مزوّد المصادقة Supabase ولا يطّلع عليها أي موظف في المنصة). كما نسجّل معرّفًا تقنيًا للجهاز المستخدم عند تسجيل الدخول، لغايات نظام "الجهاز الواحد" الموضّح أدناه. أما عند إرسال رسالة عبر صفحة "تواصل معنا"، فنجمع الاسم والبريد الإلكتروني ونص الرسالة فقط.`
    },
    {
      title: 'كيف نستخدم بياناتك',
      body: `تُستخدم بياناتك حصرًا من أجل: إنشاء حسابك وتسجيل دخولك، تحديد الكورسات المتاحة لجامعتك وتخصصك، تفعيل اشتراكك في الكورسات المدفوعة، الرد على استفساراتك ورسائلك، والحفاظ على أمان الحسابات عبر نظام قفل الجهاز الواحد. لا نستخدم بياناتك لأي غرض تسويقي خارج المنصة، ولا نعرضها لأي طرف ثالث.`
    },
    {
      title: 'نظام "الجهاز الواحد" لكل حساب',
      body: `لحماية اشتراكات الطلاب من المشاركة غير المصرّح بها، يُربط حساب كل طالب بجهاز واحد فقط عند أول تسجيل دخول. إذا احتجت لاستخدام حساب على جهاز جديد، يمكن للإدارة إعادة تعيين الجهاز المرتبط بحسابك بعد التواصل معها من صفحة "تواصل معنا".`
    },
    {
      title: 'تخزين البيانات وحمايتها',
      body: `تُخزَّن بيانات المنصة على خوادم Supabase، وتُطبَّق عليها سياسات وصول (RLS) تحدّ من قدرة أي مستخدم على الاطّلاع على بيانات غيره. لا تُخزَّن كلمات المرور كنص صريح في أي مكان، وتُدار عملية المصادقة بالكامل عبر مزوّد خدمة موثوق.`
    },
    {
      title: 'مشاركة البيانات مع أطراف ثالثة',
      body: `لا تبيع منصة MEDORA بيانات مستخدميها ولا تشاركها مع أي جهة تسويقية أو إعلانية. تقتصر مشاركة البيانات على مزوّد الاستضافة والمصادقة (Supabase) اللازم لتشغيل المنصة فقط.`
    },
    {
      title: 'حقوقك',
      body: `يحق لك في أي وقت طلب الاطّلاع على بياناتك المخزّنة لدينا، أو طلب تصحيحها، أو طلب حذف حسابك وبياناته نهائيًا، وذلك بالتواصل معنا عبر صفحة "تواصل معنا" أو عبر البريد الإلكتروني الظاهر أدناه.`
    },
    {
      title: 'تعديلات على هذه السياسة',
      body: `قد نقوم بتحديث سياسة الخصوصية من وقت لآخر لمواكبة أي تغييرات على المنصة أو المتطلبات القانونية. سيتم نشر أي تحديث على هذه الصفحة مع تاريخ آخر تعديل.`
    },
    {
      title: 'تواصل معنا',
      body: `لأي استفسار يتعلق بخصوصية بياناتك، يمكنك مراسلتنا عبر صفحة "تواصل معنا" أو على البريد الإلكتروني الموضّح في صفحة التواصل.`
    },
  ];
  return `
  <section class="section">
    <div class="container" style="max-width:860px;">
      <div class="section-head" style="margin-bottom:30px;">
        <span class="eyebrow">حماية بياناتك</span>
        <h2>سياسة الخصوصية</h2>
        <p>آخر تحديث: يوليو 2026</p>
      </div>
      <div class="card-panel" style="padding:34px; text-align:start;">
        ${sections.map(s => `
          <div style="margin-bottom:26px;">
            <h4 style="font-size:16.5px; color:var(--ink); font-weight:800; margin-bottom:8px;">${escapeHtml(s.title)}</h4>
            <p style="color:var(--muted); font-size:14.5px; line-height:1.9;">${escapeHtml(s.body)}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: TERMS & CONDITIONS
   ========================================================= */
function pageTerms(){
  const sections = [
    {
      title: 'قبول الشروط',
      body: `استخدامك لمنصة MEDORA، سواء كطالب مسجَّل أو زائر، يعني موافقتك على الشروط والأحكام الواردة هنا. إن لم توافق على أي بند منها، يُرجى التوقف عن استخدام المنصة.`
    },
    {
      title: 'الحساب والاستخدام المسموح',
      body: `الحساب مخصّص للاستخدام الشخصي لصاحبه فقط، ولا يجوز مشاركة بيانات الدخول (رقم الهاتف وكلمة المرور) مع أي شخص آخر. أنت مسؤول عن الحفاظ على سرّية بياناتك وعن أي نشاط يتم من خلال حسابك.`
    },
    {
      title: 'نظام "الجهاز الواحد"',
      body: `يُقيَّد كل حساب طالب بجهاز واحد فقط عند أول تسجيل دخول، وذلك للحدّ من مشاركة الحسابات بين عدّة أشخاص. محاولة الدخول من جهاز آخر تؤدي إلى منع الدخول تلقائيًا حتى تقوم الإدارة بإعادة تعيين الجهاز بناءً على طلبك.`
    },
    {
      title: 'الكورسات المدفوعة والاشتراكات',
      body: `تُفعَّل الكورسات المدفوعة من قِبل الإدارة بعد إتمام عملية الاشتراك المتفق عليها خارج المنصة. لا تضمن المنصة استرجاع قيمة الاشتراك بعد التفعيل، إلا في حالات يُقرّرها فريق الإدارة وفق تقديره.`
    },
    {
      title: 'المحتوى التعليمي وحقوق الملكية',
      body: `جميع المحاضرات والمواد وبنك الأسئلة المتاحة على المنصة مخصّصة للاستخدام الشخصي التعليمي فقط لطلاب المنصة. يُمنع نسخ المحتوى أو إعادة نشره أو توزيعه أو بيعه لأي طرف آخر دون إذن كتابي من إدارة المنصة.`
    },
    {
      title: 'سلوك المستخدم',
      body: `يُمنع استخدام المنصة بأي شكل يضرّ بها أو بمستخدميها الآخرين، بما يشمل محاولات اختراق الحسابات، أو انتحال هوية طالب آخر، أو إرسال محتوى مسيء عبر نموذج التواصل.`
    },
    {
      title: 'التعديلات على المنصة والشروط',
      body: `تحتفظ إدارة MEDORA بحقّ تعديل هذه الشروط، أو إضافة/إزالة كورسات ومحتوى، أو تعليق أي حساب يخالف هذه الشروط، دون إشعار مسبق في الحالات الضرورية.`
    },
    {
      title: 'إخلاء مسؤولية',
      body: `المحتوى التعليمي المقدَّم على المنصة أداة مساعدة للمراجعة والدراسة، ولا يُغني عن المقررات الرسمية والمراجع المعتمدة من الجامعة. لا تتحمّل المنصة مسؤولية أي قرار أكاديمي يُبنى حصرًا على محتواها.`
    },
    {
      title: 'التواصل معنا',
      body: `لأي استفسار حول هذه الشروط، يمكنك مراسلتنا عبر صفحة "تواصل معنا".`
    },
  ];
  return `
  <section class="section">
    <div class="container" style="max-width:860px;">
      <div class="section-head" style="margin-bottom:30px;">
        <span class="eyebrow">الشروط والأحكام</span>
        <h2>شروط استخدام منصة MEDORA</h2>
        <p>آخر تحديث: يوليو 2026</p>
      </div>
      <div class="card-panel" style="padding:34px; text-align:start;">
        ${sections.map(s => `
          <div style="margin-bottom:26px;">
            <h4 style="font-size:16.5px; color:var(--ink); font-weight:800; margin-bottom:8px;">${escapeHtml(s.title)}</h4>
            <p style="color:var(--muted); font-size:14.5px; line-height:1.9;">${escapeHtml(s.body)}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}

/* =========================================================
   PAGE: STUDENT LOGIN / REGISTER
   ========================================================= */
let authMode = 'login';
function pageLogin(){
  if(state.session) return `<section class="section"><div class="container"><div class="empty-state"><h3>أنت مسجّل الدخول بالفعل</h3><p>يمكنك تصفّح الدورات وبنك الأسئلة مباشرة.</p></div></div></section>`;
  return `
  <section class="section">
    <div class="auth-wrap">
      <div class="card-panel">
        ${peekAfterLoginRoute() ? `<div class="form-msg ok" style="margin-bottom:14px;">📝 سجّل الدخول (أو أنشئ حسابًا) وسنرجعك مباشرة إلى الاختبار.</div>` : ''}
        <h2>${authMode==='login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}</h2>
        <p class="sub">${authMode==='login' ? 'أدخل بياناتك للوصول إلى حسابك' : 'انضم إلى منصة MEDORA الآن'}</p>
        <div id="authMsg"></div>
        <form id="authForm">
          ${authMode==='register' ? `<div class="field"><label>الاسم الكامل</label><input type="text" name="fullName" placeholder="مثال: سارة أحمد" required></div>` : ''}
          ${authMode==='register' ? `<div class="field"><label>الجامعة</label><select name="university" required>
            <option value="" disabled selected>— اختر جامعتك —</option>
            ${UNIVERSITIES.map(u=>`<option value="${escapeHtml(u.name)}">${escapeHtml(u.name)}</option>`).join('')}
          </select></div>` : ''}
          ${authMode==='register' ? `<div class="field"><label>التخصص</label><select name="major" required>
            <option value="" disabled selected>— اختر تخصصك —</option>
            ${MAJORS.map(m=>`<option value="${escapeHtml(m.name)}">${escapeHtml(m.name)}</option>`).join('')}
          </select></div>` : ''}
          <div class="field"><label>رقم الهاتف</label><input type="tel" name="phone" placeholder="مثال: 0791234567" style="direction:ltr; text-align:start;" required></div>
          <div class="field"><label>كلمة المرور</label><input type="password" name="password" placeholder="••••••••" required></div>
          <button type="submit" id="authSubmitBtn" class="btn solid" style="width:100%; justify-content:center;">${authMode==='login' ? 'دخول' : 'إنشاء الحساب'}</button>
        </form>
        ${authMode==='register' ? `<p style="font-size:12px; color:var(--muted); text-align:center; margin-top:12px;">بإنشائك حسابًا فإنك توافق على <a href="/privacy" style="color:var(--teal); font-weight:700;">سياسة الخصوصية</a> و<a href="/terms" style="color:var(--teal); font-weight:700;">الشروط والأحكام</a> الخاصة بمنصة MEDORA.</p>` : ''}
        <div class="switch-row">${authMode==='login' ? `ليس لديك حساب؟ <button id="switchAuth">أنشئ حسابًا جديدًا</button>` : `لديك حساب بالفعل؟ <button id="switchAuth">سجّل الدخول</button>`}</div>
        <div style="text-align:center; margin-top:16px;"><a href="/admin-login" style="font-size:12.5px; color:var(--muted);">${ICONS.shield} دخول المشرفين</a></div>
      </div>
    </div>
  </section>`;
}

/* =========================================================
   PAGE: ADMIN LOGIN
   ========================================================= */
function pageAdminLogin(){
  if(state.session && state.session.type === 'admin') return `<section class="section"><div class="container"><div class="empty-state"><h3>أنت مسجّل الدخول كمشرف</h3><p>يمكنك إدارة الدورات والمحاضرات وبنك الأسئلة من صفحاتها مباشرة.</p></div></div></section>`;
  if(state.session && state.session.type === 'teacher'){
    const myCourses = state.courses.filter(c=>courseHasTeacher(c, state.session.teacherId));
    const coursesLinks = myCourses.map(c=>`<a href="/course/${c.id}" style="color:var(--teal); font-weight:800;">${escapeHtml(c.title)}</a>`).join('، ');
    return `<section class="section"><div class="container"><div class="empty-state"><h3>أهلًا ${escapeHtml(state.session.name)} 👨‍🏫</h3><p>${myCourses.length ? `يمكنك إدارة محاضرات وبنك أسئلة موادّك (${coursesLinks}) من صفحة كل مادة، أو من <a href="/bank" style="color:var(--teal); font-weight:800;">بنك الأسئلة</a>.` : 'لم تُربط بأي مادة بعد، تواصل مع إدارة المنصة.'}</p></div></div></section>`;
  }
  return `
  <section class="section">
    <div class="auth-wrap">
      <div class="card-panel">
        <h2>${ICONS.shield} دخول المشرفين</h2>
        <p class="sub">هذه الصفحة مخصّصة لفريق إدارة منصة MEDORA فقط</p>
        <div id="adminMsg"></div>
        <form id="adminForm">
          <div class="field"><label>اسم المستخدم</label><input type="text" name="username" placeholder="admin" required></div>
          <div class="field"><label>كلمة المرور</label><input type="password" name="password" placeholder="••••••••" required></div>
          <button type="submit" class="btn teal solid" style="width:100%; justify-content:center;">دخول لوحة التحكم</button>
        </form>
      </div>
    </div>
  </section>`;
}

/* =========================================================
   Modal helpers
   ========================================================= */
let modalCloseHook = null; /* يُنفَّذ مرة واحدة عند إغلاق النافذة (مثلاً لحذف صور مرفوعة ولم يُحفظ سؤالها) */
function openModal(html, wide){
  modalCloseHook = null;
  document.getElementById('modalRoot').innerHTML = `<div class="modal-overlay" id="modalOverlay"><div class="modal-box${wide?' wide':''}">${html}</div></div>`;
  document.getElementById('modalOverlay').addEventListener('click', (e)=>{ if(e.target.id === 'modalOverlay') closeModal(); });
  translateSubtree(document.getElementById('modalRoot'));
}
function closeModal(){
  const hook = modalCloseHook; modalCloseHook = null;
  document.getElementById('modalRoot').innerHTML = '';
  if(hook){ try{ hook(); }catch(e){ console.error(e); } }
}

function sectionPickerFieldsHtml(enabledSections, pricing){
  return `
    <div class="field"><label>أقسام هذه المادة (فعّل فقط الأقسام الموجودة فعلاً — مثلاً ميد وفاينال بدون فيرست)</label></div>
    ${SECTIONS.map(s=>{
      const on = enabledSections.includes(s);
      const free = pricing ? !!pricing[s] : false;
      return `
      <div class="section-picker-row">
        <label class="section-picker-check">
          <input type="checkbox" name="has_${s}" data-section-toggle="${s}" ${on?'checked':''}>
          ${SECTION_LABELS[s]}
        </label>
        <select name="pricing_${s}" data-section-price="${s}" ${on?'':'disabled'}>
          <option value="free" ${free?'selected':''}>🆓 مجاني (اشتراك ذاتي فوري)</option>
          <option value="paid" ${!free?'selected':''}>💳 مدفوع (تفعيل من الإدارة)</option>
        </select>
      </div>`;
    }).join('')}
    <p class="hint" style="margin:-4px 0 12px; font-size:12.5px; color:var(--muted);">إذا ألغيت تفعيل قسم فيه محاضرات مضافة مسبقًا، هذه المحاضرات بتختفي عن الطلاب لين تعيد تفعيل القسم.</p>
  `;
}
function bindSectionPicker(){
  document.querySelectorAll('[data-section-toggle]').forEach(cb=>{
    cb.addEventListener('change', ()=>{
      const sel = document.querySelector(`[data-section-price="${cb.dataset.sectionToggle}"]`);
      if(sel) sel.disabled = !cb.checked;
    });
  });
}
function collectSectionPicker(fd, msgBox){
  const sections = SECTIONS.filter(s=>fd.get('has_'+s));
  if(!sections.length){
    if(msgBox) msgBox.innerHTML = `<div class="form-msg error">فعّل قسمًا واحدًا على الأقل لهذه المادة.</div>`;
    return null;
  }
  const pricing = {};
  SECTIONS.forEach(s=>{ pricing[s] = sections.includes(s) ? (fd.get('pricing_'+s)==='free') : false; });
  return { sections, pricing };
}

function modalAddCourse(){
  const uniOptions = ['عام', ...UNIVERSITIES.map(u=>u.name)].map(u=>`<option value="${escapeHtml(u)}">${escapeHtml(u)}</option>`).join('');
  const majorOptions = MAJORS.map(m=>`<option value="${escapeHtml(m.name)}">${escapeHtml(m.name)}</option>`).join('');
  openModal(`
    <h3>${ICONS.plus} إضافة كورس جديد</h3>
    <form id="courseForm">
      <div class="field"><label>اسم الكورس</label><input type="text" name="title" required placeholder="مثال: تمريض الطوارئ أو جراحة الفم والفكين"></div>
      <div class="field"><label>الجامعة</label><select name="university">${uniOptions}</select></div>
      <div class="field"><label>التخصص</label><select name="major">${majorOptions}</select></div>
      <div class="field"><label>عدد الساعات المعتمدة</label><input type="number" name="hours" min="1" max="10" value="3" required></div>
      <div class="field"><label>وصف مختصر</label><textarea name="description" required placeholder="اكتب وصفًا مختصرًا عن محتوى الكورس"></textarea></div>
      ${sectionPickerFieldsHtml(SECTIONS, null)}
      <div id="courseMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ الكورس</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  bindSectionPicker();
  document.getElementById('courseForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const picked = collectSectionPicker(fd, document.getElementById('courseMsg'));
    if(!picked) return;
    state.courses.push({ id:'c'+Date.now(), title:fd.get('title').trim(), university:fd.get('university'), major:fd.get('major'), hours:Number(fd.get('hours')), description:fd.get('description').trim(), sections:picked.sections, pricing:picked.pricing });
    await setData('courses', state.courses, true);
    closeModal(); render();
  });
}

function modalEditCourse(courseId){
  const course = state.courses.find(c=>c.id===courseId);
  if(!course) return;
  const uniOptions = ['عام', ...UNIVERSITIES.map(u=>u.name)].map(u=>`<option value="${escapeHtml(u)}" ${course.university===u?'selected':''}>${escapeHtml(u)}</option>`).join('');
  const majorOptions = MAJORS.map(m=>`<option value="${escapeHtml(m.name)}" ${course.major===m.name?'selected':''}>${escapeHtml(m.name)}</option>`).join('');
  openModal(`
    <h3>${ICONS.edit} تعديل بيانات الكورس</h3>
    <form id="courseEditForm">
      <div class="field"><label>اسم الكورس</label><input type="text" name="title" required value="${escapeHtml(course.title)}"></div>
      <div class="field"><label>الجامعة</label><select name="university">${uniOptions}</select></div>
      <div class="field"><label>التخصص</label><select name="major">${majorOptions}</select></div>
      <div class="field"><label>عدد الساعات المعتمدة</label><input type="number" name="hours" min="1" max="10" value="${course.hours}" required></div>
      <div class="field"><label>وصف مختصر</label><textarea name="description" required>${escapeHtml(course.description)}</textarea></div>
      ${sectionPickerFieldsHtml(courseSections(courseId), course.pricing)}
      <div id="courseMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ التعديلات</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  bindSectionPicker();
  document.getElementById('courseEditForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const picked = collectSectionPicker(fd, document.getElementById('courseMsg'));
    if(!picked) return;
    course.title = fd.get('title').trim(); course.university = fd.get('university'); course.major = fd.get('major');
    course.hours = Number(fd.get('hours')); course.description = fd.get('description').trim();
    course.sections = picked.sections; course.pricing = picked.pricing;
    delete course.isFree;
    await setData('courses', state.courses, true);
    closeModal(); render();
  });
}

/* تحلّل نص فيه عدة أرقام هواتف طلاب دفعة وحدة: تقبل الفصل بسطر/فاصلة/مسافة،
   وأيضًا الأرقام الملصوقة ورا بعض بدون أي فاصل (كل رقم ثابت 10 خانات ويبدأ بـ 07)
   فتفصلها تلقائيًا كل 10 خانات. ترجع { valid: [أرقام صحيحة بدون تكرار], invalid: [مقاطع ما قدرت تُقرأ] } */
function parsePhoneBatch(raw){
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  let text = (raw||'').replace(/[٠-٩]/g, d => String(arabicDigits.indexOf(d)));
  const tokens = text.split(/[\s,;،؛\/|]+/).map(t=>t.trim()).filter(Boolean);
  const valid = [];
  const seen = new Set();
  const invalid = [];
  tokens.forEach(tok=>{
    const digits = tok.replace(/\D/g,'');
    if(!digits) return;
    let chunks = null;
    if(digits.length===10 && isValidPhone(digits)){
      chunks = [digits];
    } else if(digits.length>10 && digits.length%10===0){
      const parts = [];
      let ok = true;
      for(let i=0;i<digits.length;i+=10){
        const part = digits.slice(i,i+10);
        if(!isValidPhone(part)){ ok=false; break; }
        parts.push(part);
      }
      if(ok) chunks = parts;
    }
    if(chunks){
      chunks.forEach(c=>{ if(!seen.has(c)){ seen.add(c); valid.push(c); } });
    } else {
      invalid.push(tok);
    }
  });
  return { valid, invalid };
}

function modalEnrollStudent(courseId){
  const course = state.courses.find(c=>c.id===courseId);
  const secs = courseSections(courseId);
  openModal(`
    <h3>${ICONS.plus} تفعيل الكورس لعدة طلاب دفعة وحدة</h3>
    <form id="enrollForm">
      <div class="field">
        <label>أرقام هواتف الطلاب</label>
        <textarea name="phones" required rows="6" style="direction:ltr; font-family:monospace; resize:vertical;" placeholder="0791234567
0781234567
0771234567
...أو الصقهم متسلسلين بدون أي فواصل، بيتم فصلهم تلقائيًا كل 10 أرقام"></textarea>
        <p class="hint" style="margin-top:6px; font-size:12.5px; color:var(--muted);">حط رقم بكل سطر، أو مفصولين بفاصلة/مسافة، أو حتى ملصوقين ورا بعض بدون فواصل — كل رقم 10 خانات ويبدأ بـ 07.</p>
      </div>
      <div class="field">
        <label>الأقسام المطلوب تفعيلها</label>
        <div class="lecture-select-list">
          ${secs.map(s=>`<label class="lecture-select-row"><span>${SECTION_LABELS[s]}</span><input type="checkbox" name="section_${s}" checked></label>`).join('')}
        </div>
      </div>
      <div class="field">
        <label>ملاحظة (اختياري)</label>
        <input type="text" name="note" maxlength="200" placeholder="مثال: دفع كاش / منحة / عن طريق فلان">
        <p class="hint" style="margin-top:6px; font-size:12.5px; color:var(--muted);">بتنحفظ لكل الأرقام الملصوقة هون، وبتظهر بعمود "ملاحظة" بملف الإكسيل لما تحمّل قائمة المسجلين. الطالب ما بشوفها.</p>
      </div>
      <div id="enrollMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">تفعيل الأقسام المحددة للجميع</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('enrollForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const msgBox = document.getElementById('enrollMsg');
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const { valid: phones, invalid } = parsePhoneBatch(fd.get('phones'));
    if(!phones.length){ msgBox.innerHTML = `<div class="form-msg error">ما لقيت أي رقم هاتف صحيح (لازم يكون 10 خانات ويبدأ بـ 07).</div>`; return; }
    const sections = secs.filter(s=>fd.get('section_'+s));
    if(!sections.length){ msgBox.innerHTML = `<div class="form-msg error">اختر قسمًا واحدًا على الأقل.</div>`; return; }
    submitBtn.disabled = true;
    const success = [], notFound = [], already = [], newRows = [];
    phones.forEach(phone=>{
      const student = state.students.find(s=>s.phone===phone);
      if(!student){ notFound.push(phone); return; }
      let addedAny = false;
      sections.forEach(section=>{
        if(state.enrollments.some(en=>en.courseId===courseId && en.phone===phone && (en.section===section || !en.section))) return;
        const row = { courseId, phone, section };
        state.enrollments.push(row); newRows.push(row);
        addedAny = true;
      });
      if(addedAny) success.push(phone); else already.push(phone);
    });
    if(newRows.length){
      const dbErr = await dbAddEnrollments(newRows);
      if(dbErr){
        console.error('enroll failed', dbErr);
        state.enrollments = state.enrollments.filter(en=> !newRows.includes(en));
        msgBox.innerHTML = `<div class="form-msg error">تعذّر حفظ التفعيل، ما تم تفعيل أي طالب. حاول مرة ثانية.</div>`;
        submitBtn.disabled = false; return;
      }
    }
    /* الملاحظة الاختيارية: تنحفظ لكل طالب موجود (الجديد والمفعّل مسبقًا). لو تُركت فاضية ما نلمس أي ملاحظة قديمة. */
    const note = String(fd.get('note') || '').trim();
    let noteErr = null;
    if(note){
      const notePhones = success.concat(already);
      if(notePhones.length){
        noteErr = await dbSaveEnrollmentNotes(courseId, notePhones, note);
        if(noteErr) console.error('save enrollment note failed', noteErr);
        else notePhones.forEach(ph=>{ state.enrollmentNotes[enrollmentNoteKey(courseId, ph)] = note; });
      }
    }
    submitBtn.disabled = false;
    let html = '';
    if(noteErr) html += `<div class="form-msg error">⚠️ تم التفعيل لكن تعذّر حفظ الملاحظة (تأكد من إنشاء جدول enrollment_notes بـ Supabase).</div>`;
    if(success.length) html += `<div class="form-msg ok">✅ تم تفعيل ${success.length} طالب بنجاح: ${success.map(escapeHtml).join('، ')}</div>`;
    if(already.length) html += `<div class="form-msg error">⚠️ ${already.length} طالب مفعّل مسبقًا لكل الأقسام المحددة: ${already.map(escapeHtml).join('، ')}</div>`;
    if(notFound.length) html += `<div class="form-msg error">❌ ${notFound.length} رقم غير مسجّل كطالب: ${notFound.map(escapeHtml).join('، ')}</div>`;
    if(invalid.length) html += `<div class="form-msg error">⚠️ مقاطع ما قدرت تُقرأ كأرقام صحيحة: ${invalid.map(escapeHtml).join('، ')}</div>`;
    msgBox.innerHTML = html;
    if(success.length) render();
  });
}

/* =========================================================
   تصدير قائمة المسجّلين بمادة معينة إلى ملف إكسيل
   (اسم الطالب / رقم الهاتف / اسم المادة / مشترك بـ / ملاحظة) — صف واحد لكل طالب
   ========================================================= */
async function exportEnrollmentsExcel(courseId){
  const course = state.courses.find(c=>c.id===courseId);
  if(!course) return;
  try{ await ensureXlsxLib(); }catch(e){}
  if(typeof XLSX === 'undefined'){ alert('تعذّر تحميل مكتبة الإكسيل، تأكد من اتصالك بالإنترنت وحاول مجددًا.'); return; }
  /* صف واحد لكل طالب (بدون تكرار الرقم)، وعمود "الأقسام" بيجمع أقسامه: الفيرست + الميد ... */
  const SEC_ORDER = ['first','mid','final'];
  const byPhone = new Map();
  enrollmentsFor(courseId).forEach(e=>{
    if(!byPhone.has(e.phone)) byPhone.set(e.phone, { phone:e.phone, all:false, secs:new Set() });
    const g = byPhone.get(e.phone);
    if(e.section) g.secs.add(e.section); else g.all = true;
  });
  const list = Array.from(byPhone.values()).sort((a,b)=>{
    const sa = state.students.find(s=>s.phone===a.phone);
    const sb = state.students.find(s=>s.phone===b.phone);
    return (sa?.fullName || '').localeCompare(sb?.fullName || '', 'ar');
  });
  if(!list.length){ alert('لا يوجد طلاب مفعّلين بهذه المادة حاليًا.'); return; }
  const rows = list.map(g=>{
    const st = state.students.find(s=>s.phone===g.phone);
    const secLabels = g.all
      ? 'كل الأقسام'
      : SEC_ORDER.filter(k=>g.secs.has(k)).concat(Array.from(g.secs).filter(k=>!SEC_ORDER.includes(k)))
          .map(k=>SECTION_LABELS[k] || k).join(' + ');
    return {
      'اسم الطالب': st ? st.fullName : '(غير مسجّل كطالب)',
      'رقم الهاتف': g.phone,
      'اسم المادة': course.title,
      'مشترك بـ': secLabels,
      'ملاحظة': state.enrollmentNotes[enrollmentNoteKey(courseId, g.phone)] || ''
    };
  });
  const ws = XLSX.utils.json_to_sheet(rows, { header:['اسم الطالب','رقم الهاتف','اسم المادة','مشترك بـ','ملاحظة'] });
  ws['!cols'] = [{ wch:24 }, { wch:14 }, { wch:28 }, { wch:22 }, { wch:30 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'المسجلين');
  const safeTitle = (course.title || 'course').replace(/[\\/:*?"<>|]/g,'').trim() || 'course';
  XLSX.writeFile(wb, `مسجلين-${safeTitle}.xlsx`);
}

/* =========================================================
   استيراد / مزامنة قائمة المسجّلين بمادة معينة من ملف إكسيل
   يقرأ الملف، يقارنه بالمسجّلين الحاليين بالأقسام المحددة،
   ثم يفعّل الأرقام الجديدة ويلغي تفعيل الأرقام غير الموجودة بالملف
   ========================================================= */
function modalImportEnrollments(courseId){
  const course = state.courses.find(c=>c.id===courseId);
  const secs = courseSections(courseId);
  openModal(`
    <h3>${ICONS.plus} استيراد / مزامنة الطلاب من ملف إكسيل</h3>
    <p style="color:var(--muted); font-size:12.5px; margin-bottom:10px; line-height:1.7;">
      ارفع ملف إكسيل (أو CSV) فيه أرقام هواتف الطلاب — بأي عمود أو ترتيب، بيتم اكتشافها تلقائيًا.
      رح تتم مقارنة الأرقام بالملف مع قائمة المفعّلين الحاليين بالأقسام اللي تحددها بالأسفل:
      أي رقم جديد بالملف رح يُفعّل، وأي رقم كان مفعّلًا وما عاد موجود بالملف رح يُلغى تفعيله (لهذا القسم فقط).
      كل ما تعدّل على الملف (تضيف أو تحذف أرقام) وترفعه من جديد، رح تنعكس نفس التعديلات تلقائيًا.
    </p>
    <form id="importEnrollForm">
      <div class="field">
        <label>ملف الإكسيل</label>
        <input type="file" name="file" accept=".xlsx,.xls,.csv" required>
      </div>
      <div class="field">
        <label>الأقسام المطلوب مزامنتها</label>
        <div class="lecture-select-list">
          ${secs.map(s=>`<label class="lecture-select-row"><span>${SECTION_LABELS[s]}</span><input type="checkbox" name="section_${s}" checked></label>`).join('')}
        </div>
      </div>
      <div id="importEnrollMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">معاينة التغييرات</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('importEnrollForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    try{ await ensureXlsxLib(); }catch(e){}
    if(typeof XLSX === 'undefined'){ document.getElementById('importEnrollMsg').innerHTML = `<div class="form-msg error">تعذّر تحميل مكتبة الإكسيل، تأكد من اتصالك بالإنترنت وحاول مجددًا.</div>`; return; }
    const fd = new FormData(e.target);
    const file = fd.get('file');
    const msgBox = document.getElementById('importEnrollMsg');
    const sections = secs.filter(s=>fd.get('section_'+s));
    if(!file || !file.name){ msgBox.innerHTML = `<div class="form-msg error">اختر ملف إكسيل أولًا.</div>`; return; }
    if(!sections.length){ msgBox.innerHTML = `<div class="form-msg error">اختر قسمًا واحدًا على الأقل.</div>`; return; }
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    msgBox.innerHTML = `<p style="color:var(--muted); font-size:13px;">جارِ قراءة الملف...</p>`;
    try{
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type:'array' });
      const phones = new Set();
      wb.SheetNames.forEach(name=>{
        const rows = XLSX.utils.sheet_to_json(wb.Sheets[name], { header:1, defval:'' });
        rows.forEach(row=>{
          row.forEach(cell=>{
            let norm = String(cell ?? '').trim().replace(/[\s\-()]/g,'');
            if(/^\+9627[0-9]{8}$/.test(norm)) norm = '0'+norm.slice(4);
            else if(/^009627[0-9]{8}$/.test(norm)) norm = '0'+norm.slice(5);
            else if(/^9627[0-9]{8}$/.test(norm)) norm = '0'+norm.slice(3);
            else if(/^7[0-9]{8}$/.test(norm)) norm = '0'+norm;
            if(isValidPhone(norm)) phones.add(norm);
          });
        });
      });
      const filePhones = Array.from(phones);
      if(!filePhones.length){ msgBox.innerHTML = `<div class="form-msg error">ما لقيت أي رقم هاتف صالح جوا الملف (لازم يكون 10 خانات ويبدأ بـ 07).</div>`; submitBtn.disabled=false; return; }
      const knownPhones = filePhones.filter(p=>state.students.some(s=>s.phone===p));
      const notFound = filePhones.filter(p=>!state.students.some(s=>s.phone===p));
      const toAdd = [], toRemove = [];
      sections.forEach(section=>{
        const current = state.enrollments.filter(en=>en.courseId===courseId && (en.section===section || !en.section)).map(en=>en.phone);
        knownPhones.forEach(p=>{ if(!current.includes(p)) toAdd.push({ phone:p, section }); });
        current.forEach(p=>{ if(!knownPhones.includes(p)) toRemove.push({ phone:p, section }); });
      });
      let html = `<div class="form-msg info">📄 لقيت ${filePhones.length} رقم صالح بالملف.</div>`;
      if(toAdd.length) html += `<div class="form-msg ok">➕ رح يتفعّل ${toAdd.length} تفعيل جديد.</div>`;
      if(toRemove.length) html += `<div class="form-msg error">➖ رح يُلغى ${toRemove.length} تفعيل غير موجود بالملف: ${toRemove.slice(0,15).map(x=>escapeHtml(x.phone)).join('، ')}${toRemove.length>15?'...':''}</div>`;
      if(notFound.length) html += `<div class="form-msg error">⚠️ ${notFound.length} رقم بالملف مش مسجّل كطالب أصلًا بالمنصة، رح يتم تجاهله: ${notFound.slice(0,15).map(escapeHtml).join('، ')}${notFound.length>15?'...':''}</div>`;
      if(!toAdd.length && !toRemove.length){
        html += `<div class="form-msg ok">✅ القائمة متطابقة أصلًا، ما في أي تغيير مطلوب.</div>`;
        msgBox.innerHTML = html;
        submitBtn.disabled = false;
        return;
      }
      html += `<button type="button" class="btn danger small" id="confirmSyncBtn" style="margin-top:6px;">تأكيد المزامنة الآن</button>`;
      msgBox.innerHTML = html;
      submitBtn.disabled = false;
      document.getElementById('confirmSyncBtn').addEventListener('click', async ()=>{
        const confirmBtn = document.getElementById('confirmSyncBtn');
        confirmBtn.disabled = true;
        const bySection = {};
        toRemove.forEach(({ phone, section })=>{ (bySection[section] = bySection[section] || []).push(phone); });
        let dbErr = null;
        for(const [sec, phs] of Object.entries(bySection)){
          dbErr = dbErr || await dbRemoveEnrollments(courseId, phs, sec);
        }
        if(!dbErr && toAdd.length) dbErr = await dbAddEnrollments(toAdd.map(x=> ({ courseId, phone: x.phone, section: x.section })));
        if(dbErr){
          console.error('sync failed', dbErr);
          confirmBtn.disabled = false;
          msgBox.insertAdjacentHTML('beforeend', `<div class="form-msg error">تعذّرت المزامنة، لم يُحفظ أي تغيير كامل. أعد المحاولة.</div>`);
          return;
        }
        toRemove.forEach(({ phone, section })=>{
          state.enrollments = state.enrollments.filter(en=> !(en.courseId===courseId && en.phone===phone && (en.section===section || !en.section)));
        });
        toAdd.forEach(({ phone, section })=>{
          if(!state.enrollments.some(en=>en.courseId===courseId && en.phone===phone && (en.section===section || !en.section))){
            state.enrollments.push({ courseId, phone, section });
          }
        });
        closeModal();
        render();
      });
    } catch(err){
      msgBox.innerHTML = `<div class="form-msg error">تعذّرت قراءة الملف. تأكد إنه ملف إكسيل صالح (.xlsx/.xls/.csv).</div>`;
      submitBtn.disabled = false;
    }
  });
}

function modalResetStudentDevice(){
  openModal(`
    <h3>${ICONS.lock} إعادة تعيين أجهزة عدة طلاب دفعة وحدة</h3>
    <p style="color:var(--muted); font-size:13.5px; margin-bottom:10px;">ألصق أرقام هواتف الطلاب لإلغاء ربط حساباتهم بأجهزتهم الحالية، ليتمكنوا من تسجيل الدخول من جهاز جديد.</p>
    <form id="resetDeviceForm">
      <div class="field">
        <label>أرقام هواتف الطلاب</label>
        <textarea name="phones" required rows="6" style="direction:ltr; font-family:monospace; resize:vertical;" placeholder="0791234567
0781234567
0771234567
...أو الصقهم متسلسلين بدون أي فواصل، بيتم فصلهم تلقائيًا كل 10 أرقام"></textarea>
        <p class="hint" style="margin-top:6px; font-size:12.5px; color:var(--muted);">حط رقم بكل سطر، أو مفصولين بفاصلة/مسافة، أو حتى ملصوقين ورا بعض بدون فواصل — كل رقم 10 خانات ويبدأ بـ 07.</p>
      </div>
      <div id="resetDeviceMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn danger small">إعادة تعيين الأجهزة للجميع</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('resetDeviceForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const msgBox = document.getElementById('resetDeviceMsg');
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if(!supabaseClient){ msgBox.innerHTML = `<div class="form-msg error">إعدادات الاتصال بقاعدة البيانات غير مكتملة.</div>`; return; }
    const { valid: phones, invalid } = parsePhoneBatch(fd.get('phones'));
    if(!phones.length){ msgBox.innerHTML = `<div class="form-msg error">ما لقيت أي رقم هاتف صحيح (لازم يكون 10 خانات ويبدأ بـ 07).</div>`; return; }
    submitBtn.disabled = true;
    msgBox.innerHTML = `<div class="form-msg">جاري إعادة تعيين ${phones.length} جهاز...</div>`;
    const success = [], notFound = [], failed = [];
    for(const phone of phones){
      const { error, count } = await supabaseClient.from('student_devices').delete({ count:'exact' }).eq('phone', phone);
      if(error){ failed.push(phone); continue; }
      if(!count){ notFound.push(phone); continue; }
      success.push(phone);
    }
    submitBtn.disabled = false;
    let html = '';
    if(success.length) html += `<div class="form-msg ok">✅ تم إلغاء ربط ${success.length} جهاز بنجاح: ${success.map(escapeHtml).join('، ')}</div>`;
    if(notFound.length) html += `<div class="form-msg error">⚠️ ${notFound.length} رقم ما إله جهاز مسجَّل أصلًا: ${notFound.map(escapeHtml).join('، ')}</div>`;
    if(failed.length) html += `<div class="form-msg error">❌ فشلت العملية لـ ${failed.length} رقم: ${failed.map(escapeHtml).join('، ')}</div>`;
    if(invalid.length) html += `<div class="form-msg error">⚠️ مقاطع ما قدرت تُقرأ كأرقام صحيحة: ${invalid.map(escapeHtml).join('، ')}</div>`;
    msgBox.innerHTML = html;
  });
}

/* إعادة تعيين جهاز طالب واحد مباشرة من لوحة التحليلات (بجانب رقمه) */
function modalResetOneStudentDevice(phone){
  const student = state.students.find(s=>s.phone===phone);
  const name = student ? (student.fullName||phone) : phone;
  openModal(`
    <h3>${ICONS.lock} إعادة تعيين الجهاز</h3>
    <p style="color:var(--muted); font-size:14.5px;">سيتم إلغاء ربط حساب "${escapeHtml(name)}" (${escapeHtml(phone)}) بجهازه الحالي، ليتمكن من تسجيل الدخول من جهاز جديد. هل أنت متأكد؟</p>
    <div id="resetOneDeviceMsg"></div>
    <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="button" class="btn danger small" id="confirmResetOneDevice">نعم، أعد التعيين</button></div>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('confirmResetOneDevice').addEventListener('click', async (e)=>{
    const btn = e.currentTarget;
    const msgBox = document.getElementById('resetOneDeviceMsg');
    if(!supabaseClient){ msgBox.innerHTML = `<div class="form-msg error">إعدادات الاتصال بقاعدة البيانات غير مكتملة.</div>`; return; }
    btn.disabled = true;
    msgBox.innerHTML = `<div class="form-msg">جاري إعادة التعيين...</div>`;
    const { error, count } = await supabaseClient.from('student_devices').delete({ count:'exact' }).eq('phone', phone);
    btn.disabled = false;
    if(error){ msgBox.innerHTML = `<div class="form-msg error">❌ فشلت العملية، حاول مرة أخرى.</div>`; return; }
    if(!count){ msgBox.innerHTML = `<div class="form-msg error">⚠️ هذا الطالب ما إله جهاز مسجَّل أصلًا.</div>`; return; }
    msgBox.innerHTML = `<div class="form-msg ok">✅ تم إلغاء ربط جهاز الطالب بنجاح.</div>`;
    btn.style.display = 'none';
  });
}

function modalSendNotification(){
  const uniOptions = UNIVERSITIES.map(u=>`<option value="${escapeHtml(u.name)}">${escapeHtml(u.name)}</option>`).join('');
  const majorOptions = MAJORS.map(m=>`<option value="${escapeHtml(m.name)}">${escapeHtml(m.name)}</option>`).join('');
  openModal(`
    <h3>${ICONS.plus} إرسال إشعار للطلاب</h3>
    <form id="notifForm">
      <div class="field"><label>عنوان الإشعار</label><input type="text" name="title" required placeholder="مثال: تحديث جديد في بنك الأسئلة"></div>
      <div class="field"><label>نص الإشعار</label><textarea name="body" required rows="4" placeholder="اكتب تفاصيل الإشعار هنا"></textarea></div>
      <div class="field">
        <label>الفئة المستهدفة</label>
        <select name="targetType" id="notifTargetType">
          <option value="all">كل الطلاب</option>
          <option value="university">طلاب جامعة معينة</option>
          <option value="major">طلاب تخصص معين</option>
          <option value="phones">أرقام هواتف محددة</option>
        </select>
      </div>
      <div class="field" id="notifUniField" style="display:none;"><label>الجامعة</label><select name="university">${uniOptions}</select></div>
      <div class="field" id="notifMajorField" style="display:none;"><label>التخصص</label><select name="major">${majorOptions}</select></div>
      <div class="field" id="notifPhonesField" style="display:none;">
        <label>أرقام هواتف الطلاب</label>
        <textarea name="phones" rows="5" style="direction:ltr; font-family:monospace; resize:vertical;" placeholder="0791234567
0781234567
...أو الصقهم متسلسلين بدون فواصل، بيتم فصلهم تلقائيًا كل 10 أرقام"></textarea>
      </div>
      <div id="notifMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">إرسال الإشعار</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  const targetSel = document.getElementById('notifTargetType');
  const uniField = document.getElementById('notifUniField');
  const majorField = document.getElementById('notifMajorField');
  const phonesField = document.getElementById('notifPhonesField');
  targetSel.addEventListener('change', ()=>{
    uniField.style.display = targetSel.value==='university' ? '' : 'none';
    majorField.style.display = targetSel.value==='major' ? '' : 'none';
    phonesField.style.display = targetSel.value==='phones' ? '' : 'none';
  });
  document.getElementById('notifForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const msgBox = document.getElementById('notifMsg');
    const title = fd.get('title').trim();
    const body = fd.get('body').trim();
    const targetType = fd.get('targetType');
    let targetValue = null;
    if(targetType === 'university') targetValue = fd.get('university');
    else if(targetType === 'major') targetValue = fd.get('major');
    else if(targetType === 'phones'){
      const { valid: phones, invalid } = parsePhoneBatch(fd.get('phones'));
      if(!phones.length){ msgBox.innerHTML = `<div class="form-msg error">ما لقيت أي رقم هاتف صحيح (لازم يكون 10 خانات ويبدأ بـ 07).</div>`; return; }
      if(invalid.length){ msgBox.innerHTML = `<div class="form-msg error">⚠️ مقاطع ما قدرت تُقرأ كأرقام صحيحة: ${invalid.map(escapeHtml).join('، ')}</div>`; return; }
      targetValue = phones;
    }
    state.notifications.push({ id:'n'+Date.now(), title, body, target: targetType, targetValue, createdAt: Date.now() });
    await setData('notifications', state.notifications, true);
    closeModal(); render();
  });
}

/* نسخة مبسّطة من مودال الإشعارات، خاصة بالمدرّس: يرسل بس لطلاب مادته المشتركين
   (target:'course')، بدون خيارات استهداف أوسع (جامعة/تخصص/كل الطلاب) محفوظة للأدمن فقط.
   نخزّن senderTeacherId لتسهيل عرض/حذف المدرّس لإشعاراته لاحقًا من صفحة مادته. */
function modalSendCourseNotification(courseId){
  const course = state.courses.find(c=>c.id===courseId);
  if(!course || !isCourseOwnerTeacher(course)) return;
  const enrolledCount = enrollmentsFor(courseId).length;
  openModal(`
    <h3>${ICONS.plus} إرسال إشعار لمشتركي ${escapeHtml(course.title)}</h3>
    <p class="hint" style="margin-bottom:14px;">سيصل هذا الإشعار لكل الطلاب المشتركين حاليًا بهذه المادة (${enrolledCount} طالب).</p>
    <form id="courseNotifForm">
      <div class="field"><label>عنوان الإشعار</label><input type="text" name="title" required placeholder="مثال: تم إضافة محاضرة جديدة"></div>
      <div class="field"><label>نص الإشعار</label><textarea name="body" required rows="4" placeholder="اكتب تفاصيل الإشعار هنا"></textarea></div>
      <div id="courseNotifMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">إرسال الإشعار</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('courseNotifForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = fd.get('title').trim();
    const body = fd.get('body').trim();
    state.notifications.push({ id:'n'+Date.now(), title, body, target:'course', targetValue:courseId, senderTeacherId: state.session.teacherId, createdAt: Date.now() });
    await setData('notifications', state.notifications, true);
    closeModal(); render();
  });
}

/* أدوات صفوف الفيديو/الملف الديناميكية داخل نموذج المحاضرة */
function linkRowHtml(labelVal, urlVal){
  return `<div class="link-row">
    <input type="text" class="link-label" placeholder="اسم (اختياري)" value="${escapeHtml(labelVal||'')}">
    <input type="url" class="link-url" placeholder="https://..." value="${escapeHtml(urlVal||'')}">
    <button type="button" class="link-remove" title="حذف">✕</button>
  </div>`;
}
function bindLinkRows(containerId, addBtnId){
  const container = document.getElementById(containerId);
  const addBtn = document.getElementById(addBtnId);
  container.addEventListener('click', (e)=>{
    const rm = e.target.closest('.link-remove');
    if(rm) rm.closest('.link-row').remove();
  });
  addBtn.addEventListener('click', ()=>{
    container.insertAdjacentHTML('beforeend', linkRowHtml());
  });
}
function collectLinkRows(containerId){
  return Array.from(document.querySelectorAll('#'+containerId+' .link-row')).map(row=>({
    label: row.querySelector('.link-label').value.trim(),
    url: row.querySelector('.link-url').value.trim()
  })).filter(r=>r.url);
}

/* =========================================================
   رفع فيديوهات المحاضرات مباشرة إلى Bunny Stream:
   - كل مادة (course) مرتبطة بـ Collection في مكتبة Bunny (course.collectionId)،
     تُنشأ تلقائيًا أول مرة يُرفع فيها فيديو لهذه المادة.
   - الرفع يتم من المتصفح مباشرة إلى Bunny عبر بروتوكول tus (قابل لاستئناف
     الرفع)، بدون ما يمرّ الفيديو عبر خادمنا — فقط "توقيع" رفع قصير الصلاحية
     نطلبه من Supabase Edge Function (bunny-upload) التي تحفظ مفتاح Bunny
     السري بأمان على الخادم. راجع ملف bunny-upload/index.ts المرفق للنشر.
   ========================================================= */
const BUNNY_FUNCTION_ENDPOINT = SUPABASE_URL.startsWith('http') ? (SUPABASE_URL + '/functions/v1/bunny-upload') : '';

async function callBunnyFunction(action, payload){
  if(!BUNNY_FUNCTION_ENDPOINT) throw new Error('لم يتم إعداد الاتصال بخدمة رفع الفيديو بعد.');
  const res = await fetch(BUNNY_FUNCTION_ENDPOINT, {
    method:'POST',
    headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+SUPABASE_ANON_KEY, 'apikey':SUPABASE_PUBLISHABLE_KEY },
    body: JSON.stringify(Object.assign({ action }, payload))
  });
  if(!res.ok){
    let detail = '';
    try{
      const errJson = await res.json();
      detail = errJson.error || (errJson.details ? JSON.stringify(errJson.details) : '');
    }catch(e){}
    throw new Error(detail || ('فشل الطلب (رمز ' + res.status + ')'));
  }
  return res.json();
}

/* يجيب توكن مشاهدة صالح لمدة قصيرة (Embed View Token Authentication) ويبني رابط الـ embed الآمن.
   لازم يُستدعى من جديد كل مرة الطالب بدو يشاهد، لأن التوكن له صلاحية محدودة بالوقت. */
async function getSecureEmbedUrl(libraryId, videoGuid){
  const result = await callBunnyFunction('get-play-token', { videoGuid });
  return `https://iframe.mediadelivery.net/embed/${result.libraryId}/${result.videoGuid}?token=${result.token}&expires=${result.expires}`;
}

/* ===== تكبير المشغّل يدويًا (حل مشكلة وضع تقسيم الشاشة) =====
   زر التكبير الأصلي داخل مشغّل Bunny بيعتمد على Fullscreen API، وهذا بيفشل/بيتصرف غلط
   في وضع Split View (آيباد) أو الملتي-ويندو (أندرويد). فهون بنكبّر المشغّل بالـ CSS
   ليملأ نافذة المتصفح الحالية (مهما كان حجمها) بدل الاعتماد على Fullscreen API. */
const VP_EXPAND_BTN_HTML = `<button type="button" class="vp-expand-btn" data-action="vp-expand" aria-label="تكبير الفيديو" title="تكبير الفيديو">
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>
</button>`;
const VP_EXIT_ICON = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>`;
const VP_ENTER_ICON = VP_EXPAND_BTN_HTML.match(/<svg[\s\S]*<\/svg>/)[0];

(function injectVideoExpandStyles(){
  if(document.getElementById('vpExpandStyles')) return;
  const st = document.createElement('style');
  st.id = 'vpExpandStyles';
  st.textContent = `
    .video-player-wrap{ position:relative; }
    .vp-expand-btn{
      position:absolute; top:8px; left:8px; z-index:5;
      width:38px; height:38px; display:flex; align-items:center; justify-content:center;
      border:0; border-radius:10px; cursor:pointer; color:#fff;
      background:rgba(0,0,0,.55); backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px);
      -webkit-tap-highlight-color:transparent;
    }
    .vp-expand-btn:active{ background:rgba(0,0,0,.8); }
    .video-player-wrap.vp-expanded{
      position:fixed !important; top:0; left:0; right:0; bottom:0;
      width:100vw !important; height:100vh !important; height:100dvh !important;
      max-width:none !important; max-height:none !important;
      margin:0 !important; padding:0 !important; border-radius:0 !important;
      z-index:2147483000; background:#000;
    }
    .video-player-wrap.vp-expanded iframe{
      position:absolute !important; inset:0; width:100% !important; height:100% !important;
      border:0; border-radius:0 !important;
    }
    .video-player-wrap.vp-expanded .vp-expand-btn{
      top:max(8px, env(safe-area-inset-top)); left:max(8px, env(safe-area-inset-left));
    }
    body.vp-lock{ overflow:hidden !important; }
  `;
  document.head.appendChild(st);
})();

let vpExpandedWrap = null;

function vpSetExpanded(wrap, on){
  const btn = wrap.querySelector('.vp-expand-btn');
  if(on){
    if(vpExpandedWrap && vpExpandedWrap !== wrap) vpSetExpanded(vpExpandedWrap, false);
    wrap.classList.add('vp-expanded');
    document.body.classList.add('vp-lock');
    vpExpandedWrap = wrap;
    if(btn){ btn.innerHTML = VP_EXIT_ICON; btn.setAttribute('aria-label','تصغير الفيديو'); }
    // لو أحد الأجداد فيه transform/filter بيكسر position:fixed، ننقل المشغّل مؤقتًا لـ body
    const r = wrap.getBoundingClientRect();
    if(Math.abs(r.width - window.innerWidth) > 2 || Math.abs(r.height - window.innerHeight) > 2){
      wrap._vpHome = { parent: wrap.parentNode, next: wrap.nextSibling };
      document.body.appendChild(wrap);
    }
  }else{
    wrap.classList.remove('vp-expanded');
    document.body.classList.remove('vp-lock');
    if(wrap._vpHome){
      const { parent, next } = wrap._vpHome;
      parent.insertBefore(wrap, next && next.parentNode === parent ? next : null);
      wrap._vpHome = null;
    }
    if(btn){ btn.innerHTML = VP_ENTER_ICON; btn.setAttribute('aria-label','تكبير الفيديو'); }
    if(vpExpandedWrap === wrap) vpExpandedWrap = null;
    requestAnimationFrame(()=> wrap.scrollIntoView({ block:'center' }));
  }
}

document.addEventListener('click', (e)=>{
  const b = e.target.closest && e.target.closest('[data-action="vp-expand"]');
  if(!b) return;
  e.preventDefault(); e.stopPropagation();
  const wrap = b.closest('.video-player-wrap');
  if(wrap) vpSetExpanded(wrap, !wrap.classList.contains('vp-expanded'));
}, true);

document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && vpExpandedWrap) vpSetExpanded(vpExpandedWrap, false);
});

/* يفتح/يقفل مشغّل الفيديو جوا الصفحة عند الضغط على زر "مشاهدة" (بدل فتح رابط بنافذة جديدة) */
async function toggleSecurePlayer(btn){
  const libraryId = btn.dataset.libraryId;
  const videoGuid = btn.dataset.videoGuid;
  const slot = document.querySelector(`.video-player-slot[data-player-for="${CSS.escape(videoGuid)}"]`);
  if(!slot) return;

  // إذا مفتوح أصلًا، اقفله
  if(slot.dataset.open === '1'){
    slot.innerHTML = '';
    slot.dataset.open = '0';
    return;
  }

  slot.innerHTML = `<div class="video-player-loading">جاري تجهيز الفيديو...</div>`;
  try{
    const secureUrl = await getSecureEmbedUrl(libraryId, videoGuid);
    slot.innerHTML = `
      <div class="video-player-wrap">
        <iframe src="${secureUrl}" loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
        ${VP_EXPAND_BTN_HTML}
      </div>`;
    slot.dataset.open = '1';
    // نخلي الفيديو كامل يظهر على الشاشة (بما فيه الجزء السفلي) بعد ما يفتح
    requestAnimationFrame(()=>{
      slot.scrollIntoView({ behavior:'smooth', block:'center' });
    });
  }catch(err){
    console.error('فشل تجهيز رابط المشاهدة', err);
    /* لو فشل جلب التوكن (مثلاً الفيديو من مكتبة Bunny ثانية أو الحماية بالتوكن مش مفعّلة)،
       نجرّب الـ embed العادي مباشرة */
    const plainUrl = btn.dataset.embedUrl;
    if(plainUrl && /^https:\/\/iframe\.mediadelivery\.net\/embed\//.test(plainUrl)){
      slot.innerHTML = `
        <div class="video-player-wrap">
          <iframe src="${escapeHtml(plainUrl)}" loading="lazy"
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
          ${VP_EXPAND_BTN_HTML}
        </div>`;
      slot.dataset.open = '1';
      return;
    }
    slot.innerHTML = `<div class="video-player-loading" style="color:var(--danger);">تعذّر تحميل الفيديو، حاول مرة أخرى.</div>`;
  }
}

/* ينشئ Collection في Bunny خاص بهذه المادة أول مرة فقط، ويحفظ رقمه على المادة نفسها.
   forceNew=true بتتجاهل أي collectionId محفوظ سابقًا وتنشئ وحدة جديدة من الصفر —
   بتستخدم لما يتضح إن الـ Collection المحفوظة صارت "يتيمة" (محذوفة يدويًا من Bunny،
   أو محفوظة من مكتبة فيديو (Library) قديمة اتغيّرت). */
async function ensureCourseCollection(course, forceNew){
  if(course.collectionId && !forceNew) return course.collectionId;
  const result = await callBunnyFunction('create-collection', { title: course.title });
  if(!result || !result.collectionId) throw new Error('تعذّر إنشاء مجلد الفيديو الخاص بهذه المادة على Bunny.');
  course.collectionId = result.collectionId;
  await setData('courses', state.courses, true);
  return course.collectionId;
}

/* بترجع true إذا رسالة الخطأ من Bunny بتدل إن الـ Collection المحفوظة مش موجودة فعليًا
   (مثلاً انحذفت يدويًا من لوحة Bunny، أو تغيّرت مكتبة الفيديو من بعد ما اتسوّت). */
function isMissingCollectionError(err){
  const msg = (err && err.message || '').toLowerCase();
  return msg.includes('collection') && (msg.includes('not exist') || msg.includes('not found'));
}

/* يرفع ملف فيديو من جهاز المستخدم مباشرة إلى Bunny Stream عبر tus، ويرجّع رابط
   المشاهدة (embed) بعد اكتمال الرفع. onProgress(percent) يُستدعى أثناء الرفع. */
function uploadVideoToBunny(file, { courseId, title }, onProgress){
  return new Promise((resolve, reject)=>{
    (async ()=>{
      try{
        try{ await ensureTusLib(); }catch(e){}
        if(typeof tus === 'undefined') throw new Error('مكتبة الرفع لم يتم تحميلها، تحقق من الاتصال بالإنترنت وأعد المحاولة.');
        const course = state.courses.find(c=>c.id===courseId);
        if(!course) throw new Error('لم يتم العثور على المادة المرتبطة بهذه المحاضرة.');
        let collectionId = await ensureCourseCollection(course);
        let created;
        try{
          created = await callBunnyFunction('create-video', { title: title || file.name, collectionId });
        }catch(err){
          // الـ collectionId المحفوظ صار "يتيم" (مش موجود فعليًا على Bunny) — ننشئ
          // Collection جديدة تلقائيًا، نحدّث المادة، ونعيد المحاولة مرة وحدة بس.
          if(isMissingCollectionError(err)){
            collectionId = await ensureCourseCollection(course, true);
            created = await callBunnyFunction('create-video', { title: title || file.name, collectionId });
          } else {
            throw err;
          }
        }
        const { videoGuid, libraryId, expire, signature } = created || {};
        if(!videoGuid || !libraryId || !expire || !signature) throw new Error('تعذّر تجهيز رفع الفيديو، حاول مرة أخرى.');
        const upload = new tus.Upload(file, {
          endpoint: 'https://video.bunnycdn.com/tusupload',
          retryDelays: [0, 3000, 5000, 10000, 20000],
          headers: {
            AuthorizationSignature: signature,
            AuthorizationExpire: String(expire),
            VideoId: videoGuid,
            LibraryId: String(libraryId),
          },
          // آيباد/سفاري ما بيتحمّل طلب واحد ضخم: نرفع بقطع 8MB. وملفات .mov أحيانًا بدون type.
          chunkSize: 8 * 1024 * 1024,
          storeFingerprintForResuming: false,
          metadata: { filetype: file.type || (/\.mov$/i.test(file.name || '') ? 'video/quicktime' : 'video/mp4'), title: title || file.name, collection: collectionId },
          onError: (err)=> reject(err),
          onProgress: (uploadedBytes, totalBytes)=>{
            if(onProgress) onProgress(Math.round((uploadedBytes/totalBytes)*100));
          },
          onSuccess: ()=>{
            resolve({ embedUrl: `https://iframe.mediadelivery.net/embed/${libraryId}/${videoGuid}`, videoGuid, libraryId });
          },
        });
        upload.start();
      }catch(e){ reject(e); }
    })();
  });
}

/* =========================================================
   رفع ملفات مكتبة التمريض مباشرة إلى Google Drive:
   - كل مجلد بمكتبة الموقع (مادة أو مجلد فرعي) له مجلد مطابق بنفس الاسم يتكوّن
     تلقائيًا داخل مجلد Drive "العام" أول مرة يُرفع له ملف — ونفس المجلد
     يُعاد استخدامه لاحقًا (بدون تكرار) لبقية الملفات اللي تنرفع لنفس المكان.
   - الرفع يتم من متصفح الأدمن مباشرة إلى Drive عبر بروتوكول "Resumable Upload"
     الرسمي من Google، بدون ما يمر محتوى الملف عبر خادمنا إطلاقًا — فقط "جلسة
     رفع" قصيرة الصلاحية نطلبها من Supabase Edge Function (drive-upload) اللي
     تحمل بيانات حساب خدمة Google (Service Account) بأمان على الخادم.
     راجع ملف drive-upload/index.ts المرفق ودليل الإعداد لنشرها.
   ========================================================= */
const DRIVE_FUNCTION_ENDPOINT = SUPABASE_URL.startsWith('http') ? (SUPABASE_URL + '/functions/v1/drive-upload') : '';

async function callDriveFunction(action, payload){
  if(!DRIVE_FUNCTION_ENDPOINT) throw new Error('لم يتم إعداد الاتصال بخدمة رفع الملفات بعد.');
  const res = await fetch(DRIVE_FUNCTION_ENDPOINT, {
    method:'POST',
    headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+SUPABASE_ANON_KEY, 'apikey':SUPABASE_PUBLISHABLE_KEY },
    body: JSON.stringify(Object.assign({ action }, payload))
  });
  if(!res.ok){
    let detail = '';
    try{
      const errJson = await res.json();
      detail = errJson.error || '';
    }catch(e){}
    throw new Error(detail || ('فشل الطلب (رمز ' + res.status + ')'));
  }
  return res.json();
}

/* بترجع أسماء كل الأجداد من الجذر وحتى مجلد معيّن بمكتبة الموقع (بترتيب من
   الأعلى للأسفل: المادة ثم المجلدات الفرعية)، لتُستخدم كمسار مجلدات على Drive
   مطابق تمامًا لمكان الملف بالمكتبة. parentId=null (رفع لمستوى المادة نفسها
   مباشرة، نادرًا ما يصير لأن الملفات دايمًا جوا مادة/مجلد) بترجع مسار فاضي. */
function libraryDrivePath(parentId){
  return parentId ? libraryBreadcrumb(parentId).map(n=>n.title) : [];
}

/* يرفع ملفًا من جهاز الأدمن إلى Drive داخل المجلد المطابق لمكان الملف بالمكتبة
   (وينشئ المجلد تلقائيًا إذا ما كان موجود)، ويرجّع رابط العرض (webViewLink)
   بعد اكتمال الرفع لتخزينه بنفس حقل fileUrl المعتاد.
   ملاحظة: الملف بيترفع أولًا من المتصفح إلى Edge Function عندنا (drive-upload)
   وهي يلي بتكمّل تمريره لـ Google Drive من طرفها — بدل ما يرفعه المتصفح مباشرة
   لـ Google، لأن Drive API ما بتسمح برفع مباشر من متصفح (قيد CORS من جوجل).
   onProgress(percent) تُستدعى بشكل دوري أثناء الرفع. */
function uploadLibraryFileToDrive(file, parentId, onProgress){
  return new Promise((resolve, reject)=>{
    if(!DRIVE_FUNCTION_ENDPOINT){ reject(new Error('لم يتم إعداد الاتصال بخدمة رفع الملفات بعد.')); return; }
    const path = libraryDrivePath(parentId);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', DRIVE_FUNCTION_ENDPOINT + '?action=upload-file', true);
    xhr.setRequestHeader('Authorization', 'Bearer '+SUPABASE_ANON_KEY);
    xhr.setRequestHeader('apikey', SUPABASE_PUBLISHABLE_KEY);
    const _extMime = { pdf:'application/pdf', doc:'application/msword', docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document', ppt:'application/vnd.ms-powerpoint', pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation', jpg:'image/jpeg', jpeg:'image/jpeg', png:'image/png', heic:'image/heic' };
    xhr.setRequestHeader('Content-Type', file.type || _extMime[extOf(file.name)] || 'application/octet-stream');
    xhr.setRequestHeader('x-drive-path', encodeURIComponent(JSON.stringify(path)));
    xhr.setRequestHeader('x-drive-filename', encodeURIComponent(file.name || 'ملف'));
    xhr.setRequestHeader('x-drive-action', 'upload-file'); // احتياطي، لو query string انحذفت بالطريق
    xhr.upload.onprogress = (e)=>{
      if(e.lengthComputable && onProgress) onProgress(Math.round((e.loaded/e.total)*100));
    };
    xhr.onload = ()=>{
      if(xhr.status>=200 && xhr.status<300){
        try{
          const data = JSON.parse(xhr.responseText);
          resolve({ fileUrl: data.webViewLink || data.webContentLink || '', driveFileId: data.id || '' });
        }catch(e){ reject(new Error('تعذّرت قراءة استجابة الخادم بعد اكتمال الرفع.')); }
      } else {
        let detail = '';
        try{ detail = JSON.parse(xhr.responseText).error || ''; }catch(e){}
        reject(new Error(detail || ('فشل رفع الملف (رمز '+xhr.status+').')));
      }
    };
    xhr.onerror = ()=> reject(new Error('تعذّر الاتصال بخدمة الرفع، تحقق من اتصال الإنترنت.'));
    xhr.send(file);
  });
}

/* ===== صفوف الفيديو داخل نموذج المحاضرة: صف رفع من الجهاز / صف فيديو مرفوع مسبقًا / صف رابط يدوي (أدمن فقط) ===== */
function videoUploadRowHtml(){
  return `<div class="video-row video-row-uploading">
    <div class="video-row-main">
      <input type="text" class="link-label" placeholder="اسم الفيديو (اختياري)" value="">
      <input type="file" class="video-file-input" accept="video/*,.mp4,.mov,.m4v,.mkv,.webm,.avi">
    </div>
    <div class="upload-progress"><div class="upload-progress-fill"></div></div>
    <div class="upload-status">اختر ملف الفيديو من جهازك لبدء الرفع</div>
    <button type="button" class="video-row-remove" title="حذف">✕</button>
  </div>`;
}
function videoExistingRowHtml(label, url, bunnyGuid){
  return `<div class="video-row video-row-done" data-url="${escapeHtml(url)}" ${bunnyGuid ? `data-bunny-guid="${escapeHtml(bunnyGuid)}"` : ''}>
    <div class="video-row-main">
      <input type="text" class="link-label" placeholder="اسم الفيديو (اختياري)" value="${escapeHtml(label||'')}">
      <span class="video-row-badge">${bunnyGuid ? (ICONS.play+' فيديو Bunny') : (ICONS.play+' رابط فيديو خارجي')}</span>
    </div>
    <button type="button" class="video-row-remove" title="حذف">✕</button>
  </div>`;
}
/* ===== إضافة فيديو من مكتبة Bunny عبر كود الـ Embed (أدمن فقط) =====
   بيقبل: كود <iframe ...> كامل، أو رابط embed/play/directplay من Bunny.
   لو طلع الرابط من Bunny بنستخرج رقم المكتبة والـ GUID ونخزّنه كفيديو Bunny عادي (bunnyGuid)
   فبيتشغّل بنفس المشغّل الآمن (توكن مشاهدة) جوا الصفحة. أي رابط ثاني بيتخزّن كرابط خارجي. */
function parseBunnyEmbed(input){
  const raw = (input||'').trim();
  if(!raw) return null;
  const srcMatch = raw.match(/src\s*=\s*["']([^"']+)["']/i);
  const candidate = (srcMatch ? srcMatch[1] : raw).trim();
  const m = candidate.match(/mediadelivery\.net\/(?:embed|play|directplay)\/(\d+)\/([0-9a-fA-F-]{20,40})/i);
  if(m) return { libraryId:m[1], guid:m[2], url:`https://iframe.mediadelivery.net/embed/${m[1]}/${m[2]}` };
  return { external:true, url:candidate };
}
function videoEmbedRowHtml(label, code){
  return `<div class="video-row video-row-embed">
    <div class="video-row-main">
      <input type="text" class="link-label" placeholder="اسم الفيديو (اختياري)" value="${escapeHtml(label||'')}">
      <textarea class="embed-code" dir="ltr" rows="2" style="width:100%;min-width:0;font-size:12.5px;" placeholder="الصق كود الـ Embed من Bunny (&lt;iframe ...&gt;) أو رابط الـ Embed">${escapeHtml(code||'')}</textarea>
    </div>
    <button type="button" class="video-row-remove" title="حذف">✕</button>
  </div>`;
}
function addVideoEmbedRow(containerId){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.insertAdjacentHTML('beforeend', videoEmbedRowHtml());
  const ta = container.lastElementChild.querySelector('.embed-code');
  if(ta) ta.focus();
}
/* يتأكد إن صفوف الـ embed المعبّاة فيها رابط صالح قبل الحفظ */
function validateEmbedRows(containerId){
  const rows = Array.from(document.querySelectorAll('#'+containerId+' .video-row-embed'));
  for(const row of rows){
    const val = row.querySelector('.embed-code').value.trim();
    if(!val) continue;
    const parsed = parseBunnyEmbed(val);
    if(!parsed || !/^https?:\/\//i.test(parsed.url)){
      alert('كود الـ Embed غير صالح. الصق كود <iframe> كامل أو رابط يبدأ بـ https://');
      row.querySelector('.embed-code').focus();
      return false;
    }
  }
  return true;
}
function videoManualRowHtml(label, url){
  return `<div class="video-row video-row-manual">
    <div class="video-row-main">
      <input type="text" class="link-label" placeholder="اسم (اختياري)" value="${escapeHtml(label||'')}">
      <input type="url" class="link-url" placeholder="https://..." value="${escapeHtml(url||'')}">
    </div>
    <button type="button" class="video-row-remove" title="حذف">✕</button>
  </div>`;
}
function bindVideoRowsContainer(containerId){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.addEventListener('click', (e)=>{
    const rm = e.target.closest('.video-row-remove');
    if(rm) rm.closest('.video-row').remove();
  });
}
/* يضيف صف "رفع فيديو من الجهاز" جديد ويربط رفعه التلقائي فور اختيار الملف */
function addVideoUploadRow(containerId, courseId){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.insertAdjacentHTML('beforeend', videoUploadRowHtml());
  const row = container.lastElementChild;
  const fileInput = row.querySelector('.video-file-input');
  const labelInput = row.querySelector('.link-label');
  const statusEl = row.querySelector('.upload-status');
  const fillEl = row.querySelector('.upload-progress-fill');
  fileInput.addEventListener('change', async ()=>{
    const file = fileInput.files[0];
    if(!file) return;
    fileInput.disabled = true;
    labelInput.disabled = true;
    statusEl.textContent = 'جاري التحضير للرفع...';
    try{
      const titleVal = labelInput.value.trim() || file.name;
      const result = await uploadVideoToBunny(file, { courseId, title: titleVal }, (pct)=>{
        fillEl.style.width = pct + '%';
        statusEl.textContent = 'جاري الرفع... ' + pct + '%';
      });
      statusEl.textContent = '✔ تم رفع الفيديو بنجاح';
      row.classList.remove('video-row-uploading');
      row.classList.add('video-row-done');
      row.dataset.url = result.embedUrl;
      row.dataset.bunnyGuid = result.videoGuid;
      fileInput.remove();
      const progressEl = row.querySelector('.upload-progress');
      if(progressEl) progressEl.remove();
      labelInput.disabled = false;
    }catch(err){
      console.error('Bunny upload failed', err);
      statusEl.textContent = '✕ فشل الرفع: ' + (err.message || 'خطأ غير معروف، حاول مرة أخرى');
      fileInput.disabled = false;
      labelInput.disabled = false;
    }
  });
}
/* يجمع كل صفوف الفيديو (مرفوعة + منتهية + روابط يدوية للأدمن) من الحاوية، ويتجاهل الرفوعات غير المكتملة */
function collectVideoRows(containerId){
  const rows = Array.from(document.querySelectorAll('#'+containerId+' .video-row'));
  const result = [];
  rows.forEach(row=>{
    const labelInput = row.querySelector('.link-label');
    const label = labelInput ? labelInput.value.trim() : '';
    if(row.classList.contains('video-row-embed')){
      const parsed = parseBunnyEmbed(row.querySelector('.embed-code').value);
      if(parsed && /^https?:\/\//i.test(parsed.url)){
        const item = { label, url: parsed.url };
        if(parsed.guid) item.bunnyGuid = parsed.guid;
        result.push(item);
      }
    } else if(row.classList.contains('video-row-manual')){
      const url = row.querySelector('.link-url').value.trim();
      if(url) result.push({ label, url });
    } else if(row.dataset.url){
      const item = { label, url: row.dataset.url };
      if(row.dataset.bunnyGuid) item.bunnyGuid = row.dataset.bunnyGuid;
      result.push(item);
    }
  });
  return result;
}

function sectionOptionsHtml(selected, allowed){
  const list = (allowed && allowed.length) ? allowed : SECTIONS;
  const opts = list.map(s=>`<option value="${s}" ${selected===s?'selected':''}>${SECTION_LABELS[s]}</option>`);
  /* لو المحاضرة محفوظة على قسم استُبعد لاحقًا من المادة، نبقيه بالقائمة حتى لا يضيع تصنيفها */
  if(selected && !list.includes(selected)) opts.push(`<option value="${selected}" selected>${SECTION_LABELS[selected]} (غير مفعّل حاليًا لهذه المادة)</option>`);
  return opts.join('');
}

function modalAddLecture(courseId){
  const admin = isAdminSession();
  openModal(`
    <h3>${ICONS.plus} إضافة محاضرة جديدة</h3>
    <form id="lectureForm">
      <div class="field"><label>عنوان المحاضرة</label><input type="text" name="title" required placeholder="مثال: مقدمة في..."></div>
      <div class="field"><label>القسم</label><select name="section">${sectionOptionsHtml(courseSections(courseId)[0], courseSections(courseId))}</select></div>
      <div class="field"><label>وصف مختصر (اختياري)</label><textarea name="description" placeholder="وصف مختصر لمحتوى المحاضرة"></textarea></div>
      <div class="field">
        <label>فيديو المحاضرة (يمكن رفع أكثر من فيديو لنفس المحاضرة)</label>
        <div class="link-rows" id="videoRows"></div>
        <button type="button" class="btn small teal solid" id="addVideoUploadRow">${ICONS.plus} رفع فيديو من الجهاز</button>
        ${admin ? `<button type="button" class="btn small" id="addVideoEmbedRow">🎬 إضافة فيديو من Bunny (Embed)</button>` : ''}
        ${admin ? `
        <details class="manual-link-details">
          <summary>إلصاق رابط فيديو يدويًا (اختياري)</summary>
          <div class="link-rows" id="videoManualRows"></div>
          <button type="button" class="btn small" id="addVideoManualRow">${ICONS.plus} إضافة رابط فيديو</button>
        </details>` : ''}
      </div>
      <div class="field">
        <label>ملفات المحاضرة (اختياري — يمكن إضافة أكثر من ملف)</label>
        <div class="link-rows" id="fileRows"></div>
        <button type="button" class="btn small" id="addFileRow">${ICONS.plus} إضافة ملف</button>
      </div>
      <div class="field">
        <label class="watch-toggle"><input type="checkbox" name="hidden"><span>إخفاء هذه المحاضرة عن الطلاب (تبقى محفوظة، ويمكنك إظهارها لاحقًا)</span></label>
      </div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ المحاضرة</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  bindVideoRowsContainer('videoRows');
  if(admin){ document.getElementById('addVideoEmbedRow').addEventListener('click', ()=> addVideoEmbedRow('videoRows')); }
  document.getElementById('addVideoUploadRow').addEventListener('click', ()=> addVideoUploadRow('videoRows', courseId));
  bindLinkRows('fileRows', 'addFileRow');
  document.getElementById('addFileRow').click();
  if(admin){
    bindLinkRows('videoManualRows', 'addVideoManualRow');
  }
  document.getElementById('lectureForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const stillUploading = document.querySelector('#videoRows .video-row-uploading');
    if(stillUploading){ alert('في فيديو لسا قيد الرفع، انتظر يخلص أو احذفه قبل الحفظ.'); return; }
    if(!validateEmbedRows('videoRows')) return;
    const fd = new FormData(e.target);
    const manualVideos = admin ? collectLinkRows('videoManualRows') : [];
    state.lectures.push({
      id:'l'+Date.now(), courseId,
      title:fd.get('title').trim(),
      section: SECTIONS.includes(fd.get('section')) ? fd.get('section') : 'first',
      description:(fd.get('description')||'').trim(),
      videos: [...collectVideoRows('videoRows'), ...manualVideos],
      files: collectLinkRows('fileRows'),
      hidden: fd.get('hidden') === 'on',
    });
    await setData('lectures', state.lectures, true);
    closeModal(); render();
  });
}

function modalEditLecture(lectureId){
  const lecture = state.lectures.find(l=>l.id===lectureId);
  if(!lecture) return;
  const admin = isAdminSession();
  const existingVideos = lecture.videos || [];
  const files = (lecture.files && lecture.files.length) ? lecture.files : [{label:'',url:''}];
  openModal(`
    <h3>${ICONS.edit} تعديل المحاضرة</h3>
    <form id="lectureEditForm">
      <div class="field"><label>عنوان المحاضرة</label><input type="text" name="title" required value="${escapeHtml(lecture.title)}"></div>
      <div class="field"><label>القسم</label><select name="section">${sectionOptionsHtml(lecture.section, courseSections(lecture.courseId))}</select></div>
      <div class="field"><label>وصف مختصر (اختياري)</label><textarea name="description">${escapeHtml(lecture.description||'')}</textarea></div>
      <div class="field">
        <label>فيديو المحاضرة (يمكن رفع أكثر من فيديو لنفس المحاضرة)</label>
        <div class="link-rows" id="videoRows">${existingVideos.map(v=>videoExistingRowHtml(v.label, v.url, v.bunnyGuid)).join('')}</div>
        <button type="button" class="btn small teal solid" id="addVideoUploadRow">${ICONS.plus} رفع فيديو من الجهاز</button>
        ${admin ? `<button type="button" class="btn small" id="addVideoEmbedRow">🎬 إضافة فيديو من Bunny (Embed)</button>` : ''}
        ${admin ? `
        <details class="manual-link-details">
          <summary>إلصاق رابط فيديو يدويًا (اختياري)</summary>
          <div class="link-rows" id="videoManualRows"></div>
          <button type="button" class="btn small" id="addVideoManualRow">${ICONS.plus} إضافة رابط فيديو</button>
        </details>` : ''}
      </div>
      <div class="field">
        <label>ملفات المحاضرة (اختياري — يمكن إضافة أكثر من ملف)</label>
        <div class="link-rows" id="fileRows">${files.map(f=>linkRowHtml(f.label,f.url)).join('')}</div>
        <button type="button" class="btn small" id="addFileRow">${ICONS.plus} إضافة ملف</button>
      </div>
      <div class="field">
        <label class="watch-toggle"><input type="checkbox" name="hidden" ${lecture.hidden?'checked':''}><span>إخفاء هذه المحاضرة عن الطلاب (تبقى محفوظة، ويمكنك إظهارها لاحقًا)</span></label>
      </div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ التعديلات</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  bindVideoRowsContainer('videoRows');
  if(admin){ document.getElementById('addVideoEmbedRow').addEventListener('click', ()=> addVideoEmbedRow('videoRows')); }
  document.getElementById('addVideoUploadRow').addEventListener('click', ()=> addVideoUploadRow('videoRows', lecture.courseId));
  bindLinkRows('fileRows', 'addFileRow');
  if(admin){
    bindLinkRows('videoManualRows', 'addVideoManualRow');
  }
  document.getElementById('lectureEditForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const stillUploading = document.querySelector('#videoRows .video-row-uploading');
    if(stillUploading){ alert('في فيديو لسا قيد الرفع، انتظر يخلص أو احذفه قبل الحفظ.'); return; }
    if(!validateEmbedRows('videoRows')) return;
    const fd = new FormData(e.target);
    const manualVideos = admin ? collectLinkRows('videoManualRows') : [];
    lecture.title = fd.get('title').trim(); lecture.description = (fd.get('description')||'').trim();
    lecture.section = SECTIONS.includes(fd.get('section')) ? fd.get('section') : 'first';
    lecture.videos = [...collectVideoRows('videoRows'), ...manualVideos];
    lecture.files = collectLinkRows('fileRows');
    lecture.hidden = fd.get('hidden') === 'on';
    delete lecture.videoUrl; delete lecture.fileUrl;
    await setData('lectures', state.lectures, true);
    closeModal(); render();
  });
}

/* =========================================================
   رابط محاضرة مجاني للمشاركة (/watch/<token>)
   - المشرف/المدرّس يولّد رابط للمحاضرة من زر "🔗 رابط مجاني للمشاركة".
   - أي شخص معه الرابط يشاهد فيديوهات هذه المحاضرة فقط، بدون تسجيل دخول وبدون اشتراك.
   - الرابط مستقل عن إخفاء المحاضرة (hidden) وعن حالة القسم (مدفوع/مجاني).
   - "إلغاء الرابط" يحذف الـ token فيتوقف الرابط القديم فورًا، و"رابط جديد" يولّد token بديل.
   ========================================================= */
function genShareToken(){
  const a = new Uint8Array(12);
  crypto.getRandomValues(a);
  return Array.from(a, b => b.toString(16).padStart(2,'0')).join('');
}
function lectureShareUrl(lecture){
  return location.origin + '/watch/' + lecture.shareToken;
}
function modalShareLecture(lectureId){
  const lecture = state.lectures.find(l=>l.id===lectureId);
  if(!lecture) return;
  const active = !!lecture.shareToken;
  openModal(`
    <h3>🔗 رابط محاضرة مجاني للمشاركة</h3>
    <p class="hint" style="margin-bottom:12px;"><b>${escapeHtml(lecture.title)}</b></p>
    ${active ? `
      <div class="field">
        <label>الرابط (أي شخص معه الرابط يقدر يشاهد بدون تسجيل دخول)</label>
        <input type="text" id="shareLinkInput" readonly value="${escapeHtml(lectureShareUrl(lecture))}" dir="ltr" style="text-align:left;">
      </div>
      <p class="hint" id="shareCopyMsg" style="min-height:18px;"></p>
      <div class="modal-actions" style="flex-wrap:wrap; gap:8px;">
        <button type="button" class="btn teal solid small" id="shareCopyBtn">نسخ الرابط</button>
        <button type="button" class="btn small" id="shareRegenBtn">رابط جديد (يبطل القديم)</button>
        <button type="button" class="btn danger small" id="shareRevokeBtn">إلغاء الرابط</button>
        <button type="button" class="btn small" id="cancelModal">إغلاق</button>
      </div>` : `
      <p class="hint">هذا الرابط يفتح فيديوهات هذه المحاضرة فقط للمشاهدة المباشرة، بدون تسجيل دخول أو اشتراك. تقدر تلغيه بأي وقت.</p>
      <div class="modal-actions">
        <button type="button" class="btn small" id="cancelModal">إلغاء</button>
        <button type="button" class="btn teal solid small" id="shareCreateBtn">إنشاء الرابط</button>
      </div>`}
  `);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  const save = async (token)=>{
    if(token) lecture.shareToken = token; else delete lecture.shareToken;
    await setData('lectures', state.lectures, true);
    modalShareLecture(lectureId);
    render();
  };
  const $ = id => document.getElementById(id);
  if($('shareCreateBtn')) $('shareCreateBtn').addEventListener('click', ()=> save(genShareToken()));
  if($('shareRegenBtn')) $('shareRegenBtn').addEventListener('click', ()=>{
    if(confirm('الرابط القديم رح يتوقف عن العمل. متأكد؟')) save(genShareToken());
  });
  if($('shareRevokeBtn')) $('shareRevokeBtn').addEventListener('click', ()=>{
    if(confirm('سيتوقف الرابط نهائيًا. متأكد؟')) save(null);
  });
  if($('shareCopyBtn')) $('shareCopyBtn').addEventListener('click', async ()=>{
    const url = $('shareLinkInput').value;
    try{ await navigator.clipboard.writeText(url); $('shareCopyMsg').textContent = '✅ تم نسخ الرابط'; }
    catch(e){ $('shareLinkInput').select(); document.execCommand('copy'); $('shareCopyMsg').textContent = '✅ تم نسخ الرابط'; }
  });
}
/* الصفحة العامة التي يفتحها الطالب من الرابط — لا تتطلب تسجيل دخول */
function pageSharedLecture(token){
  const lecture = token ? state.lectures.find(l=>l.shareToken && l.shareToken === token) : null;
  if(!lecture){
    return `<section class="section"><div class="container"><div class="empty-state"><h3>الرابط غير صالح</h3><p>ربما تم إلغاء هذا الرابط. <a href="/courses" style="color:var(--teal); font-weight:800;">تصفّح الدورات</a></p></div></div></section>`;
  }
  const course = state.courses.find(c=>c.id===lecture.courseId);
  const videos = lecture.videos || [];
  const videosHtml = videos.map((v,idx)=>{
    const label = v.label ? escapeHtml(v.label) : ('مشاهدة الفيديو' + (videos.length>1 ? ' '+(idx+1) : ''));
    if(v.bunnyGuid){
      const libMatch = (v.url||'').match(/\/embed\/(\d+)\//);
      const libraryId = libMatch ? libMatch[1] : '';
      return `
        <button type="button" class="lecture-action-btn watch watch-secure"
          data-library-id="${escapeHtml(libraryId)}" data-video-guid="${escapeHtml(v.bunnyGuid)}" data-embed-url="${escapeHtml(v.url)}">
          <span class="action-icon">${ICONS.play}</span>
          <span><span class="label-main">${label}</span><span class="label-sub">تشغيل الفيديو</span></span>
        </button>
        <div class="video-player-slot" data-player-for="${escapeHtml(v.bunnyGuid)}"></div>`;
    }
    return `
      <a class="lecture-action-btn watch" href="${escapeHtml(v.url)}" target="_blank" rel="noopener">
        <span class="action-icon">${ICONS.play}</span>
        <span><span class="label-main">${label}</span><span class="label-sub">تشغيل الفيديو</span></span>
      </a>`;
  }).join('');
  return `
  <section class="section"><div class="container" style="max-width:820px;">
    <div class="empty-state" style="text-align:start; padding:22px;">
      <p class="hint" style="margin:0 0 6px;">🆓 محاضرة مجانية${course ? ' — ' + escapeHtml(course.title) : ''}</p>
      <h2 style="margin:0 0 10px;">${escapeHtml(lecture.title)}</h2>
      ${lecture.description ? `<p style="color:var(--muted); margin-bottom:14px;">${escapeHtml(lecture.description)}</p>` : ''}
      <div class="lecture-actions">${videosHtml || `<div class="lecture-lock-msg">${ICONS.play} لا يوجد فيديو لهذه المحاضرة بعد</div>`}</div>
      <p style="margin-top:20px;"><a class="btn teal solid small" href="/courses">تصفّح باقي الدورات</a></p>
    </div>
  </div></section>`;
}

function lectureOptionsFor(courseId, selectedLectureId){
  const opts = state.lectures.filter(l=>l.courseId===courseId).map(l=>`<option value="${l.id}" ${selectedLectureId===l.id?'selected':''}>${escapeHtml(l.title)}</option>`).join('');
  return `<option value="" ${!selectedLectureId?'selected':''}>— سؤال عام (غير مرتبط بمحاضرة) —</option>${opts}`;
}

/* أزواج التوصيل (matching) — صف واحد فيه عنصر يمين وعنصر يسار، بنفس نمط صفوف الروابط */
function matchPairRowHtml(leftVal, rightVal){
  return `<div class="link-row match-pair-row">
    <input type="text" class="match-left" dir="ltr" placeholder="العنصر الأول (مثال: مصطلح)" value="${escapeHtml(leftVal||'')}">
    <span class="match-pair-arrow">↔</span>
    <input type="text" class="match-right" dir="ltr" placeholder="ما يقابله (مثال: تعريف)" value="${escapeHtml(rightVal||'')}">
    <button type="button" class="link-remove match-remove" title="حذف">✕</button>
  </div>`;
}
function bindMatchPairRows(){
  const container = document.getElementById('matchPairRows');
  const addBtn = document.getElementById('addMatchPairRow');
  if(!container || !addBtn) return;
  container.addEventListener('click', (e)=>{
    const rm = e.target.closest('.match-remove');
    if(!rm) return;
    if(container.querySelectorAll('.match-pair-row').length <= 2) return; // أقل شي زوجين
    rm.closest('.match-pair-row').remove();
  });
  addBtn.addEventListener('click', ()=>{
    if(container.querySelectorAll('.match-pair-row').length >= 8) return; // أقصى شي 8 أزواج
    container.insertAdjacentHTML('beforeend', matchPairRowHtml('',''));
  });
}
function collectMatchPairsFromForm(){
  return Array.from(document.querySelectorAll('#matchPairRows .match-pair-row')).map(row=>({
    left: row.querySelector('.match-left').value.trim(),
    right: row.querySelector('.match-right').value.trim()
  })).filter(p=>p.left && p.right);
}

/* الحقول الخاصة بكل نمط سؤال (تُعاد رسمها ديناميكيًا عند تغيير نمط السؤال) */
function questionTypeFieldsHtml(type, d){
  d = d || {};
  if(type === 'written'){
    return `
    <div class="field"><label>نموذج الإجابة (Model Answer، اختياري — يظهر للطالب كمرجع للمراجعة الذاتية)</label><textarea name="modelAnswer" dir="ltr" style="text-align:left;" placeholder="Write a sample/model answer here">${escapeHtml(d.modelAnswer||'')}</textarea></div>`;
  }
  if(type === 'matching'){
    const pairs = (d.pairs && d.pairs.length) ? d.pairs : [{left:'',right:''},{left:'',right:''}];
    return `
    <div class="field">
      <label>أزواج التوصيل (اكتب كل عنصر وما يقابله — زوجين على الأقل، وحتى 8 أزواج)</label>
      <div class="link-rows" id="matchPairRows">${pairs.map(p=>matchPairRowHtml(p.left,p.right)).join('')}</div>
      <button type="button" class="btn small" id="addMatchPairRow">${ICONS.plus} إضافة زوج</button>
    </div>`;
  }
  /* mcq (الافتراضي) — حتى 5 خيارات، أول خيارين مطلوبين والباقي اختياري، مع تحديد الإجابة الصحيحة بزر راديو */
  const opts = d.options || [];
  const activeCorrect = d.correctIndex===undefined ? 0 : d.correctIndex;
  const rows = [0,1,2,3,4].map(i=>`
    <div class="opt-row">
      <input type="radio" name="correctIndex" value="${i}" ${activeCorrect===i?'checked':''}>
      <span class="opt-letter">${String.fromCharCode(65+i)}.</span>
      <input type="text" name="opt${i}" dir="ltr" placeholder="${i<2 ? 'مطلوب' : 'اختياري'}" value="${escapeHtml(opts[i]||'')}">
    </div>`).join('');
  return `
    <div class="field">
      <label>الخيارات (فعّل الدائرة بجانب الإجابة الصحيحة — أول خيارين مطلوبين، حتى 5 خيارات إجمالًا)</label>
      ${rows}
    </div>`;
}

/* المحرر المستخدم لنص السؤال والتفسير يدعم الآن: عريض/مائل/تسطير، نوع/حجم/لون الخط،
   إضافة صور، وإضافة جداول بعدد صفوف/أعمدة يحدّده الأدمن. idSuffix يميّز بين فورم
   الإضافة وفورم التعديل حتى لا يتعارض معرّف العنصر (id) لو فُتحا بنفس الاسم. */
function questionFormFields(defaults, idSuffix){
  const d = defaults || {};
  const suffix = idSuffix || '';
  const type = d.type || 'mcq';
  const courseOptions = state.courses.map(c=>`<option value="${c.id}" ${d.courseId===c.id?'selected':''}>${escapeHtml(c.title)}</option>`).join('');
  const questionEditorId = 'qQuestionEditor'+suffix;
  const explanationEditorId = 'qExplanationEditor'+suffix;
  return `
    <div class="field"><label>الكورس</label><select name="courseId" id="qCourseSelect">${courseOptions}</select></div>
    <div class="field"><label>المحاضرة (اختياري)</label><select name="lectureId" id="qLectureSelect">${lectureOptionsFor(d.courseId || state.courses[0]?.id, d.lectureId)}</select></div>
    <div class="field"><label>طبيعة السؤال</label><select name="nature"><option value="past" ${d.nature==='past'||!d.nature?'selected':''}>أسئلة سنوات سابقة</option><option value="ref" ${d.nature==='ref'?'selected':''}>أسئلة مراجع</option></select></div>
    <div class="field"><label>نمط السؤال</label><select name="type" id="qTypeSelect">
      <option value="mcq" ${type==='mcq'?'selected':''}>اختيار من متعدد (حتى 5 خيارات)</option>
      <option value="written" ${type==='written'?'selected':''}>سؤال كتابي (إجابة حرة)</option>
      <option value="matching" ${type==='matching'?'selected':''}>سؤال توصيل (Matching)</option>
    </select></div>
    <div class="field"><label>نص السؤال (بالإنجليزي) — يمكن إضافة صور وجداول وتنسيق الخط</label>
      ${rteToolbarHtml(questionEditorId, 'bank')}
      <div class="rte-editor i18n-skip" id="${questionEditorId}" contenteditable="true" dir="ltr" style="text-align:left;" data-placeholder="Write the question here">${d.question||''}</div>
    </div>
    <div id="qTypeFields">${questionTypeFieldsHtml(type, d)}</div>
    <div class="field"><label>Explanation (تفسير الإجابة، اختياري) — يمكن إضافة صور وجداول وتنسيق الخط</label>
      ${rteToolbarHtml(explanationEditorId, 'bank')}
      <div class="rte-editor i18n-skip" id="${explanationEditorId}" contenteditable="true" dir="ltr" style="text-align:left;" data-placeholder="Write an explanation shown to the student with the correct answer">${d.explanation||''}</div>
    </div>
    ${qNotesFieldHtml(d.tags)}
    <div id="questionMsg"></div>
  `;
}

function bindQuestionFormDynamics(formEl){
  const courseSelect = document.getElementById('qCourseSelect');
  const lectureSelect = document.getElementById('qLectureSelect');
  if(courseSelect && lectureSelect){
    courseSelect.addEventListener('change', ()=>{
      lectureSelect.innerHTML = lectureOptionsFor(courseSelect.value, null);
    });
  }
  const typeSelect = document.getElementById('qTypeSelect');
  const typeFields = document.getElementById('qTypeFields');
  if(typeSelect && typeFields){
    typeSelect.addEventListener('change', ()=>{
      typeFields.innerHTML = questionTypeFieldsHtml(typeSelect.value, {});
      bindMatchPairRows();
    });
  }
  bindMatchPairRows();
  if(formEl) wireRteToolbar(formEl);
}
/* يقرأ محتوى محرِّر غني (نص السؤال/التفسير) بعد تطهيره، ويتحقّق هل يحوي نصًا
   ظاهرًا أو وسائط (صورة/جدول) حتى لا يُحفظ سؤال فارغ */
function readRichEditor(editorId){
  const el = document.getElementById(editorId);
  if(!el) return { html:'', hasContent:false };
  const html = sanitizeSummaryHtml(el.innerHTML);
  const hasText = el.textContent.trim().length > 0;
  const hasMedia = /<img|<table/i.test(html);
  return { html, hasContent: hasText || hasMedia };
}

/* تجميع بيانات النمط الحالي من الفورم مع تحقق بسيط، ترجع {ok:true, ...بيانات} أو {ok:false, error} */
function collectMcqFromForm(fd){
  const collected = [];
  [0,1,2,3,4].forEach(i=>{
    const v = (fd.get('opt'+i)||'').trim();
    if(v) collected.push({ originalIndex:i, value:v });
  });
  if(collected.length < 2) return { ok:false, error:'أدخل خيارين على الأقل.' };
  const checked = Number(fd.get('correctIndex'));
  const newIndex = collected.findIndex(o=>o.originalIndex===checked);
  if(newIndex === -1) return { ok:false, error:'حدد الإجابة الصحيحة من بين الخيارات المكتوبة فعليًا.' };
  return { ok:true, options: collected.map(o=>o.value), correctIndex: newIndex };
}
function collectMatchingFromForm(){
  const pairs = collectMatchPairsFromForm();
  if(pairs.length < 2) return { ok:false, error:'أضف زوجين على الأقل لسؤال التوصيل.' };
  return { ok:true, pairs };
}
function collectWrittenFromForm(fd){
  return { ok:true, modelAnswer: (fd.get('modelAnswer')||'').trim() };
}

function modalAddQuestion(defaults){
  if(state.courses.length === 0){
    openModal(`<h3>تنبيه</h3><p>أضف كورسًا أولًا قبل إضافة الأسئلة.</p><div class="modal-actions"><button class="btn small" id="cancelModal">إغلاق</button></div>`);
    document.getElementById('cancelModal').addEventListener('click', closeModal);
    return;
  }
  openModal(`
    <h3>${ICONS.plus} إضافة سؤال جديد</h3>
    <form id="questionForm">
      ${questionFormFields(defaults || {}, '')}
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ السؤال</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  bindQuestionFormDynamics(document.getElementById('questionForm'));
  const imgSession = trackQuestionImageSession(document.getElementById('questionForm'));
  document.getElementById('questionForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const msgBox = document.getElementById('questionMsg');
    const type = fd.get('type') || 'mcq';
    const questionContent = readRichEditor('qQuestionEditor');
    if(!questionContent.hasContent){ msgBox.innerHTML = `<div class="form-msg error">يرجى كتابة نص السؤال.</div>`; return; }
    const base = {
      id:'q'+Date.now(), courseId:fd.get('courseId'), lectureId: fd.get('lectureId') || null, nature:fd.get('nature'), question:questionContent.html,
      type, explanation: readRichEditor('qExplanationEditor').html,
    };
    const notes = parseQNotes(fd.get('tags'));
    if(notes.length) base.tags = notes;
    if(type === 'matching'){
      const r = collectMatchingFromForm();
      if(!r.ok){ msgBox.innerHTML = `<div class="form-msg error">${r.error}</div>`; return; }
      base.pairs = r.pairs;
    } else if(type === 'written'){
      const r = collectWrittenFromForm(fd);
      base.modelAnswer = r.modelAnswer;
    } else {
      const r = collectMcqFromForm(fd);
      if(!r.ok){ msgBox.innerHTML = `<div class="form-msg error">${r.error}</div>`; return; }
      base.options = r.options; base.correctIndex = r.correctIndex;
    }
    state.questions.push(base);
    const { error } = await supabaseClient.from('questions').insert(questionToRow(base));
    if(error){ console.error('add question failed', error); state.questions = state.questions.filter(x=>x!==base); msgBox.innerHTML = dbErrorHtml('تعذّر حفظ السؤال.', error); return; }
    imgSession.markSaved([base.question, base.explanation]);
    closeModal(); render();
  });
}

function modalEditQuestion(questionId){
  const q = state.questions.find(x=>x.id===questionId);
  if(!q) return;
  openModal(`
    <h3>${ICONS.edit} تعديل السؤال</h3>
    <form id="questionEditForm">
      ${questionFormFields(q, 'Edit')}
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ التعديلات</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  bindQuestionFormDynamics(document.getElementById('questionEditForm'));
  const imgSession = trackQuestionImageSession(document.getElementById('questionEditForm'));
  document.getElementById('questionEditForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const msgBox = document.getElementById('questionMsg');
    const type = fd.get('type') || 'mcq';
    const questionContent = readRichEditor('qQuestionEditorEdit');
    if(!questionContent.hasContent){ msgBox.innerHTML = `<div class="form-msg error">يرجى كتابة نص السؤال.</div>`; return; }
    let payload;
    if(type === 'matching'){
      const r = collectMatchingFromForm();
      if(!r.ok){ msgBox.innerHTML = `<div class="form-msg error">${r.error}</div>`; return; }
      payload = { pairs: r.pairs };
    } else if(type === 'written'){
      const r = collectWrittenFromForm(fd);
      payload = { modelAnswer: r.modelAnswer };
    } else {
      const r = collectMcqFromForm(fd);
      if(!r.ok){ msgBox.innerHTML = `<div class="form-msg error">${r.error}</div>`; return; }
      payload = { options: r.options, correctIndex: r.correctIndex };
    }
    const oldImgPaths = qimgPathsInQuestion(q); /* صور السؤال قبل التعديل — التي تُزال منه تُحذف من الـ Storage */
    q.courseId = fd.get('courseId'); q.lectureId = fd.get('lectureId') || null; q.nature = fd.get('nature');
    q.question = questionContent.html;
    q.explanation = readRichEditor('qExplanationEditorEdit').html;
    q.type = type;
    const notes = parseQNotes(fd.get('tags'));
    if(notes.length || (q.tags && q.tags.length)) q.tags = notes;
    delete q.options; delete q.correctIndex; delete q.pairs; delete q.modelAnswer;
    Object.assign(q, payload);
    const { error } = await supabaseClient.from('questions').update(questionToRow(q)).eq('id', questionId);
    if(error){ console.error('edit question failed', error); msgBox.innerHTML = dbErrorHtml('تعذّر حفظ التعديلات.', error); return; }
    imgSession.markSaved([q.question, q.explanation]);
    qimgCleanup(oldImgPaths);
    closeModal(); render();
  });
}

/* =========================================================
   استيراد أسئلة من ملف PDF أو Word
   يقرأ الأدمن ملفًا (أو يلصق نصًا)، ويحاول النظام تلقائيًا تقسيمه إلى
   أسئلة: نص السؤال، الخيارات، الإجابة الصحيحة، والتفسير — كل عنصر
   في مكانه — ثم يعرضها للمراجعة والتعديل قبل حفظها في بنك الأسئلة.
   ========================================================= */
function extOf(filename){
  const m = /\.([a-zA-Z0-9]+)$/.exec(filename || '');
  return m ? m[1].toLowerCase() : '';
}

function loadScriptOnce(src, isLoaded){
  return new Promise((resolve, reject)=>{
    if(isLoaded()) return resolve();
    const existing = document.querySelector(`script[src="${src}"]`);
    if(existing){
      existing.addEventListener('load', ()=>resolve());
      existing.addEventListener('error', ()=>reject(new Error('تعذّر تحميل المكتبة اللازمة لقراءة الملف.')));
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.onload = ()=>resolve();
    s.onerror = ()=>reject(new Error('تعذّر تحميل المكتبة اللازمة لقراءة الملف، تحقق من اتصال الإنترنت.'));
    document.head.appendChild(s);
  });
}

async function ensureMammothLib(){
  await loadScriptOnce('https://cdn.jsdelivr.net/npm/mammoth@1.7.2/mammoth.browser.min.js', ()=>!!window.mammoth);
}
/* ---------------- تحميل كسول (Lazy) لمكتبات ثقيلة نادرة الاستخدام ----------------
   xlsx / html2pdf / tus كانت تتحمّل إجباريًا بكل صفحة لكل زائر (بما فيهم الطلاب
   اللي أصلاً ما بيستخدموها أبدًا)، مع إنها مطلوبة فقط للأدمن/المدرّس بلحظات محددة
   (تصدير/استيراد إكسيل، تصدير PDF، رفع فيديو). هلأ بتتحمّل فقط أول مرة تُستخدم فعليًا،
   بنفس أسلوب ensurePdfJsLib/ensureMammothLib أعلاه، فيخف حجم أول تحميل لكل طالب كثير. */
async function ensureXlsxLib(){
  await loadScriptOnce('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js', ()=>!!window.XLSX);
}
async function ensureHtml2PdfLib(){
  await loadScriptOnce('https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js', ()=>!!window.html2pdf);
}
async function ensureTusLib(){
  await loadScriptOnce('https://cdn.jsdelivr.net/npm/tus-js-client@3/dist/tus.min.js', ()=>!!window.tus);
}
async function ensurePdfJsLib(){
  await loadScriptOnce('https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js', ()=>!!window.pdfjsLib);
  if(window.pdfjsLib && !window.pdfjsLib.GlobalWorkerOptions.workerSrc){
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  }
}

async function extractTextFromDocxFile(arrayBuffer){
  await ensureMammothLib();
  const result = await window.mammoth.extractRawText({ arrayBuffer });
  return result.value || '';
}

async function extractTextFromPdfFile(arrayBuffer){
  await ensurePdfJsLib();
  const doc = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';
  for(let i=1;i<=doc.numPages;i++){
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    // إعادة بناء الأسطر تقريبيًا بتجميع العناصر المتقاربة في الموضع الرأسي
    const lines = [];
    let currentY = null, currentLine = [];
    content.items.forEach(item=>{
      const y = Math.round(item.transform[5]);
      if(currentY === null || Math.abs(y - currentY) > 2){
        if(currentLine.length) lines.push(currentLine.join(' '));
        currentLine = [item.str];
        currentY = y;
      } else {
        currentLine.push(item.str);
      }
    });
    if(currentLine.length) lines.push(currentLine.join(' '));
    fullText += lines.join('\n') + '\n\n';
  }
  return fullText;
}

/* خرائط ترميز الخيارات لحرف/رقم -> فهرس (A/أ = 0، B/ب = 1 ...) */
const AR_OPTION_LETTER_MAP = {'أ':0,'ا':0,'ب':1,'ج':2,'د':3,'ه':4,'و':5};
const EN_OPTION_LETTER_MAP = {A:0,B:1,C:2,D:3,E:4,F:5};
function letterToOptionIndex(raw){
  if(!raw) return null;
  const ch = raw.trim().replace(/^[\(\[\s*_]+/, '').charAt(0);
  const upper = ch.toUpperCase();
  if(EN_OPTION_LETTER_MAP.hasOwnProperty(upper)) return EN_OPTION_LETTER_MAP[upper];
  if(AR_OPTION_LETTER_MAP.hasOwnProperty(ch)) return AR_OPTION_LETTER_MAP[ch];
  if(/[1-6]/.test(ch)) return Number(ch) - 1;
  return null;
}

const IMPORT_QUESTION_START_RE = /^\(?\s*(?:[Qq](?:uestion)?\.?\s*|السؤال\s*)?(\d{1,3})\s*(?:[\)\-:]|\.(?!\d))\s*(.+)$/;
const IMPORT_OPTION_RE = /^\(?\s*([A-Fa-fأابجدهو])\s*(?:\)\s*|\.\s+|[\-:]\s+|(?<=[A-F])\.(?![A-Za-z]\.))(.+)$/;
const IMPORT_BARE_ANS_RE = /^\(?\s*([A-Fa-f])\s*\)?\.?$/;
const IMPORT_OPTION_NUM_RE = /^\(?\s*([1-6])\s*\)\s*(.+)$/;
const IMPORT_ANSWER_RE = /^(?:(?:(?:Correct|Right)\s*Answer|Answer|الإجابة|الاجابة|الجواب)(?:\s*(?:الصحيحة|الصحيحه|الصحيح))?\s*(?:is\s+)?[:\-–]?|Ans\s*[:\-–])\s*(.+)$/i;
const IMPORT_EXPLAIN_RE = /^(?:Explanation|Rationale|(?:ال)?تفسير|(?:ال)?توضيح|(?:ال)?شرح)\s*[:\-–]?\s*(.*)$/i;

/* تنظيف النص الملصوق: يشيل الرموز غير المرئية (RTL/LTR marks, zero-width)،
   يحوّل الأرقام العربية/الفارسية لإنجليزية، ويوحّد المسافات والأقواس. */
function normalizeImportText(raw){
  return String(raw || '')
    .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF\u00AD]/g, '')
    .replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g, ' ')
    .replace(/[\u2028\u2029]/g, '\n')
    .replace(/\r\n?/g, '\n')
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/）/g, ')').replace(/（/g, '(').replace(/：/g, ':')
    .replace(/\*\*|__/g, '');
}
function cleanImportLine(line){
  return line
    .replace(/^[\s•●▪◦‣▫■□○◯·*]+/, '')   // نقاط/رموز تعداد في بداية السطر
    .replace(/^[-–—]\s+/, '')            // شرطة قائمة (- ) وليست "a-fib"
    .replace(/\s+/g, ' ')
    .trim();
}
/* خيارات مكتوبة بنفس سطر السؤال: "السؤال؟ A.world war1 B.vietnam C) x D) y"
   تدعم A. / A) / (A) / a. / a) وبدون مسافة بعد الرمز (A.text).
   ترجع { parts: [...], inline: true/false } حيث الأجزاء: [نص السؤال?, "A) ..", "B) ..", ...] */
function splitInlineOptions(line){
  const EN = 'abcdef', AR = 'أبجده';
  const re = /(^|\s)\(?\s*([A-Fa-fأابجده])\s*([.):\-])\s*(?=\S)/g;
  const cands = [];
  let m;
  while((m = re.exec(line))){
    const sep = m[3];
    // "-" و ":" لازم يكون بعدهم مسافة حتى ما نلخبط كلمات مثل a-fib
    if((sep === '-' || sep === ':') && !/\s/.test(line.charAt(re.lastIndex - 1))) continue;
    let ch = m[2].toLowerCase(); if(ch === 'ا') ch = 'أ';
    let alpha = EN.indexOf(ch) >= 0 ? EN : AR;
    cands.push({ start: m.index + m[1].length, end: re.lastIndex, idx: alpha.indexOf(ch), alpha });
  }
  for(let i = 0; i < cands.length; i++){
    if(cands[i].idx !== 0) continue;
    const chain = [cands[i]];
    for(let j = i + 1; j < cands.length; j++){
      const last = chain[chain.length - 1];
      if(cands[j].alpha === last.alpha && cands[j].idx === last.idx + 1 && cands[j].start >= last.end) chain.push(cands[j]);
    }
    if(chain.length < 2) continue;
    const parts = [];
    const pre = line.slice(0, chain[0].start).trim();
    if(pre) parts.push(pre);
    let tail = '';
    chain.forEach((c, k)=>{
      let txt = line.slice(c.end, k + 1 < chain.length ? chain[k + 1].start : line.length).trim();
      if(k === chain.length - 1){
        // الإجابة ممكن تكون على نفس السطر بعد آخر خيار
        const am = /\s+((?:Correct\s*Answer|Right\s*Answer|Answer|Ans|الإجابة|الاجابة|الجواب)\s*[:\-–]\s*\S.*)$/i.exec(txt);
        if(am){ tail = am[1]; txt = txt.slice(0, am.index).trim(); }
      }
      parts.push(String.fromCharCode(65 + c.idx) + ') ' + txt);
    });
    if(tail) parts.push(tail);
    return { parts, inline: true, hasPre: !!pre };
  }
  return { parts: [line], inline: false, hasPre: false };
}

/* يقسّم نصًا خامًا (مستخرجًا من PDF/Word أو ملصوقًا يدويًا) إلى مصفوفة أسئلة
   منظمة: {question, options[4], correctIndex, correctFound, explanation}.
   هذا استخراج تقريبي "أفضل جهد ممكن" — يُعرض بعده على الأدمن للمراجعة والتعديل. */
/* ---------- استيراد الأسئلة بصيغة JSON ---------- */
const IMPORT_JSON_EXAMPLE = `[
  {
    "question": "A nurse is caring for a client with left-sided heart failure. Which finding should the nurse expect?",
    "options": [
      "Pitting edema of the ankles",
      "Crackles at the lung bases",
      "Jugular vein distention",
      "Hepatomegaly"
    ],
    "answer": "B",
    "explanation": {
      "warning": [
        "**Left-sided HF = LUNGS. Right-sided HF = BODY.** Left-sided means congestion in the lungs; right-sided means congestion in the body (edema, JVD, liver). This is the #1 trap in HF questions.",
        "Most common cause of right-sided HF is **left-sided HF**, so a client can have both signs at once. Always read which side the question asks about."
      ],
      "concept": [
        "**Heart failure (HF)** is a clinical syndrome in which the heart cannot pump enough blood to meet the body's metabolic needs, or can do so only at high filling pressures. It is a **pump** problem, not a rhythm problem.",
        "By ejection fraction (EF; normal 55-70%): **HFrEF** (systolic, EF 40% or less) = weak contraction; **HFpEF** (diastolic, EF 50% or more) = stiff ventricle that fills poorly.",
        "**Backward failure:** when the left ventricle fails, blood backs up into the left atrium and pulmonary veins, so fluid leaks into the alveoli (pulmonary congestion). When the right ventricle fails, blood backs up into the systemic veins, so fluid collects in the legs, liver and abdomen."
      ],
      "sections": [
        {
          "title": "Left-sided HF: what you will see (think LUNGS)",
          "items": [
            "**Dyspnea**, **orthopnea** (needs pillows), and **PND** (wakes up short of breath at night)",
            "**Crackles** (rales) at the lung bases, dry cough; pink frothy sputum means acute pulmonary edema",
            "**S3 gallop** (ventricular gallop) and tachycardia",
            "Fatigue and weakness, from low cardiac output",
            "Restlessness or confusion, from low brain perfusion; **oliguria**"
          ]
        },
        {
          "title": "Right-sided HF: what you will see (think BODY)",
          "items": [
            "**Dependent pitting edema** (ankles, sacrum if bedridden) and rapid weight gain",
            "**JVD** (jugular vein distention) and positive hepatojugular reflux",
            "**Hepatomegaly** with RUQ pain, then **ascites**",
            "Anorexia, nausea and bloating from gut congestion"
          ],
          "table": {
            "title": "Left vs Right-sided HF",
            "headers": [
              "Feature",
              "Left-sided",
              "Right-sided"
            ],
            "rows": [
              [
                "Blood backs up into",
                "Lungs",
                "Systemic veins"
              ],
              [
                "Key signs",
                "Crackles, dyspnea, orthopnea, S3",
                "Edema, JVD, hepatomegaly, ascites"
              ],
              [
                "Main problem",
                "Pulmonary congestion",
                "Systemic congestion"
              ]
            ]
          }
        },
        {
          "title": "Priority nursing care",
          "steps": [
            "Airway and breathing first: sit the client in **high Fowler's**, check SpO2, give oxygen if hypoxic.",
            "Give prescribed meds: **loop diuretics** (furosemide), **ACE inhibitors / ARBs**, **beta-blockers**; monitor potassium and kidney function.",
            "Weigh the client **daily**, same scale, same time, after voiding, before breakfast.",
            "Keep strict **intake and output**; restrict sodium as ordered.",
            "Teach the client to report weight gain of 2-3 lb (1-1.5 kg) in 24 hours or 5 lb (2.3 kg) in a week."
          ]
        }
      ],
      "correct": "Crackles at the lung bases result from fluid backing up from the failing **left** ventricle into the pulmonary circulation. This is the classic left-sided finding.",
      "wrong": {
        "A": "Peripheral pitting edema is a **right-sided** sign (systemic venous congestion).",
        "C": "JVD is a **right-sided** sign: the failing right ventricle cannot empty the venous system.",
        "D": "Hepatomegaly is a **right-sided** sign caused by blood backing up into the liver."
      },
      "table": {
        "title": "Quick HF classification",
        "headers": [
          "Type",
          "EF",
          "Problem"
        ],
        "rows": [
          [
            "HFrEF (systolic)",
            "40% or less",
            "Weak pump"
          ],
          [
            "HFpEF (diastolic)",
            "50% or more",
            "Stiff ventricle, poor filling"
          ]
        ]
      },
      "mnemonic": {
        "title": "FACES (symptoms of HF)",
        "text": "Left = Lungs, Right = Rest of body.",
        "breakdown": [
          "F: Fatigue",
          "A: Activity limitation",
          "C: Chest congestion / cough",
          "E: Edema, ankle swelling",
          "S: Shortness of breath"
        ]
      },
      "pearl": "NCLEX tip: the most reliable day-to-day indicator of fluid status is **daily weight** (1 kg of weight gain is roughly 1 L of retained fluid). Early left-sided HF often shows only a dry cough and bibasilar crackles.",
      "takeaway": "Left-sided HF = lungs (crackles, dyspnea, orthopnea, S3). Right-sided HF = body (edema, JVD, hepatomegaly)."
    },
    "tags": [
      "Level: Medium",
      "Topic: Heart failure"
    ]
  }
]`;
const IMPORT_JSON_PROMPT = `You are a senior nursing / medical educator writing exam-prep question banks (NCLEX / university style).
Reference to follow: [PUT THE REFERENCE HERE, e.g. NCLEX-RN, Lewis Medical-Surgical Nursing, Potter & Perry Fundamentals, Guyton].

Convert the questions I give you into ONE valid JSON array and return ONLY the JSON (no markdown fences, no text before or after, no double quotes inside strings, use apostrophes instead).

For every question use this shape:
{ "question": "...", "options": ["...","...","...","..."], "answer": "B",
  "explanation": { ... }, "tags": ["Level: Easy|Medium|Hard", "Topic: ..."] }

The explanation must be rich enough that the student never needs another source. Use these fields in this order (all optional, but include every one that fits the question):
- "warning": array of 1-2 short lines about the most commonly CONFUSED point (similar terms, left vs right, look-alike drugs, etc.). Skip if nothing is commonly confused.
- "concept": array of 2-4 paragraphs that teach the topic of the question from scratch: definition, classification, pathophysiology / mechanism, normal values, causes.
- "sections": array of 2-4 sections. Each has a "title" and any of: "text" (paragraph), "items" (3-6 bullets), "steps" (numbered, for procedures and priority nursing actions in order), "table" or "tables". Choose sections that fit the topic: signs and symptoms, investigations, medications (action / side effects / nursing considerations), complications, nursing interventions, patient teaching, anatomy, etc.
- "correct": why the right answer is right, linked to the mechanism.
- "wrong": object { "A": "...", "C": "...", "D": "..." } explaining why EACH wrong option is wrong, and what it would actually be correct for.
- "table": { "title", "headers": [...], "rows": [[...]] } ONLY when comparing things (types, drugs, left vs right, normal vs abnormal values). Use "tables": [ ... ] for more than one. Never add a table just to fill space.
- "mnemonic": a real, well-known mnemonic only (string, or { "title", "text", "breakdown": ["F: ...","A: ..."] }). Skip if there is no good one. Do not invent weak ones.
- "pearl": one exam tip (NCLEX priority rule, high-yield value, typical trap).
- "takeaway": one-sentence summary to memorize.

Do NOT include any "source" or reference field anywhere.

Rules:
- Use **double asterisks** for bold, sparingly. In "warning" bold only the core rule or contrast (the key sentence). Elsewhere bold only the few most critical terms (key diagnosis, drug name, critical value, priority action): at most 5-8% of the text, never whole sentences or paragraphs.
- Write in English. Be medically accurate; include normal ranges and doses only when you are certain.
- Do not put any source or reference inside "explanation" and do not add a "source" field.
- Length target: 250-500 words per explanation. Longer for core concepts, shorter for simple recall questions.
- Exactly one correct answer. Keep the options in the order I gave.`;
function importJsonHelpHtml(){
  return `<details style="margin:0 0 14px; font-size:12.5px;"><summary style="cursor:pointer; font-weight:700;">صيغة JSON المطلوبة (مثال)</summary>
    <pre class="i18n-skip" dir="ltr" style="text-align:left; overflow:auto; max-height:320px; padding:10px; border:1px dashed var(--teal); border-radius:8px; user-select:all;">${escapeHtml(IMPORT_JSON_EXAMPLE)}</pre>
    <p class="hint">"answer" تقبل حرف الخيار أو نصه. من خيارين إلى 5 خيارات، و"explanation" و"tags" اختياريان. "explanation" ممكن تكون نصًا عاديًا، أو كائنًا مفصّلًا بهذا الترتيب: <b>warning</b> (مربع أحمر بعلامة تنبيه للمعلومة اللي بتتلخبط) ← <b>concept</b> (شرح المفهوم من الصفر) ← <b>sections</b> (أقسام بعناوين من عندك، وكل قسم فيه <b>text</b> / <b>items</b> / <b>steps</b> مرقّمة / <b>table</b> أو <b>tables</b>) ← <b>correct</b> (ليش الإجابة صح) ← <b>wrong</b> (ليش كل خيار غلط) ← <b>table</b> أو <b>tables</b> ← <b>mnemonic</b> (نص، أو كائن فيه title / text / breakdown) ← <b>pearl</b> (نصيحة امتحان) ← <b>takeaway</b>. كل الحقول اختيارية، وأغلبها تقبل نصًا أو قائمة نصوص، و**نص** بين نجمتين يصير عريض.</p></details>
  <details style="margin:0 0 14px; font-size:12.5px;"><summary style="cursor:pointer; font-weight:700;">برومبت جاهز للذكاء الاصطناعي (تفسير مفصّل)</summary>
    <p class="hint">انسخه كامل، بدّل [PUT THE REFERENCE HERE] بالمرجع اللي بدك إياه (مثلًا NCLEX)، وألصقه مع الأسئلة.</p>
    <pre class="i18n-skip" dir="ltr" style="text-align:left; overflow:auto; max-height:320px; padding:10px; border:1px dashed var(--teal); border-radius:8px; white-space:pre-wrap; user-select:all;">${escapeHtml(IMPORT_JSON_PROMPT)}</pre></details>`;
}
function stripJsonFence(raw){
  return String(raw || '').replace(/^\uFEFF/, '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
}
/* تفسير مفصّل من JSON: التطبيق هو من يبني الشكل، فتبقى الألوان موحّدة بكل الأسئلة.
   الوسوم والأنماط المستخدمة كلها مسموحة بـ sanitizeSummaryHtml فلا تضيع عند التعديل بالمحرر. */
(function(){
  const st = document.createElement('style');
  st.textContent = '.q-explain-body h4{margin:14px 0 6px;font-size:14.5px}.q-explain-body table{width:100%;border-collapse:collapse;margin:6px 0;font-size:13px}.q-explain-body th,.q-explain-body td{border:1px solid rgba(128,128,128,.35);padding:6px 8px;text-align:left;vertical-align:top}.q-explain-body th{background:rgba(13,148,136,.14)}';
  document.head.appendChild(st);
})();
function buildExplanationHtml(ex, options){
  const txt = v => escapeHtml(String(v ?? '').trim()).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const head = (title, color) => `<h4 style="color: ${color};">${title}</h4>`;
  const lines = v => [].concat(v ?? []).map(x => String(x ?? '').trim()).filter(Boolean);
  const paras = v => lines(v).map(x => `<div>${txt(x)}</div>`).join('');
  const list = (v, tag) => { const l = lines(v); return l.length ? `<${tag || 'ul'}>${l.map(x => `<li>${txt(x)}</li>`).join('')}</${tag || 'ul'}>` : ''; };
  const tableHtml = t => {
    if(!t || !Array.isArray(t.rows) || !t.rows.length) return '';
    const row = (cells, tag) => `<tr>${[].concat(cells).map(c => `<${tag}>${txt(c)}</${tag}>`).join('')}</tr>`;
    return `<table><tbody>${t.headers ? row(t.headers, 'th') : ''}${t.rows.map(r => row(r, 'td')).join('')}</tbody></table>`;
  };
  const tablesOf = o => [].concat(o.tables ?? [], o.table ?? []).filter(t => t && typeof t === 'object');
  let out = '';

  /* 1) مربع التنبيه الأحمر (الرمز يُرسم بالـ CSS) */
  const wl = lines(ex.warning ?? ex.alert ?? ex.confusion);
  if(wl.length) out += head('⚠️ Watch out — don\'t confuse', '#dc2626') + (wl.length > 1 ? list(wl) : `<div>${txt(wl[0])}</div>`);

  /* 2) شرح المفهوم */
  const cl = lines(ex.concept ?? ex.topic ?? ex.background);
  if(cl.length) out += head('📖 The concept', '#0d9488') + paras(cl);

  /* 3) أقسام إضافية: نص + نقاط + خطوات مرقّمة + جداول */
  (Array.isArray(ex.sections) ? ex.sections : []).forEach(sec => {
    if(!sec || typeof sec !== 'object') return;
    const title = String(sec.title ?? '').trim();
    const body = lines(sec.text ?? sec.paragraphs);
    const items = lines(sec.items ?? sec.points);
    const steps = lines(sec.steps);
    const tbls = tablesOf(sec);
    if(!title && !body.length && !items.length && !steps.length && !tbls.length) return;
    out += head(txt(title || 'Details'), '#0d9488') + body.map(x => `<div>${txt(x)}</div>`).join('') + list(items, 'ul') + list(steps, 'ol')
      + tbls.map(t => (t.title ? `<div><b>${txt(t.title)}</b></div>` : '') + tableHtml(t)).join('');
  });

  /* 4) الإجابة الصحيحة + سبب خطأ البقية */
  if(ex.correct) out += head('✅ Why this is correct', '#0f9f6e') + paras(ex.correct);
  const wrong = Object.entries(ex.wrong || {});
  if(wrong.length) out += head('❌ Why the other options are wrong', '#dc2626') + `<ul>${wrong.map(([k, v]) => { const name = /^[A-E]$/i.test(k) ? (options[k.toUpperCase().charCodeAt(0) - 65] || k) : k; return `<li><b>${txt(name)}:</b> ${txt(v)}</li>`; }).join('')}</ul>`;

  /* 5) جدول أو أكثر */
  tablesOf(ex).forEach(t => {
    const h = tableHtml(t);
    if(h) out += head('📊 ' + txt(t.title || 'Comparison'), '#2563eb') + h;
  });

  /* 6) نيمونيك: نص، أو قائمة، أو كائن {title, text, breakdown} */
  const mn = ex.mnemonic;
  if(mn){
    if(typeof mn === 'object' && !Array.isArray(mn)){
      const bd = lines(mn.breakdown ?? mn.items ?? mn.letters);
      out += head('🧠 Mnemonic' + (mn.title ? ' — ' + txt(mn.title) : ''), '#7c3aed') + paras(mn.text ?? mn.phrase ?? mn.meaning) + list(bd);
    } else {
      out += head('🧠 Mnemonic', '#7c3aed') + paras(mn);
    }
  }

  /* 7) نصيحة امتحان / سريرية + الخلاصة (المصدر ينعرض فوق السؤال كوسم، مش داخل التفسير) */
  const pl = lines(ex.pearl ?? ex.tip ?? ex.nclex ?? ex.clinicalPearl);
  if(pl.length) out += head('💡 Exam / clinical pearl', '#0284c7') + paras(pl);
  if(ex.takeaway) out += head('🎯 Key point', '#d97706') + paras(ex.takeaway);
  return out;
}

function parseQuestionsFromJson(text, maxOpts){
  let data;
  try{ data = JSON.parse(text); }
  catch(first){
    /* إصلاح الأخطاء الشائعة: علامات تنصيص مائلة وفاصلة زائدة قبل القوس */
    try{ data = JSON.parse(text.replace(/[“”]/g, '"').replace(/,\s*([\]}])/g, '$1')); }
    catch(e){ throw new Error('صيغة JSON غير صحيحة: ' + first.message); }
  }
  const list = Array.isArray(data) ? data : (data && Array.isArray(data.questions) ? data.questions : [data]);
  const str = v => (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') ? String(v).trim() : '';
  const bad = [];
  const results = list.map((item, i)=>{
    const q = item || {};
    const question = str(q.question);
    const rawOpts = q.options || q.choices;
    let options = (Array.isArray(rawOpts) ? rawOpts : Object.values(rawOpts || {})).map(str).filter(Boolean);
    if(!question || options.length < 2 || options.length > maxOpts){ bad.push(i + 1); return null; }
    const answer = str(q.answer ?? q.correctAnswer ?? q.correct_answer);
    let correct = options.findIndex(o => o.toLowerCase() === answer.toLowerCase());
    if(correct < 0){
      const m = answer.match(/^([A-Ea-e])\s*[).]?$/);
      if(m) correct = m[1].toUpperCase().charCodeAt(0) - 65;
      else if(!answer && Number.isInteger(q.correctIndex)) correct = q.correctIndex;
    }
    /* حذف الترقيم (A) B) ...) فقط إذا كانت كل الخيارات مرقّمة بالترتيب */
    if(options.every((o, j)=> new RegExp('^' + String.fromCharCode(65 + j) + '[).]\\s+', 'i').test(o))){
      options = options.map(o => o.replace(/^[A-Ea-e][).]\s+/, ''));
    }
    const found = correct >= 0 && correct < options.length;
    return { question, options, correctIndex: found ? correct : 0, correctFound: found, explanation: str(q.explanation), explanationHtml: (q.explanation && typeof q.explanation === 'object') ? buildExplanationHtml(q.explanation, options) : '', tags: (()=>{ const t = parseQNotes(q.tags ?? q.notes); const srcTxt = ''; if(srcTxt && !t.some(x => /^(?:📚\s*)?(?:source|المصدر)\s*[:：]/i.test(x))) t.unshift('📚 Source: ' + srcTxt); return t; })() };
  });
  if(bad.length) throw new Error(`في ${bad.length} سؤال غير صالح (أرقامها: ${bad.slice(0, 10).join(', ')}). كل سؤال لازم يكون له "question" ومن 2 إلى ${maxOpts} خيارات في "options".`);
  return results;
}

function parseQuestionsFromText(rawText, maxOpts){
  maxOpts = maxOpts || 4;
  const jsonText = stripJsonFence(rawText);
  if(/^[\[{]\s*["“{\[\]]/.test(jsonText)) return parseQuestionsFromJson(jsonText, maxOpts);
  const lines = [];
  let blank = false;
  normalizeImportText(rawText).split('\n').forEach(l=>{
    const line = cleanImportLine(l);
    if(!line){ blank = true; return; }
    const sp = splitInlineOptions(line);
    sp.parts.forEach((part, i)=> lines.push({ text: part, blankBefore: blank && i === 0, inlineQ: sp.inline && sp.hasPre && i === 0 }));
    blank = false;
  });

  const hasNumbering = lines.some(l=> IMPORT_QUESTION_START_RE.test(l.text) && l.text.length < 300
    && !IMPORT_OPTION_RE.test(l.text));

  const blocks = [];
  let cur = null;
  const startBlock = (first)=>{ cur = { lines: first ? [first] : [], opts: 0, hasAnswer: false, inExpl: false }; blocks.push(cur); };

  lines.forEach(({ text, blankBefore, inlineQ })=>{
    const isOpt = IMPORT_OPTION_RE.test(text) || IMPORT_OPTION_NUM_RE.test(text);
    const isBareAns = !!(cur && cur.opts >= 2 && !cur.hasAnswer && !cur.inExpl && IMPORT_BARE_ANS_RE.test(text));
    const isAns = IMPORT_ANSWER_RE.test(text) || isBareAns;
    const isExp = IMPORT_EXPLAIN_RE.test(text);
    const numOpt = IMPORT_OPTION_NUM_RE.exec(text);
    // "1) ..." يُعتبر خيارًا (وليس سؤالًا جديدًا) إذا كان هو الخيار التالي بالترتيب
    const isNextNumOpt = !!(cur && numOpt && !cur.inExpl && cur.lines.length > 0 && Number(numOpt[1]) === cur.opts + 1);
    const qm = IMPORT_QUESTION_START_RE.exec(text);

    if(!cur){
      startBlock(hasNumbering && qm && !isNextNumOpt ? qm[2] : text);
    } else if(hasNumbering && qm && !isNextNumOpt && !(IMPORT_OPTION_RE.test(text)) && (cur.lines.length === 0 || cur.opts > 0)){
      startBlock(qm[2]);
    } else if(!hasNumbering && !isOpt && !isAns && !isExp && cur.opts >= 2
              && (inlineQ || (cur.inExpl ? blankBefore : (blankBefore || cur.hasAnswer)))){
      startBlock(text);   // نص عادي بعد خيارات مكتملة => سؤال جديد
    } else {
      cur.lines.push(text);
    }
    if(isOpt && !cur.inExpl) cur.opts++;
    if(isAns && !isOpt || isBareAns) cur.hasAnswer = true;
    if(isExp && !isOpt && !isAns) cur.inExpl = true;
  });

  const results = [];
  blocks.forEach(block=>{
    const questionParts = [];
    const options = [];
    let correctIndex = null;
    const explanationParts = [];
    let inExplanation = false;
    block.lines.forEach(line=>{
      if(!line) return;
      if(inExplanation){ explanationParts.push(line); return; }
      let m;
      if((m = IMPORT_OPTION_RE.exec(line))){ options.push(m[2].trim()); return; }
      if(options.length < 6 && (m = IMPORT_OPTION_NUM_RE.exec(line))){ options.push(m[2].trim()); return; }
      if(options.length >= 2 && correctIndex === null && (m = IMPORT_BARE_ANS_RE.exec(line))){
        correctIndex = letterToOptionIndex(m[1]);
        return;
      }
      if((m = IMPORT_ANSWER_RE.exec(line))){
        const idx = letterToOptionIndex(m[1]);
        if(idx !== null) correctIndex = idx;
        return;
      }
      if((m = IMPORT_EXPLAIN_RE.exec(line))){
        inExplanation = true;
        if(m[1]) explanationParts.push(m[1].trim());
        return;
      }
      if(options.length === 0) questionParts.push(line);
      else options[options.length - 1] += ' ' + line;   // سطر ملفوف: كمّل الخيار السابق
    });
    const questionText = questionParts.join(' ').trim();
    if(!questionText || options.length < 2) return; // تجاهل أي كتلة غير صالحة كسؤال
    while(options.length < 4) options.push('');
    results.push({
      question: questionText,
      options: options.slice(0, maxOpts),
      correctIndex: (correctIndex !== null && correctIndex < maxOpts) ? correctIndex : 0,
      correctFound: correctIndex !== null,
      explanation: explanationParts.join(' ').trim(),
    });
  });
  return results;
}


let importSession = { courseId:null, lectureId:null, nature:'past', parsed:[] };

function modalImportQuestions(){
  if(state.courses.length === 0){
    openModal(`<h3>تنبيه</h3><p>أضف كورسًا أولًا قبل استيراد الأسئلة.</p><div class="modal-actions"><button class="btn small" id="cancelModal">إغلاق</button></div>`);
    document.getElementById('cancelModal').addEventListener('click', closeModal);
    return;
  }
  renderImportStep1();
}

function renderImportStep1(statusHtml){
  /* المدرّس يستورد فقط على كورساته، والكورس الافتراضي = الكورس المفتوح حاليًا في إدارة البنك (مش أول كورس بالقائمة) */
  const importCourses = isTeacherSession()
    ? state.courses.filter(c=>courseHasTeacher(c, state.session.teacherId))
    : state.courses;
  const defaultCourseId = (importCourses.some(c=>c.id===state.bankManageCourseId) ? state.bankManageCourseId : null)
    || (importCourses[0] && importCourses[0].id) || null;
  const defaultLectureId = (state.bankManageCourseId === defaultCourseId
    && state.bankManageLectureId && state.bankManageLectureId !== '__none__'
    && state.lectures.some(l=>l.id===state.bankManageLectureId && l.courseId===defaultCourseId))
    ? state.bankManageLectureId : null;
  const courseOptions = importCourses.map(c=>`<option value="${c.id}" ${c.id===defaultCourseId?'selected':''}>${escapeHtml(c.title)}</option>`).join('');
  openModal(`
    <h3>📄 استيراد أسئلة (JSON أو PDF أو Word)</h3>
    <p style="color:var(--muted); font-size:13.5px; margin-bottom:16px;">اختر الكورس، ثم ارفع ملف JSON أو PDF أو Word (.docx) يحتوي على الأسئلة، وسيقوم النظام تلقائيًا بترتيب كل عنصر في مكانه: نص السؤال، الخيارات، الإجابة الصحيحة، والتفسير. تقدر تراجع وتعدّل كل سؤال قبل الحفظ النهائي.</p>
    <form id="importSetupForm">
      <div class="field"><label>الكورس</label><select name="courseId" id="importCourseSelect">${courseOptions}</select></div>
      <div class="field"><label>المحاضرة (اختياري)</label><select name="lectureId" id="importLectureSelect">${lectureOptionsFor(defaultCourseId, defaultLectureId)}</select></div>
      <div class="field"><label>طبيعة الأسئلة (تُطبّق على كل الأسئلة المستوردة)</label><select name="nature"><option value="past">أسئلة سنوات سابقة</option><option value="ref">أسئلة مراجع</option></select></div>
      <div class="field"><label>ملف الأسئلة (JSON أو PDF أو Word .docx)</label><input type="file" name="file" id="importFileInput" accept=".json,.pdf,.docx"></div>
      <p style="color:var(--muted); font-size:12.5px; margin:-8px 0 14px;">ملاحظة: يجب أن يكون كل خيار في سطر مستقل (مثال: A) ... أو أ) ...)، والإجابة بصيغة "Answer:" أو "الإجابة:"، والتفسير بصيغة "Explanation:" أو "تفسير:". صيغة .doc القديمة غير مدعومة، فقط .docx.</p>
      <div class="field"><label>أو الصق JSON أو نص الأسئلة بدل رفع ملف (اختياري)</label><textarea name="pasteText" rows="8" dir="auto" placeholder="الصق JSON أو نص الأسئلة هنا"></textarea></div>
      ${importJsonHelpHtml()}
      ${statusHtml || ''}
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">تحليل واستخراج الأسئلة</button></div>
    </form>`, true);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  const courseSelect = document.getElementById('importCourseSelect');
  const lectureSelect = document.getElementById('importLectureSelect');
  courseSelect.addEventListener('change', ()=>{ lectureSelect.innerHTML = lectureOptionsFor(courseSelect.value, null); });
  document.getElementById('importSetupForm').addEventListener('submit', handleImportAnalyze);
}

async function handleImportAnalyze(e){
  e.preventDefault();
  const form = e.target;
  const fd = new FormData(form);
  const courseId = fd.get('courseId');
  const lectureId = fd.get('lectureId') || null;
  const nature = fd.get('nature');
  const pasteText = (fd.get('pasteText') || '').trim();
  const fileInput = document.getElementById('importFileInput');
  const file = fileInput.files[0];
  const submitBtn = form.querySelector('button[type=submit]');

  if(!pasteText && !file){
    renderImportStep1(`<div class="form-msg error">يرجى رفع ملف أو لصق نص الأسئلة.</div>`);
    return;
  }
  submitBtn.disabled = true; submitBtn.textContent = 'جاري التحليل...';
  try{
    let text = pasteText;
    if(!text && file){
      const ext = extOf(file.name);
      const buffer = await file.arrayBuffer();
      if(ext === 'json'){
        text = await file.text();
      } else if(ext === 'docx'){
        text = await extractTextFromDocxFile(buffer);
      } else if(ext === 'pdf'){
        text = await extractTextFromPdfFile(buffer);
      } else if(ext === 'doc'){
        throw new Error('صيغة .doc القديمة غير مدعومة، يرجى حفظ الملف بصيغة .docx ثم إعادة المحاولة.');
      } else {
        throw new Error('صيغة الملف غير مدعومة، يرجى رفع ملف PDF أو Word (.docx).');
      }
    }
    const parsed = parseQuestionsFromText(text, 5);
    if(!parsed.length){
      renderImportStep1(`<div class="form-msg error">لم يتم العثور على أسئلة قابلة للاستخراج في هذا الملف. تأكد أن كل سؤال له خياران على الأقل في أسطر مستقلة، أو جرّب لصق النص يدويًا.</div>`);
      return;
    }
    importSession = { courseId, lectureId, nature, parsed };
    renderImportReview();
  } catch(err){
    renderImportStep1(`<div class="form-msg error">${escapeHtml(err.message || 'حدث خطأ أثناء تحليل الملف.')}</div>`);
  }
}

function renderImportReview(){
  const course = state.courses.find(c=>c.id===importSession.courseId);
  const lecture = importSession.lectureId ? state.lectures.find(l=>l.id===importSession.lectureId) : null;
  const cards = importSession.parsed.map((q,i)=>`
    <div class="import-q-card" data-idx="${i}" style="border:1px solid var(--border); border-radius:12px; padding:16px; margin-bottom:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:10px; flex-wrap:wrap;">
        <label style="display:flex; align-items:center; gap:8px; font-weight:700; font-size:13.5px;"><input type="checkbox" class="imp-include" checked> إدراج هذا السؤال</label>
        <span style="font-size:12px; color:${q.correctFound ? 'var(--good)' : 'var(--danger)'};">${q.correctFound ? '✓ تم التعرف على الإجابة تلقائيًا' : '⚠️ لم يتم إيجاد الإجابة، اخترها يدويًا'}</span>
      </div>
      <div class="field"><label>نص السؤال</label><textarea class="imp-question" dir="ltr" style="text-align:left;">${escapeHtml(q.question)}</textarea></div>
      ${[0,1,2,3,4].map(oi=>`<div class="field"><label>الخيار ${String.fromCharCode(65+oi)}</label><input type="text" class="imp-opt" data-oi="${oi}" dir="ltr" style="text-align:left;" value="${escapeHtml(q.options[oi]||'')}"></div>`).join('')}
      <div class="field"><label>الإجابة الصحيحة</label><select class="imp-correct">${q.correctFound ? '' : '<option value="" selected>— اختر —</option>'}${[0,1,2,3,4].map(oi=>`<option value="${oi}" ${q.correctFound && q.correctIndex===oi?'selected':''}>${String.fromCharCode(65+oi)}</option>`).join('')}</select></div>
      ${q.explanationHtml ? `<div class="field"><label>التفسير المفصّل (معاينة)</label>${explainBoxHtml(q.explanationHtml)}</div>` : `<div class="field"><label>التفسير (اختياري)</label><textarea class="imp-explain" dir="ltr" style="text-align:left;">${escapeHtml(q.explanation||'')}</textarea></div>`}
      ${qNotesFieldHtml(q.tags, 'imp-notes')}
    </div>
  `).join('');

  openModal(`
    <h3>📄 مراجعة الأسئلة المستخرجة (${importSession.parsed.length})</h3>
    <p style="color:var(--muted); font-size:13.5px; margin-bottom:14px;">سيتم إضافتها إلى: <b>${escapeHtml(course?.title || '')}</b>${lecture ? ` — ${escapeHtml(lecture.title)}` : ''} — ${natureLabel(importSession.nature)}. راجع كل سؤال وعدّل ما يلزم، ثم اضغط "حفظ الأسئلة المحددة".</p>
    <div id="importReviewList">${cards}</div>
    <div class="modal-actions"><button type="button" class="btn small" id="importBackBtn">⟲ رجوع</button><button type="button" class="btn teal solid small" id="importSaveBtn">💾 حفظ الأسئلة المحددة</button></div>
  `, true);
  document.getElementById('importBackBtn').addEventListener('click', ()=> renderImportStep1());
  document.getElementById('importSaveBtn').addEventListener('click', handleImportSave);
}

async function handleImportSave(){
  const cards = document.querySelectorAll('#importReviewList .import-q-card');
  const toAdd = [];
  let unanswered = 0;
  const rich = t => t.includes('\n') ? escapeHtml(t).replace(/\n/g, '<br>') : t;
  cards.forEach(card=>{
    const include = card.querySelector('.imp-include').checked;
    if(!include) return;
    const questionText = card.querySelector('.imp-question').value.trim();
    const opts = Array.from(card.querySelectorAll('.imp-opt')).map(inp=>inp.value.trim());
    const correctRaw = card.querySelector('.imp-correct').value;
    const detailed = importSession.parsed[Number(card.dataset.idx)].explanationHtml;
    const explanation = detailed ? '' : card.querySelector('.imp-explain').value.trim();
    if(!questionText || opts.filter(o=>o).length < 2) return;
    if(correctRaw === '' || !opts[Number(correctRaw)]){ unanswered++; return; }
    const correctIndex = opts.slice(0, Number(correctRaw)).filter(Boolean).length;
    const notes = parseQNotes(card.querySelector('.imp-notes').value);
    toAdd.push({
      ...(notes.length ? { tags: notes } : {}),
      id:'q'+Date.now()+Math.random().toString(36).slice(2,7),
      courseId: importSession.courseId,
      lectureId: importSession.lectureId,
      nature: importSession.nature,
      question: rich(questionText),
      options: opts.filter(Boolean),
      correctIndex,
      explanation: detailed || rich(explanation),
    });
  });
  if(unanswered){
    alert('في ' + unanswered + ' سؤال بدون إجابة صحيحة محددة. حددها أو ألغِ تحديد السؤال.');
    return;
  }
  if(!toAdd.length){
    alert('لم يتم تحديد أي سؤال صالح للحفظ.');
    return;
  }
  state.questions.push(...toAdd);
  const { error } = await supabaseClient.from('questions').insert(toAdd.map(questionToRow));
  if(error){ console.error('bulk import failed', error); { const d = describeDbError(error); alert('تعذّر حفظ الأسئلة المستوردة.' + (d.hint ? '\n' + d.hint : '') + '\n\n' + (d.code ? '['+d.code+'] ' : '') + d.raw); } state.questions = state.questions.filter(x=>!toAdd.includes(x)); return; }
  closeModal();
  render();
}

/* =========================================================
   لوحة استيراد أسئلة داخل نافذة "إنشاء اختبار" و"تعديل أسئلة الاختبار"
   - ملف PDF/Word أو نص ملصوق  ->  parseQuestionsFromText  ->  مراجعة  ->  إضافة للاختبار.
   - لا تحفظ شيئًا في البنك: الأسئلة تُضاف مباشرة إلى مصفوفة أسئلة الاختبار عبر onAdd(list).
   - box.dataset.pending === '1' طالما في أسئلة مستخرجة لم تُضف بعد (لمنع حفظ الاختبار بدونها بالغلط).
   ========================================================= */
function mountExamImportPanel(box, onAdd){
  const MAXO = 5;
  const letter = i => String.fromCharCode(65 + i);
  let parsed = [];
  box.dataset.pending = '0';
  /* Enter داخل حقول اللوحة ما لازم يرسل نموذج الاختبار */
  box.addEventListener('keydown', ev => { if(ev.key === 'Enter' && ev.target.tagName === 'INPUT') ev.preventDefault(); });

  const renderInput = (statusHtml)=>{
    parsed = []; box.dataset.pending = '0';
    box.innerHTML = `
      <div style="font-weight:700; margin-bottom:10px;">📄 استيراد أسئلة من ملف أو نص</div>
      <div class="field"><label>ملف الأسئلة (JSON أو PDF أو Word .docx)</label>
        <input type="file" id="eimFile" accept=".json,.pdf,.docx"></div>
      <div class="field"><label>أو الصق مجموعة الأسئلة هنا</label>
        <textarea id="eimText" rows="8" dir="ltr" style="text-align:left;" placeholder="1) What is the normal adult heart rate?&#10;A) 20-40&#10;B) 60-100&#10;C) 120-160&#10;D) 160-200&#10;Answer: B&#10;Explanation: ..."></textarea></div>
      <p class="hint" style="margin:-6px 0 12px;">كل خيار بسطر مستقل (A) أو أ) )، والإجابة بصيغة «Answer: B» أو «الإجابة: ب»، والتفسير بصيغة «Explanation:» (اختياري). حتى 5 خيارات للسؤال. إن لم تُذكر الإجابة ستحددها بنفسك بالمراجعة.</p>
      ${importJsonHelpHtml()}
      ${statusHtml || ''}
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn teal solid small" id="eimAnalyze">🔍 تحليل وتقسيم الأسئلة</button>
        <button type="button" class="btn small" id="eimClose">إغلاق</button>
      </div>`;
    document.getElementById('eimClose').addEventListener('click', closePanel);
    document.getElementById('eimAnalyze').addEventListener('click', analyze);
  };

  const closePanel = ()=>{ box.style.display = 'none'; box.innerHTML = ''; box.dataset.pending = '0'; };

  const analyze = async ()=>{
    const btn = document.getElementById('eimAnalyze');
    const pasted = (document.getElementById('eimText').value || '').trim();
    const file = document.getElementById('eimFile').files[0];
    if(!pasted && !file){ renderInput(`<div class="form-msg error">ارفع ملفًا أو الصق نص الأسئلة أولًا.</div>`); return; }
    btn.disabled = true; btn.textContent = 'جاري التحليل...';
    try{
      let text = pasted;
      if(!text && file){
        const ext = extOf(file.name);
        const buffer = await file.arrayBuffer();
        if(ext === 'json') text = await file.text();
        else if(ext === 'docx') text = await extractTextFromDocxFile(buffer);
        else if(ext === 'pdf') text = await extractTextFromPdfFile(buffer);
        else if(ext === 'doc') throw new Error('صيغة .doc القديمة غير مدعومة، احفظ الملف بصيغة .docx ثم أعد المحاولة.');
        else throw new Error('صيغة الملف غير مدعومة، ارفع PDF أو Word (.docx).');
        if(!text.trim()) throw new Error('الملف لا يحتوي نصًا قابلًا للقراءة (ربما PDF ممسوح كصور). انسخ الأسئلة والصقها بالمربع بدل رفع الملف.');
      }
      const list = parseQuestionsFromText(text, MAXO);
      if(!list.length){
        renderInput(`<div class="form-msg error">ما قدرت ألاقي أسئلة. تأكد أن كل سؤال له خياران على الأقل، كل خيار بسطر مستقل، أو جرّب لصق النص يدويًا.</div>`);
        return;
      }
      parsed = list; renderReview();
    } catch(err){
      renderInput(`<div class="form-msg error">${escapeHtml(err.message || 'حدث خطأ أثناء تحليل الملف.')}</div>`);
    }
  };

  const renderReview = ()=>{
    box.dataset.pending = '1';
    const noAns = parsed.filter(q => !q.correctFound).length;
    box.innerHTML = `
      <div style="font-weight:700; margin-bottom:6px;">✅ تم استخراج ${parsed.length} سؤال — راجعها ثم أضفها للاختبار</div>
      ${noAns ? `<div class="form-msg error" style="margin-bottom:10px;">⚠️ ${noAns} سؤال لم تُستخرج إجابته تلقائيًا (مظللة بالأحمر) — لازم تحدد الإجابة الصحيحة لكل واحد منها قبل الإضافة.</div>` : ''}
      <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
        <button type="button" class="btn small" id="eimAll">تحديد الكل</button>
        <button type="button" class="btn small" id="eimNone">إلغاء التحديد</button>
      </div>
      <div id="eimList" style="max-height:55vh; overflow:auto; padding-inline-end:4px;">
      ${parsed.map((q, i) => `
        <div class="eim-card" data-ans-ok="${q.correctFound ? '1' : '0'}" style="border:1px solid ${q.correctFound ? 'var(--border, #d9e2ec)' : 'var(--danger, #d64545)'}; border-radius:12px; padding:14px; margin-bottom:12px;">
          <label style="display:flex; align-items:center; gap:8px; font-weight:700; font-size:13.5px; margin-bottom:8px;">
            <input type="checkbox" class="eim-include" checked> سؤال ${i + 1}
            <span class="hint" style="margin-inline-start:auto; color:${q.correctFound ? 'var(--good, #1a9b6c)' : 'var(--danger, #d64545)'};">${q.correctFound ? '✓ تم التعرف على الإجابة' : '⚠️ حدد الإجابة'}</span>
          </label>
          <div class="field"><label>نص السؤال</label><textarea class="eim-q" rows="2" dir="ltr" style="text-align:left;">${escapeHtml(q.question)}</textarea></div>
          ${[0,1,2,3,4].map(oi => `<div class="field"><label>الخيار ${letter(oi)}${oi >= 2 ? ' (اختياري)' : ''}</label><input type="text" class="eim-opt" dir="ltr" style="text-align:left;" value="${escapeHtml(q.options[oi] || '')}"></div>`).join('')}
          <div class="field"><label>الإجابة الصحيحة</label>
            <select class="eim-correct bank-select">${[0,1,2,3,4].map(oi => `<option value="${oi}" ${q.correctIndex === oi ? 'selected' : ''}>${letter(oi)}</option>`).join('')}</select></div>
          ${q.explanationHtml ? `<div class="field"><label>التفسير المفصّل (معاينة)</label>${explainBoxHtml(q.explanationHtml)}</div>` : `<div class="field"><label>التفسير (اختياري)</label><textarea class="eim-exp" rows="2" dir="ltr" style="text-align:left;">${escapeHtml(q.explanation || '')}</textarea></div>`}
      ${qNotesFieldHtml(q.tags, 'eim-notes')}
        </div>`).join('')}
      </div>
      <div id="eimMsg"></div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
        <button type="button" class="btn teal solid small" id="eimAdd">➕ إضافة الأسئلة المحددة للاختبار</button>
        <button type="button" class="btn small" id="eimBack">⟲ رجوع</button>
        <button type="button" class="btn small" id="eimCancel">إلغاء</button>
      </div>`;
    box.querySelectorAll('.eim-correct').forEach(sel => sel.addEventListener('change', ()=>{
      const card = sel.closest('.eim-card'); card.dataset.ansOk = '1'; card.style.borderColor = 'var(--border, #d9e2ec)';
    }));
    document.getElementById('eimAll').addEventListener('click', ()=> box.querySelectorAll('.eim-include').forEach(c => c.checked = true));
    document.getElementById('eimNone').addEventListener('click', ()=> box.querySelectorAll('.eim-include').forEach(c => c.checked = false));
    document.getElementById('eimBack').addEventListener('click', ()=> renderInput());
    document.getElementById('eimCancel').addEventListener('click', closePanel);
    document.getElementById('eimAdd').addEventListener('click', addSelected);
    box.scrollIntoView({ behavior:'smooth', block:'nearest' });
  };

  const addSelected = ()=>{
    const msg = document.getElementById('eimMsg');
    const out = []; let firstBad = null;
    const stamp = Date.now().toString(36);
    box.querySelectorAll('.eim-card').forEach((card, i)=>{
      if(!card.querySelector('.eim-include').checked) return;
      const q = card.querySelector('.eim-q').value.trim();
      const raw = Array.from(card.querySelectorAll('.eim-opt')).map(inp => inp.value.trim());
      const correctRaw = Number(card.querySelector('.eim-correct').value);
      const bad = (why)=>{ card.style.borderColor = 'var(--danger, #d64545)'; if(!firstBad) firstBad = { card, why }; };
      if(card.dataset.ansOk !== '1') return bad('حدد الإجابة الصحيحة للأسئلة المظللة بالأحمر.');
      if(!q) return bad('في سؤال نصه فاضي.');
      if(raw.filter(Boolean).length < 2) return bad('كل سؤال لازم يكون له خياران على الأقل.');
      if(!raw[correctRaw]) return bad('الإجابة الصحيحة تشير لخيار فاضي.');
      const options = raw.filter(Boolean);
      const correctIndex = raw.slice(0, correctRaw).filter(Boolean).length;
      out.push({
        id: 'c' + stamp + Math.random().toString(36).slice(2, 5) + i,
        type: 'mcq', nature: 'past',
        tags: parseQNotes(card.querySelector('.eim-notes').value),
        question: escapeHtml(q).replace(/\n/g, '<br>'),
        explanation: parsed[i].explanationHtml || escapeHtml(card.querySelector('.eim-exp').value.trim()).replace(/\n/g, '<br>'),
        options, correctIndex
      });
    });
    if(firstBad){
      msg.innerHTML = `<div class="form-msg error">${firstBad.why}</div>`;
      firstBad.card.scrollIntoView({ behavior:'smooth', block:'center' });
      return;
    }
    if(!out.length){ msg.innerHTML = `<div class="form-msg error">ما حددت أي سؤال للإضافة.</div>`; return; }
    onAdd(out);
    closePanel();
  };

  renderInput();
}

/* =========================================================
   تلخيص محاضرة بالذكاء الاصطناعي (High-Yield):
   - نجمع أسئلة الامتحانات السابقة (nature:'past') من بنك الأسئلة الخاصة
     بالمادة/المحاضرة المختارة لنبني منها سياق "الأولويات" للطلب.
   - نحوّل ملف المحاضرة إلى base64 ونرسله مع النص لدالة Supabase Edge
     Function (AI_SUMMARY_ENDPOINT) والتي تستدعي Gemini API بأمان
     (المفتاح السري محفوظ على الخادم وليس هنا). راجع ملف
     generate-summary/index.ts المرفق لطريقة النشر.
   ========================================================= */
const AI_SUMMARY_ENDPOINT = SUPABASE_URL.startsWith('http') ? (SUPABASE_URL + '/functions/v1/generate-summary') : '';

function fileToBase64(file){
  return new Promise((resolve, reject)=>{
    const reader = new FileReader();
    reader.onerror = ()=> reject(new Error('تعذّرت قراءة الملف'));
    reader.onload = ()=>{
      const result = reader.result || '';
      const idx = result.indexOf(',');
      resolve(idx === -1 ? result : result.slice(idx+1));
    };
    reader.readAsDataURL(file);
  });
}

/* يجمع أسئلة الامتحانات السابقة (past) الخاصة بمادة/محاضرة معيّنة من بنك الأسئلة */
function pastExamQuestionsFor(courseId, lectureId){
  return state.questions.filter(q=>{
    if(q.courseId !== courseId) return false;
    if(q.nature !== 'past') return false;
    if(lectureId) return q.lectureId === lectureId;
    return true;
  });
}

function buildHighYieldPrompt({ courseTitle, lectureTitle, university, major, pastQuestions }){
  const qContext = pastQuestions.length
    ? 'فيما يلي أسئلة من امتحانات سابقة (بنك الأسئلة) متعلقة بهذه المادة، استخدمها لتحديد النقاط الأكثر تكرارًا وابنِ الملخص عليها فعليًا:\n'
      + pastQuestions.slice(0, 60).map((q,i)=> `${i+1}. ${q.question} — الإجابة الصحيحة: ${q.options?.[q.correctIndex] ?? ''}`).join('\n')
    : 'لا توجد أسئلة امتحانات سابقة مسجّلة لهذه المادة/المحاضرة في بنك الأسئلة حاليًا، فلخّص محتوى الملف مع إبراز أهم النقاط أكاديميًا وسريريًا.';

  return `أنت مساعد أكاديمي متخصص بإعداد ملخصات "High-Yield" لطلاب ${major || 'التمريض/طب الأسنان'}${university ? ' في ' + university : ''}.
المادة: ${courseTitle}.${lectureTitle ? ' المحاضرة: ' + lectureTitle + '.' : ''}

حلّل ملف المحاضرة المرفق (شرائح/PDF/صورة) واستخرج أهم المعلومات فيه، ثم أنتج ملخصًا مركّزًا بصيغة High-Yield.

${qContext}

قواعد صارمة للمخرجات:
- اكتب الملخص بالكامل باللغة الإنجليزية (English) فقط، بصرف النظر عن لغة الملف المرفق أو لغة أسئلة الامتحانات السابقة أعلاه — ترجم أي مصطلح أو نقطة من العربية إلى الإنجليزية قبل إدراجها في الملخص. لا تستخدم أي كلمة عربية في المخرجات.
- أخرج HTML فقط بدون أي markdown وبدون علامات \`\`\`، مستخدمًا فقط الوسوم التالية: <h3> لعنوان القسم الرئيسي، <h4> لعنوان فرعي، <p> للفقرات، <b> أو <strong> للتوكيد، <ul>/<ol>/<li> للنقاط، <table>/<tr>/<td>/<th> للجداول عند الحاجة.
- ابدأ الملخص بقسم بعنوان "🔥 High Yield" يجمع النقاط التي تتكرر في أسئلة الامتحانات السابقة أعلاه.
- بعده أضف بقية محتوى المحاضرة مبوّبًا ومختصرًا بالإنجليزية، وليس نسخًا حرفيًا من الملف.
- إذا كان الملف المرفق يحتوي على جداول (تصنيفات، مقارنات، جرعات، قيم...)، أعد إنتاجها كجداول HTML كاملة (<table>/<tr>/<td>/<th>) بنفس مكانها ضمن الملخص، ولا تحوّلها إلى نقاط نصية عادية.
- إذا كان الملف يحتوي على صور أو رسوم توضيحية أو مخططات أو أشكال تشريحية مهمة لفهم المحتوى، أضف لها إشارة ضمن قسم فرعي بعنوان "📊 Figures & Diagrams" يوضح ماذا تمثل هذه الصورة/الرسم ولماذا هي مهمة (بما أنه لا يمكن تضمين الصورة نفسها داخل الملخص، فقط وصفها ونقاطها الأساسية).
- لا تخترع معلومات غير موجودة في الملف المرفق أو في أسئلة الامتحانات السابقة.`;
}

async function generateAiSummary({ fileBase64, mimeType, prompt, json }){
  if(!AI_SUMMARY_ENDPOINT) throw new Error('لم يتم إعداد الاتصال بخدمة الذكاء الاصطناعي بعد.');
  const res = await fetch(AI_SUMMARY_ENDPOINT, {
    method:'POST',
    headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+SUPABASE_ANON_KEY, 'apikey':SUPABASE_PUBLISHABLE_KEY },
    body: JSON.stringify({ fileBase64, mimeType, prompt, json: json === true })
  });
  if(!res.ok){
    let detail = '';
    try{
      const errJson = await res.json();
      const nested = errJson.details?.error?.message
        || errJson.details?.message
        || (typeof errJson.details === 'string' ? errJson.details : '')
        || (errJson.details ? JSON.stringify(errJson.details) : '');
      detail = [errJson.error, nested].filter(Boolean).join(' — ');
    }catch(e){}
    throw new Error(detail || ('فشل الطلب (رمز ' + res.status + ')'));
  }
  const data = await res.json();
  if(!data.html) throw new Error('لم يتم استلام محتوى من الخدمة.');
  return data.html;
}

/* =========================================================
   تحميل الملخص كملف PDF (دائمًا بالإنجليزية: اتجاه LTR وخط لاتيني،
   بصرف النظر عن لغة واجهة الموقع الحالية)
   ========================================================= */
async function downloadSummaryAsPdf(title, htmlContent, meta){
  // ملاحظة: مكتبة html2pdf بتتحمّل كسولًا (lazy) جوا try بالأسفل عبر ensureHtml2PdfLib()،
  // فما لازم نفحص وجودها هون قبل ما نحمّلها، وإلا الفحص بيفشل دايمًا أول مرة.
  meta = meta || {};
  // العنوان المخزّن بيجي غالبًا بصيغة "اسم المحاضرة — Highyield Summary"،
  // فبنشيل هاي الزيادة من العنوان الرئيسي ونعرض "High Yield" كعنصر تصميم مستقل
  const cleanTitle = (title || 'Lecture Summary').replace(/\s*[—-]\s*High\s*[- ]?\s*yield\s*summary\s*$/i, '').trim();
  const courseTitle = meta.courseTitle || cleanTitle || 'Lecture Summary';
  const lectureTitle = meta.lectureTitle && meta.lectureTitle !== courseTitle ? meta.lectureTitle : '';

  // ملاحظة مهمة: html2canvas معروف أنه ما بيتعامل صح مع عناصر position:fixed
  // (ولا مع absolute مع ألاعيب opacity/z-index لإخفاء العنصر) — بيطلع التقاط
  // فاضي أو ناقص بدون أي خطأ ظاهر. الحل الموثوق: نضيف العنصر بشكل طبيعي 100%
  // ضمن تدفق المستند (بدون أي position خاص به إطلاقًا)، ونغطّي الشاشة بعنصر
  // تحميل منفصل تمامًا (overlay مستقل) فوقه لأجل شكل المستخدم بس، ثم نلتقط
  // العنصر الأصلي بعد اكتمال رسمه، ونشيل الاثنين بعدين.
  const wrap = document.createElement('div');
  wrap.setAttribute('dir','ltr');
  // box-sizing:border-box حتى الـ padding يدخل ضمن الـ 760px نفسها ولا يخلي
  // أي جزء من الهيدر (خصوصًا الطرف اليمين) يطلع خارج عرض الصفحة فيختفي من اللقطة
  wrap.style.cssText = 'box-sizing:border-box; width:760px; max-width:760px; background:#ffffff; padding:32px; font-family:Arial, Helvetica, sans-serif; color:#16232f; direction:ltr; text-align:left; position:relative; overflow:hidden;';

  const content = document.createElement('div');
  content.style.cssText = 'position:relative; z-index:1;';
  content.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:nowrap; gap:18px; border-bottom:2px solid #177a8c; padding-bottom:20px; margin-bottom:26px;">
      <div style="display:flex; align-items:center; gap:16px; min-width:0; flex-shrink:0;">
        <div style="width:78px; height:78px; flex-shrink:0; border-radius:50%; display:flex; align-items:center; justify-content:center; background:radial-gradient(circle, rgba(23,122,140,0.22) 0%, rgba(23,122,140,0.10) 55%, rgba(23,122,140,0) 78%);">
          <img src="${MEDORA_LOGO_SM}" alt="MEDORA" style="width:58px; height:58px; object-fit:contain; border-radius:50%;">
        </div>
        <div style="font-family:'Playfair Display', Georgia, serif; font-weight:800; font-size:32px; letter-spacing:1.5px; color:#0f2745; white-space:nowrap;">MEDORA</div>
      </div>
      <div style="text-align:right; min-width:0; flex-shrink:1;">
        <div style="font-size:12px; font-weight:800; letter-spacing:2px; color:#177a8c; text-transform:uppercase; white-space:nowrap;">🔥 High Yield</div>
        <div style="font-size:18px; font-weight:800; color:#0f2745; margin-top:7px; line-height:1.4; word-break:break-word;">${escapeHtml(courseTitle)}</div>
        ${lectureTitle ? `<div style="font-size:12.5px; color:#5c7185; margin-top:5px; line-height:1.4; word-break:break-word;">${escapeHtml(lectureTitle)}</div>` : ''}
      </div>
    </div>
    <div class="pdf-body-content" style="font-size:13.5px; line-height:1.9;">${htmlContent}</div>
    <div style="margin-top:28px; padding-top:12px; border-top:1px dashed #e1e8ee; font-size:11px; color:#5c7185;">Generated with MEDORA</div>
  `;
  // مسافات أوسع بين الفقرات/العناوين/عناصر القوائم داخل محتوى الملخص نفسه
  const spacingStyle = document.createElement('style');
  spacingStyle.textContent = `
    .pdf-body-content p{ margin:0 0 14px; }
    .pdf-body-content ul, .pdf-body-content ol{ margin:0 0 14px; padding-inline-start:20px; }
    .pdf-body-content li{ margin-bottom:8px; }
    .pdf-body-content h1, .pdf-body-content h2, .pdf-body-content h3, .pdf-body-content h4{ margin:22px 0 12px; }
    .pdf-body-content table{ width:100%; border-collapse:collapse; margin:6px 0 14px; font-size:12.5px; }
    .pdf-body-content table th{ background:#0f2745; color:#ffffff; font-weight:700; }
    .pdf-body-content table td, .pdf-body-content table th{ border:1px solid #d7dee5; padding:6px 9px; text-align:left; }
    .pdf-body-content table tr:nth-child(even) td{ background:#f2f7f8; }
  `;
  wrap.appendChild(spacingStyle);
  // إجبار كل النصوص والجداول داخل الملخص على الاتجاه الإنجليزي عند التصدير
  content.querySelectorAll('*').forEach(el=>{ el.style.direction='ltr'; el.style.textAlign='left'; });
  wrap.appendChild(content);

  // شاشة تحميل منفصلة تمامًا عن العنصر المُلتقط — همّها الوحيد إخفاء "الوميض"
  // عن المستخدم بصريًا، وما إلها أي علاقة بمنطق html2canvas أو مكان العنصر
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed; inset:0; z-index:99999; background:#ffffff; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; font-family:Arial, Helvetica, sans-serif; color:#16232f;';
  overlay.innerHTML = `
    <img src="${MEDORA_LOGO_SM}" alt="MEDORA" style="width:44px; height:44px; object-fit:contain;">
    <div style="font-size:14px; color:#5c7185;">Preparing your PDF…</div>
  `;

  // نضيف الاثنين: overlay فوق كل شيء (يمنع المستخدم من رؤية أي شيء تحته)،
  // ثم wrap بشكل طبيعي في نهاية المستند (بدون أي إخفاء عبره نفسه)
  document.body.appendChild(overlay);
  document.body.appendChild(wrap);
  try{
    // نحمّل مكتبة html2pdf أول مرة تُستخدم فقط (بدل ما تكون محمّلة إجباريًا بكل صفحة)
    try{ await ensureHtml2PdfLib(); }catch(e){}
    if(typeof html2pdf === 'undefined'){
      alert('PDF export is not available right now. Please check your internet connection and try again.');
      return;
    }
    // ننتظر تحميل كل الصور (الشعار وأي صور داخل الملخص) قبل التقاط الصفحة،
    // وإلا يلتقط html2canvas العنصر قبل اكتمال الرسم فيطلع فارغ/ناقص
    const imgs = Array.from(wrap.querySelectorAll('img'));
    await Promise.all(imgs.map(img=> img.complete ? Promise.resolve() : new Promise(res=>{ img.onload = img.onerror = res; })));
    await new Promise(res=> requestAnimationFrame(()=> requestAnimationFrame(res)));

    // العلامة المائية: نص "MEDORA" باهت وكبير، مكرر كل ~420px طول الصفحة كلها
    // حتى يظهر على كل صفحة من صفحات الـ PDF مش بس بمكان واحد بأول الملف
    const totalHeight = wrap.scrollHeight;
    const spacing = 420;
    for(let y = spacing/2; y < totalHeight; y += spacing){
      const wm = document.createElement('div');
      wm.style.cssText = `position:absolute; top:${y}px; left:50%; transform:translate(-50%,-50%) rotate(-28deg); font-family:'Playfair Display', Georgia, serif; font-weight:800; font-size:120px; color:#0f2745; opacity:0.045; white-space:nowrap; pointer-events:none; z-index:0;`;
      wm.textContent = 'MEDORA';
      wrap.appendChild(wm);
    }
    await new Promise(res=> requestAnimationFrame(res));

    await html2pdf().set({
      margin: 10,
      filename: (title || 'lecture-summary').replace(/[^\w\-]+/g,'-').slice(0,60) + '.pdf',
      // ملاحظة: الصفحة كلها dir="rtl"، وهذا يخلي بعض المتصفحات تحسب
      // window.scrollX بشكل مختلف (بيبدأ من اليمين مش من الصفر)، فبيلتقط
      // html2canvas الصورة بإزاحة خاطئة وبيقص شوي من الطرف الأيسر. تثبيت
      // x/y/scrollX/scrollY على صفر صراحة، مع windowWidth مطابق لعرض العنصر
      // نفسه، بيمنع هالإزاحة ويضمن التقاط العنصر كامل من الطرفين.
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', x: 0, y: 0, scrollX: 0, scrollY: 0, windowWidth: wrap.scrollWidth, windowHeight: wrap.scrollHeight },
      jsPDF: { unit:'mm', format:'a4', orientation:'portrait' }
    }).from(wrap).save();
  }catch(err){
    console.error('PDF export failed', err);
    alert('Could not generate the PDF. Please try again.');
  }finally{
    wrap.remove();
    overlay.remove();
  }
}

function wireAiSummaryPage(){
  const form = document.getElementById('aiSummaryForm');
  if(!form) return; // ما في مواد مفعّلة، ما في نموذج لنربطه

  const courseSelect = document.getElementById('aiCourseSelect');
  const lectureSelect = document.getElementById('aiLectureSelect');
  const bankHint = document.getElementById('aiBankHint');
  const uploadBox = document.getElementById('aiUploadBox');
  const fileInput = document.getElementById('aiFileInput');
  const filenameEl = document.getElementById('aiUploadFilename');
  const msgBox = document.getElementById('aiSummaryMsg');
  const loadingBox = document.getElementById('aiLoadingBox');
  const resultBox = document.getElementById('aiResultBox');
  let selectedFile = null;

  function refreshLectures(){
    const courseId = courseSelect.value;
    const lectures = state.lectures.filter(l=>l.courseId===courseId && !l.hidden);
    lectureSelect.innerHTML = `<option value="">بدون تحديد (عام)</option>` + lectures.map(l=>`<option value="${l.id}">${escapeHtml(l.title)}</option>`).join('');
    refreshBankHint();
  }
  function refreshBankHint(){
    const courseId = courseSelect.value;
    if(!courseId){ bankHint.style.display = 'none'; return; }
    const count = pastExamQuestionsFor(courseId, lectureSelect.value || null).length;
    bankHint.style.display = 'flex';
    bankHint.innerHTML = count
      ? `📊 تم العثور على <b>${count}</b> سؤال من امتحانات سابقة لهذا الاختيار في بنك الأسئلة — سنبني الملخص على أساسها.`
      : `ℹ️ لا توجد أسئلة امتحانات سابقة مسجّلة لهذا الاختيار بعد، سيتم عمل ملخص عام لمحتوى الملف.`;
  }

  courseSelect.addEventListener('change', refreshLectures);
  lectureSelect.addEventListener('change', refreshBankHint);
  if(courseSelect.value) refreshLectures();

  uploadBox.addEventListener('click', ()=> fileInput.click());
  fileInput.addEventListener('change', ()=>{
    selectedFile = fileInput.files[0] || null;
    filenameEl.textContent = selectedFile ? ('📄 ' + selectedFile.name) : '';
  });

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    msgBox.innerHTML = '';
    const courseId = courseSelect.value;
    const course = state.courses.find(c=>c.id===courseId);
    if(!course){ msgBox.innerHTML = `<div class="form-msg error">يرجى اختيار المادة.</div>`; return; }
    if(!selectedFile){ msgBox.innerHTML = `<div class="form-msg error">يرجى رفع ملف المحاضرة أولًا.</div>`; return; }
    if(selectedFile.size > 20*1024*1024){ msgBox.innerHTML = `<div class="form-msg error">حجم الملف كبير جدًا (الحد الأقصى تقريبًا 20MB).</div>`; return; }

    const lectureId = lectureSelect.value || null;
    const lecture = lectureId ? state.lectures.find(l=>l.id===lectureId) : null;
    const mimeType = selectedFile.type || (selectedFile.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'application/octet-stream');
    if(mimeType !== 'application/pdf' && !mimeType.startsWith('image/')){
      msgBox.innerHTML = `<div class="form-msg error">الرجاء رفع ملف PDF أو صورة (JPG/PNG) فقط.</div>`; return;
    }

    form.style.display = 'none';
    loadingBox.style.display = 'flex';

    try{
      const fileBase64 = await fileToBase64(selectedFile);
      const pastQuestions = pastExamQuestionsFor(courseId, lectureId);
      const prompt = buildHighYieldPrompt({
        courseTitle: course.title, lectureTitle: lecture?.title,
        university: state.session.university, major: state.session.major,
        pastQuestions
      });
      const html = await generateAiSummary({ fileBase64, mimeType, prompt });
      const clean = sanitizeSummaryHtml(html);

      document.getElementById('aiResultTitle').value = (lecture?.title || course.title) + ' — Highyield Summary';
      document.getElementById('aiResultEditor').innerHTML = clean;
      wireRteToolbar(document.getElementById('aiSaveForm'));
      loadingBox.style.display = 'none';
      resultBox.style.display = 'block';

      const downloadPdfBtn = document.getElementById('aiDownloadPdfBtn');
      if(downloadPdfBtn){
        downloadPdfBtn.addEventListener('click', ()=>{
          const t = document.getElementById('aiResultTitle').value.trim();
          const c = document.getElementById('aiResultEditor').innerHTML;
          downloadSummaryAsPdf(t, c, { courseTitle: course.title, lectureTitle: lecture?.title });
        });
      }

      document.getElementById('aiSaveForm').addEventListener('submit', async (ev)=>{
        ev.preventDefault();
        const saveMsg = document.getElementById('aiSaveMsg');
        const title = document.getElementById('aiResultTitle').value.trim();
        const editorEl = document.getElementById('aiResultEditor');
        const content = sanitizeSummaryHtml(editorEl.innerHTML);
        if(!title || !editorEl.textContent.trim()){
          saveMsg.innerHTML = `<div class="form-msg error">يرجى تعبئة العنوان والمحتوى.</div>`; return;
        }
        const newSummary = { id:'sm'+Date.now()+Math.random().toString(36).slice(2,6), phone: state.session.phone, title, content, createdAt: Date.now(), aiGenerated:true, courseId, lectureId };
        const { error: smErr } = await supabaseClient.from('summaries').insert({
          id: newSummary.id, title, content, created_at: newSummary.createdAt, ai_generated: true,
          course_id: courseId || null, lecture_id: lectureId || null });
        if(smErr){ console.error('summary save failed', smErr); saveMsg.innerHTML = `<div class="form-msg error">تعذّر حفظ الملخص، حاول مرة ثانية.</div>`; return; }
        state.summaries.push(newSummary);
        navigate('my-summaries');
      }, { once:true });
    }catch(err){
      console.error('AI summary failed', err);
      form.style.display = 'block';
      loadingBox.style.display = 'none';
      msgBox.innerHTML = `<div class="form-msg error">تعذّر توليد الملخص: ${escapeHtml(err.message || 'خطأ غير متوقع')}. حاول مجددًا.</div>`;
    }
  });
}

/* =========================================================
   ملخصات الطالب: إضافة/تعديل بطاقة ملخص خاصة به وحفظها في حسابه
   ========================================================= */
function modalAddSummary(){
  openModal(`
    <h3>${ICONS.note} إضافة ملخص جديد</h3>
    <form id="summaryForm">
      <div class="field"><label>عنوان الملخص</label><input type="text" name="title" required maxlength="80" placeholder="مثال: ملخص الدرس الأول"></div>
      <div class="field"><label>محتوى الملخص</label>${rteToolbarHtml('summaryEditor')}<div class="rte-editor" id="summaryEditor" contenteditable="true" data-placeholder="اكتب ملخصك هنا... يمكنك إضافة صور وجداول من شريط الأدوات"></div></div>
      <div id="summaryMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ الملخص</button></div>
    </form>`);
  wireRteToolbar(document.getElementById('summaryForm'));
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('summaryForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = fd.get('title').trim();
    const editorEl = document.getElementById('summaryEditor');
    const content = sanitizeSummaryHtml(editorEl.innerHTML);
    const hasText = editorEl.textContent.trim().length > 0;
    const hasMedia = /<img|<table/i.test(content);
    if(!title || !(hasText || hasMedia)){
      document.getElementById('summaryMsg').innerHTML = `<div class="form-msg error">يرجى تعبئة العنوان والمحتوى.</div>`; return;
    }
    const newSummary = { id:'sm'+Date.now()+Math.random().toString(36).slice(2,6), phone: state.session.phone, title, content, createdAt: Date.now() };
    const { error: smErr } = await supabaseClient.from('summaries').insert({ id: newSummary.id, title, content, created_at: newSummary.createdAt });
    if(smErr){ console.error('summary save failed', smErr); document.getElementById('summaryMsg').innerHTML = `<div class="form-msg error">تعذّر حفظ الملخص، حاول مرة ثانية.</div>`; return; }
    state.summaries.push(newSummary);
    closeModal(); render();
  });
}

function modalEditSummary(summaryId){
  const s = state.summaries.find(x=>x.id===summaryId);
  if(!s) return;
  openModal(`
    <h3>${ICONS.edit} تعديل الملخص</h3>
    <form id="summaryEditForm">
      <div class="field"><label>عنوان الملخص</label><input type="text" name="title" required maxlength="80" value="${escapeHtml(s.title)}"></div>
      <div class="field"><label>محتوى الملخص</label>${rteToolbarHtml('summaryEditorEdit')}<div class="rte-editor" id="summaryEditorEdit" contenteditable="true">${s.content}</div></div>
      <div id="summaryMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ التعديلات</button></div>
    </form>`);
  wireRteToolbar(document.getElementById('summaryEditForm'));
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('summaryEditForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = fd.get('title').trim();
    const editorEl = document.getElementById('summaryEditorEdit');
    const content = sanitizeSummaryHtml(editorEl.innerHTML);
    const hasText = editorEl.textContent.trim().length > 0;
    const hasMedia = /<img|<table/i.test(content);
    if(!title || !(hasText || hasMedia)){
      document.getElementById('summaryMsg').innerHTML = `<div class="form-msg error">يرجى تعبئة العنوان والمحتوى.</div>`; return;
    }
    const { error: smErr } = await supabaseClient.from('summaries').update({ title, content }).eq('id', s.id);
    if(smErr){ console.error('summary update failed', smErr); document.getElementById('summaryMsg').innerHTML = `<div class="form-msg error">تعذّر حفظ التعديلات، حاول مرة ثانية.</div>`; return; }
    s.title = title; s.content = content;
    closeModal(); render();
  });
}

function confirmDelete(message, onConfirm){
  openModal(`
    <h3>تأكيد الحذف</h3>
    <p style="color:var(--muted); font-size:14.5px;">${escapeHtml(message)}</p>
    <div class="modal-actions"><button class="btn small" id="cancelModal">إلغاء</button><button class="btn danger small" id="confirmDelBtn">نعم، احذف</button></div>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('confirmDelBtn').addEventListener('click', async ()=>{ await onConfirm(); closeModal(); render(); });
}

/* =========================================================
   Main render + event binding
   ========================================================= */
/* =========================================================
   محرر نصوص مبسّط (Rich Text) لصفحة "ملخصاتي": يدعم عريض/مائل/قوائم
   إضافة إلى إدراج صور (تُحوَّل base64) وجداول داخل محتوى الملخص
   ========================================================= */
const RTE_FONT_FAMILIES = [
  ['', 'الخط الافتراضي'],
  ['Cairo, sans-serif', 'Cairo'],
  ['Arial, sans-serif', 'Arial'],
  ["'Times New Roman', serif", 'Times New Roman'],
  ["'Courier New', monospace", 'Courier New'],
  ['Georgia, serif', 'Georgia'],
  ['Tahoma, sans-serif', 'Tahoma']
];
const RTE_FONT_SIZES = [12,13,14,15,16,18,20,22,24,28,32];
/* =========================================================
   صور الأسئلة: تُرفع إلى Supabase Storage (bucket: question-images) بدل base64 داخل نص السؤال،
   وتُحذف من الـ Storage تلقائيًا عند حذف السؤال/الاختبار أو إزالة الصورة من السؤال.
   المسارات:  bank/...  لأسئلة البنك،   exams/<examId>/...  لأسئلة كتبتها داخل اختبار.
   ========================================================= */
const QIMG_BUCKET = 'question-images';
const QIMG_URL_PREFIX = SUPABASE_URL + '/storage/v1/object/public/' + QIMG_BUCKET + '/';

function qimgPathsInHtml(html){
  const out = new Set();
  if(!html) return out;
  const re = /<img[^>]+src\s*=\s*["']([^"']+)["']/gi;
  let m;
  while((m = re.exec(html))){
    if(m[1].startsWith(QIMG_URL_PREFIX)){
      try{ out.add(decodeURIComponent(m[1].slice(QIMG_URL_PREFIX.length).split('?')[0])); }catch(e){}
    }
  }
  return out;
}
function qimgPathsInQuestion(q){
  return [...qimgPathsInHtml(q && q.question), ...qimgPathsInHtml(q && q.explanation)];
}
function resizeImageToBlob(file, maxSize){
  return new Promise((resolve, reject)=>{
    const reader = new FileReader();
    reader.onerror = ()=> reject(new Error('read failed'));
    reader.onload = ()=>{
      const img = new Image();
      img.onerror = ()=> reject(new Error('image load failed'));
      img.onload = ()=>{
        let { width, height } = img;
        const scale = Math.min(1, maxSize / Math.max(width, height));
        width = Math.max(1, Math.round(width * scale)); height = Math.max(1, Math.round(height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, width, height); /* خلفية بيضاء للصور الشفافة (PNG) */
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(b => b ? resolve(b) : reject(new Error('encode failed')), 'image/jpeg', 0.85);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function blobToDataUrl(blob){
  return new Promise((resolve, reject)=>{ const r = new FileReader(); r.onload = ()=> resolve(r.result); r.onerror = ()=> reject(new Error('read failed')); r.readAsDataURL(blob); });
}
async function qimgUpload(file, folder){
  const blob = await resizeImageToBlob(file, 900);
  const path = `${folder}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await supabaseClient.storage.from(QIMG_BUCKET).upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000', upsert: false });
  if(error) throw error;
  const { data } = supabaseClient.storage.from(QIMG_BUCKET).getPublicUrl(path);
  return { path, url: data.publicUrl };
}
async function qimgRemove(paths){
  const list = [...paths];
  if(!list.length || !supabaseClient) return;
  try{
    const { error } = await supabaseClient.storage.from(QIMG_BUCKET).remove(list);
    if(error) console.error('qimg remove failed', error);
  }catch(e){ console.error('qimg remove failed', e); }
}
/* يحذف مجلدًا كاملًا من الـ bucket (يُستخدم عند حذف اختبار) */
async function qimgRemoveFolder(folder){
  if(!supabaseClient) return;
  try{
    for(let i = 0; i < 20; i++){
      const { data, error } = await supabaseClient.storage.from(QIMG_BUCKET).list(folder, { limit: 1000 });
      if(error || !data || !data.length) return;
      const files = data.filter(f => f.id).map(f => `${folder}/${f.name}`);
      if(!files.length) return;
      await qimgRemove(files);
      if(data.length < 1000) return;
    }
  }catch(e){ console.error('qimg folder remove failed', e); }
}
/* يرجّع المسارات (من بين المرشّحة للحذف) التي ما زالت مستخدمة في سؤال بالبنك أو داخل أي اختبار */
async function qimgStillUsed(candidates){
  const used = new Set();
  const scan = (html)=> qimgPathsInHtml(html).forEach(pth => { if(candidates.has(pth)) used.add(pth); });
  state.questions.forEach(q => { scan(q.question); scan(q.explanation); });
  try{
    const { data, error } = await supabaseClient.from('exams').select('questions');
    if(error) throw error;
    (data || []).forEach(r => (r.questions || []).forEach(q => { scan(q.question); scan(q.explanation); }));
  }catch(e){ candidates.forEach(pth => used.add(pth)); } /* لو تعذّر الفحص لا نحذف شيئًا احتياطًا */
  return used;
}
/* يحذف الصور المرشّحة من الـ Storage فقط إن لم يعد يستخدمها أي سؤال آخر أو اختبار */
async function qimgCleanup(paths){
  const cand = new Set(paths);
  if(!cand.size || !isAdminSession()) return;
  const used = await qimgStillUsed(cand);
  await qimgRemove([...cand].filter(pth => !used.has(pth)));
}
/* يتتبّع الصور المرفوعة أثناء فتح نافذة: إن أُغلقت بدون حفظ تُحذف، وعند الحفظ تُحذف غير المستخدمة منها */
function trackQuestionImageSession(formEl){
  const uploaded = new Set();
  let saved = false;
  formEl.addEventListener('qimg-uploaded', (e)=> uploaded.add(e.detail.path));
  modalCloseHook = ()=>{ if(!saved) qimgRemove([...uploaded]); };
  return {
    markSaved(finalHtmls){
      saved = true; modalCloseHook = null;
      const used = new Set();
      finalHtmls.forEach(h => qimgPathsInHtml(h).forEach(pth => used.add(pth)));
      qimgRemove([...uploaded].filter(pth => !used.has(pth)));
    }
  };
}

function rteToolbarHtml(editorId, imgFolder){
  const familyOptions = RTE_FONT_FAMILIES.map(([val,label])=>`<option value="${escapeHtml(val)}">${escapeHtml(label)}</option>`).join('');
  const sizeOptions = RTE_FONT_SIZES.map(sz=>`<option value="${sz}" ${sz===15?'selected':''}>${sz}px</option>`).join('');
  return `
  <div class="rte-toolbar" data-target="${editorId}"${imgFolder ? ` data-img-folder="${imgFolder}"` : ''}>
    <button type="button" class="rte-btn" data-cmd="bold" title="عريض"><b>B</b></button>
    <button type="button" class="rte-btn" data-cmd="italic" title="مائل"><i>I</i></button>
    <button type="button" class="rte-btn" data-cmd="underline" title="تسطير"><u>U</u></button>
    <button type="button" class="rte-btn" data-cmd="insertUnorderedList" title="قائمة نقطية">•≡</button>
    <select class="rte-select rte-font-family" title="نوع الخط">${familyOptions}</select>
    <select class="rte-select rte-font-size" title="حجم الخط">${sizeOptions}</select>
    <input type="color" class="rte-color-input rte-font-color" title="لون الخط للنص المحدَّد" value="#16232f">
    <button type="button" class="rte-btn rte-img-btn" title="إضافة صورة">🖼️</button>
    <button type="button" class="rte-btn rte-table-btn" title="إضافة جدول (تحديد عدد الصفوف والأعمدة)">▦</button>
    <input type="file" accept="image/*" class="rte-img-input" style="display:none;">
  </div>`;
}

function wireRteToolbar(scopeEl){
  scopeEl.querySelectorAll('.rte-toolbar').forEach(toolbar=>{
    const editor = document.getElementById(toolbar.dataset.target);
    if(!editor) return;
    let savedRange = null;
    const saveSelection = ()=>{
      const sel = window.getSelection();
      if(sel && sel.rangeCount && editor.contains(sel.anchorNode)) savedRange = sel.getRangeAt(0).cloneRange();
    };
    const restoreSelection = ()=>{
      if(!savedRange) return;
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(savedRange);
    };
    editor.addEventListener('keyup', saveSelection);
    editor.addEventListener('mouseup', saveSelection);
    toolbar.querySelectorAll('.rte-btn[data-cmd]').forEach(btn=>{
      btn.addEventListener('mousedown', (e)=> e.preventDefault());
      btn.addEventListener('click', ()=>{
        editor.focus(); restoreSelection();
        document.execCommand(btn.dataset.cmd, false, null);
        saveSelection();
      });
    });
    const imgBtn = toolbar.querySelector('.rte-img-btn');
    const imgInput = toolbar.querySelector('.rte-img-input');
    if(imgBtn && imgInput){
      imgBtn.addEventListener('mousedown', (e)=>{ e.preventDefault(); saveSelection(); });
      imgBtn.addEventListener('click', ()=> imgInput.click());
      imgInput.addEventListener('change', async ()=>{
        const file = imgInput.files[0];
        imgInput.value = '';
        if(!file) return;
        const folder = toolbar.dataset.imgFolder;
        const oldLabel = imgBtn.textContent;
        try{
          let src;
          if(folder){
            /* أسئلة: ارفع الصورة إلى Supabase Storage وضع رابطها بدل base64 */
            imgBtn.textContent = '⏳'; imgBtn.disabled = true;
            const up = await qimgUpload(file, folder);
            src = up.url;
            editor.dispatchEvent(new CustomEvent('qimg-uploaded', { bubbles: true, detail: { path: up.path } }));
          } else {
            src = await blobToDataUrl(await resizeImageToBlob(file, 700));
          }
          editor.focus(); restoreSelection();
          document.execCommand('insertHTML', false, `<img src="${src}">`);
          saveSelection();
        }catch(err){
          console.error('image insert failed', err);
          if(folder) alert('تعذّر رفع الصورة. تأكد من تنفيذ ملف medora_question_images.sql ومن صلاحياتك، ثم حاول مرة ثانية.');
        }finally{ imgBtn.textContent = oldLabel; imgBtn.disabled = false; }
      });
    }
    const tableBtn = toolbar.querySelector('.rte-table-btn');
    if(tableBtn){
      tableBtn.addEventListener('mousedown', (e)=>{ e.preventDefault(); saveSelection(); });
      tableBtn.addEventListener('click', ()=>{
        const rowsInput = prompt('كم عدد صفوف الجدول؟', '2');
        if(rowsInput === null) return;
        const colsInput = prompt('كم عدد أعمدة الجدول؟', '2');
        if(colsInput === null) return;
        const rows = Math.min(Math.max(parseInt(rowsInput, 10) || 0, 1), 20);
        const cols = Math.min(Math.max(parseInt(colsInput, 10) || 0, 1), 20);
        editor.focus(); restoreSelection();
        let rowsHtml = '';
        for(let r=0; r<rows; r++){
          let cellsHtml = '';
          for(let c=0; c<cols; c++) cellsHtml += '<td>&nbsp;</td>';
          rowsHtml += `<tr>${cellsHtml}</tr>`;
        }
        const tableHtml = `<table><tbody>${rowsHtml}</tbody></table><p><br></p>`;
        document.execCommand('insertHTML', false, tableHtml);
        saveSelection();
      });
    }
    const familySelect = toolbar.querySelector('.rte-font-family');
    if(familySelect){
      familySelect.addEventListener('mousedown', saveSelection);
      familySelect.addEventListener('change', ()=>{
        if(savedRange && !savedRange.collapsed && familySelect.value){
          applyStyleToRange(savedRange.cloneRange(), { fontFamily: familySelect.value });
        }
      });
    }
    const sizeSelect = toolbar.querySelector('.rte-font-size');
    if(sizeSelect){
      sizeSelect.addEventListener('mousedown', saveSelection);
      sizeSelect.addEventListener('change', ()=>{
        if(savedRange && !savedRange.collapsed){
          applyStyleToRange(savedRange.cloneRange(), { fontSize: sizeSelect.value+'px' });
        }
      });
    }
    const colorInput = toolbar.querySelector('.rte-font-color');
    if(colorInput){
      colorInput.addEventListener('mousedown', saveSelection);
      colorInput.addEventListener('input', ()=>{
        if(savedRange && !savedRange.collapsed){
          applyStyleToRange(savedRange.cloneRange(), { color: colorInput.value });
        }
      });
    }
  });
}
/* يطبّق مجموعة أنماط CSS (لون، نوع خط، حجم خط...) على نطاق نص محدَّد بتغليفه بوسم span؛
   نسخة معمَّمة من applyColorToRange تُستخدم في محرري الملخصات/الأسئلة ومحرر محتوى الموقع */
function applyStyleToRange(range, styles){
  if(!range || range.collapsed) return;
  const span = document.createElement('span');
  Object.keys(styles).forEach(prop=>{ span.style[prop] = styles[prop]; });
  try{ range.surroundContents(span); }
  catch(e){ const content = range.extractContents(); span.appendChild(content); range.insertNode(span); }
}

/* ينظّف الـ HTML القادم من المحرر قبل حفظه: يسمح فقط بوسوم آمنة (نص، صور،
   جداول، قوائم) ويحذف أي وسوم/خصائص أخرى (سكربتات، معالجات أحداث، روابط غريبة) */
const RTE_ALLOWED_STYLE_PROPS = new Set(['color', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-decoration']);
function sanitizeSummaryHtml(html){
  const ALLOWED = new Set(['P','DIV','BR','B','STRONG','I','EM','U','UL','OL','LI','IMG','TABLE','THEAD','TBODY','TR','TD','TH','SPAN','H3','H4','HR']);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const clean = (node)=>{
    Array.from(node.childNodes).forEach(child=>{
      if(child.nodeType === 1){
        if(!ALLOWED.has(child.tagName)){
          while(child.firstChild) node.insertBefore(child.firstChild, child);
          node.removeChild(child);
          return;
        }
        Array.from(child.attributes).forEach(attr=>{
          const name = attr.name.toLowerCase();
          if(name === 'src' && child.tagName === 'IMG'){
            if(!(/^data:image\//i.test(attr.value) || attr.value.startsWith(QIMG_URL_PREFIX))) child.removeAttribute(attr.name);
          } else if(name === 'style'){
            /* يُبقي فقط على خصائص التنسيق الآمنة (لون/نوع خط/حجم خط...) ويحذف أي قيمة
               تحتوي على url(/expression(/javascript: لمنع أي محاولة حقن عبر الأنماط */
            const kept = [];
            child.style.cssText.split(';').forEach(decl=>{
              const idx = decl.indexOf(':');
              if(idx === -1) return;
              const prop = decl.slice(0, idx).trim().toLowerCase();
              const val = decl.slice(idx+1).trim();
              if(RTE_ALLOWED_STYLE_PROPS.has(prop) && val && !/url\(|expression\(|javascript:/i.test(val)){
                kept.push(`${prop}: ${val}`);
              }
            });
            if(kept.length) child.setAttribute('style', kept.join('; '));
            else child.removeAttribute('style');
          } else {
            child.removeAttribute(attr.name);
          }
        });
        clean(child);
      } else if(child.nodeType !== 3){
        node.removeChild(child);
      }
    });
  };
  clean(doc.body);
  return doc.body.innerHTML.trim();
}

/* يصغّر صورة الملف المرفوع إلى صورة مربعة تقريبًا (JPEG) ويرجعها كـ Blob (لا كنص base64)
   تمهيدًا لرفعها إلى Supabase Storage بدل تخزينها داخل صف الطالب/بيانات الجلسة. */
function resizeImageFile(file, maxSize=400){
  return new Promise((resolve, reject)=>{
    const reader = new FileReader();
    reader.onerror = ()=> reject(new Error('read failed'));
    reader.onload = ()=>{
      const img = new Image();
      img.onerror = ()=> reject(new Error('image load failed'));
      img.onload = ()=>{
        let { width, height } = img;
        if(width > height){ if(width > maxSize){ height = Math.round(height * maxSize/width); width = maxSize; } }
        else { if(height > maxSize){ width = Math.round(width * maxSize/height); height = maxSize; } }
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        canvas.toBlob(blob=> blob ? resolve(blob) : reject(new Error('encode failed')), 'image/jpeg', 0.82);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* يرفع صورة الطالب المصغّرة إلى Supabase Storage (bucket: avatars) تحت مسار فريد
   لكل طالب، ويرجّع رابط الصورة العام (URL قصير) بدل نص base64 ضخم.

   نفّذ هذا مرة واحدة في Supabase SQL Editor لإنشاء الـ bucket وصلاحياته
   (أو أنشئ الـ bucket من لوحة Storage مباشرة واختر public، ثم نفّذ السياسات فقط):

   insert into storage.buckets (id, name, public)
   values ('avatars', 'avatars', true)
   on conflict (id) do nothing;

   -- أي طالب مسجّل دخول يقدر يرفع/يحدّث صورة باسم ملف يبدأ برقم هاتفه فقط
   create policy "student upload own avatar" on storage.objects
     for insert to authenticated
     with check (bucket_id = 'avatars' and name = (auth.jwt()->'user_metadata'->>'phone') || '.jpg');
   create policy "student update own avatar" on storage.objects
     for update to authenticated
     using (bucket_id = 'avatars' and name = (auth.jwt()->'user_metadata'->>'phone') || '.jpg');
   -- القراءة عامة لأن الـ bucket public أصلاً (تُعرض الصور بروابط مباشرة)
   create policy "public read avatars" on storage.objects
     for select using (bucket_id = 'avatars');

   ---------------------------------------------------------------------------
   bucket ثانٍ منفصل (assets) للأصول الثابتة العامة (شعار المنصة، شعارات
   الجامعات...) التي يرفعها الأدمن يدويًا من لوحة تحكم Supabase فقط، بدل
   تضمينها base64 داخل ملف الكود مباشرة. لا حاجة لسياسات insert/update هنا
   لأن الطلاب لا يرفعون عليه شيئًا؛ فقط سياسة قراءة عامة:

   insert into storage.buckets (id, name, public)
   values ('assets', 'assets', true)
   on conflict (id) do nothing;

   create policy "public read assets" on storage.objects
     for select using (bucket_id = 'assets');
*/
async function uploadAvatarBlob(blob, phone){
  if(!supabaseClient) throw new Error('no supabase client');
  const path = `${phone}.jpg`;
  const { error } = await supabaseClient.storage.from('avatars').upload(path, blob, {
    contentType: 'image/jpeg', upsert: true, cacheControl: '3600'
  });
  if(error) throw error;
  const { data } = supabaseClient.storage.from('avatars').getPublicUrl(path);
  // كسر الكاش عند كل تحديث حتى تظهر الصورة الجديدة فورًا بدل نسخة مخزّنة قديمة بالمتصفح
  return `${data.publicUrl}?v=${Date.now()}`;
}

/* يحفظ رابط الصورة الشخصية (أو يزيلها إن كانت avatarUrl تساوي null) في بيانات حساب
   الطالب على Supabase Auth (metadata) وفي سجله ضمن جدول الطلاب المحلي.
   الرابط نص قصير (URL) وليس محتوى الصورة نفسه، فلا يُثقل حجم بيانات الطالب. */
async function saveAvatar(avatarUrl){
  const msgBox = document.getElementById('settingsMsg');
  if(!supabaseClient){ if(msgBox) msgBox.innerHTML = `<div class="form-msg error">إعدادات الاتصال بقاعدة البيانات غير مكتملة.</div>`; return; }
  const { error } = await supabaseClient.auth.updateUser({ data: { avatar: avatarUrl } });
  if(error){ if(msgBox) msgBox.innerHTML = `<div class="form-msg error">تعذّر حفظ الصورة، حاول بصورة أصغر.</div>`; return; }
  state.session.avatar = avatarUrl || null;
  try{
    const { error: stErr } = await supabaseClient.from('students').update({ avatar: avatarUrl || null }).eq('phone', state.session.phone);
    if(stErr) console.error('students avatar update failed', stErr);
  }catch(e){ console.error(e); }
  render();
}

/* يفتح نافذة إعادة تعيين كلمة مرور الطالب الحالي عبر Supabase Auth */
function modalResetPassword(){
  openModal(`
    <h3>${ICONS.lock} إعادة تعيين كلمة المرور</h3>
    <p style="color:var(--muted); font-size:14.5px;">أدخل كلمة المرور الجديدة لحسابك.</p>
    <form id="resetPasswordForm">
      <div class="field"><label>كلمة المرور الجديدة</label><input type="password" name="newPassword" placeholder="••••••••" required></div>
      <div class="field"><label>تأكيد كلمة المرور</label><input type="password" name="confirmPassword" placeholder="••••••••" required></div>
      <div id="resetPasswordMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ كلمة المرور</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('resetPasswordForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const msgBox = document.getElementById('resetPasswordMsg');
    const newPassword = fd.get('newPassword');
    const confirmPassword = fd.get('confirmPassword');
    if(newPassword.length < 6){ msgBox.innerHTML = `<div class="form-msg error">كلمة المرور يجب أن تكون 6 أحرف على الأقل.</div>`; return; }
    if(newPassword !== confirmPassword){ msgBox.innerHTML = `<div class="form-msg error">كلمتا المرور غير متطابقتين.</div>`; return; }
    if(!supabaseClient){ msgBox.innerHTML = `<div class="form-msg error">إعدادات الاتصال بقاعدة البيانات غير مكتملة.</div>`; return; }
    const { error } = await supabaseClient.auth.updateUser({ password: newPassword });
    if(error){ msgBox.innerHTML = `<div class="form-msg error">تعذّر تحديث كلمة المرور، حاول مرة أخرى.</div>`; return; }
    closeModal();
    const settingsMsg = document.getElementById('settingsMsg');
    if(settingsMsg) settingsMsg.innerHTML = `<div class="form-msg success">تم تحديث كلمة المرور بنجاح.</div>`;
  });
}

/* يحذف حساب الطالب: يوسم الحساب كمحذوف في Supabase Auth (metadata) لمنع الدخول لاحقًا،
   يزيله من سجل الطلاب المحلي، ثم يسجّل خروجه ويعيده للصفحة الرئيسية. */
function confirmDeleteAccount(){
  confirmDelete('سيتم حذف حسابك نهائيًا ولن تتمكن من الدخول به مرة أخرى. هل أنت متأكد؟', async ()=>{
    if(supabaseClient){
      try{ await supabaseClient.from('students').delete().eq('phone', state.session.phone); }catch(e){ console.error(e); }
      await supabaseClient.auth.updateUser({ data: { accountDeleted: true } });
      await supabaseClient.auth.signOut();
    }
    state.session = null;
    state.lectureProgress = []; state.enrollments = []; state.summaries = []; state.savedQuestions = [];
    navigate('home');
  });
}

/* ملاحظة: render() ما عاد يصفّر مكان السكرول تلقائيًا في كل مرة.
   يصفّره فقط لما يكون هناك تنقّل فعلي بين صفحات مختلفة (تغيّر الـ route)،
   حتى لا يرجّع المستخدم لأعلى الصفحة بعد كل ضغطة داخل نفس الصفحة
   (مثل الإجابة على سؤال في بنك الأسئلة أو تعديل بيانات من نفس الصفحة). */
let lastRenderedRoute = null;
/* ================== إدارة العناوين ووصف الـ Meta برمجيًا ==================
   بديل React Helmet / @vueuse/head لمشروع بدون framework: بما إنه ما في
   Virtual DOM ولا مكتبة head-management، بنحدّث وسوم <head> يدويًا بأنفسنا
   بكل مرة يتغيّر فيها المسار (بدل ما تبقى العناوين ثابتة زي أي SPA بدائي). */

const SITE_NAME = 'MEDORA';
const DEFAULT_DESCRIPTION = 'منصة MEDORA لطلاب التمريض وطب الأسنان: دورات، محاضرات، ملخصات، وبنك أسئلة تفاعلي لكل الجامعات.';

/* يحدّث <title> ووسوم <meta> (description / robots / canonical / og / twitter)
   دفعة وحدة. أي وسم غير موجود بالـ head (مشروع قديم مثلًا) يتم تجاهله بأمان. */
function setPageMeta({ title, description, noindex } = {}){
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | منصة طلاب التمريض وطب الأسنان`;
  const desc = description || DEFAULT_DESCRIPTION;
  const url = window.location.origin + window.location.pathname;

  document.title = fullTitle;

  const setContent = (id, value) => { const el = document.getElementById(id); if(el) el.setAttribute('content', value); };
  setContent('metaDescription', desc);
  setContent('metaRobots', noindex ? 'noindex,nofollow' : 'index,follow');
  setContent('metaOgTitle', fullTitle);
  setContent('metaOgDescription', desc);
  setContent('metaOgUrl', url);
  setContent('metaTwitterTitle', fullTitle);
  setContent('metaTwitterDescription', desc);

  const canonical = document.getElementById('metaCanonical');
  if(canonical) canonical.setAttribute('href', url);
}

/* يبني العنوان والوصف المناسبين حسب المسار الحالي (وأحيانًا حسب فلاتر
   الصفحة نفسها، متل جامعة/تخصص محددين بصفحة الدورات أو بنك الأسئلة)،
   ثم يستدعي setPageMeta(). صفحات لوحة التحكم والحساب الشخصي تتعلّم
   noindex عشان ما تنفهرس بمحركات البحث. */
function updateSeoMeta(route){
  if(route === 'recall' || route.startsWith('recall/') || route === 'my-recall'){ setPageMeta({ title: route === 'my-recall' ? 'My contributions' : 'Recall a question', noindex: true }); return; }
  if(route === 'admin-recall'){ setPageMeta({ title: 'متذكر سؤال', noindex: true }); return; }
  if(route.startsWith('hy/')){ setPageMeta({ title: 'High Yield', noindex: true }); return; }
  if(route.startsWith('feedback/')){ setPageMeta({ title: 'Feedback', noindex: true }); return; }
  if(route.startsWith('folder/')){ setPageMeta({ title: (hubRun && ((hubRun.data && hubRun.data.title) || (hubRun.pub && hubRun.pub.title))) || 'مجلد المادة', noindex: true }); return; }
  if(route.startsWith('exam/')){
    setPageMeta({ title: (examRun && examRun.info && examRun.info.title) ? examRun.info.title : 'اختبار', noindex: true });
    return;
  }
  if(route.startsWith('course/')){
    const course = state.courses.find(c => c.id === route.slice(7));
    if(course){
      setPageMeta({
        title: `${course.title} - ${course.university}`,
        description: (course.description && course.description.trim())
          ? course.description.trim().slice(0, 155)
          : `دورة ${course.title} لطلاب ${course.major || 'التمريض'} في ${course.university} على منصة MEDORA: محاضرات، ملخصات، وبنك أسئلة.`,
      });
    } else {
      setPageMeta({ title: 'الكورس غير موجود', noindex: true });
    }
    return;
  }

  switch(route){
    case 'home':
      setPageMeta({ description: DEFAULT_DESCRIPTION });
      break;

    case 'courses': {
      const uni = state.courseFilter && state.courseFilter !== 'الكل' ? state.courseFilter : '';
      const major = state.majorFilter && state.majorFilter !== 'الكل' ? state.majorFilter : '';
      const title = (major || uni) ? `دورات ${[major, uni].filter(Boolean).join(' ')}` : 'الدورات';
      const description = (major || uni)
        ? `تصفح دورات ${[major, uni].filter(Boolean).join(' في ')} على منصة MEDORA: محاضرات، ملخصات، وبنك أسئلة تفاعلي.`
        : 'تصفح جميع دورات التمريض وطب الأسنان لكل الجامعات على منصة MEDORA.';
      setPageMeta({ title, description });
      break;
    }

    case 'bank': {
      const uni = quiz.university && quiz.university !== 'عام' ? quiz.university : '';
      const major = quiz.major || '';
      const title = (major && uni) ? `بنك أسئلة ${major} - ${uni}` : 'بنك الأسئلة';
      const description = (major && uni)
        ? `تدرّب على بنك أسئلة ${major} لجامعة ${uni} بشكل تفاعلي على منصة MEDORA.`
        : 'بنك أسئلة تفاعلي لطلاب التمريض وطب الأسنان على منصة MEDORA.';
      /* بنك الأسئلة محمي بتسجيل دخول، فما في داعي يتفهرس بمحركات البحث */
      setPageMeta({ title, description, noindex: true });
      break;
    }

    case 'library':
      setPageMeta({ title: 'مكتبة التمريض', description: 'مكتبة مرجعية تضم كتب ومراجع التمريض بصيغة PDF لدعم محاضراتك وتخصصك على منصة MEDORA.' });
      break;

    case 'store':
      setPageMeta({ title: 'MEDIX STORE', description: 'متجر MEDIX STORE لمنتجات ومستلزمات طلاب التمريض وطب الأسنان في الأردن.' });
      break;

    case 'about':
      setPageMeta({ title: 'من نحن', description: 'تعرّف على منصة MEDORA ورسالتها بخدمة طلاب التمريض وطب الأسنان.' });
      break;
    case 'contact':
      setPageMeta({ title: 'تواصل معنا', description: 'تواصل مع فريق MEDORA لأي استفسار أو دعم فني.' });
      break;
    case 'privacy':
      setPageMeta({ title: 'سياسة الخصوصية', description: 'سياسة الخصوصية الخاصة بمنصة MEDORA وكيفية التعامل مع بياناتك.' });
      break;
    case 'terms':
      setPageMeta({ title: 'الشروط والأحكام', description: 'الشروط والأحكام الخاصة باستخدام منصة MEDORA.' });
      break;

    /* صفحات شخصية/إدارية: تحتاج تسجيل دخول أو خاصة بمستخدم واحد، فلا داعي لفهرستها */
    case 'login':
      setPageMeta({ title: 'تسجيل الدخول', noindex: true });
      break;
    case 'admin-login':
      setPageMeta({ title: 'دخول الإدارة', noindex: true });
      break;
    case 'my-courses':
      setPageMeta({ title: isTeacherSession() ? 'موادي' : 'دوراتي', noindex: true });
      break;
    case 'my-summaries':
      setPageMeta({ title: 'ملخصاتي', noindex: true });
      break;
    case 'ai-summary':
      setPageMeta({ title: 'الملخص الذكي', noindex: true });
      break;
    case 'student-space':
      setPageMeta({ title: 'مساحة الطالب', noindex: true });
      break;
    case 'student-settings':
      setPageMeta({ title: 'إعدادات الحساب', noindex: true });
      break;
    case 'student-stats':
      setPageMeta({ title: 'إحصائياتي', noindex: true });
      break;
    case 'admin-analytics':
      setPageMeta({ title: 'إحصائيات الإدارة', noindex: true });
      break;
    case 'admin-coupons':
      setPageMeta({ title: 'كوبونات الإدارة', noindex: true });
      break;
    case 'admin-exams':
      setPageMeta({ title: 'الاختبارات', noindex: true });
      break;
    case 'admin-highyield':
      setPageMeta({ title: 'High Yield التفاعلي', noindex: true });
      break;
    case 'admin-hubs':
      setPageMeta({ title: 'مجلدات المواد', noindex: true });
      break;
    case 'admin-feedback':
      setPageMeta({ title: 'الفيدباك', noindex: true });
      break;
    case 'admin-squad':
      setPageMeta({ title: 'Squad Challenge', noindex: true });
      break;
    case 'feedback-wall':
      setPageMeta({ title: 'آراء الطلاب', description: 'تقييمات وآراء طلاب منصة MEDORA عن الشرح والمواد.' });
      break;

    default:
      setPageMeta({ description: DEFAULT_DESCRIPTION });
  }
}

/* =========================================================================
   متذكر سؤال (Recall) — مساهمات الطلاب بأسئلة الامتحان + نقاط
   - الطالب: /recall (من مساحته) أو /recall/<id> (رابط من المشرف): مقدمة ثم نموذج.
   - الطالب: /my-recall لمتابعة مساهماته ورصيد نقاطه.
   - المشرف: /admin-recall لإنشاء الروابط ومراجعة المساهمات (اعتماد + نقاط / رفض).
   - الجداول والصلاحيات: ملف recall.sql (شغّله مرة واحدة من Supabase SQL Editor).
   ========================================================================= */
const RC_BUCKET = 'recall', RC_MAX_IMG = 4, RC_INTRO_KEY = 'medora_rc_intro', RC_DRAFT_KEY = 'medora_rc_draft_';
const RC_STATUS = { pending:'قيد المراجعة', approved:'معتمد', rejected:'مرفوض' };
const RC_STATUS_EN = { pending:'Pending review', approved:'Approved', rejected:'Rejected' };
const RC_SEC_EN = { first:'First', mid:'Mid', final:'Final' };
const RC_EMPTY_FORM = { title:'', courseId:'', section:'', examAt:'', deadlineAt:'' };
let rcRun = null;
let rcMine = { loaded:false, loading:false, error:'', items:[], balance:0 };
let rcAdmin = { loaded:false, loading:false, error:'', sessions:[], items:[], status:'pending', courseId:'', busy:'', form:{ ...RC_EMPTY_FORM } };
let rcSigned = {}, rcSignedAt = 0;

/* ---------------- أدوات مساعدة ---------------- */
function rcLink(id){ return location.origin + '/recall/' + id; }
function rcIdFromRoute(route){ return route && route.startsWith('recall/') ? decodeURIComponent(route.slice(7).split('/')[0].split('?')[0]) : null; }
function rcCourseName(id, en){ const c = state.courses.find(x => x.id === id); return c ? c.title : (en ? '(deleted course)' : '(مادة محذوفة)'); }
function rcSecEn(s){ return RC_SEC_EN[s] || 'All'; }
function rcFmtEn(ms){ return new Date(ms).toLocaleString('en-GB', { dateStyle:'medium', timeStyle:'short' }); }
function rcAgoEn(ms){
  const s = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if(s < 60) return 'just now';
  const m = Math.round(s / 60); if(m < 60) return m + ' min ago';
  const h = Math.round(m / 60); if(h < 48) return h + ' h ago';
  return Math.round(h / 24) + ' days ago';
}
function rcSecLabel(s){ return SECTION_LABELS[s] || 'كل الأقسام'; }
function rcCourseOptions(showAll){
  const s = state.session;
  const mine = new Set(state.enrollments.filter(e => e.phone === s.phone).map(e => e.courseId));
  return state.courses
    .filter(c => showAll || mine.has(c.id) || ((!s.major || c.major === s.major) && (!s.university || c.university === s.university || c.university === 'عام')))
    .slice().sort((a, b) => String(a.title).localeCompare(String(b.title), 'ar'));
}
function rcAgo(ms){
  const s = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if(s < 60) return 'قبل لحظات';
  const m = Math.round(s / 60); if(m < 60) return 'قبل ' + m + ' دقيقة';
  const h = Math.round(m / 60); if(h < 48) return 'قبل ' + h + ' ساعة';
  return 'قبل ' + Math.round(h / 24) + ' يوم';
}
function rcAfterExam(createdAt, examAt){
  const d = createdAt - examAt;
  if(d < 0) return 'قبل موعد الامتحان';
  const m = Math.round(d / 60000);
  if(m < 60) return 'بعد ' + Math.max(1, m) + ' دقيقة من الامتحان';
  const h = Math.round(m / 60); if(h < 48) return 'بعد ' + h + ' ساعة من الامتحان';
  return 'بعد ' + Math.round(h / 24) + ' يوم من الامتحان';
}
function rcErrMsg(e, en){
  const c = e && e.code ? String(e.code) : '', m = String((e && e.message) || e || '');
  if(c === '42P01' || c === 'PGRST205' || c === 'PGRST202' || c === '42883' || /bucket not found/i.test(m))
    return en ? 'This feature isn’t available yet. Please contact the admin.' : 'الميزة غير مفعّلة بعد — شغّل ملف recall.sql من Supabase أولًا.';
  if(c === '42501' || /permission denied|row-level security|not authorized/i.test(m))
    return en ? 'Permission denied. Please contact the admin.' : 'ما في صلاحية — تأكد من تشغيل recall.sql كاملًا.';
  return en ? 'Something went wrong. Please try again.' : 'صار خطأ غير متوقع، جرّب مرة ثانية.';
}
function rcRowToItem(r){
  return { id:r.id, sessionId:r.session_id || null, courseId:r.course_id, section:r.section || '', phone:r.phone, name:r.student_name || '',
    text:r.body || '', options:r.options || '', myAnswer:r.my_answer || '', images:Array.isArray(r.images) ? r.images : [],
    source:r.source, status:r.status, points:Number(r.points || 0), reason:r.reject_reason || '',
    createdAt:Number(r.created_at), reviewedAt:r.reviewed_at ? Number(r.reviewed_at) : null };
}
function rcRowToSession(r){
  return { id:r.id, title:r.title || '', courseId:r.course_id, section:r.section || '', examAt:r.exam_at ? Number(r.exam_at) : null,
    deadlineAt:r.deadline_at ? Number(r.deadline_at) : null, active:!!r.active, createdAt:Number(r.created_at) };
}
/* الصور خاصة (bucket غير عام): نحوّل المسارات لروابط موقّعة مؤقتة بعد كل رسم للصفحة */
async function rcFillImages(){
  const imgs = Array.from(document.querySelectorAll('img[data-rc-path]'));
  if(!imgs.length || !supabaseClient) return;
  if(Date.now() - rcSignedAt > 50 * 60 * 1000){ rcSigned = {}; rcSignedAt = Date.now(); }
  const need = [...new Set(imgs.map(i => i.dataset.rcPath).filter(p => !rcSigned[p]))];
  if(need.length){
    try{
      const { data } = await supabaseClient.storage.from(RC_BUCKET).createSignedUrls(need, 3600);
      (data || []).forEach(d => { if(d && d.signedUrl) rcSigned[d.path] = d.signedUrl; });
    }catch(e){ console.error('rcFillImages failed', e); }
  }
  imgs.forEach(i => { const u = rcSigned[i.dataset.rcPath]; if(u){ i.src = u; const a = i.closest('a'); if(a) a.href = u; } });
}
async function rcCopy(text, btn){
  try{ await navigator.clipboard.writeText(text); }
  catch(e){ const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try{ document.execCommand('copy'); }catch(_){} t.remove(); }
  if(btn){ const old = btn.textContent; btn.textContent = '✓ تم النسخ'; setTimeout(() => { btn.textContent = old; }, 1500); }
}
function rcImgsHtml(paths){
  return paths.length ? `<div class="rc-imgs">${paths.map(p => `<a target="_blank" rel="noopener" href="#"><img data-rc-path="${hubAttr(p)}" alt="Attached photo" loading="lazy"></a>`).join('')}</div>` : '';
}
function rcNotGate(msg){
  return `<section class="section"><div class="container"><div class="empty-state" dir="ltr" lang="en"><h3>${msg}</h3><p><a href="/login" style="color:var(--teal); font-weight:800;">Log in</a></p></div></div></section>`;
}

/* إظهار/إخفاء الميزة عن الطلاب (يتحكم فيه المشرف من /admin-recall) — الافتراضي: ظاهرة */
function isRecallEnabled(){ return !(state.recallSettings && state.recallSettings.enabled === false); }
function rcUnavailable(){
  return `<section class="section"><div class="container"><div class="empty-state" dir="ltr" lang="en"><h3>This feature isn’t available right now.</h3><a class="btn small" href="/student-space">← My space</a></div></div></section>`;
}

/* ---------------- الأنماط ---------------- */
function injectRecallStyles(){
  if(document.getElementById('rcStyles')) return;
  const st = document.createElement('style'); st.id = 'rcStyles';
  st.textContent = `
  .rc{ max-width:760px; margin:0 auto; text-align:left; }
  .rc *{ box-sizing:border-box; }
  /* ---- مقدمة ---- */
  .rc-hero{ position:relative; overflow:hidden; border-radius:26px; padding:38px 32px; color:#fff; display:grid; grid-template-columns:auto 1fr; gap:34px; align-items:center;
    background:linear-gradient(135deg, var(--teal,#1f7a8c), var(--navy,#0f4c5c)); box-shadow:0 16px 40px rgba(0,0,0,.18); }
  .rc-paper{ position:relative; width:158px; height:200px; background:#fff; border-radius:10px; padding:34px 20px 0; transform:rotate(-5deg); box-shadow:0 20px 32px rgba(0,0,0,.28); flex-shrink:0; }
  .rc-paper::before{ content:''; position:absolute; top:0; left:0; width:30px; height:30px; background:linear-gradient(225deg, transparent 50%, #cfe3e9 50%); border-radius:0 0 10px 0; }
  .rc-paper i{ display:block; height:7px; border-radius:4px; background:#cde0e6; margin-bottom:17px; transform-origin:left center; transform:scaleX(0); animation:rcLine .55s cubic-bezier(.2,.8,.2,1) forwards; }
  .rc-paper i:nth-child(1){ width:100%; animation-delay:.25s; } .rc-paper i:nth-child(2){ width:76%; animation-delay:.6s; }
  .rc-paper i:nth-child(3){ width:90%; animation-delay:.95s; } .rc-paper i:nth-child(4){ width:54%; animation-delay:1.3s; }
  .rc-paper b{ position:absolute; bottom:-14px; left:-18px; width:58px; height:58px; border-radius:50%; background:#f5b942; color:#5a3b00; font-size:21px; font-weight:900;
    display:flex; align-items:center; justify-content:center; box-shadow:0 10px 20px rgba(0,0,0,.28); transform:scale(0); animation:rcPop .5s cubic-bezier(.3,1.6,.5,1) 1.75s forwards; }
  .rc-hero h1{ color:#fff; font-size:30px; line-height:1.4; margin:0 0 8px; }
  .rc-hero p{ margin:0; opacity:.92; font-size:15px; line-height:1.9; }
  .rc-steps{ list-style:none; display:flex; margin:22px 0 26px; padding:0; counter-reset:rcs; }
  .rc-steps li{ flex:1; position:relative; padding-top:36px; font-size:13px; line-height:1.6; }
  .rc-steps li b{ display:block; font-size:14px; }
  .rc-steps li span{ opacity:.82; }
  .rc-steps li::before{ counter-increment:rcs; content:counter(rcs); position:absolute; top:0; left:0; width:26px; height:26px; border-radius:50%; background:#fff; color:var(--navy,#0f4c5c); font-weight:900; font-size:13px; display:flex; align-items:center; justify-content:center; }
  .rc-steps li:not(:last-child)::after{ content:''; position:absolute; top:12px; left:34px; right:6px; height:2px; background:rgba(255,255,255,.35); }
  .rc-go{ background:#fff; color:var(--navy,#0f4c5c); font:inherit; font-weight:800; font-size:15px; border:0; border-radius:99px; padding:13px 32px; cursor:pointer; opacity:0; animation:rcFade .5s ease 1.9s forwards; }
  .rc-go:focus-visible{ outline:3px solid #f5b942; outline-offset:3px; }
  @keyframes rcLine{ to{ transform:scaleX(1); } }
  @keyframes rcPop{ to{ transform:scale(1) rotate(8deg); } }
  @keyframes rcFade{ to{ opacity:1; } }
  /* ---- النموذج ---- */
  .rc-top{ display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:14px; }
  .rc-top h2{ margin:0; font-size:20px; }
  .rc-card{ background:var(--card,#fff); border:1px solid var(--border,#d3e6eb); border-radius:20px; padding:22px 22px 24px; box-shadow:0 8px 24px rgba(0,0,0,.06); }
  .rc-lab{ display:block; font-weight:800; font-size:13.5px; margin:20px 0 8px; color:var(--text); }
  .rc-lab:first-child{ margin-top:0; }
  .rc-lab small{ font-weight:600; color:var(--muted); }
  .rc-in{ width:100%; padding:12px 14px; border-radius:12px; border:1.5px solid var(--border,#d3e6eb); background:var(--card,#fff); color:var(--text); font:inherit; font-size:14.5px; }
  .rc-in:focus{ outline:2px solid var(--teal,#1f7a8c); outline-offset:1px; border-color:var(--teal,#1f7a8c); }
  textarea.rc-in{ min-height:140px; resize:vertical; line-height:1.9; }
  .rc-cnt{ text-align:right; font-size:12px; color:var(--muted); margin-top:4px; }
  .rc-lock{ padding:12px 14px; border-radius:12px; background:rgba(31,122,140,.10); color:var(--text); font-size:14.5px; }
  .rc-linkbtn{ display:block; margin-top:8px; padding:0; border:0; background:none; font:inherit; font-size:12.5px; font-weight:800; color:var(--teal,#1f7a8c); cursor:pointer; text-decoration:underline; }
  .rc-chips{ display:flex; gap:8px; flex-wrap:wrap; }
  .rc-chip{ padding:9px 20px; border-radius:99px; border:1.5px solid var(--border,#d3e6eb); background:var(--card,#fff); color:var(--text); font:inherit; font-weight:800; font-size:13.5px; cursor:pointer; }
  .rc-chip.on{ background:var(--teal,#1f7a8c); border-color:var(--teal,#1f7a8c); color:#fff; }
  .rc-chip:disabled{ opacity:.4; cursor:not-allowed; }
  .rc-add{ display:inline-flex; align-items:center; gap:8px; padding:10px 16px; border-radius:12px; border:1.5px dashed var(--teal,#1f7a8c); color:var(--teal,#1f7a8c); font-weight:800; font-size:13.5px; cursor:pointer; }
  .rc-add:focus-within{ outline:2px solid var(--teal,#1f7a8c); outline-offset:2px; }
  .rc-thumbs{ display:flex; gap:10px; flex-wrap:wrap; margin-top:12px; }
  .rc-th{ position:relative; width:88px; height:88px; border-radius:12px; overflow:hidden; border:1px solid var(--border,#d3e6eb); }
  .rc-th img{ width:100%; height:100%; object-fit:cover; display:block; }
  .rc-th button{ position:absolute; top:4px; right:4px; width:24px; height:24px; border-radius:50%; border:0; background:rgba(0,0,0,.68); color:#fff; cursor:pointer; line-height:1; font-size:13px; }
  .rc-more{ margin-top:20px; border:1px solid var(--border,#d3e6eb); border-radius:12px; padding:0 14px 14px; }
  .rc-more summary{ cursor:pointer; padding:13px 0 0; font-weight:800; font-size:13.5px; color:var(--text); }
  .rc-msg{ min-height:20px; margin-top:14px; font-size:13.5px; font-weight:700; color:#c0392b; }
  .rc-send{ width:100%; margin-top:8px; padding:14px; font-size:15.5px; }
  .rc-done{ text-align:center; padding:34px 22px 28px; }
  .rc-done svg{ width:76px; height:76px; }
  .rc-done circle, .rc-done path{ stroke-dasharray:160; stroke-dashoffset:160; animation:rcDraw .7s ease forwards; }
  .rc-done path{ animation-delay:.35s; }
  @keyframes rcDraw{ to{ stroke-dashoffset:0; } }
  .rc-done h2{ margin:14px 0 6px; font-size:22px; }
  .rc-done p{ color:var(--muted); line-height:1.9; margin:0 0 18px; }
  .rc-done .rc-row{ display:flex; gap:10px; justify-content:center; flex-wrap:wrap; }
  /* ---- مساحة الطالب ---- */
  .rc-entry{ display:flex; align-items:center; gap:16px; flex-wrap:wrap; margin:0 0 18px; padding:20px 22px; border-radius:20px; background:var(--card,#fff); border:1.5px solid var(--teal,#1f7a8c); }
  .rc-entry-ic{ font-size:38px; line-height:1; flex-shrink:0; }
  .rc-entry-tx{ flex:1; min-width:200px; }
  .rc-entry-tx b{ font-size:18px; color:var(--text); }
  .rc-entry-tx p{ margin:5px 0 0; font-size:13.5px; line-height:1.8; color:var(--muted); }
  .rc-entry-ac{ display:flex; flex-direction:column; align-items:stretch; gap:8px; flex-shrink:0; text-align:center; }
  .rc-entry-btn{ background:var(--teal,#1f7a8c); color:#fff; font-weight:800; font-size:14px; padding:10px 22px; border-radius:99px; text-decoration:none; }
  .rc-entry-link{ font-size:12.5px; font-weight:800; color:var(--teal,#1f7a8c); text-decoration:none; }
  /* ---- مساهماتي ---- */
  .rc-bal{ display:flex; align-items:center; gap:18px; padding:22px 24px; border-radius:20px; color:#fff; margin-bottom:16px; background:linear-gradient(135deg, var(--teal,#1f7a8c), var(--navy,#0f4c5c)); }
  .rc-bal b{ font-size:46px; line-height:1; }
  .rc-bal span{ opacity:.9; font-size:14px; line-height:1.7; }
  .rc-item{ background:var(--card,#fff); border:1px solid var(--border,#d3e6eb); border-radius:16px; padding:16px 18px; margin-bottom:12px; }
  .rc-item-h{ display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:8px; }
  .rc-item-h b{ font-size:14.5px; }
  .rc-meta{ font-size:12.5px; color:var(--muted); line-height:1.8; }
  .rc-txt{ white-space:pre-wrap; line-height:1.9; font-size:14.5px; margin:8px 0; word-break:break-word; }
  .rc-st{ display:inline-block; padding:3px 12px; border-radius:99px; font-size:12px; font-weight:800; white-space:nowrap; }
  .rc-st.pending{ background:#fff1cf; color:#8a5a00; } .rc-st.approved{ background:#dcf5e6; color:#15703a; } .rc-st.rejected{ background:#fde3e3; color:#a12626; }
  body.dark .rc-st.pending{ background:rgba(245,185,66,.18); color:#f5c76a; } body.dark .rc-st.approved{ background:rgba(60,190,120,.18); color:#7ee0a8; } body.dark .rc-st.rejected{ background:rgba(230,90,90,.18); color:#f19a9a; }
  .rc-imgs{ display:flex; gap:8px; flex-wrap:wrap; margin:8px 0; }
  .rc-imgs a{ display:block; width:92px; height:92px; border-radius:10px; overflow:hidden; border:1px solid var(--border,#d3e6eb); background:rgba(127,127,127,.1); }
  .rc-imgs img{ width:100%; height:100%; object-fit:cover; display:block; }
  .rc-why{ margin-top:8px; padding:9px 12px; border-radius:10px; background:rgba(192,57,43,.08); font-size:13px; line-height:1.8; }
  /* ---- المشرف ---- */
  .rca-sess{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:12px 0; border-top:1px solid var(--border,#d3e6eb); }
  .rca-sess:first-of-type{ border-top:0; }
  .rca-sess .info{ flex:1 1 220px; min-width:0; } .rca-sess .info b{ display:block; font-size:14.5px; } .rca-sess .info small{ color:var(--muted); line-height:1.8; }
  .rca-sess input{ flex:1 1 200px; min-width:0; direction:ltr; font-size:12.5px; }
  .rca-grid{ display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:12px; }
  .rca-time{ font-size:13px; font-weight:700; margin:2px 0 6px; }
  .rca-time span{ color:var(--muted); font-weight:600; }
  .rca-time b{ color:var(--teal,#1f7a8c); }
  .rca-act{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-top:12px; padding-top:12px; border-top:1px dashed var(--border,#d3e6eb); }
  .rca-act label{ font-size:13px; font-weight:800; display:flex; align-items:center; gap:6px; }
  .rca-act input[type=number]{ width:64px; padding:8px; border-radius:10px; border:1.5px solid var(--border,#d3e6eb); background:var(--card,#fff); color:var(--text); font:inherit; text-align:center; }
  .rca-act input[type=text]{ flex:1 1 150px; min-width:0; padding:8px 12px; border-radius:10px; border:1.5px solid var(--border,#d3e6eb); background:var(--card,#fff); color:var(--text); font:inherit; font-size:13px; }
  @media (max-width:620px){
    .rc-hero{ grid-template-columns:1fr; justify-items:center; text-align:center; padding:30px 20px; gap:26px; }
    .rc-paper{ width:128px; height:164px; padding:28px 16px 0; } .rc-hero h1{ font-size:24px; }
    .rc-steps{ text-align:left; width:100%; } .rc-steps li{ font-size:12px; }
    .rc-entry-ac{ flex-direction:row; align-items:center; width:100%; justify-content:space-between; }
  }
  @media (prefers-reduced-motion:reduce){
    .rc-paper i{ animation:none; transform:none; } .rc-paper b{ animation:none; transform:rotate(8deg); } .rc-go{ animation:none; opacity:1; }
    .rc-done circle, .rc-done path{ animation:none; stroke-dashoffset:0; }
  }`;
  document.head.appendChild(st);
}
injectRecallStyles();

/* ============================ الطالب: النموذج ============================ */
function rcEnsureRun(id){
  const key = id || null;
  if(!rcRun || rcRun.id !== key){
    if(rcRun) rcRun.files.forEach(f => { try{ URL.revokeObjectURL(f.url); }catch(e){} });
    let seen = false; try{ seen = sessionStorage.getItem(RC_INTRO_KEY) === '1'; }catch(e){}
    let d = {}; try{ d = JSON.parse(localStorage.getItem(RC_DRAFT_KEY + state.session.phone) || '{}') || {}; }catch(e){}
    rcRun = { id:key, session:null, loading:false, error:'', stage: seen ? 'form' : 'intro',
      courseId:d.courseId || '', section:d.section || '', text:d.text || '', options:d.options || '', myAnswer:d.myAnswer || '',
      files:[], sending:false, msg:'', showAll:false };
  }
  return rcRun;
}
function rcSaveDraft(){
  const r = rcRun; if(!r || !state.session) return;
  try{ localStorage.setItem(RC_DRAFT_KEY + state.session.phone, JSON.stringify({ courseId:r.courseId, section:r.section, text:r.text, options:r.options, myAnswer:r.myAnswer })); }catch(e){}
}
async function rcLoadSession(id){
  const r = rcRun; if(!r || r.id !== id || r.loading || r.session || r.error || !supabaseClient) return;
  r.loading = true;
  try{
    const { data, error } = await supabaseClient.from('recall_sessions').select('*').eq('id', id).maybeSingle();
    if(error) throw error;
    if(!data) r.error = 'This link is invalid or has been deleted.';
    else if(!data.active) r.error = 'This link is currently paused.';
    else if(data.deadline_at && Date.now() > Number(data.deadline_at)) r.error = 'Submissions for this link have closed.';
    else { r.session = data; r.courseId = data.course_id; if(data.section) r.section = data.section; }
  }catch(e){ console.error('rcLoadSession failed', e); r.error = rcErrMsg(e, true); }
  r.loading = false;
  if(rcRun === r && currentRoute().startsWith('recall/')) render();
}

function rcIntroHtml(){
  return `
  <div class="rc-hero" id="rcIntro">
    <div class="rc-paper" aria-hidden="true"><i></i><i></i><i></i><i></i><b>+1</b></div>
    <div>
      <h1>Remember a question from the exam?</h1>
      <p>Share what you remember. Every question we approve adds a point to your account.</p>
      <ol class="rc-steps">
        <li><b>Write or snap</b><span>Any question you remember</span></li>
        <li><b>We review it</b><span>We verify it and add it</span></li>
        <li><b>Earn a point</b><span>It lands in your account</span></li>
      </ol>
      <button class="rc-go" id="rcStart" type="button">Let’s start</button>
    </div>
  </div>`;
}
function rcFormHtml(r){
  const courses = rcCourseOptions(r.showAll), locked = !!r.session;
  if(!locked && r.courseId && !courses.some(c => c.id === r.courseId)) r.courseId = '';
  const courseCtl = locked
    ? `<div class="rc-lock"><b class="i18n-skip">${escapeHtml(rcCourseName(r.courseId, true))}</b></div>`
    : (courses.length
      ? `<select class="rc-in" id="rcCourse"><option value="">Choose a course…</option>${courses.map(c => `<option value="${hubAttr(c.id)}"${c.id === r.courseId ? ' selected' : ''}>${escapeHtml(c.title)}${c.university && c.university !== 'عام' ? ' — ' + escapeHtml(c.university) : ''}</option>`).join('')}</select>`
      : `<div class="rc-lock">We couldn’t find courses for your major and university. Tap “Show all courses” below.</div>`)
      + `<button type="button" class="rc-linkbtn" id="rcAll">${r.showAll ? 'Show only my major and university' : 'Can’t find your course? Show all courses'}</button>`;
  const secLocked = locked && r.session.section;
  const chips = SECTIONS.map(s => `<button type="button" class="rc-chip${r.section === s ? ' on' : ''}" data-rc-sec="${s}"${secLocked && r.session.section !== s ? ' disabled' : ''}>${RC_SEC_EN[s]}</button>`).join('');
  return `
  <div class="rc-top"><h2>📝 Add an exam question</h2><a class="btn small" href="/student-space">← My space</a></div>
  <form class="rc-card" id="rcForm" novalidate autocomplete="off">
    <label class="rc-lab">Course${!locked && !r.showAll ? ' <small>(your major and university)</small>' : ''}</label>${courseCtl}
    <label class="rc-lab">Exam <small>(First / Mid / Final)</small></label>
    <div class="rc-chips" role="group" aria-label="Exam">${chips}</div>
    <label class="rc-lab" for="rcText">Question <small>(write what you remember, even if it’s incomplete)</small></label>
    <textarea class="rc-in" id="rcText" maxlength="1500" placeholder="e.g. A question about the first action when a patient stops breathing…">${escapeHtml(r.text)}</textarea>
    <div class="rc-cnt"><span id="rcCnt">${r.text.length}</span>/1500</div>
    <label class="rc-lab">Photos <small>(optional, up to ${RC_MAX_IMG})</small></label>
    <label class="rc-add"><input type="file" id="rcFile" accept="image/*" multiple hidden>📷 Attach photos</label>
    ${r.files.length ? `<div class="rc-thumbs">${r.files.map((f, i) => `<div class="rc-th"><img src="${f.url}" alt="Photo ${i + 1}"><button type="button" data-rc-rm="${i}" aria-label="Remove photo">✕</button></div>`).join('')}</div>` : ''}
    <details class="rc-more" data-keep-open="rcMore"${r.options || r.myAnswer ? ' open' : ''}>
      <summary>Options and your expected answer (optional)</summary>
      <label class="rc-lab" for="rcOptions">Options you remember</label>
      <textarea class="rc-in" id="rcOptions" maxlength="1500" style="min-height:90px;" placeholder="A) …&#10;B) …">${escapeHtml(r.options)}</textarea>
      <label class="rc-lab" for="rcAnswer">Your expected answer</label>
      <input class="rc-in" id="rcAnswer" maxlength="500" value="${hubAttr(r.myAnswer)}">
    </details>
    <div class="rc-msg" id="rcMsg" role="alert">${escapeHtml(r.msg)}</div>
    <button class="btn teal solid rc-send" id="rcSend" type="submit">Submit contribution</button>
  </form>`;
}
function rcDoneHtml(){
  return `
  <div class="rc-card rc-done">
    <svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="none" stroke="#1f7a8c" stroke-width="3"/><path d="M14 27l8 8 16-17" fill="none" stroke="#1f7a8c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <h2>Thanks, we got your contribution 🙏</h2>
    <p>We’ll review it. If it’s approved, the point lands in your account and you’ll get a notification.</p>
    <div class="rc-row"><button class="btn teal solid" id="rcAgain" type="button">➕ Add another question</button><a class="btn" href="/my-recall">My contributions and points</a></div>
  </div>`;
}
function pageRecall(id){
  if(!state.session || state.session.type !== 'student') return rcNotGate('Please log in as a student first');
  if(!isRecallEnabled()) return rcUnavailable();
  const r = rcEnsureRun(id);
  const wrap = inner => `<section class="section"><div class="container"><div class="rc" dir="ltr" lang="en">${inner}</div></div></section>`;
  if(r.error) return wrap(`<div class="empty-state"><h3>${escapeHtml(r.error)}</h3><a class="btn small" href="/student-space">← My space</a></div>`);
  if(id && !r.session) return wrap(`<div style="text-align:center; padding:60px 0;"><span class="loading-dot"></span> Loading…</div>`);
  return wrap(r.stage === 'intro' ? rcIntroHtml() : r.stage === 'done' ? rcDoneHtml() : rcFormHtml(r));
}
function bindRecallEvents(id){
  if(!state.session){ setAfterLoginRoute(id ? 'recall/' + id : 'recall'); return; }
  if(state.session.type !== 'student' || !rcRun) return;
  const r = rcRun, $ = x => document.getElementById(x);
  if(id) rcLoadSession(id);
  const start = $('rcStart');
  if(start) start.addEventListener('click', () => { try{ sessionStorage.setItem(RC_INTRO_KEY, '1'); }catch(e){} r.stage = 'form'; render(); });
  const again = $('rcAgain');
  if(again) again.addEventListener('click', () => { r.stage = 'form'; r.msg = ''; render(); });
  const form = $('rcForm'); if(!form) return;
  const all = $('rcAll');
  if(all) all.addEventListener('click', () => { r.showAll = !r.showAll; render(); });
  const course = $('rcCourse');
  if(course) course.addEventListener('change', e => { r.courseId = e.target.value; rcSaveDraft(); });
  document.querySelectorAll('[data-rc-sec]').forEach(b => b.addEventListener('click', () => { r.section = r.section === b.dataset.rcSec ? '' : b.dataset.rcSec; rcSaveDraft(); render(); }));
  $('rcText').addEventListener('input', e => { r.text = e.target.value; $('rcCnt').textContent = r.text.length; rcSaveDraft(); });
  $('rcOptions').addEventListener('input', e => { r.options = e.target.value; rcSaveDraft(); });
  $('rcAnswer').addEventListener('input', e => { r.myAnswer = e.target.value; rcSaveDraft(); });
  $('rcFile').addEventListener('change', async e => {
    const list = Array.from(e.target.files || []); e.target.value = ''; r.msg = '';
    for(const f of list){
      if(r.files.length >= RC_MAX_IMG){ r.msg = 'Maximum ' + RC_MAX_IMG + ' photos.'; break; }
      if(!/^image\//.test(f.type)) continue;
      try{ const blob = await resizeImageToBlob(f, 1400); r.files.push({ blob, url: URL.createObjectURL(blob) }); }
      catch(err){ r.msg = 'Couldn’t read one of the photos.'; }
    }
    render();
  });
  document.querySelectorAll('[data-rc-rm]').forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.rcRm), f = r.files[i]; if(f) URL.revokeObjectURL(f.url); r.files.splice(i, 1); r.msg = ''; render();
  }));
  form.addEventListener('submit', e => { e.preventDefault(); rcSubmit(); });
}
async function rcSubmit(){
  const r = rcRun; if(!r || r.sending) return;
  const say = m => { r.msg = m; const el = document.getElementById('rcMsg'); if(el) el.textContent = m; };
  if(!r.courseId){ say('Choose a course.'); return; }
  if(!r.section){ say('Choose the exam (First / Mid / Final).'); return; }
  if(!r.text.trim() && !r.files.length){ say('Write the question or attach a photo.'); return; }
  say(''); r.sending = true;
  const btn = document.getElementById('rcSend'); if(btn){ btn.disabled = true; btn.textContent = 'Sending…'; }
  try{
    const paths = [];
    for(const f of r.files){
      const path = `${state.session.phone}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.jpg`;
      const { error } = await supabaseClient.storage.from(RC_BUCKET).upload(path, f.blob, { contentType:'image/jpeg', upsert:false });
      if(error) throw error;
      paths.push(path);
    }
    const { data, error } = await supabaseClient.rpc('submit_recall', {
      p_session_id: r.id || '', p_course_id: r.courseId, p_section: r.section, p_body: r.text.trim(),
      p_options: r.options.trim(), p_my_answer: r.myAnswer.trim(), p_images: paths, p_source: r.id ? 'link' : 'space' });
    if(error) throw error;
    if(!data || !data.ok) throw { userMsg: (data && data.msg) || 'Couldn’t send. Please try again.' };
    r.files.forEach(f => { try{ URL.revokeObjectURL(f.url); }catch(e){} });
    r.files = []; r.text = ''; r.options = ''; r.myAnswer = ''; r.msg = ''; rcSaveDraft();
    rcMine.loaded = false; r.sending = false; r.stage = 'done'; render();
  }catch(e){
    console.error('rcSubmit failed', e);
    r.sending = false; say(e.userMsg || rcErrMsg(e, true));
    if(btn){ btn.disabled = false; btn.textContent = 'Submit contribution'; }
  }
}

/* ============================ الطالب: مساهماتي ============================ */
async function rcLoadMine(force){
  if(rcMine.loading || (rcMine.loaded && !force) || !supabaseClient) return;
  rcMine.loading = true; rcMine.error = '';
  try{
    const [a, b] = await Promise.all([
      supabaseClient.from('recall_submissions').select('*').order('created_at', { ascending:false }).range(0, 99),
      supabaseClient.from('points_ledger').select('delta').range(0, 4999),
    ]);
    if(a.error) throw a.error; if(b.error) throw b.error;
    rcMine.items = (a.data || []).map(rcRowToItem);
    rcMine.balance = (b.data || []).reduce((s, x) => s + Number(x.delta || 0), 0);
    rcMine.loaded = true;
  }catch(e){ console.error('rcLoadMine failed', e); rcMine.error = rcErrMsg(e, true); }
  rcMine.loading = false;
  if(currentRoute() === 'my-recall') render();
}
function pageMyRecall(){
  if(!state.session || state.session.type !== 'student') return rcNotGate('Please log in as a student first');
  if(!isRecallEnabled()) return rcUnavailable();
  const wrap = inner => `<section class="section"><div class="container"><div class="rc" dir="ltr" lang="en">${inner}</div></div></section>`;
  const head = `<div class="rc-top"><h2>📝 My contributions</h2><div style="display:flex; gap:8px; flex-wrap:wrap;"><a class="btn small teal solid" href="/recall">➕ Add a question</a><a class="btn small" href="/student-space">← My space</a></div></div>`;
  if(rcMine.error) return wrap(`${head}<div class="empty-state"><p>${escapeHtml(rcMine.error)}</p><button class="btn small" id="rcMineRetry">🔄 Retry</button></div>`);
  if(!rcMine.loaded) return wrap(`${head}<div style="text-align:center; padding:50px 0;"><span class="loading-dot"></span> Loading…</div>`);
  const items = rcMine.items;
  return wrap(`${head}
    <div class="rc-bal"><b>${rcMine.balance}</b><span>${rcMine.balance === 1 ? 'point' : 'points'} in your balance<br>${items.filter(i => i.status === 'approved').length} approved out of ${items.length}</span></div>
    ${items.length ? items.map(it => `
    <div class="rc-item">
      <div class="rc-item-h"><b class="i18n-skip">${escapeHtml(rcCourseName(it.courseId, true))} — ${rcSecEn(it.section)}</b><span class="rc-st ${it.status}">${RC_STATUS_EN[it.status] || it.status}${it.status === 'approved' && it.points ? ' · +' + it.points : ''}</span></div>
      <div class="rc-meta">${rcFmtEn(it.createdAt)} (${rcAgoEn(it.createdAt)})</div>
      ${it.text ? `<div class="rc-txt i18n-skip">${escapeHtml(it.text)}</div>` : ''}
      ${rcImgsHtml(it.images)}
      ${it.status === 'rejected' && it.reason ? `<div class="rc-why i18n-skip">Reason: ${escapeHtml(it.reason)}</div>` : ''}
    </div>`).join('') : `<div class="empty-state" style="padding:30px;"><p>You haven’t sent any contributions yet. Your first question starts your balance 🎯</p></div>`}`);
}
function bindMyRecallEvents(){
  if(!state.session || state.session.type !== 'student' || !isRecallEnabled()) return;
  const retry = document.getElementById('rcMineRetry');
  if(retry) retry.addEventListener('click', () => { rcMine.error = ''; rcLoadMine(true); });
  if(!rcMine.loaded && !rcMine.error) rcLoadMine(); else rcFillImages();
}

/* ============================ المشرف ============================ */
async function rcLoadAdmin(force){
  if(rcAdmin.loading || (rcAdmin.loaded && !force) || !supabaseClient) return;
  rcAdmin.loading = true; rcAdmin.error = '';
  try{
    const [s, a] = await Promise.all([
      supabaseClient.from('recall_sessions').select('*').order('created_at', { ascending:false }),
      supabaseClient.from('recall_submissions').select('*').order('created_at', { ascending:false }).range(0, 999),
    ]);
    if(s.error) throw s.error; if(a.error) throw a.error;
    rcAdmin.sessions = (s.data || []).map(rcRowToSession);
    rcAdmin.items = (a.data || []).map(rcRowToItem);
    rcAdmin.loaded = true;
  }catch(e){ console.error('rcLoadAdmin failed', e); rcAdmin.error = rcErrMsg(e); }
  rcAdmin.loading = false;
  if(currentRoute() === 'admin-recall') render();
}
function rcAdminFiltered(){
  return rcAdmin.items.filter(i => (rcAdmin.status === 'all' || i.status === rcAdmin.status) && (!rcAdmin.courseId || i.courseId === rcAdmin.courseId));
}
function rcAdminCard(it){
  const sess = it.sessionId ? rcAdmin.sessions.find(s => s.id === it.sessionId) : null;
  const done = it.status !== 'pending';
  return `
  <div class="rc-item">
    <div class="rc-item-h"><b class="i18n-skip">${escapeHtml(it.name || 'طالب')} <span class="rc-meta" dir="ltr">${escapeHtml(it.phone)}</span></b><span class="rc-st ${it.status}">${RC_STATUS[it.status] || it.status}${it.status === 'approved' ? ' · +' + it.points : ''}</span></div>
    <div class="rca-time">🕒 ${examFmtDate(it.createdAt)} <span>(${rcAgo(it.createdAt)})</span>${sess && sess.examAt ? ` · <b>${rcAfterExam(it.createdAt, sess.examAt)}</b>` : ''}</div>
    <div class="rc-meta i18n-skip">${escapeHtml(rcCourseName(it.courseId))} — ${escapeHtml(rcSecLabel(it.section))} · ${it.source === 'link' ? '🔗 من رابط' + (sess && sess.title ? ': ' + escapeHtml(sess.title) : '') : '👤 من مساحة الطالب'}</div>
    ${it.text ? `<div class="rc-txt i18n-skip">${escapeHtml(it.text)}</div>` : ''}
    ${it.options ? `<div class="rc-meta" style="white-space:pre-wrap;"><b>الخيارات:</b>\n${escapeHtml(it.options)}</div>` : ''}
    ${it.myAnswer ? `<div class="rc-meta"><b>جوابه المتوقع:</b> ${escapeHtml(it.myAnswer)}</div>` : ''}
    ${rcImgsHtml(it.images)}
    ${it.status === 'rejected' && it.reason ? `<div class="rc-why">سبب الرفض: ${escapeHtml(it.reason)}</div>` : ''}
    <div class="rca-act">
      <label>النقاط <input type="number" min="0" max="20" value="${it.status === 'approved' ? it.points : 1}" data-rc-pts="${it.id}"></label>
      <button class="btn small teal solid" data-rc-ok="${it.id}">✅ ${it.status === 'approved' ? 'تحديث' : 'اعتماد + نقطة'}</button>
      <input type="text" maxlength="300" placeholder="سبب الرفض (اختياري)" value="${hubAttr(it.reason)}" data-rc-why="${it.id}">
      <button class="btn small danger" data-rc-no="${it.id}">❌ ${done && it.status === 'rejected' ? 'مرفوض' : 'رفض'}</button>
      <button class="btn small" data-rc-del="${it.id}" title="حذف المساهمة نهائيًا">🗑️ حذف</button>
    </div>
  </div>`;
}
function rcFeatureCard(){
  return `
  <div class="card-panel" style="padding:16px 20px; margin-bottom:18px; display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
    <div style="flex:1; min-width:230px;">
      <b style="font-size:15px;">${isRecallEnabled() ? '🟢 الخيار ظاهر للطلاب' : '🔴 الخيار مخفي عن الطلاب'}</b>
      <div class="hint" style="margin:3px 0 0;">${isRecallEnabled() ? 'الطلاب بيشوفوا بطاقة «متذكر سؤال» بمساحتهم، والروابط اللي أرسلتها شغّالة.' : 'ما بيشوفه أي طالب، والروابط اللي أرسلتها متوقفة، والسيرفر بيرفض أي إرسال. المساهمات والنقاط المحفوظة ما بتتأثر.'}</div>
    </div>
    <button class="btn ${isRecallEnabled() ? '' : 'teal solid'}" id="rcaToggleFeature">${isRecallEnabled() ? '🙈 إخفاء عن الطلاب' : '👁️ إظهار للطلاب'}</button>
  </div>`;
}
function pageAdminRecall(){
  if(!isAdminSession()) return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>غير مصرّح</h3><p>هذه الصفحة مخصّصة للمشرف فقط. <a href="/admin-login" style="color:var(--teal); font-weight:800;">تسجيل دخول المشرف</a></p></div></div></section>`;
  const wrap = inner => `<section class="section"><div class="container">${inner}</div></section>`;
  if(rcAdmin.error) return wrap(`${rcFeatureCard()}<div class="empty-state"><h3>تعذّر التحميل</h3><p>${escapeHtml(rcAdmin.error)}</p><button class="btn small" id="rcaRefresh">🔄 إعادة المحاولة</button></div>`);
  if(!rcAdmin.loaded) return wrap(`${rcFeatureCard()}<div style="text-align:center; padding:50px 0;"><span class="loading-dot"></span> جارِ التحميل...</div>`);
  const f = rcAdmin.form, items = rcAdmin.items, shown = rcAdminFiltered();
  const cnt = k => items.filter(i => i.status === k).length;
  const usedCourses = [...new Set(items.map(i => i.courseId))];
  const opt = (v, t, sel) => `<option value="${hubAttr(v)}"${sel ? ' selected' : ''}>${escapeHtml(t)}</option>`;
  return wrap(`
  <div class="toolbar"><h2>📝 مساهمات الطلاب (متذكر سؤال)</h2><div class="toolbar-actions"><button class="btn small" id="rcaRefresh">🔄 تحديث</button></div></div>

  ${rcFeatureCard()}

  <div class="card-panel" style="padding:20px 22px; margin-bottom:18px;">
    <h3 style="font-size:16px; margin:0 0 4px;">🔗 رابط جديد لامتحان</h3>
    <p class="hint" style="margin:0 0 14px;">أنشئ رابطًا لمادة/امتحان معيّن وأرسله للطلاب. الطالب لازم يسجّل دخول، والمادة بتكون محدّدة تلقائيًا.</p>
    <div class="rca-grid">
      <div><label class="rc-lab" style="margin-top:0;">المادة</label><select class="rc-in" id="rcaCourse"><option value="">اختر المادة…</option>${state.courses.map(c => opt(c.id, c.title + (c.university && c.university !== 'عام' ? ' — ' + c.university : ''), c.id === f.courseId)).join('')}</select></div>
      <div><label class="rc-lab" style="margin-top:0;">القسم</label><select class="rc-in" id="rcaSec">${opt('', 'كل الأقسام', !f.section)}${SECTIONS.map(s => opt(s, SECTION_LABELS[s], f.section === s)).join('')}</select></div>
      <div><label class="rc-lab" style="margin-top:0;">موعد الامتحان <small>(اختياري)</small></label><input class="rc-in" type="datetime-local" id="rcaExam" value="${hubAttr(f.examAt)}"></div>
      <div><label class="rc-lab" style="margin-top:0;">آخر موعد للإرسال <small>(اختياري)</small></label><input class="rc-in" type="datetime-local" id="rcaDeadline" value="${hubAttr(f.deadlineAt)}"></div>
      <div style="grid-column:1/-1;"><label class="rc-lab" style="margin-top:0;">عنوان للرابط <small>(اختياري، يظهر عندك فقط)</small></label><input class="rc-in" id="rcaTitle" maxlength="80" value="${hubAttr(f.title)}" placeholder="مثال: فاينال أساسيات التمريض"></div>
    </div>
    <div style="margin-top:14px;"><button class="btn teal solid" id="rcaCreate">➕ إنشاء الرابط</button></div>
    ${rcAdmin.sessions.length ? `<div style="margin-top:18px;">${rcAdmin.sessions.map(s => `
      <div class="rca-sess">
        <div class="info"><b class="i18n-skip">${escapeHtml(s.title || rcCourseName(s.courseId))}</b><small class="i18n-skip">${escapeHtml(rcCourseName(s.courseId))} · ${rcSecLabel(s.section)} · ${items.filter(i => i.sessionId === s.id).length} مساهمة${s.examAt ? ' · امتحان ' + examFmtDate(s.examAt) : ''}${s.deadlineAt ? ' · آخر إرسال ' + examFmtDate(s.deadlineAt) : ''}${s.active ? '' : ' · ⏸ متوقف'}</small></div>
        <input class="rc-in" readonly value="${hubAttr(rcLink(s.id))}" onfocus="this.select()">
        <button class="btn small teal solid" data-rca-copy="${s.id}">📋 نسخ الرابط</button>
        <button class="btn small" data-rca-toggle="${s.id}">${s.active ? '⏸ إيقاف' : '▶️ تفعيل'}</button>
        <button class="btn small danger" data-rca-del="${s.id}">${ICONS.trash}</button>
      </div>`).join('')}</div>` : ''}
  </div>

  <div class="card-panel" style="padding:16px 20px; margin-bottom:14px; display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
    <b style="font-size:13.5px;">المراجعة:</b>
    <select class="bank-select" id="rcaStatus" style="width:auto;">
      ${opt('pending', `قيد المراجعة (${cnt('pending')})`, rcAdmin.status === 'pending')}${opt('approved', `معتمد (${cnt('approved')})`, rcAdmin.status === 'approved')}${opt('rejected', `مرفوض (${cnt('rejected')})`, rcAdmin.status === 'rejected')}${opt('all', `الكل (${items.length})`, rcAdmin.status === 'all')}
    </select>
    <select class="bank-select" id="rcaFilterCourse" style="width:auto; max-width:260px;">${opt('', 'كل المواد', !rcAdmin.courseId)}${usedCourses.map(id => opt(id, rcCourseName(id), rcAdmin.courseId === id)).join('')}</select>
  </div>
  ${shown.length ? shown.map(rcAdminCard).join('') : `<div class="empty-state" style="padding:26px;"><p>${items.length ? 'ما في مساهمات بهذا الفلتر.' : 'ما وصل أي مساهمة بعد. أنشئ رابطًا وأرسله للطلاب 👆'}</p></div>`}`);
}
async function rcDecide(id, approve){
  const it = rcAdmin.items.find(x => x.id === id); if(!it || rcAdmin.busy) return;
  const ptsEl = document.querySelector('[data-rc-pts="' + id + '"]'), whyEl = document.querySelector('[data-rc-why="' + id + '"]');
  let pts = parseInt(ptsEl && ptsEl.value, 10); if(isNaN(pts)) pts = 1; pts = Math.max(0, Math.min(20, pts));
  const reason = whyEl ? whyEl.value.trim() : '';
  rcAdmin.busy = id;
  document.querySelectorAll('[data-rc-ok="' + id + '"], [data-rc-no="' + id + '"]').forEach(b => { b.disabled = true; });
  try{
    const { data, error } = await supabaseClient.rpc('review_recall', { p_id: id, p_approve: approve, p_points: pts, p_reason: reason });
    if(error) throw error;
    if(!data || !data.ok) throw { userMsg: (data && data.msg) || 'تعذّر حفظ القرار.' };
    const changed = it.status !== data.status || (approve && it.points !== data.points);
    it.status = data.status; it.points = Number(data.points || 0); it.reason = approve ? '' : reason; it.reviewedAt = Date.now();
    if(changed) rcNotifyStudent(it, approve, reason);
  }catch(e){ console.error('rcDecide failed', e); alert(e.userMsg || rcErrMsg(e)); }
  rcAdmin.busy = ''; render();
}
async function rcDeleteItem(id){
  const it = rcAdmin.items.find(x => x.id === id); if(!it || rcAdmin.busy) return;
  const hadPts = it.status === 'approved' && it.points > 0;
  const msg = 'حذف هذه المساهمة نهائيًا؟' + (it.images.length ? '\nراح تنحذف صورها كمان (' + it.images.length + ').' : '')
    + (hadPts ? '\nنقاط الطالب (' + it.points + ') ما راح تنخصم.' : '') + '\nما في رجعة.';
  if(!confirm(msg)) return;
  rcAdmin.busy = id;
  document.querySelectorAll('[data-rc-del="' + id + '"], [data-rc-ok="' + id + '"], [data-rc-no="' + id + '"]').forEach(b => { b.disabled = true; });
  try{
    const { error: delErr } = await supabaseClient.from('recall_submissions').delete().eq('id', id);
    if(delErr) throw delErr;
    rcAdmin.items = rcAdmin.items.filter(x => x.id !== id);
    if(it.images.length){
      const { error: stErr } = await supabaseClient.storage.from(RC_BUCKET).remove(it.images);
      if(stErr) console.error('rc storage remove failed', stErr);
    }
  }catch(e){ console.error('rcDeleteItem failed', e); alert(e.userMsg || rcErrMsg(e)); }
  rcAdmin.busy = ''; render();
}
async function rcNotifyStudent(it, approve, reason){
  try{
    const course = rcCourseName(it.courseId);
    state.notifications.push({ id:'n' + Date.now(), target:'phones', targetValue:[it.phone], createdAt:Date.now(),
      title: approve ? '✅ تم اعتماد مساهمتك' : '❌ لم تُعتمد مساهمتك',
      body: approve ? `تم اعتماد سؤالك في مادة ${course}، ورصيد هذه المساهمة ${it.points} نقطة. شكرًا لمساهمتك 💙`
                    : `لم يتم اعتماد مساهمتك في مادة ${course}.${reason ? '\nالسبب: ' + reason : ''}` });
    await setData('notifications', state.notifications, true);
  }catch(e){ console.error('rcNotifyStudent failed', e); }
}
async function rcToggleFeature(){
  const next = !isRecallEnabled();
  const val = Object.assign({}, state.recallSettings, { enabled: next });
  const btn = document.getElementById('rcaToggleFeature'); if(btn) btn.disabled = true;
  let errMsg = '';
  try{
    // الطريقة المفضّلة: دالة آمنة بالسيرفر (ملف recall_toggle.sql)
    const r = await supabaseClient.rpc('set_recall_enabled', { p_enabled: next });
    if(!r.error && r.data && r.data.ok){ state.recallSettings = val; render(); return; }
    if(!r.error && r.data && !r.data.ok){ errMsg = r.data.msg || 'رفض السيرفر العملية.'; }
    else if(r.error){
      // الدالة غير موجودة بعد → جرّب الكتابة المباشرة
      const missing = ['PGRST202','42883','PGRST205'].includes(r.error.code);
      if(!missing) errMsg = r.error.message || String(r.error.code || '');
      else{
        const { error } = await supabaseClient.from('medora_data').upsert({ key:'recall_settings', value:val, updated_at:new Date().toISOString() });
        if(!error){ state.recallSettings = val; render(); return; }
        errMsg = (error.message || '') + (error.code ? ' [' + error.code + ']' : '') + '\nشغّل ملف recall_toggle.sql من Supabase SQL Editor.';
      }
    }
  }catch(e){ errMsg = (e && e.message) || String(e); }
  console.error('rcToggleFeature failed', errMsg);
  alert('تعذّر حفظ الإعداد.\n' + errMsg);
  if(btn) btn.disabled = false;
}
async function rcCreateSession(){
  const f = rcAdmin.form;
  if(!f.courseId){ alert('اختر المادة أولًا.'); return; }
  const row = { id: fbNewId(), title: f.title.trim().slice(0, 80), course_id: f.courseId, section: f.section || null,
    exam_at: f.examAt ? new Date(f.examAt).getTime() : null, deadline_at: f.deadlineAt ? new Date(f.deadlineAt).getTime() : null, active: true, created_at: Date.now() };
  const { error } = await supabaseClient.from('recall_sessions').insert(row);
  if(error){ console.error(error); alert(rcErrMsg(error)); return; }
  rcAdmin.sessions.unshift(rcRowToSession(row)); rcAdmin.form = { ...RC_EMPTY_FORM }; render();
}
function bindRecallAdminEvents(){
  if(!isAdminSession()) return;
  const $ = x => document.getElementById(x), on = (id, ev, fn) => { const el = $(id); if(el) el.addEventListener(ev, fn); };
  on('rcaRefresh', 'click', () => { rcAdmin.error = ''; rcLoadAdmin(true); });
  on('rcaToggleFeature', 'click', rcToggleFeature);
  if(!rcAdmin.loaded){ if(!rcAdmin.error) rcLoadAdmin(); return; }
  const f = rcAdmin.form;
  on('rcaCourse', 'change', e => { f.courseId = e.target.value; });
  on('rcaSec', 'change', e => { f.section = e.target.value; });
  on('rcaExam', 'change', e => { f.examAt = e.target.value; });
  on('rcaDeadline', 'change', e => { f.deadlineAt = e.target.value; });
  on('rcaTitle', 'input', e => { f.title = e.target.value; });
  on('rcaCreate', 'click', rcCreateSession);
  on('rcaStatus', 'change', e => { rcAdmin.status = e.target.value; render(); });
  on('rcaFilterCourse', 'change', e => { rcAdmin.courseId = e.target.value; render(); });
  document.querySelectorAll('[data-rca-copy]').forEach(b => b.addEventListener('click', () => rcCopy(rcLink(b.dataset.rcaCopy), b)));
  document.querySelectorAll('[data-rca-toggle]').forEach(b => b.addEventListener('click', async () => {
    const s = rcAdmin.sessions.find(x => x.id === b.dataset.rcaToggle); if(!s) return;
    const { error } = await supabaseClient.from('recall_sessions').update({ active: !s.active }).eq('id', s.id);
    if(error){ alert(rcErrMsg(error)); return; }
    s.active = !s.active; render();
  }));
  document.querySelectorAll('[data-rca-del]').forEach(b => b.addEventListener('click', async () => {
    const s = rcAdmin.sessions.find(x => x.id === b.dataset.rcaDel); if(!s) return;
    if(!confirm('حذف هذا الرابط؟ المساهمات اللي وصلت تبقى محفوظة.')) return;
    const { error } = await supabaseClient.from('recall_sessions').delete().eq('id', s.id);
    if(error){ alert(rcErrMsg(error)); return; }
    rcAdmin.sessions = rcAdmin.sessions.filter(x => x.id !== s.id); render();
  }));
  document.querySelectorAll('[data-rc-ok]').forEach(b => b.addEventListener('click', () => rcDecide(b.dataset.rcOk, true)));
  document.querySelectorAll('[data-rc-no]').forEach(b => b.addEventListener('click', () => rcDecide(b.dataset.rcNo, false)));
  document.querySelectorAll('[data-rc-del]').forEach(b => b.addEventListener('click', () => rcDeleteItem(b.dataset.rcDel)));
  rcFillImages();
}

async function render(){
  if(!state.loaded){
    document.getElementById('app').innerHTML = `<div style="min-height:80vh; display:flex; align-items:center; justify-content:center; text-align:center; padding:20px;"><span class="loading-dot"></span> جارِ التحميل...</div>`;
    return;
  }
  const route = currentRoute();
  let html = '';
  if(route.startsWith('course/')){
    html = pageCourseDetail(route.slice(7));
  } else if(route.startsWith('exam/')){
    html = pageExam(examIdFromRoute(route));
  } else if(route.startsWith('hy/')){
    html = pageHighYield(hyIdFromRoute(route));
  } else if(route.startsWith('folder/')){
    html = pageHub(hubIdFromRoute(route));
  } else if(route.startsWith('feedback/')){
    html = pageFeedback(fbIdFromRoute(route));
  } else if(route === 'recall' || route.startsWith('recall/')){
    html = pageRecall(rcIdFromRoute(route));
  } else if(route.startsWith('squad/')){
    html = pageSquad(squadIdFromRoute(route));
  } else if(route.startsWith('watch/')){
    html = pageSharedLecture(decodeURIComponent(route.slice(6).split('/')[0].split('?')[0]));
  } else {
    switch(route){
      case 'home': html = pageHome(); break;
      case 'courses': html = pageCourses(); break;
      case 'my-courses': html = pageMyCourses(); break;
      case 'my-summaries': html = pageMySummaries(); break;
      case 'ai-summary': html = pageAiSummary(); break;
      case 'student-space': html = pageStudentSpace(); break;
      case 'student-settings': html = pageStudentSettings(); break;
      case 'student-stats': html = pageStudentStats(); break;
      case 'bank': html = pageBank(); break;
      case 'library': html = pageLibrary(); break;
      case 'store': html = pageStore(); break;
      case 'about': html = pageAbout(); break;
      case 'contact': html = pageContact(); break;
      case 'privacy': html = pagePrivacy(); break;
      case 'terms': html = pageTerms(); break;
      case 'login': html = pageLogin(); break;
      case 'admin-login': html = pageAdminLogin(); break;
      case 'admin-analytics': html = pageAdminAnalytics(); break;
      case 'admin-coupons': html = pageAdminCoupons(); break;
      case 'admin-exams': html = pageAdminExams(); break;
      case 'admin-highyield': html = pageAdminHighYield(); break;
      case 'admin-hubs': html = pageAdminHubs(); break;
      case 'admin-feedback': html = pageAdminFeedback(); break;
      case 'my-recall': html = pageMyRecall(); break;
      case 'admin-recall': html = pageAdminRecall(); break;
      case 'admin-squad': html = pageAdminSquad(); break;
      case 'feedback-wall': html = pageFeedbackWall(); break;
      default: html = pageHome();
    }
  }
  const isNewRoute = (route !== lastRenderedRoute);
  const scrollBefore = window.scrollY;
  /* نفس الصفحة: نحفظ أي قسم/محاضرة مفتوحة قبل إعادة الرسم لنرجّع فتحها بعدها (ما نطلّع المستخدم منها) */
  const openKeys = isNewRoute ? [] : Array.from(document.querySelectorAll('#app details[data-keep-open][open]')).map(d=> d.getAttribute('data-keep-open'));
  document.getElementById('app').innerHTML = html;
  if(openKeys.length){
    const openSet = new Set(openKeys);
    document.querySelectorAll('#app details[data-keep-open]').forEach(d=>{
      if(openSet.has(d.getAttribute('data-keep-open'))) d.setAttribute('open','');
    });
  }
  updateSeoMeta(route);
  /* MEDIX STORE: صفحة كاملة بهيدرها الخاص، فنخفي هيدر/فوتر المنصة أثناء وجودها */
  document.body.classList.toggle('mx-full', route === 'store' && !!window.MedixStore && isStoreAllowed());
  if(route !== 'store') document.body.style.overflow = '';
  renderNavState();
  renderNotifPanel();
  bindPageEvents(route);
  translateSubtree(document.body);
  if(isNewRoute){
    window.scrollTo({top:0, behavior:'instant'});
  } else {
    /* نفس الصفحة: نحافظ على مكان السكرول الحالي بدل الرجوع لأعلى الصفحة */
    window.scrollTo({top:scrollBefore, behavior:'instant'});
  }
  lastRenderedRoute = route;
  updateWatermark(route);
}

/* هلامة مائية باهتة جدًا داخل مربع السؤال (اسم الطالب + رقم هاتفه): وحدة بالمنتصف واثنتان بالأطراف،
   وتمنع تحديد/نسخ محتوى الأسئلة. تظهر فقط للطالب المسجّل دخوله وفقط في صفحة "bank". */
function updateWatermark(route){
  const isStudent = state.session && state.session.type === 'student';
  const shouldShow = isStudent && (route === 'bank' || route.startsWith('exam/') || route.startsWith('hy/'));
  document.body.classList.toggle('copy-protected', shouldShow);
  const label = shouldShow ? `${state.session.name || ''}  •  ${state.session.phone || ''}` : '';
  document.querySelectorAll('#app .wizard-card, #app .q-card').forEach(el=>{
    const existing = el.querySelector('.wm-wrap');
    if(existing) existing.remove();
    if(!shouldShow) return;
    const wrap = document.createElement('div');
    wrap.className = 'wm-wrap';
    const safeLabel = escapeHtml(label);
    wrap.innerHTML =
      `<span class="wm-item wm-center">${safeLabel}</span>` +
      `<span class="wm-item wm-top">${safeLabel}</span>` +
      `<span class="wm-item wm-bottom">${safeLabel}</span>`;
    el.appendChild(wrap);
  });
}

/* منع النسخ/القص/القائمة اليمنى/اختصارات النسخ وأدوات المطوّر أثناء عرض بنك الأسئلة فقط
   (حماية رادعة وليست مطلقة — لا يوجد حل يمنع لقطة الشاشة تمامًا). */
document.addEventListener('copy', (e)=>{ if(document.body.classList.contains('copy-protected')) e.preventDefault(); });
document.addEventListener('cut', (e)=>{ if(document.body.classList.contains('copy-protected')) e.preventDefault(); });
document.addEventListener('contextmenu', (e)=>{ if(document.body.classList.contains('copy-protected')) e.preventDefault(); });
document.addEventListener('selectstart', (e)=>{ if(document.body.classList.contains('copy-protected') && !hyHlSelectable(e.target) && !(document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName))) e.preventDefault(); });
document.addEventListener('dragstart', (e)=>{ if(document.body.classList.contains('copy-protected')) e.preventDefault(); });
document.addEventListener('keydown', (e)=>{
  if(!document.body.classList.contains('copy-protected')) return;
  const k = (e.key || '').toLowerCase();
  if((e.ctrlKey || e.metaKey) && ['c','x','u','s','p'].includes(k)) e.preventDefault();
  if(e.key === 'F12') e.preventDefault();
  if((e.ctrlKey || e.metaKey) && e.shiftKey && ['i','j','c'].includes(k)) e.preventDefault();
});

/* =========================================================================
   High Yield التفاعلي
   - المشرف: صفحة /admin-highyield لرفع ملف High Yield (PDF/صورة) فيتحوّل بالذكاء الاصطناعي
     إلى محتوى منظّم (نقاط + بطاقات + أسئلة)، يراجعه المشرف ويعدّله، ثم ينسخ رابطه.
   - الطالب: يفتح /hy/<id>؛ لا يظهر المحتوى إلا لمن سجّل دخوله (محمي بـ RLS على السيرفر أيضًا).
     تقدّمه (نقاط مفهومة، محفوظات، بطاقات، أخطاء، سلسلة الأيام) يُحفظ بحسابه.
   - الجداول المطلوبة: high_yields و high_yield_progress (راجع highyield.sql).
   ========================================================================= */
const HY_INTERVALS_DAYS = [1,3,7,14,30];
let hyAdmin = { loaded:false, loading:false, items:[], error:'' };
let hyRun = null;
let hySaveTimer = null;

function hyNewId(){ return Math.random().toString(36).slice(2,7) + Math.random().toString(36).slice(2,7); }
function hyLink(id){ return location.origin + '/hy/' + id; }
function hyIdFromRoute(route){ return route && route.startsWith('hy/') ? decodeURIComponent(route.slice(3).split('/')[0]) : null; }
function hyUserKey(){ const s = state.session; return s ? (s.type + ':' + (s.phone || s.username || s.teacherId || '')) : 'anon'; }
function hyLocalKey(r){ return 'medora_hy_' + hyUserKey() + '_' + r.id; }
function hyErrMsg(e){
  if(e && (e.code === '42P01' || e.code === 'PGRST205' || e.code === 'PGRST202')) return 'جداول High Yield غير موجودة بعد — شغّل ملف highyield.sql من Supabase أولًا.';
  return (typeof isNetworkOrServerError === 'function' && isNetworkOrServerError(e)) ? SERVER_BUSY_MSG : 'حدث خطأ غير متوقع، حاول مرة أخرى.';
}
function hyShuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function hyToday(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function hyStreak(days){
  const set = new Set(days||[]); let n = 0; const d = new Date();
  const key = x => x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
  if(!set.has(key(d))) d.setDate(d.getDate()-1);          /* اليوم لسا ما درس؟ نحسب من أمس */
  while(set.has(key(d))){ n++; d.setDate(d.getDate()-1); }
  return n;
}

/* ---------- تطبيع وتنظيف المحتوى القادم من الـ AI أو من تعديل المشرف ---------- */
function hyNormalize(raw){
  raw = (raw && typeof raw === 'object') ? raw : {};
  const s = x => sanitizeSummaryHtml(String(x == null ? '' : x));
  const t = x => String(x == null ? '' : x).trim();
  const out = { summary: s(raw.summary), sections: [], flashcards: [], mcqs: [] };
  /* خريطة لإعادة ترقيم الـ ref لو انحذفت أقسام/نقاط فاضية أثناء التنظيف: 's{قديم}p{قديم}' -> 's{جديد}p{جديد}' */
  const refMap = {};
  const refKey = x => { const m = /^s(\d+)\s*[-_]?\s*p(\d+)$/i.exec(t(x)); return m ? ('s' + Number(m[1]) + 'p' + Number(m[2])) : ''; };
  (Array.isArray(raw.sections) ? raw.sections : []).forEach((sec, rsi) => {
    if(!sec) return;
    const points = [], rawIdx = [];
    (Array.isArray(sec.points) ? sec.points : []).forEach((p0, rpi) => {
      const p = typeof p0 === 'string' ? { text:p0 } : p0;
      if(!p || !t(p.text)) return;
      points.push({ text: s(p.text), hy: !!p.hy, mnemonic: s(p.mnemonic || ''), ar: s(p.ar || '') });
      rawIdx.push(rpi);
    });
    const table = sec.table ? s(sec.table) : '';
    if(t(sec.title) && (points.length || table)){
      const si = out.sections.length;
      out.sections.push({ title: t(sec.title), points, table });
      rawIdx.forEach((rpi, pi) => { refMap['s' + rsi + 'p' + rpi] = 's' + si + 'p' + pi; });
    }
  });
  (Array.isArray(raw.flashcards) ? raw.flashcards : []).forEach(c => {
    if(c && t(c.q) && t(c.a)) out.flashcards.push({ q: s(c.q), a: s(c.a) });
  });
  (Array.isArray(raw.mcqs) ? raw.mcqs : []).forEach(m => {
    if(!m || !t(m.q) || !Array.isArray(m.options)) return;
    const options = m.options.map(o => s(o)).filter(o => t(o));
    const correct = Number(m.correct);
    if(options.length < 2 || !Number.isInteger(correct) || correct < 0 || correct >= options.length) return;
    out.mcqs.push({ q: s(m.q), options, correct, explanation: s(m.explanation || ''), ref: refMap[refKey(m.ref)] || '' });
  });
  return out;
}
function hyCounts(c){
  let points = 0, hy = 0;
  c.sections.forEach(sec => sec.points.forEach(p => { points++; if(p.hy) hy++; }));
  return { sections: c.sections.length, points, hy, cards: c.flashcards.length, mcqs: c.mcqs.length, linked: c.mcqs.filter(m => m.ref).length };
}
function hyMapRow(r){
  return { id:r.id, title:r.title, description:r.description || '', courseId:r.course_id || '', active:r.active !== false,
    createdAt:Number(r.created_at) || 0, content: hyNormalize(r.content) };
}
/* يصلّح JSON المقطوع أو المكسور (الـ AI غالبًا بيقطع الرد لو طلع طويل، أو بيحط أسطر جديدة داخل النصوص) */
function hyRepairJson(str){
  let out = '', inStr = false, esc = false, safe = -1, safeStack = [];
  const stack = [];
  for(let i = 0; i < str.length; i++){
    const ch = str[i];
    if(inStr){
      if(esc){ out += ch; esc = false; continue; }
      if(ch === '\\'){ out += ch; esc = true; continue; }
      if(ch === '"'){ inStr = false; out += ch; continue; }
      if(ch === '\n'){ out += '\\n'; continue; }
      if(ch === '\r') continue;
      if(ch === '\t'){ out += '\\t'; continue; }
      out += ch; continue;
    }
    if(ch === '"'){ inStr = true; out += ch; continue; }
    if(ch === '{' || ch === '['){ stack.push(ch === '{' ? '}' : ']'); out += ch; continue; }
    if(ch === '}' || ch === ']'){ stack.pop(); out += ch; safe = out.length; safeStack = stack.slice(); continue; }
    out += ch;
  }
  let res;
  if(!stack.length && !inStr) res = out;                       /* مش مقطوع، بس ممكن فيه فواصل زايدة */
  else if(safe > 0) res = out.slice(0, safe) + safeStack.reverse().join('');   /* مقطوع: نرجع لآخر عنصر مكتمل ونسكّر الأقواس */
  else throw new Error('no json');
  return res.replace(/,(\s*[}\]])/g, '$1');
}
function hyParseAiJson(txt){
  const tryParse = str => {
    let t = String(str || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    const a = t.indexOf('{');
    if(a < 0) throw new Error('no json');
    const b = t.lastIndexOf('}');
    if(b > a){ try{ return JSON.parse(t.slice(a, b + 1)); }catch(e){} }
    const fixed = JSON.parse(hyRepairJson(t.slice(a)));
    console.warn('HY: AI output was repaired (probably truncated or had raw newlines).');
    return fixed;
  };
  try{ return tryParse(txt); }
  catch(e){
    /* لو الخدمة غلّفت الرد بوسوم HTML نشيلها ونعيد المحاولة */
    const d = document.createElement('div'); d.innerHTML = String(txt || '');
    try{ return tryParse(d.textContent); }
    catch(e2){
      console.error('HY: could not parse AI output. Raw output:', txt);
      throw new Error('تعذّر فهم ناتج الذكاء الاصطناعي. جرّب مرة ثانية أو استخدم الإدخال اليدوي.');
    }
  }
}
function hyBuildPrompt({ title, courseTitle, notes }){
  return `You convert a "High Yield" study file for nursing/dental students into structured interactive study data.
Title: ${title}.${courseTitle ? ' Subject: ' + courseTitle + '.' : ''}
Read the attached file carefully and output ONE valid JSON object and NOTHING else (no markdown, no code fences, no commentary).
Write EVERYTHING in English only (titles, points, mnemonics, flashcards, MCQs, explanations, summary). If the file is in Arabic or any other language, translate it into clear academic English and keep standard medical terms. Do not use any Arabic words anywhere in the output EXCEPT inside the "ar" field of each point (described in the rules below). Do not invent facts that are not in the file.
${notes ? 'Extra instructions from the admin: ' + notes + '\n' : ''}
JSON schema:
{
 "summary": "2-3 sentence overview of the file",
 "sections": [ { "title": "section heading", "points": [ { "text": "one concise high-yield fact", "hy": true, "mnemonic": "optional memory trick, or empty string", "ar": "simple Arabic explanation of the point" } ], "table": "optional full HTML <table> if the file contains a comparison/classification table, else empty string" } ],
 "flashcards": [ { "q": "short question", "a": "short answer" } ],
 "mcqs": [ { "q": "question", "options": ["A","B","C","D"], "correct": 0, "explanation": "why the correct option is right", "ref": "s0p0" } ]
}
Rules:
- Follow the structure of the file: one section per heading/topic. Points must be short (one idea each). Set "hy": true only for the most exam-critical points.
- If the file has tables, reproduce them as HTML tables (<table><tr><th>/<td>) in the section's "table" field.
- For EVERY point add an "ar" field: a short, simple Arabic explanation (1-2 sentences, easy Jordanian-friendly Modern Standard Arabic) that helps a student who understands Arabic better than English grasp the idea. Write each key medical term in English inside parentheses right after its Arabic equivalent, e.g. "ارتفاع ضغط الدم (Hypertension) يعني ...". Keep drug names, lab values, doses and abbreviations in English exactly as in the file. Do not add facts that are not in the point.
- Create 15-30 flashcards and 10-20 MCQs (4 options each, "correct" is the zero-based index of the right option) based ONLY on the file content.
- For EVERY MCQ add a "ref" field: the id of the single point that contains its answer, written as "s<section>p<point>" using ZERO-BASED indexes of the sections and points exactly as you list them in your own "sections" output (the first point of the first section is "s0p0"). The ref must refer to a point that really exists in your output. If no single point fits, use an empty string.
- Inside string values you may use only these tags: <b>, <i>, <u>, <br>, and <table>/<tr>/<th>/<td> for tables. Escape double quotes inside strings properly so the JSON stays valid.`;
}

/* ============================ جهة المشرف ============================ */
async function hyLoadAdmin(force){
  if(hyAdmin.loading || (hyAdmin.loaded && !force)) return;
  hyAdmin.loading = true; hyAdmin.error = '';
  try{
    const { data, error } = await supabaseClient.from('high_yields').select('*').order('created_at', { ascending:false });
    if(error) throw error;
    hyAdmin.items = (data || []).map(hyMapRow);
  }catch(e){ console.error('hyLoadAdmin failed', e); hyAdmin.error = hyErrMsg(e); }
  hyAdmin.loading = false; hyAdmin.loaded = true;
  if(currentRoute() === 'admin-highyield') render();
}

function hyAdminCardHtml(it){
  const c = hyCounts(it.content);
  const course = state.courses.find(x => x.id === it.courseId);
  return `
  <div class="wizard-card hy-admin-card" style="margin-bottom:14px;">
    <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; align-items:flex-start;">
      <div style="min-width:200px; flex:1;">
        <h3 style="margin:0 0 4px; font-size:16px;">🔥 ${escapeHtml(it.title)}</h3>
        <div class="hint" style="margin:0;">${course ? escapeHtml(course.title) + ' • ' : ''}${examFmtDate(it.createdAt)}</div>
      </div>
      <span class="hy-chip ${it.active ? 'ok' : 'off'}">${it.active ? 'منشور' : 'متوقف'}</span>
    </div>
    <div class="hy-stats-row">
      <span>${c.sections} قسم</span><span>${c.points} نقطة (${c.hy} 🔥)</span><span>${c.cards} بطاقة</span><span>${c.mcqs} سؤال${c.mcqs ? ' (' + c.linked + ' مربوط بنقاط)' : ''}</span>
    </div>
    <div class="exam-link-row">
      <input type="text" readonly value="${escapeHtml(hyLink(it.id))}" onclick="this.select()">
      <button class="btn small teal" data-hy-copy="${it.id}">📋 نسخ الرابط</button>
    </div>
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      <button class="btn small" data-hy-open="${it.id}">👁 فتح</button>
      <button class="btn small" data-hy-stats="${it.id}">📊 إحصائيات</button>
      <button class="btn small edit" data-hy-edit="${it.id}">${ICONS.edit} تعديل</button>
      <button class="btn small" data-hy-toggle="${it.id}">${it.active ? '⏸ إيقاف' : '▶️ تفعيل'}</button>
      <button class="btn small danger" data-hy-del="${it.id}">${ICONS.trash} حذف</button>
    </div>
  </div>`;
}

function pageAdminHighYield(){
  if(!isAdminSession()){
    return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>غير مصرّح</h3><p>هذه الصفحة مخصّصة للمشرف فقط. <a href="/admin-login" style="color:var(--teal); font-weight:800;">تسجيل دخول المشرف</a></p></div></div></section>`;
  }
  if(hyAdmin.error) return `<section class="section"><div class="container"><div class="empty-state"><h3>تعذّر التحميل</h3><p>${escapeHtml(hyAdmin.error)}</p><button class="btn small" id="hyRefreshBtn">🔄 إعادة المحاولة</button></div></div></section>`;
  if(!hyAdmin.loaded) return `<section class="section"><div class="container" style="text-align:center;"><span class="loading-dot"></span> جارِ التحميل...</div></section>`;
  return `
  <section class="section"><div class="container">
    <div class="toolbar">
      <h2>🔥 High Yield التفاعلي</h2>
      <div class="toolbar-actions"><button class="btn" id="hyManualTopBtn">{ } إضافة JSON يدوي</button><button class="btn teal solid" id="hyCreateBtn">${ICONS.plus} رفع ملف جديد</button></div>
    </div>
    <p class="hint" style="margin:-10px 0 20px;">ارفع ملف High Yield جاهز (PDF أو صورة) وسيتحوّل إلى صفحة تفاعلية: نقاط قابلة للتتبّع، بطاقات مراجعة، وأسئلة تدريبية. راجعه وعدّله ثم انسخ الرابط وأرسله للطلاب — لا يفتحه إلا من لديه حساب مسجّل على المنصة.</p>
    ${hyAdmin.items.length ? hyAdmin.items.map(hyAdminCardHtml).join('') : `<div class="empty-state" style="padding:26px;"><p>لا توجد ملفات بعد.</p></div>`}
  </div></section>`;
}

function hyCourseOptions(selected){
  return `<option value="">عام (بدون مادة)</option>` + state.courses.map(c =>
    `<option class="i18n-skip" value="${c.id}" ${c.id === selected ? 'selected' : ''}>${escapeHtml(c.title)} — ${escapeHtml(c.university)}</option>`).join('');
}

function hyModalStep1(){
  openModal(`
    <h3>🔥 رفع ملف High Yield</h3>
    <form id="hyGenForm">
      <div class="field"><label>عنوان الملف</label><input type="text" name="title" required maxlength="120" placeholder="مثال: High Yield — Cardiovascular"></div>
      <div class="field"><label>المادة (اختياري)</label><select name="course" class="bank-select">${hyCourseOptions('')}</select></div>
      <div class="field"><label>ملف الـ High Yield (PDF أو صورة، حتى 20MB)</label><input type="file" id="hyFile" accept="application/pdf,image/*"></div>
      <div class="field"><label>تعليمات إضافية للذكاء الاصطناعي (اختياري)</label><textarea name="notes" rows="2" placeholder="مثال: ركّز على الجرعات، أو اعمل الأسئلة بصيغة سريرية"></textarea></div>
      <div id="hyGenMsg"></div>
      <div class="modal-actions">
        <button type="button" class="btn small" id="cancelModal">إلغاء</button>
        <button type="button" class="btn small" id="hyManualBtn">إدخال يدوي (JSON)</button>
        <button type="submit" class="btn teal solid small" id="hyGenBtn">✨ حوّله لتفاعلي</button>
      </div>
    </form>`, true);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  const form = document.getElementById('hyGenForm');
  const msg = document.getElementById('hyGenMsg');
  document.getElementById('hyManualBtn').addEventListener('click', () => {
    const fd = new FormData(form);
    hyModalStep2({ id:null, title:(fd.get('title') || '').trim(), description:'', courseId:fd.get('course') || '', active:true, manual:true, raw:{} });
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const title = (fd.get('title') || '').trim();
    const file = document.getElementById('hyFile').files[0];
    if(!title){ msg.innerHTML = `<div class="form-msg error">اكتب عنوانًا للملف.</div>`; return; }
    if(!file){ msg.innerHTML = `<div class="form-msg error">ارفع ملف الـ High Yield أولًا.</div>`; return; }
    if(file.size > 20*1024*1024){ msg.innerHTML = `<div class="form-msg error">حجم الملف كبير (الحد 20MB).</div>`; return; }
    const mimeType = file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : '');
    if(mimeType !== 'application/pdf' && !mimeType.startsWith('image/')){ msg.innerHTML = `<div class="form-msg error">الصيغ المدعومة: PDF أو صورة فقط.</div>`; return; }
    const btn = document.getElementById('hyGenBtn'); btn.disabled = true;
    msg.innerHTML = `<div class="form-msg ok"><span class="loading-dot"></span> جارِ تحليل الملف وتحويله... قد يستغرق حتى دقيقة.</div>`;
    try{
      const course = state.courses.find(c => c.id === fd.get('course'));
      const fileBase64 = await fileToBase64(file);
      const prompt = hyBuildPrompt({ title, courseTitle: course ? course.title : '', notes: (fd.get('notes') || '').trim() });
      const out = await generateAiSummary({ fileBase64, mimeType, prompt, json:true });
      const raw = hyParseAiJson(out);
      hyModalStep2({ id:null, title, description:(raw.summary ? examStripHtml(String(raw.summary)).slice(0, 300) : ''), courseId:fd.get('course') || '', active:true, raw });
    }catch(err){
      console.error('hy generate failed', err);
      btn.disabled = false;
      msg.innerHTML = `<div class="form-msg error">${escapeHtml(err.message || 'حدث خطأ غير متوقع')}</div>`;
    }
  });
}

function hyModalStep2(d){
  openModal(`
    <h3>✅ راجع المحتوى ثم انشره</h3>
    <form id="hyForm">
      <div class="field"><label>العنوان</label><input type="text" name="title" required maxlength="120" value="${escapeHtml(d.title)}"></div>
      <div class="field"><label>وصف قصير (اختياري)</label><textarea name="description" rows="2" maxlength="400">${escapeHtml(d.description)}</textarea></div>
      <div class="field"><label>المادة</label><select name="course" class="bank-select">${hyCourseOptions(d.courseId)}</select></div>
      <div class="field"><label>المحتوى (JSON) — عدّل النصوص أو أضف/احذف نقاطًا وأسئلة مباشرة</label>
        <textarea id="hyJson" rows="14" spellcheck="false" style="direction:ltr; text-align:left; font-family:monospace; font-size:12.5px;"></textarea>
        <div id="hyJsonStats" class="hint" style="margin-top:6px;"></div></div>
      <label class="section-picker-check" style="display:flex; gap:8px; align-items:center; margin:8px 0;"><input type="checkbox" name="active" ${d.active ? 'checked' : ''}> منشور (يظهر للطلاب)</label>
      <div id="hyFormMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small" id="hySaveBtn">💾 حفظ</button></div>
    </form>`, true);
  const ta = document.getElementById('hyJson');
  /* الإدخال اليدوي: خانة فاضية للصق مباشرة. وبنقبل JSON ملفوف بـ ```json أو فيه فواصل زايدة */
  const parseManual = v => { try{ return JSON.parse(v); }catch(e){ try{ return hyParseAiJson(v); }catch(_){ throw e; } } };
  if(d.manual){
    ta.value = '';
    ta.placeholder = '{\n  "summary": "...",\n  "sections": [ { "title": "...", "points": [ { "text": "...", "hy": true, "mnemonic": "", "ar": "..." } ], "table": "" } ],\n  "flashcards": [ { "q": "...", "a": "..." } ],\n  "mcqs": [ { "q": "...", "options": ["...","...","...","..."], "correct": 0, "explanation": "..." } ]\n}';
  } else ta.value = JSON.stringify(d.raw, null, 2);
  const stats = document.getElementById('hyJsonStats');
  const refresh = () => {
    if(!ta.value.trim()){ stats.textContent = 'الصق الـ JSON هون ⬆'; stats.style.color = 'var(--muted)'; return; }
    try{
      const c = hyCounts(hyNormalize(parseManual(ta.value)));
      stats.innerHTML = `✔ JSON صالح — ${c.sections} قسم، ${c.points} نقطة (${c.hy} 🔥)، ${c.cards} بطاقة، ${c.mcqs} سؤال`;
      stats.style.color = 'var(--teal)';
    }catch(e){ stats.textContent = '⚠ JSON غير صالح: ' + e.message; stats.style.color = 'var(--danger)'; }
  };
  ta.addEventListener('input', refresh); refresh();
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  document.getElementById('hyForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target), msg = document.getElementById('hyFormMsg');
    let content;
    try{ content = hyNormalize(parseManual(ta.value)); }catch(err){ msg.innerHTML = `<div class="form-msg error">JSON غير صالح: ${escapeHtml(err.message)}</div>`; return; }
    const c = hyCounts(content);
    if(!c.points && !c.cards && !c.mcqs){ msg.innerHTML = `<div class="form-msg error">المحتوى فارغ — أضف نقطة أو بطاقة أو سؤالًا واحدًا على الأقل.</div>`; return; }
    const btn = document.getElementById('hySaveBtn'); btn.disabled = true;
    const id = d.id || hyNewId();
    const row = { id, title:(fd.get('title') || '').trim(), description:(fd.get('description') || '').trim(), course_id: fd.get('course') || null,
      content, active: !!fd.get('active'), created_at: d.createdAt || Date.now() };
    const { error } = await supabaseClient.from('high_yields').upsert(row);
    if(error){ console.error('hy save failed', error); btn.disabled = false; msg.innerHTML = `<div class="form-msg error">${escapeHtml(hyErrMsg(error))}</div>`; return; }
    closeModal(); await hyLoadAdmin(true);
  });
}

function bindHyAdminEvents(){
  hyLoadAdmin();
  const on = (id, fn) => { const el = document.getElementById(id); if(el) el.addEventListener('click', fn); };
  on('hyCreateBtn', hyModalStep1);
  on('hyManualTopBtn', () => hyModalStep2({ id:null, title:'', description:'', courseId:'', active:true, manual:true, raw:{} }));
  on('hyRefreshBtn', () => { hyAdmin.error = ''; hyAdmin.loaded = false; hyLoadAdmin(true); });
  const find = id => hyAdmin.items.find(x => x.id === id);
  document.querySelectorAll('[data-hy-copy]').forEach(b => b.addEventListener('click', () => {
    const link = hyLink(b.dataset.hyCopy);
    const done = () => { const o = b.innerHTML; b.innerHTML = '✅ تم النسخ'; setTimeout(() => { b.innerHTML = o; }, 1600); };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done).catch(() => prompt('انسخ الرابط:', link));
    else prompt('انسخ الرابط:', link);
  }));
  document.querySelectorAll('[data-hy-open]').forEach(b => b.addEventListener('click', () => navigate('hy/' + b.dataset.hyOpen)));
  document.querySelectorAll('[data-hy-stats]').forEach(b => b.addEventListener('click', () => { const it = find(b.dataset.hyStats); if(it) hyShowStats(it); }));
  document.querySelectorAll('[data-hy-edit]').forEach(b => b.addEventListener('click', () => {
    const it = find(b.dataset.hyEdit); if(!it) return;
    hyModalStep2({ id:it.id, title:it.title, description:it.description, courseId:it.courseId, active:it.active, createdAt:it.createdAt, raw:it.content });
  }));
  document.querySelectorAll('[data-hy-toggle]').forEach(b => b.addEventListener('click', async () => {
    const it = find(b.dataset.hyToggle); if(!it) return;
    b.disabled = true;
    const { error } = await supabaseClient.from('high_yields').update({ active: !it.active }).eq('id', it.id);
    if(error){ alert(hyErrMsg(error)); b.disabled = false; return; }
    it.active = !it.active; render();
  }));
  document.querySelectorAll('[data-hy-del]').forEach(b => b.addEventListener('click', () => {
    const it = find(b.dataset.hyDel); if(!it) return;
    confirmDelete('سيتم حذف هذا الملف وتقدّم الطلاب فيه نهائيًا. هل أنت متأكد؟', async () => {
      const { error } = await supabaseClient.from('high_yields').delete().eq('id', it.id);
      if(error){ alert(hyErrMsg(error)); return; }
      hyAdmin.items = hyAdmin.items.filter(x => x.id !== it.id); render();
    });
  }));
}


/* ---------- إحصائيات الأدمن (تعتمد على دالة hy_admin_stats — راجع highyield_stats.sql) ---------- */
function hyStatsErr(e){
  const m = String((e && (e.message || e.details)) || '');
  if((e && (e.code === 'PGRST202' || e.code === '42883')) || /hy_admin_stats/.test(m)) return 'دالة الإحصائيات غير موجودة بعد — شغّل ملف highyield_stats.sql من Supabase أولًا.';
  if(/NOT_ADMIN/.test(m)) return 'غير مصرّح.';
  return hyErrMsg(e);
}
async function hyShowStats(it){
  openModal(`<h3>📊 إحصائيات: ${escapeHtml(it.title)}</h3>
    <div id="hyStBody" style="text-align:center; padding:24px;"><span class="loading-dot"></span> جارِ التحميل...</div>
    <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إغلاق</button></div>`, true);
  const cb = document.getElementById('cancelModal'); if(cb) cb.addEventListener('click', closeModal);
  let html;
  try{
    const { data, error } = await supabaseClient.rpc('hy_admin_stats', { p_id: it.id });
    if(error) throw error;
    html = hyStatsHtml(it, data || {});
  }catch(e){ console.error('hy stats failed', e); html = `<div class="form-msg error">${escapeHtml(hyStatsErr(e))}</div>`; }
  const box = document.getElementById('hyStBody'); if(!box) return;   /* المشرف سكّر النافذة */
  box.removeAttribute('style'); box.innerHTML = html;
}
function hyStatsHtml(it, d){
  const c = it.content, secs = c.sections, total = hyCounts(c).points;
  const st = Array.isArray(d.students) ? d.students : [], n = st.length;
  if(!n) return `<div class="empty-state" style="padding:22px;"><p>لا يوجد طلاب فتحوا هذا الملف بعد.</p></div>`;
  const doneMap = d.done || {}, wrongMap = d.wrong || {}, now = Date.now();
  const active7 = st.filter(x => now - Number(x.updated || 0) <= 7 * 864e5).length;
  const avgPct = total ? Math.round(st.reduce((a, x) => a + Math.min(Number(x.done) || 0, total), 0) / (n * total) * 100) : 0;
  const finished = total ? st.filter(x => (Number(x.done) || 0) >= total).length : 0;
  const quizzers = st.filter(x => Number(x.attempts) > 0);
  const avgBest = quizzers.length ? Math.round(quizzers.reduce((a, x) => a + (Number(x.best) || 0), 0) / quizzers.length) : null;
  const card = (v, l) => `<div class="hy-st-card"><b>${v}</b><span>${l}</span></div>`;
  const pct = x => Math.max(0, Math.min(100, x));

  const secRows = secs.map((sec, si) => {
    let sum = 0; sec.points.forEach((p, pi) => { sum += Number(doneMap['s' + si + 'p' + pi]) || 0; });
    const p = sec.points.length ? Math.round(sum / (sec.points.length * n) * 100) : 0;
    return `<div class="hy-st-row"><span>${escapeHtml(sec.title)}</span><b>${p}%</b><div class="hy-st-bar" style="grid-column:1/-1;"><i style="width:${pct(p)}%"></i></div></div>`;
  }).join('');

  const missed = Object.keys(wrongMap).filter(k => /^m\d+$/.test(k) && c.mcqs[Number(k.slice(1))])
    .map(k => ({ i: Number(k.slice(1)), n: Number(wrongMap[k]) || 0 })).filter(x => x.n > 0)
    .sort((a, b) => b.n - a.n).slice(0, 8);
  const missedRows = missed.map(x => {
    const q = c.mcqs[x.i], txt = examStripHtml(q.q);
    let where = '';
    const m = /^s(\d+)p(\d+)$/.exec(q.ref || '');
    if(m && secs[Number(m[1])]) where = `<div class="hint" style="margin:2px 0 0;">📖 ${escapeHtml(secs[Number(m[1])].title)}</div>`;
    return `<div class="hy-st-row"><span>${escapeHtml(txt.length > 120 ? txt.slice(0, 120) + '…' : txt)}${where}</span><b>${x.n} (${Math.round(x.n / n * 100)}%)</b></div>`;
  }).join('');

  const rows = st.slice(0, 100).map(x => {
    const p = total ? Math.round(Math.min(Number(x.done) || 0, total) / total * 100) : 0;
    return `<tr><td>${escapeHtml(x.name || '—')}</td><td dir="ltr">${escapeHtml(x.phone || '—')}</td><td>${p}%</td><td>${Number(x.attempts) ? (Number(x.best) || 0) + '%' : '—'}</td><td>${Number(x.attempts) || 0}</td><td>${examFmtDate(Number(x.updated) || 0)}</td></tr>`;
  }).join('');

  return `
    <div class="hy-st-grid">
      ${card(n, 'طالب فتح الملف')}${card(active7, 'نشط آخر 7 أيام')}${card(avgPct + '%', 'متوسط الإنجاز')}
      ${card(finished, 'أنهى كل النقاط')}${card(quizzers.length, 'أنهى الكويز')}${card(avgBest == null ? '—' : avgBest + '%', 'متوسط أفضل علامة')}
    </div>
    <div class="hy-st-h">الإنجاز حسب القسم</div>${secRows || '<p class="hint">لا توجد أقسام.</p>'}
    <div class="hy-st-h">أكثر الأسئلة غلطًا <small class="hint">(عدد الطلاب اللي سؤالهم لسا مغلوط حاليًا)</small></div>
    ${missedRows || '<p class="hint">لا توجد أخطاء مسجّلة بعد.</p>'}
    <div class="hy-st-h">الطلاب${n > 100 ? ' (آخر 100 نشاطًا)' : ''}</div>
    <div class="hy-st-table"><table><thead><tr><th>الاسم</th><th>الهاتف</th><th>الإنجاز</th><th>أفضل علامة</th><th>محاولات</th><th>آخر نشاط</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

/* ============================ جهة الطالب ============================ */
function hyEmptyProg(){ return { done:{}, marks:{}, cards:{}, wrong:{}, hl:{}, quiz:{ best:0, last:0, attempts:0 }, days:[] }; }
function hyNewRun(id){
  return { id, loading:false, loaded:false, userKey:null, item:null, error:'', prog:hyEmptyProg(), uid:null,
    tab:'review', query:'', hyOnly:false, open:null, fc:null, qz:null };
}
async function hyUid(r){
  if(r.uid) return r.uid;
  try{ const { data } = await supabaseClient.auth.getSession(); r.uid = (data && data.session && data.session.user && data.session.user.id) || null; }catch(e){}
  return r.uid;
}
async function hyLoadProgress(r){
  let local = null, remote = null;
  try{ local = JSON.parse(localStorage.getItem(hyLocalKey(r)) || 'null'); }catch(e){}
  try{
    const uid = await hyUid(r);
    if(uid){
      const { data, error } = await supabaseClient.from('high_yield_progress').select('data').eq('hy_id', r.id).eq('user_id', uid).maybeSingle();
      if(!error && data) remote = data.data;
    }
  }catch(e){}
  return Object.assign(hyEmptyProg(), local || {}, remote || {});
}
function hySave(){ clearTimeout(hySaveTimer); hySaveTimer = setTimeout(hyFlush, 900); }
async function hyFlush(){
  clearTimeout(hySaveTimer); hySaveTimer = null;
  const r = hyRun; if(!r || !r.item || !r.prog) return;
  try{ localStorage.setItem(hyLocalKey(r), JSON.stringify(r.prog)); }catch(e){}
  try{
    const uid = await hyUid(r); if(!uid || isAdminSession()) return;   /* معاينة المشرف ما تنحفظ حتى ما تلوّث الإحصائيات */
    await supabaseClient.from('high_yield_progress').upsert({ user_id:uid, hy_id:r.id, data:r.prog, updated_at:new Date().toISOString() }, { onConflict:'user_id,hy_id' });
  }catch(e){ console.warn('hy progress save failed', e); }
}
function hyTouchDay(){
  const days = hyRun.prog.days, t = hyToday();
  if(!days.includes(t)){ days.push(t); if(days.length > 120) days.splice(0, days.length - 120); }
}

async function hyEnsureLoaded(id){
  const r = hyRun; if(!r || !state.session) return;
  const key = hyUserKey();
  if(r.loading || (r.loaded && r.userKey === key)) return;
  r.loading = true; r.userKey = key;
  try{
    const { data, error } = await supabaseClient.from('high_yields').select('*').eq('id', id).maybeSingle();
    if(error) throw error;
    if(data && (data.active !== false || isAdminSession())){
      r.item = hyMapRow(data); r.error = '';
      r.prog = await hyLoadProgress(r);
      if(state.session.type === 'student' && !r.prog.opened){ r.prog.opened = Date.now(); hySave(); }   /* يُحسب كطالب فتح الملف حتى لو ما تفاعل */
    }else{ r.item = null; r.error = 'This file does not exist or is not available right now.'; }
  }catch(e){ console.error('hy load failed', e); r.item = null; r.error = hyErrMsg(e); }
  r.loading = false; r.loaded = true;
  if(hyRun === r && hyIdFromRoute(currentRoute()) === id) render();
}

function hyWatermarkCss(){
  const s = state.session; if(!s || s.type !== 'student') return '';
  const label = String((s.name || '') + '  •  ' + (s.phone || '')).replace(/[<>&"']/g, '');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='200'><text x='20' y='110' transform='rotate(-24 160 100)' font-family='sans-serif' font-size='15' fill='#808080' fill-opacity='0.09'>${label}</text></svg>`;
  return `background-image:url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}");`;
}

function pageHighYield(id){
  if(!supabaseClient) return `<section class="section"><div class="hy-wrap"><div class="empty-state"><h3>إعدادات الاتصال غير مكتملة</h3></div></div></section>`;
  if(!hyRun || hyRun.id !== id) hyRun = hyNewRun(id);
  const r = hyRun;
  const wrap = inner => `<section class="section"><div class="hy-wrap">${inner}</div></section>`;
  if(!state.session){
    return wrap(`<div class="wizard-card" style="text-align:center;"><h3>🔥 High Yield</h3>
      <p class="hint">This content is available to registered students only. Please log in to your account to continue.</p>
      <a href="/login" class="btn teal solid">Log in / Sign up</a></div>`);
  }
  if(!r.loaded || r.userKey !== hyUserKey()){
    return wrap(`<div class="wizard-card" style="text-align:center;"><span class="loading-dot"></span> Loading...</div>`);
  }
  if(!r.item) return wrap(`<div class="empty-state"><h3>Content unavailable</h3><p>${escapeHtml(r.error || 'Please check the link or contact the admin.')}</p></div>`);
  const c = r.item.content;
  const tabs = [['review','📖 Review', true], ['cards','🃏 Flashcards', c.flashcards.length > 0], ['quiz','❓ Quiz', c.mcqs.length > 0], ['saved','⭐ Saved', true]]
    .filter(t => t[2]).map(t => `<button type="button" class="hy-tab ${r.tab === t[0] ? 'on' : ''}" data-hy-tab="${t[0]}">${t[1]}</button>`).join('');
  return wrap(`
    ${hyWatermarkCss() ? `<div class="hy-wm" style="${hyWatermarkCss()}"></div>` : ''}
    <div id="hyRoot">
      <div class="hy-top">
        <div class="hy-title">🔥 ${escapeHtml(r.item.title)}</div>
        <div class="hy-chips"><span class="hy-chip" id="hyStreakChip"></span><span class="hy-chip" id="hyPctChip"></span></div>
        <div class="hy-bar"><i id="hyBarFill"></i></div>
        <div class="hy-tabs">${tabs}</div>
      </div>
      <div id="hyBody"></div>
    </div>`);
}

function hyPointKeys(){
  const keys = [];
  hyRun.item.content.sections.forEach((sec, si) => sec.points.forEach((p, pi) => keys.push('s' + si + 'p' + pi)));
  return keys;
}
function hyUpdateTop(){
  const r = hyRun; if(!r || !r.item) return;
  const keys = hyPointKeys(), done = keys.filter(k => r.prog.done[k]).length;
  const pct = keys.length ? Math.round(done / keys.length * 100) : 0;
  const st = hyStreak(r.prog.days);
  const a = document.getElementById('hyStreakChip'), b = document.getElementById('hyPctChip'), f = document.getElementById('hyBarFill');
  if(a) a.textContent = st ? ('🔥 ' + st + (st === 1 ? '-day streak' : '-day streak')) : '🔥 Start your streak today';
  if(b) b.textContent = keys.length ? ('✓ ' + done + '/' + keys.length + ' (' + pct + '%)') : '—';
  if(f) f.style.width = pct + '%';
}

function hyPointHtml(p, key){
  const r = hyRun, done = !!r.prog.done[key], mk = !!r.prog.marks[key];
  if(!r.arOpen) r.arOpen = new Set();
  const arOn = !!p.ar && (r.arAll || r.arOpen.has(key));
  return `<div class="hy-pt ${p.hy ? 'hy' : ''} ${done ? 'done' : ''}" data-k="${key}">
    <div class="hy-pt-text">${p.hy ? '<span class="hy-fire">🔥</span> ' : ''}<span class="hy-txt" data-hl-k="${key}">${p.text}</span></div>
    ${p.mnemonic ? `<div class="hy-mn">💡 <span class="hy-txt" data-hl-k="${key}:m">${p.mnemonic}</span></div>` : ''}
    ${p.ar ? `<div class="hy-ar" dir="rtl" data-ar-box="${key}" ${arOn ? '' : 'hidden'}><span class="hy-ar-tag">🇯🇴 شرح بالعربي</span><span class="hy-txt" data-hl-k="${key}:a">${p.ar}</span></div>` : ''}
    <div class="hy-pt-act">
      ${p.ar ? `<button type="button" class="hy-mini ar ${arOn ? 'on' : ''}" data-hy-ar="${key}">${arOn ? 'إخفاء العربي' : 'اشرحلي بالعربي'}</button>` : ''}
      <button type="button" class="hy-mini ${done ? 'on' : ''}" data-hy-done="${key}">${done ? '✓ Got it' : 'Got it?'}</button>
      <button type="button" class="hy-mini star ${mk ? 'on' : ''}" data-hy-mark="${key}" title="Save">${mk ? '★' : '☆'}</button>
    </div></div>`;
}
function hyReviewHtml(){
  const r = hyRun, c = r.item.content;
  if(!r.open) r.open = new Set(c.sections.length ? [0] : []);
  const secs = c.sections.map((sec, si) => `
    <details class="hy-sec" data-sec="${si}" ${r.open.has(si) ? 'open' : ''}>
      <summary><span>${escapeHtml(sec.title)}</span><small>${sec.points.filter((p, pi) => r.prog.done['s' + si + 'p' + pi]).length}/${sec.points.length}</small></summary>
      <div class="hy-sec-body">
        ${sec.points.map((p, pi) => hyPointHtml(p, 's' + si + 'p' + pi)).join('')}
        ${sec.table ? `<div class="hy-table">${sec.table}</div>` : ''}
      </div></details>`).join('');
  return `
    ${r.fromQuiz ? `<div class="hy-back"><button type="button" class="btn small teal solid" data-hy-backquiz>↩ Back to the quiz</button></div>` : ''}
    ${c.summary ? `<div class="hy-summary">${c.summary}</div>` : ''}
    <div class="hy-tools">
      <input type="search" id="hySearch" placeholder="🔎 Search this file..." value="${escapeHtml(r.query)}">
      <label class="hy-toggle"><input type="checkbox" id="hyOnlyChk" ${r.hyOnly ? 'checked' : ''}> 🔥 High Yield only (quick review)</label>
      <label class="hy-toggle"><input type="checkbox" id="hyHlOnlyChk" ${r.hlOnly ? 'checked' : ''}> 🖍️ My highlights only (<span id="hyHlCount">${hyHlTotal()}</span>)</label>
      ${c.sections.some(sec => sec.points.some(p => p.ar)) ? `<label class="hy-toggle"><input type="checkbox" id="hyArAllChk" ${r.arAll ? 'checked' : ''}> 🇯🇴 عرض الشرح بالعربي لكل النقاط</label>` : ''}
    </div>
    <div class="hy-hl-hint">🖍️ Select any text to highlight it — tap a highlight to change its color or remove it. 🟡 Important · 🔴 Not understood · 🟢 Memorized</div>
    <div id="hyNoRes" class="empty-state" hidden style="padding:18px;"><p>No matching results.</p></div>
    ${secs || '<div class="empty-state"><p>No sections in this file.</p></div>'}`;
}
function hyApplyFilter(){
  const r = hyRun; if(!r) return;
  const q = (r.query || '').trim().toLowerCase();
  let any = false;
  document.querySelectorAll('#hyBody .hy-sec').forEach(sec => {
    let vis = 0;
    sec.querySelectorAll('.hy-pt').forEach(p => {
      const ok = (!r.hyOnly || p.classList.contains('hy')) && (!r.hlOnly || !!p.querySelector('mark.hy-hl')) && (!q || p.textContent.toLowerCase().includes(q));
      p.hidden = !ok; if(ok) vis++;
    });
    const tbl = sec.querySelector('.hy-table');
    if(tbl){
      tbl.hidden = !!(r.hyOnly || r.hlOnly || (q && !tbl.textContent.toLowerCase().includes(q)));
      if(!tbl.hidden && q) vis++;
    }
    sec.hidden = (r.hyOnly || r.hlOnly || q) ? vis === 0 : false;
    if(q && vis > 0) sec.open = true;
    if(!sec.hidden) any = true;
  });
  const nr = document.getElementById('hyNoRes'); if(nr) nr.hidden = any || !(r.hyOnly || r.hlOnly || q);
}

function hyCardMastered(i){ const st = hyRun.prog.cards['c' + i]; return !!(st && st.box >= 3); }
function hyBuildQueue(all){
  const now = Date.now(), idx = [];
  hyRun.item.content.flashcards.forEach((c, i) => { const st = hyRun.prog.cards['c' + i]; if(all || !st || st.due <= now) idx.push(i); });
  return hyShuffle(idx);
}
function hyCardsHtml(){
  const r = hyRun, cards = r.item.content.flashcards;
  if(!r.fc) r.fc = { queue: hyBuildQueue(false), pos:0, flipped:false };
  const fc = r.fc;
  const mastered = cards.filter((c, i) => hyCardMastered(i)).length;
  if(fc.pos >= fc.queue.length){
    return `<div class="wizard-card hy-center"><h3>🎉 You're done for today</h3>
      <p class="hint">You've mastered ${mastered} of ${cards.length} cards. Harder cards will come back automatically at the right time.</p>
      <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
        <button class="btn" data-hy-fcprev>← Previous card</button>
        <button class="btn teal solid" data-hy-fc-all>🔁 Review all cards</button></div></div>`;
  }
  const c = cards[fc.queue[fc.pos]];
  return `
    <div class="hy-fc-meta">Card ${fc.pos + 1} of ${fc.queue.length} • Mastered ${mastered}/${cards.length}</div>
    <div class="hy-fc ${fc.flipped ? 'flipped' : ''}" data-hy-flip>
      <div class="hy-fc-lbl">${fc.flipped ? 'Answer' : 'Question'}</div>
      <div class="hy-fc-txt">${fc.flipped ? c.a : c.q}</div>
      ${fc.flipped ? '' : '<div class="hint" style="margin:14px 0 0;">Tap to reveal the answer</div>'}
    </div>
    ${fc.flipped ? `<div class="hy-rate">
      <button class="hy-rate-btn bad" data-hy-rate="forgot">😵 Forgot</button>
      <button class="hy-rate-btn mid" data-hy-rate="unsure">🤔 Unsure</button>
      <button class="hy-rate-btn good" data-hy-rate="know">✅ Knew it</button></div>` : ''}
    ${fc.pos > 0 ? `<div style="margin-top:12px;"><button class="btn small" data-hy-fcprev>← Previous card</button></div>` : ''}`;
}
function hyRate(kind){
  const r = hyRun, fc = r.fc; if(!fc || fc.pos >= fc.queue.length) return;
  const i = fc.queue[fc.pos], key = 'c' + i, now = Date.now();
  const st = r.prog.cards[key] || { box:0, due:0 };
  if(kind === 'know'){ st.box = Math.min(st.box + 1, HY_INTERVALS_DAYS.length); st.due = now + HY_INTERVALS_DAYS[st.box - 1] * 864e5; }
  else if(kind === 'unsure'){ st.due = now + 6 * 36e5; fc.queue.push(i); }
  else { st.box = 0; st.due = now; fc.queue.splice(Math.min(fc.pos + 4, fc.queue.length), 0, i); }
  r.prog.cards[key] = st;
  fc.pos++; fc.flipped = false;
  hyTouchDay(); hySave(); hyDraw();
}

function hyQzScore(){
  const qz = hyRun.qz, qs = hyRun.item.content.mcqs;
  return qz.order.filter((qi, p) => qz.answers[p] === qs[qi].correct).length;
}
function hyQuizHtml(){
  const r = hyRun, qs = r.item.content.mcqs, wrongIdx = qs.map((q, i) => i).filter(i => r.prog.wrong['m' + i]);
  const qz = r.qz;
  if(!qz){
    const b = r.prog.quiz;
    return `<div class="wizard-card hy-center"><h3>❓ Test yourself</h3>
      <p class="hint">${qs.length} questions from this file, with an explanation for every answer.${b.attempts ? ` Your best score: <b>${b.best}%</b> (${b.attempts} attempt${b.attempts > 1 ? 's' : ''})` : ''}</p>
      <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
        <button class="btn teal solid" data-hy-qstart="all">Start quiz</button>
        ${wrongIdx.length ? `<button class="btn" data-hy-qstart="wrong">🔁 Review my mistakes (${wrongIdx.length})</button>` : ''}
      </div></div>`;
  }
  if(qz.pos >= qz.order.length){
    const score = hyQzScore(), pct = Math.round(score / qz.order.length * 100);
    return `<div class="wizard-card hy-center"><h3>${pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'} Your score: ${pct}%</h3>
      <p class="hint">You answered ${score} of ${qz.order.length} correctly.</p>
      ${hyWeakPointsHtml()}
      <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
        <button class="btn" data-hy-qprev>← Previous question</button>
        <button class="btn teal solid" data-hy-qstart="all">Retake quiz</button>
        ${wrongIdx.length ? `<button class="btn" data-hy-qstart="wrong">🔁 Review my mistakes (${wrongIdx.length})</button>` : ''}
        <button class="btn" data-hy-qexit>Back</button></div></div>`;
  }
  const qi = qz.order[qz.pos], q = qs[qi], picked = qz.answers[qz.pos], answered = picked != null;
  return `<div class="wizard-card">
    <div class="hy-fc-meta">Question ${qz.pos + 1} of ${qz.order.length}</div>
    <div class="hy-q">${q.q}</div>
    ${q.options.map((o, oi) => {
      let cls = '';
      if(answered){ if(oi === q.correct) cls = 'right'; else if(oi === picked) cls = 'wrong'; }
      return `<button type="button" class="hy-opt ${cls}" data-hy-opt="${oi}" ${answered ? 'disabled' : ''}><b>${String.fromCharCode(65 + oi)}</b><span>${o}</span></button>`;
    }).join('')}
    ${answered ? `<div class="hy-expl ${picked === q.correct ? 'ok' : 'bad'}"><b>${picked === q.correct ? '✅ Correct' : '❌ Incorrect'}</b>${q.explanation ? '<div>' + q.explanation + '</div>' : ''}${(picked !== q.correct && hyRefOk(q.ref)) ? '<div style="margin-top:10px;"><button type="button" class="hy-mini hy-goto" data-hy-goto="' + q.ref + '">📖 Review this point</button></div>' : ''}</div>` : ''}
    <div class="hy-nav">
      ${qz.pos > 0 ? `<button class="btn" data-hy-qprev>← Previous</button>` : '<span></span>'}
      ${answered ? `<button class="btn teal solid" data-hy-qnext>${qz.pos + 1 >= qz.order.length ? 'See result' : 'Next →'}</button>` : ''}
    </div>
  </div>`;
}
function hyQuizStart(mode){
  const r = hyRun, qs = r.item.content.mcqs;
  let order = qs.map((q, i) => i);
  if(mode === 'wrong') order = order.filter(i => r.prog.wrong['m' + i]);
  if(!order.length) order = qs.map((q, i) => i);
  r.qz = { order: hyShuffle(order), pos:0, answers:{}, mode, recorded:false };
  hyDraw();
}
function hyQuizPick(oi){
  const r = hyRun, qz = r.qz; if(!qz || qz.answers[qz.pos] != null) return;
  const qi = qz.order[qz.pos], q = r.item.content.mcqs[qi];
  qz.answers[qz.pos] = oi;
  if(oi === q.correct) delete r.prog.wrong['m' + qi]; else r.prog.wrong['m' + qi] = 1;
  hyTouchDay(); hySave(); hyDraw();
}
function hyQuizNext(){
  const r = hyRun, qz = r.qz; if(!qz) return;
  qz.pos++;
  if(qz.pos >= qz.order.length && qz.mode === 'all' && !qz.recorded){
    qz.recorded = true;
    const pct = Math.round(hyQzScore() / qz.order.length * 100), b = r.prog.quiz;
    b.last = pct; b.best = Math.max(b.best || 0, pct); b.attempts = (b.attempts || 0) + 1; hySave();
  }
  hyDraw();
}
function hyQuizPrev(){
  const qz = hyRun.qz; if(!qz || qz.pos <= 0) return;
  qz.pos--; hyDraw();
}
function hyCardPrev(){
  const fc = hyRun.fc; if(!fc || fc.pos <= 0) return;
  fc.pos = Math.min(fc.pos, fc.queue.length) - 1; fc.flipped = false; hyDraw();
}

function hySavedHtml(){
  const r = hyRun, rows = [];
  r.item.content.sections.forEach((sec, si) => sec.points.forEach((p, pi) => {
    const k = 's' + si + 'p' + pi;
    if(r.prog.marks[k]) rows.push(`<div class="hy-saved-sec">${escapeHtml(sec.title)}</div>` + hyPointHtml(p, k));
  }));
  return rows.length ? rows.join('') : `<div class="empty-state"><h3>Nothing saved yet</h3><p>Tap ☆ on any point in Review and it will appear here.</p></div>`;
}

/* ---------- ربط أسئلة الكويز بالنقاط ---------- */
function hyRefOk(ref){
  const m = /^s(\d+)p(\d+)$/.exec(ref || ''); if(!m || !hyRun || !hyRun.item) return false;
  const sec = hyRun.item.content.sections[Number(m[1])];
  return !!(sec && sec.points[Number(m[2])]);
}
function hyGoto(ref){
  const r = hyRun; if(!r || !r.item || !hyRefOk(ref)) return;
  const si = Number(/^s(\d+)p/.exec(ref)[1]);
  r.tab = 'review'; r.query = ''; r.hyOnly = false; r.hlOnly = false;
  r.fromQuiz = !!r.qz;                      /* لو جاي من الكويز نعرض زر الرجوع */
  if(!r.open) r.open = new Set();
  r.open.add(si);
  hyDraw();
  requestAnimationFrame(() => {
    const el = document.querySelector('#hyBody .hy-pt[data-k="' + ref + '"]'); if(!el) return;
    el.scrollIntoView({ block:'center', behavior:'smooth' });
    el.classList.add('hy-flash'); setTimeout(() => el.classList.remove('hy-flash'), 2300);
  });
}
function hyWeakPointsHtml(){
  const r = hyRun, qz = r.qz, qs = r.item.content.mcqs, secs = r.item.content.sections, seen = new Set(), rows = [];
  qz.order.forEach((qi, p) => {
    const q = qs[qi];
    if(qz.answers[p] == null || qz.answers[p] === q.correct || !hyRefOk(q.ref) || seen.has(q.ref)) return;
    seen.add(q.ref);
    const m = /^s(\d+)p(\d+)$/.exec(q.ref), sec = secs[Number(m[1])], txt = examStripHtml(sec.points[Number(m[2])].text);
    rows.push(`<button type="button" class="hy-weak" data-hy-goto="${q.ref}"><small>${escapeHtml(sec.title)}</small><span>${escapeHtml(txt.length > 90 ? txt.slice(0, 90) + '…' : txt)}</span></button>`);
  });
  return rows.length ? `<div class="hy-weak-box"><div class="hy-weak-ttl">📖 Points to review (${rows.length})</div>${rows.join('')}</div>` : '';
}

function hyDraw(){
  const r = hyRun, body = document.getElementById('hyBody'); if(!r || !r.item || !body) return;
  document.querySelectorAll('.hy-tab').forEach(b => b.classList.toggle('on', b.dataset.hyTab === r.tab));
  body.innerHTML = r.tab === 'cards' ? hyCardsHtml() : r.tab === 'quiz' ? hyQuizHtml() : r.tab === 'saved' ? hySavedHtml() : hyReviewHtml();
  hyHlHide(); hyPaintAll();
  if(r.tab === 'review'){
    hyApplyFilter();
    body.querySelectorAll('details.hy-sec').forEach(d => d.addEventListener('toggle', () => {
      const si = Number(d.dataset.sec); if(d.open) r.open.add(si); else r.open.delete(si);
    }));
  }
  hyUpdateTop();
}

function bindHyEvents(id){
  const r = hyRun; if(!r) return;
  if(!state.session){ setAfterLoginRoute('hy/' + id); return; }
  hyEnsureLoaded(id);
  const root = document.getElementById('hyRoot'); if(!root || !r.item) return;
  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-hy-tab],[data-hy-done],[data-hy-mark],[data-hy-ar],[data-hy-flip],[data-hy-rate],[data-hy-fc-all],[data-hy-qstart],[data-hy-opt],[data-hy-qnext],[data-hy-qexit],[data-hy-qprev],[data-hy-fcprev],[data-hy-goto],[data-hy-backquiz]');
    if(!t) return;
    const d = t.dataset;
    if(d.hyTab){ r.tab = d.hyTab; r.fromQuiz = false; hyDraw(); window.scrollTo({ top:0, behavior:'smooth' }); }
    else if(d.hyDone){
      const k = d.hyDone; if(r.prog.done[k]) delete r.prog.done[k]; else r.prog.done[k] = 1;
      hyTouchDay(); hySave();
      document.querySelectorAll('[data-k="' + k + '"]').forEach(row => {
        row.classList.toggle('done', !!r.prog.done[k]);
        const b = row.querySelector('[data-hy-done]'); if(b){ b.classList.toggle('on', !!r.prog.done[k]); b.textContent = r.prog.done[k] ? '✓ Got it' : 'Got it?'; }
      });
      const si = Number(k.slice(1, k.indexOf('p'))), sec = r.item.content.sections[si], el = document.querySelector('.hy-sec[data-sec="' + si + '"] summary small');
      if(el && sec) el.textContent = sec.points.filter((p, pi) => r.prog.done['s' + si + 'p' + pi]).length + '/' + sec.points.length;
      hyUpdateTop();
    }
    else if(d.hyAr){
      const k = d.hyAr; if(!r.arOpen) r.arOpen = new Set();
      if(r.arOpen.has(k)) r.arOpen.delete(k); else r.arOpen.add(k);
      const on = r.arAll || r.arOpen.has(k);
      document.querySelectorAll('[data-ar-box="' + k + '"]').forEach(b => { b.hidden = !on; });
      document.querySelectorAll('[data-hy-ar="' + k + '"]').forEach(b => { b.classList.toggle('on', on); b.textContent = on ? 'إخفاء العربي' : 'اشرحلي بالعربي'; });
    }
    else if(d.hyMark){
      const k = d.hyMark; if(r.prog.marks[k]) delete r.prog.marks[k]; else r.prog.marks[k] = 1;
      hySave();
      if(r.tab === 'saved') hyDraw();
      else document.querySelectorAll('[data-hy-mark="' + k + '"]').forEach(b => { b.classList.toggle('on', !!r.prog.marks[k]); b.textContent = r.prog.marks[k] ? '★' : '☆'; });
    }
    else if(t.hasAttribute('data-hy-flip')){ r.fc.flipped = true; hyDraw(); }
    else if(d.hyRate) hyRate(d.hyRate);
    else if(t.hasAttribute('data-hy-fc-all')){ r.fc = { queue: hyBuildQueue(true), pos:0, flipped:false }; hyDraw(); }
    else if(d.hyGoto) hyGoto(d.hyGoto);
    else if(t.hasAttribute('data-hy-backquiz')){ r.fromQuiz = false; r.tab = 'quiz'; hyDraw(); window.scrollTo({ top:0, behavior:'smooth' }); }
    else if(d.hyQstart) hyQuizStart(d.hyQstart);
    else if(d.hyOpt != null) hyQuizPick(Number(d.hyOpt));
    else if(t.hasAttribute('data-hy-qnext')) hyQuizNext();
    else if(t.hasAttribute('data-hy-qprev')) hyQuizPrev();
    else if(t.hasAttribute('data-hy-fcprev')) hyCardPrev();
    else if(t.hasAttribute('data-hy-qexit')){ r.qz = null; hyDraw(); }
  });
  root.addEventListener('input', (e) => { if(e.target.id === 'hySearch'){ r.query = e.target.value; hyApplyFilter(); } });
  root.addEventListener('change', (e) => {
    if(e.target.id === 'hyOnlyChk'){ r.hyOnly = e.target.checked; hyApplyFilter(); }
    else if(e.target.id === 'hyHlOnlyChk'){ r.hlOnly = e.target.checked; hyApplyFilter(); }
    else if(e.target.id === 'hyArAllChk'){
      r.arAll = e.target.checked;
      document.querySelectorAll('#hyBody [data-ar-box]').forEach(b => {
        const k = b.dataset.arBox, on = r.arAll || (r.arOpen && r.arOpen.has(k));
        b.hidden = !on;
        document.querySelectorAll('[data-hy-ar="' + k + '"]').forEach(x => { x.classList.toggle('on', on); x.textContent = on ? 'إخفاء العربي' : 'اشرحلي بالعربي'; });
      });
    }
  });
  hyDraw();
}

function injectHyStyles(){
  if(document.getElementById('hyStyles')) return;
  const style = document.createElement('style');
  style.id = 'hyStyles';
  style.textContent = `
    .hy-wrap{ max-width: 820px; margin: 0 auto; padding: 0 14px; direction:ltr; text-align:left; font-family:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif; }
    .hy-nav{ display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:14px; }
    .hy-wrap [hidden]{ display:none !important; }
    .hy-wm{ position:fixed; inset:0; pointer-events:none; z-index:40; }
    .hy-top{ position:sticky; top:0; z-index:30; background:var(--card); border:1px solid var(--border); border-radius:16px; padding:12px 14px; margin-bottom:14px; box-shadow:0 4px 16px rgba(0,0,0,.05); }
    .hy-title{ font-weight:800; font-size:16px; margin-bottom:8px; }
    .hy-chips{ display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px; }
    .hy-chip{ font-size:12.5px; font-weight:800; padding:4px 10px; border-radius:999px; background:var(--teal-light); color:var(--teal); }
    .hy-chip.ok{ background:color-mix(in srgb, var(--teal) 16%, var(--card)); color:var(--teal); }
    .hy-chip.off{ background:var(--bg); color:var(--muted); border:1px solid var(--border); }
    .hy-bar{ height:7px; border-radius:99px; background:var(--bg); border:1px solid var(--border); overflow:hidden; margin-bottom:10px; }
    .hy-bar i{ display:block; height:100%; width:0; background:linear-gradient(90deg, var(--teal), #f59e0b); transition:width .35s; }
    .hy-tabs{ display:flex; gap:6px; overflow-x:auto; padding-bottom:2px; }
    .hy-tab{ flex:1; white-space:nowrap; font-family:inherit; font-weight:800; font-size:13px; padding:9px 12px; border-radius:10px; border:1.5px solid var(--border); background:var(--bg); color:var(--ink); cursor:pointer; }
    .hy-tab.on{ background:var(--teal); border-color:var(--teal); color:#fff; }
    .hy-summary{ background:var(--teal-light); color:var(--ink); border-radius:14px; padding:12px 14px; font-size:14px; line-height:1.8; margin-bottom:12px; }
    .hy-tools{ display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:12px; }
    .hy-tools input[type=search]{ flex:1; min-width:180px; padding:10px 12px; border-radius:12px; border:1.5px solid var(--border); background:var(--card); color:var(--ink); font-family:inherit; font-size:14px; }
    .hy-toggle{ display:flex; gap:6px; align-items:center; font-size:13px; font-weight:700; cursor:pointer; }
    .hy-sec{ background:var(--card); border:1px solid var(--border); border-radius:14px; margin-bottom:10px; overflow:hidden; }
    .hy-sec summary{ cursor:pointer; list-style:none; padding:13px 14px; font-weight:800; font-size:15px; display:flex; justify-content:space-between; gap:10px; align-items:center; }
    .hy-sec summary::-webkit-details-marker{ display:none; }
    .hy-sec summary small{ color:var(--teal); background:var(--teal-light); padding:2px 9px; border-radius:99px; font-size:12px; }
    .hy-sec-body{ padding:0 12px 12px; }
    .hy-pt{ border:1px solid var(--border); border-radius:12px; padding:11px 12px; margin-top:8px; background:var(--bg); transition:background .2s, border-color .2s; }
    .hy-pt.hy{ border-inline-start:4px solid #f59e0b; }
    .hy-pt.done{ background:color-mix(in srgb, var(--teal) 10%, var(--card)); border-color:var(--teal); }
    .hy-pt-text{ font-size:14.5px; line-height:1.85; }
    .hy-fire{ font-size:13px; }
    .hy-mn{ margin-top:8px; padding:8px 10px; border-radius:10px; background:#fef3c7; color:#92400e; font-size:13px; line-height:1.7; }
    .hy-pt-act{ display:flex; gap:8px; margin-top:9px; }
    .hy-mini{ font-family:inherit; font-size:12.5px; font-weight:800; padding:5px 12px; border-radius:99px; border:1.5px solid var(--border); background:var(--card); color:var(--ink); cursor:pointer; }
    .hy-mini.on{ background:var(--teal); border-color:var(--teal); color:#fff; }
    .hy-mini.star.on{ background:#f59e0b; border-color:#f59e0b; }
    .hy-ar{ margin-top:8px; padding:10px 12px; border-radius:10px; background:#ecfeff; border:1px solid #a5f3fc; color:#134e4a; font-size:14px; line-height:1.9; text-align:right; }
    .hy-ar[hidden]{ display:none; }
    .hy-ar-tag{ display:block; font-size:11.5px; font-weight:800; color:#0e7490; margin-bottom:3px; }
    .hy-mini.ar{ border-color:#0e7490; color:#0e7490; }
    .hy-mini.ar.on{ background:#0e7490; border-color:#0e7490; color:#fff; }
    .hy-table{ overflow-x:auto; margin-top:10px; }
    .hy-table table{ border-collapse:collapse; width:100%; min-width:420px; font-size:13.5px; }
    .hy-table th, .hy-table td{ border:1px solid var(--border); padding:8px 10px; text-align:start; }
    .hy-table th{ background:var(--bg); }
    .hy-saved-sec{ font-weight:800; font-size:13px; color:var(--teal); margin:14px 0 -2px; }
    .hy-center{ text-align:center; }
    .hy-fc-meta{ font-size:12.5px; color:var(--muted); margin-bottom:8px; font-weight:700; }
    .hy-fc{ min-height:220px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:24px 18px; border-radius:20px; border:2px solid var(--border); background:var(--card); cursor:pointer; user-select:none; }
    .hy-fc.flipped{ border-color:var(--teal); background:color-mix(in srgb, var(--teal) 8%, var(--card)); }
    .hy-fc-lbl{ font-size:12px; font-weight:800; color:var(--teal); margin-bottom:10px; }
    .hy-fc-txt{ font-size:18px; line-height:1.9; font-weight:700; }
    .hy-rate{ display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-top:12px; }
    .hy-rate-btn{ font-family:inherit; font-weight:800; font-size:13.5px; padding:12px 6px; border-radius:12px; border:1.5px solid var(--border); background:var(--card); color:var(--ink); cursor:pointer; }
    .hy-rate-btn.bad{ border-color:#ef4444; } .hy-rate-btn.mid{ border-color:#f59e0b; } .hy-rate-btn.good{ border-color:#16a34a; }
    .hy-q{ font-size:16.5px; font-weight:800; line-height:1.9; margin-bottom:12px; }
    .hy-opt{ display:flex; gap:10px; align-items:flex-start; width:100%; text-align:start; font-family:inherit; font-size:14.5px; line-height:1.7; padding:11px 12px; margin-bottom:8px; border-radius:12px; border:1.5px solid var(--border); background:var(--bg); color:var(--ink); cursor:pointer; }
    .hy-opt b{ min-width:24px; height:24px; border-radius:7px; background:var(--card); border:1px solid var(--border); display:inline-flex; align-items:center; justify-content:center; font-size:12px; }
    .hy-opt.right{ border-color:#16a34a; background:color-mix(in srgb, #16a34a 14%, var(--card)); }
    .hy-opt.wrong{ border-color:#ef4444; background:color-mix(in srgb, #ef4444 14%, var(--card)); }
    .hy-expl{ margin-top:10px; padding:11px 13px; border-radius:12px; font-size:14px; line-height:1.8; border:1px solid var(--border); }
    .hy-expl.ok{ background:color-mix(in srgb, #16a34a 10%, var(--card)); } .hy-expl.bad{ background:color-mix(in srgb, #ef4444 10%, var(--card)); }
    .hy-stats-row{ display:flex; gap:8px; flex-wrap:wrap; margin:10px 0; }
    .hy-stats-row span{ font-size:12.5px; font-weight:700; padding:4px 10px; border-radius:99px; background:var(--bg); border:1px solid var(--border); color:var(--muted); }
    .hy-txt{ -webkit-user-select:text; user-select:text; -webkit-touch-callout:none; }
    mark.hy-hl{ color:inherit; border-radius:4px; padding:1px 0; cursor:pointer; -webkit-box-decoration-break:clone; box-decoration-break:clone; }
    mark.hy-hl-y{ background:rgba(250,204,21,.5); }
    mark.hy-hl-r{ background:rgba(248,113,113,.42); }
    mark.hy-hl-g{ background:rgba(74,222,128,.42); }
    .hy-hl-hint{ font-size:12.5px; color:var(--muted); line-height:1.7; margin:-2px 0 12px; }
    #hyHlBar{ position:fixed; z-index:10050; display:flex; align-items:center; gap:9px; padding:7px 11px; border-radius:999px; background:#1f2937; box-shadow:0 8px 24px rgba(0,0,0,.3); direction:ltr; }
    #hyHlBar[hidden]{ display:none; }
    #hyHlBar button{ width:30px; height:30px; border-radius:50%; padding:0; cursor:pointer; -webkit-user-select:none; user-select:none; }
    #hyHlBar .hy-hl-dot{ border:2px solid rgba(255,255,255,.85); }
    #hyHlBar .hy-hl-dot.hy-hl-y{ background:#facc15; }
    #hyHlBar .hy-hl-dot.hy-hl-r{ background:#f87171; }
    #hyHlBar .hy-hl-dot.hy-hl-g{ background:#4ade80; }
    #hyHlBar .hy-hl-x{ border:0; background:rgba(255,255,255,.16); color:#fff; font-size:14px; font-weight:800; }
    .hy-goto{ border-color:#0e7490; color:#0e7490; }
    .hy-flash{ animation:hyFlash 2.3s ease-out; }
    @keyframes hyFlash{ 0%,55%{ box-shadow:0 0 0 3px #f59e0b; border-color:#f59e0b; } 100%{ box-shadow:0 0 0 0 rgba(245,158,11,0); } }
    .hy-back{ position:fixed; bottom:18px; left:50%; transform:translateX(-50%); z-index:60; }
    .hy-back .btn{ box-shadow:0 8px 22px rgba(0,0,0,.25); }
    .hy-weak-box{ text-align:start; margin:14px 0; }
    .hy-weak-ttl{ font-weight:800; font-size:14px; margin-bottom:8px; }
    .hy-weak{ display:flex; flex-direction:column; gap:2px; width:100%; text-align:start; font-family:inherit; padding:10px 12px; margin-bottom:6px; border-radius:12px; border:1.5px solid var(--border); background:var(--bg); color:var(--ink); cursor:pointer; }
    .hy-weak small{ color:var(--teal); font-weight:800; font-size:11.5px; }
    .hy-weak span{ font-size:13.5px; line-height:1.6; }
    .hy-st-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(120px,1fr)); gap:8px; margin:12px 0; }
    .hy-st-card{ background:var(--bg); border:1px solid var(--border); border-radius:12px; padding:10px 12px; text-align:center; }
    .hy-st-card b{ display:block; font-size:22px; color:var(--teal); }
    .hy-st-card span{ font-size:12px; color:var(--muted); font-weight:700; }
    .hy-st-h{ font-weight:800; font-size:14px; margin:18px 0 8px; }
    .hy-st-row{ display:grid; grid-template-columns:1fr auto; gap:4px 12px; align-items:center; margin-bottom:9px; font-size:13px; line-height:1.6; }
    .hy-st-bar{ height:8px; border-radius:99px; background:var(--bg); border:1px solid var(--border); overflow:hidden; }
    .hy-st-bar i{ display:block; height:100%; background:var(--teal); }
    .hy-st-table{ overflow:auto; max-height:280px; border:1px solid var(--border); border-radius:12px; }
    .hy-st-table table{ border-collapse:collapse; width:100%; min-width:560px; font-size:12.5px; }
    .hy-st-table th, .hy-st-table td{ padding:7px 9px; border-bottom:1px solid var(--border); text-align:start; white-space:nowrap; }
    .hy-st-table th{ position:sticky; top:0; background:var(--bg); }
    @media (max-width:560px){ .hy-rate-btn{ font-size:12px; } .hy-fc-txt{ font-size:16px; } }
  `;
  document.head.appendChild(style);
}
injectHyStyles();

/* =========================================================================
   تظليل النصوص داخل High Yield
   - الطالب يحدّد نصًا داخل أي نقطة (أو الـ mnemonic أو الشرح العربي) فيظهر شريط ألوان عائم.
   - التظليل يُخزَّن ضمن تقدّم الطالب: prog.hl = { "s2p5": [ {s,e,c,t} ], "s2p5:m": [...], "s2p5:a": [...] }
     s/e = موضع البداية والنهاية داخل نص العنصر، c = اللون (y/r/g)، t = نسخة من النص للتحقق.
   - النسخ والقص والقائمة اليمنى تبقى ممنوعة؛ الاستثناء الوحيد هو السماح بالتحديد داخل .hy-txt.
   ========================================================================= */
const HY_HL_COLORS = [['y','Important'], ['r','Not understood'], ['g','Memorized']];
const HY_HL_MAX = 300;
let hyHlState = null, hyHlBarEl = null, hyHlRaf = 0, hyHlPressed = false, hyHlPressTimer = null;

function hyHlSelectable(t){
  const el = t && t.nodeType === 3 ? t.parentElement : t;
  return !!(el && el.closest && el.closest('.hy-txt'));
}
function hyHlTotal(){
  const hl = hyRun && hyRun.prog && hyRun.prog.hl;
  if(!hl || typeof hl !== 'object') return 0;
  return Object.keys(hl).reduce((n, k) => n + (Array.isArray(hl[k]) ? hl[k].length : 0), 0);
}
function hyHlRefreshCount(){ const c = document.getElementById('hyHlCount'); if(c) c.textContent = hyHlTotal(); }

/* يشيل التظليلات الحالية من العنصر ويرسمها من جديد حسب القائمة */
function hyPaintEl(el, list){
  el.querySelectorAll('mark.hy-hl').forEach(m => m.replaceWith(...m.childNodes));
  el.normalize();
  if(!Array.isArray(list) || !list.length) return;
  const full = el.textContent;
  for(let i = list.length - 1; i >= 0; i--){            /* نصحّح المواقع لو تغيّر النص (تعديل المشرف) أو نحذف اللي ما عاد له وجود */
    const h = list[i];
    if(!h || !h.t || !(h.e > h.s)){ list.splice(i, 1); continue; }
    if(full.slice(h.s, h.e) !== h.t){
      const j = full.indexOf(h.t);
      if(j < 0){ list.splice(i, 1); continue; }
      h.s = j; h.e = j + h.t.length;
    }
  }
  list.sort((a, b) => a.s - b.s);
  for(let i = list.length - 1; i > 0; i--){ if(list[i].s < list[i - 1].e) list.splice(i, 1); }   /* ما بنسمح بتداخل */
  const nodes = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let pos = 0, n;
  while((n = w.nextNode())){ nodes.push({ n, s:pos, e:pos + n.nodeValue.length }); pos += n.nodeValue.length; }
  nodes.forEach(nd => {
    const hits = [];
    list.forEach((h, i) => { if(h.e > nd.s && h.s < nd.e) hits.push({ h, i }); });
    if(!hits.length) return;
    const txt = nd.n.nodeValue, frag = document.createDocumentFragment();
    let cur = 0;
    hits.forEach(({ h, i }) => {
      const a = Math.max(h.s, nd.s) - nd.s, b = Math.min(h.e, nd.e) - nd.s;
      if(a > cur) frag.appendChild(document.createTextNode(txt.slice(cur, a)));
      const m = document.createElement('mark');
      m.className = 'hy-hl hy-hl-' + (h.c || 'y'); m.dataset.hlI = i; m.textContent = txt.slice(a, b);
      frag.appendChild(m); cur = b;
    });
    if(cur < txt.length) frag.appendChild(document.createTextNode(txt.slice(cur)));
    nd.n.parentNode.replaceChild(frag, nd.n);
  });
}
function hyPaintAll(){
  const r = hyRun; if(!r || !r.prog) return;
  const hl = (r.prog.hl && typeof r.prog.hl === 'object') ? r.prog.hl : (r.prog.hl = {});
  document.querySelectorAll('#hyBody .hy-txt').forEach(el => hyPaintEl(el, hl[el.dataset.hlK]));
  hyHlRefreshCount();
}

/* موضع بداية/نهاية الـ Range داخل نص عنصر معيّن */
function hyHlOffsets(range, el){
  const full = document.createRange(); full.selectNodeContents(el);
  let s, e;
  if(range.compareBoundaryPoints(Range.START_TO_START, full) <= 0) s = 0;
  else { const pre = document.createRange(); pre.setStart(el, 0); pre.setEnd(range.startContainer, range.startOffset); s = pre.toString().length; }
  if(range.compareBoundaryPoints(Range.END_TO_END, full) >= 0) e = el.textContent.length;
  else { const pre = document.createRange(); pre.setStart(el, 0); pre.setEnd(range.endContainer, range.endOffset); e = pre.toString().length; }
  return [s, e];
}
/* يقصّ المجال [s,e) من قائمة التظليلات (بدون تداخل) */
function hyHlSubtract(list, s, e){
  const out = [];
  list.forEach(h => {
    if(h.e <= s || h.s >= e){ out.push(h); return; }
    if(h.s < s) out.push({ s:h.s, e:s, c:h.c, t:(h.t || '').slice(0, s - h.s) });
    if(h.e > e) out.push({ s:e, e:h.e, c:h.c, t:(h.t || '').slice(e - h.s) });
  });
  return out;
}

function hyHlBar(){
  if(hyHlBarEl) return hyHlBarEl;
  const b = document.createElement('div');
  b.id = 'hyHlBar'; b.hidden = true;
  b.innerHTML = HY_HL_COLORS.map(c => `<button type="button" class="hy-hl-dot hy-hl-${c[0]}" data-hl-c="${c[0]}" title="${c[1]}" aria-label="${c[1]}"></button>`).join('')
    + `<button type="button" class="hy-hl-x" data-hl-c="" title="Remove highlight" aria-label="Remove highlight">✕</button>`;
  b.addEventListener('mousedown', e => e.preventDefault());           /* يحافظ على التحديد بالماوس */
  b.addEventListener('pointerdown', () => {                            /* على اللمس ممكن يختفي التحديد قبل الـ click، فنثبّت الشريط لحظيًا */
    hyHlPressed = true; clearTimeout(hyHlPressTimer);
    hyHlPressTimer = setTimeout(() => { hyHlPressed = false; }, 1200);
  });
  b.addEventListener('click', e => {
    const btn = e.target.closest('[data-hl-c]'); if(!btn) return;
    e.preventDefault(); e.stopPropagation();
    hyHlApply(btn.dataset.hlC || null);
  });
  document.body.appendChild(b);
  return (hyHlBarEl = b);
}
function hyHlShow(rect, state){
  const b = hyHlBar(); hyHlState = state; b.hidden = false;
  const bw = b.offsetWidth || 170, bh = b.offsetHeight || 46;
  const coarse = !!(window.matchMedia && window.matchMedia('(pointer:coarse)').matches);   /* على اللمس نحط الشريط تحت التحديد عشان ما يتغطّى بقائمة النظام */
  let top = coarse ? rect.bottom + 24 : rect.top - bh - 8;
  if(top < 8) top = rect.bottom + (coarse ? 24 : 8);
  if(top + bh > window.innerHeight - 8) top = Math.max(8, rect.top - bh - 8);
  let left = rect.left + rect.width / 2 - bw / 2;
  left = Math.max(8, Math.min(left, window.innerWidth - bw - 8));
  b.style.top = top + 'px'; b.style.left = left + 'px';
}
function hyHlHide(){ hyHlState = null; if(hyHlBarEl) hyHlBarEl.hidden = true; }

function hyHlOnSelection(){
  cancelAnimationFrame(hyHlRaf);
  hyHlRaf = requestAnimationFrame(() => {
    if(hyHlPressed) return;
    const root = document.getElementById('hyBody'), sel = window.getSelection();
    if(!root || !hyRun || !hyRun.item || !sel || sel.rangeCount === 0 || sel.isCollapsed){
      if(hyHlState && hyHlState.mode === 'mark' && root) return;     /* شريط تعديل تظليل موجود: ما نخبّيه بتغيّر التحديد */
      hyHlHide(); return;
    }
    const range = sel.getRangeAt(0);
    if(!root.contains(range.commonAncestorContainer)){ hyHlHide(); return; }
    const items = [];
    root.querySelectorAll('.hy-txt').forEach(el => {
      if(!range.intersectsNode(el)) return;
      const txt = el.textContent; let [s, e] = hyHlOffsets(range, el);
      while(s < e && /\s/.test(txt[s])) s++;
      while(e > s && /\s/.test(txt[e - 1])) e--;
      if(e > s) items.push({ key: el.dataset.hlK, s, e, t: txt.slice(s, e) });
    });
    if(!items.length){ hyHlHide(); return; }
    hyHlShow(range.getBoundingClientRect(), { mode:'sel', items });
  });
}

/* تطبيق لون (أو null = إزالة) على التحديد الحالي أو على تظليل مفتوح */
function hyHlApply(color){
  const r = hyRun, st = hyHlState; if(!r || !r.item || !st) return;
  hyHlPressed = false;
  if(!r.prog.hl || typeof r.prog.hl !== 'object') r.prog.hl = {};
  const hl = r.prog.hl, keys = new Set();
  if(st.mode === 'sel'){
    if(color && hyHlTotal() >= HY_HL_MAX){ alert('Highlight limit reached for this file. Remove some highlights first.'); return; }
    st.items.forEach(it => {
      const list = hyHlSubtract(Array.isArray(hl[it.key]) ? hl[it.key] : [], it.s, it.e);
      if(color) list.push({ s:it.s, e:it.e, c:color, t:it.t });
      list.sort((a, b) => a.s - b.s);
      if(list.length) hl[it.key] = list; else delete hl[it.key];
      keys.add(it.key);
    });
  }else{
    const list = hl[st.key], h = list && list[st.idx];
    if(h){
      if(color) h.c = color; else list.splice(st.idx, 1);
      if(!list.length) delete hl[st.key];
    }
    keys.add(st.key);
  }
  document.querySelectorAll('#hyBody .hy-txt').forEach(el => { if(keys.has(el.dataset.hlK)) hyPaintEl(el, hl[el.dataset.hlK]); });
  try{ window.getSelection().removeAllRanges(); }catch(e){}
  hyHlHide(); hyTouchDay(); hySave(); hyHlRefreshCount();
  if(r.tab === 'review' && r.hlOnly) hyApplyFilter();
}

document.addEventListener('selectionchange', hyHlOnSelection);
document.addEventListener('click', (e) => {
  if(!document.getElementById('hyRoot') || !hyRun || !hyRun.item){ hyHlHide(); return; }
  if(e.target.closest && e.target.closest('#hyHlBar')) return;
  const sel = window.getSelection();
  if(sel && !sel.isCollapsed) return;
  const m = e.target.closest && e.target.closest('mark.hy-hl'), host = m && m.closest('.hy-txt');
  if(m && host) hyHlShow(m.getBoundingClientRect(), { mode:'mark', key:host.dataset.hlK, idx:Number(m.dataset.hlI) });
  else hyHlHide();
});
window.addEventListener('scroll', () => {
  if(!hyHlState) return;
  if(hyHlState.mode === 'sel') hyHlOnSelection(); else hyHlHide();
}, { passive:true });

/* =========================================================================
   الاختبارات المشاركة بالرابط (Exams)
   - المشرف: صفحة /admin-exams لإنشاء اختبار (أسئلة من البنك + إعدادات) ونسخ رابطه ومتابعة النتائج.
   - الطالب: يفتح /exam/<id>، يسجّل دخول بحسابه، ويحل الاختبار بعدّاد وقت وخريطة أسئلة وعلامة "مشكوك فيه".
   - الأسئلة والإجابات الصحيحة محفوظة بجدول exams (للمشرف فقط). الطالب يستقبل الأسئلة بدون
     إجابات من دالة exam_start، والتصحيح يتم على السيرفر عبر exam_submit (راجع exams.sql).
   ========================================================================= */
const EXAM_RETURN_KEY = 'medora_after_login';
function examLink(id){ return location.origin + '/exam/' + id; }
function examIdFromRoute(route){ return route && route.startsWith('exam/') ? decodeURIComponent(route.slice(5).split('/')[0]) : null; }
function examStripHtml(html){ const d = document.createElement('div'); d.innerHTML = html || ''; return (d.textContent || '').replace(/\s+/g,' ').trim(); }
function examFmtTime(ms){
  ms = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(ms / 3600), m = Math.floor((ms % 3600) / 60), s = ms % 60;
  const mm = String(m).padStart(2,'0'), ss = String(s).padStart(2,'0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
function examFmtDate(ms){ return ms ? new Date(ms).toLocaleString('ar-JO', { dateStyle:'medium', timeStyle:'short' }) : '—'; }
function examErrMsg(e){
  const m = String((e && (e.message || e.details)) || e || '');
  if(/NOT_AUTHENTICATED/.test(m)) return 'سجّل الدخول أولًا للمتابعة.';
  if(/NOT_STUDENT/.test(m)) return 'الاختبارات مخصّصة لحسابات الطلاب فقط.';
  if(/EXAM_UNAVAILABLE/.test(m)) return 'هذا الاختبار غير متاح حاليًا.';
  if(/ATTEMPTS_EXHAUSTED/.test(m)) return 'استنفدت عدد المحاولات المسموحة لهذا الاختبار.';
  if(/NOT_FOUND/.test(m)) return 'تعذّر العثور على المحاولة.';
  if(e && (e.code === 'PGRST202' || e.code === '42883' || e.code === '42P01' || e.code === 'PGRST205')) return 'نظام الاختبارات غير مفعّل بعد على السيرفر (يجب تشغيل ملف exams.sql من Supabase).';
  return isNetworkOrServerError(e) ? SERVER_BUSY_MSG : 'حدث خطأ غير متوقع، حاول مرة أخرى.';
}

/* رجوع الطالب للاختبار بعد تسجيل الدخول: نخزّن المسار مؤقتًا (30 دقيقة) بـ sessionStorage */
function setAfterLoginRoute(route){ try{ sessionStorage.setItem(EXAM_RETURN_KEY, JSON.stringify({ route, at: Date.now() })); }catch(e){} }
function peekAfterLoginRoute(){
  try{
    const raw = sessionStorage.getItem(EXAM_RETURN_KEY); if(!raw) return null;
    const o = JSON.parse(raw);
    return (Date.now() - o.at < 30*60*1000) ? o.route : null;
  }catch(e){ return null; }
}
function popAfterLoginRoute(){ const r = peekAfterLoginRoute(); try{ sessionStorage.removeItem(EXAM_RETURN_KEY); }catch(e){} return r; }

function injectExamStyles(){
  if(document.getElementById('examStyles')) return;
  const style = document.createElement('style');
  style.id = 'examStyles';
  style.textContent = `
    .exam-wrap{ max-width: 1080px; margin: 0 auto; padding: 0 16px; }
    .exam-topbar{ position: sticky; top: 0; z-index: 30; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;
      background: var(--card); border:1px solid var(--border); border-radius:16px; padding:12px 16px; margin-bottom:16px; box-shadow:0 4px 16px rgba(0,0,0,.05); }
    .exam-topbar .exam-title{ font-weight:800; font-size:15px; flex:1; min-width:140px; }
    .exam-timer{ font-weight:800; font-size:18px; font-variant-numeric: tabular-nums; padding:6px 14px; border-radius:999px; background:var(--teal-light); color:var(--teal); direction:ltr; }
    .exam-timer.warn{ background:#fef3c7; color:#b45309; }
    .exam-timer.danger{ background:var(--danger); color:#fff; animation: examPulse 1s infinite; }
    @keyframes examPulse{ 50%{ opacity:.65; } }
    .exam-meta{ font-size:12.5px; color:var(--muted); }
    .exam-layout{ display:grid; grid-template-columns: 1fr 280px; gap:18px; align-items:start; }
    .exam-nav-card{ background:var(--card); border:1px solid var(--border); border-radius:18px; padding:16px; position:sticky; top:84px; }
    .exam-nav-card h4{ margin:0 0 10px; font-size:14.5px; display:flex; justify-content:space-between; align-items:center; }
    .exam-nav-grid{ display:grid; grid-template-columns: repeat(auto-fill, minmax(40px, 1fr)); gap:8px; margin-bottom:12px; }
    .exam-nb{ position:relative; height:40px; border-radius:10px; border:1.5px solid var(--border); background:var(--bg); color:var(--ink);
      font-family:inherit; font-weight:800; font-size:13.5px; cursor:pointer; padding:0; }
    .exam-nb.answered{ background: color-mix(in srgb, var(--teal) 14%, var(--card)); border-color: var(--teal); }
    .exam-nb.current{ outline:3px solid var(--teal); outline-offset:1px; }
    .exam-nb.q-correct{ background:#dcfce7; border-color:#16a34a; color:#166534; }
    .exam-nb.q-wrong{ background:#fee2e2; border-color:#dc2626; color:#991b1b; }
    .exam-legend i.g{ background:#dcfce7; border-color:#16a34a; }
    .exam-legend i.r{ background:#fee2e2; border-color:#dc2626; }
    .exam-nb.flagged::after{ content:'🚩'; position:absolute; top:-8px; inset-inline-end:-5px; font-size:12px; }
    .exam-legend{ display:flex; flex-wrap:wrap; gap:10px; font-size:11.5px; color:var(--muted); margin-bottom:14px; }
    .exam-legend i{ display:inline-block; width:12px; height:12px; border-radius:4px; border:1.5px solid var(--border); vertical-align:-2px; margin-inline-end:4px; }
    .exam-legend i.a{ background: color-mix(in srgb, var(--teal) 14%, var(--card)); border-color:var(--teal); }
    .exam-flag-btn.on{ background:#fef3c7; border-color:#f59e0b; color:#b45309; }
    .exam-check{ display:flex; gap:10px; align-items:flex-start; padding:10px 12px; border:1px solid var(--border); border-radius:12px; margin-bottom:8px; cursor:pointer; font-size:14px; line-height:1.6; }
    .exam-check input{ margin-top:5px; }
    .exam-check.sub{ margin-inline-start:22px; }
    .exam-info-grid{ display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin:16px 0; }
    .exam-info-grid div{ background:var(--bg); border:1px solid var(--border); border-radius:14px; padding:12px; text-align:center; font-size:13px; color:var(--muted); }
    .exam-info-grid b{ display:block; color:var(--ink); font-size:16px; margin-top:3px; }
    .exam-qpick{ max-height:300px; overflow:auto; border:1px solid var(--border); border-radius:12px; padding:6px; background:var(--bg); }
    .exam-qpick label{ display:flex; gap:10px; align-items:flex-start; padding:8px; border-radius:8px; cursor:pointer; font-size:13.5px; line-height:1.55; }
    .exam-qpick label:hover{ background:var(--card); }
    .exam-link-row{ display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin:12px 0; }
    .exam-link-row input{ flex:1; min-width:220px; direction:ltr; text-align:left; font-size:13px; }
    .exam-table-wrap{ overflow-x:auto; border:1px solid var(--border); border-radius:14px; background:var(--card); }
    .exam-table{ width:100%; border-collapse:collapse; font-size:13.5px; min-width:760px; }
    .exam-table th, .exam-table td{ padding:10px 12px; text-align:start; border-bottom:1px solid var(--border); white-space:nowrap; }
    .exam-table th{ background:var(--bg); font-weight:800; font-size:12.5px; color:var(--muted); }
    .exam-stat-row{ display:grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap:10px; margin-bottom:16px; }
    .exam-stat-row div{ background:var(--card); border:1px solid var(--border); border-radius:14px; padding:12px; text-align:center; font-size:12.5px; color:var(--muted); }
    .exam-stat-row b{ display:block; font-size:20px; color:var(--teal); margin-top:2px; }
    @media (max-width: 860px){
      .exam-layout{ grid-template-columns: 1fr; }
      .exam-nav-card{ position:static; order:-1; }
      .exam-topbar{ top:0; }
    }
  `;
  document.head.appendChild(style);
}
injectExamStyles();

/* ============================ جهة الطالب ============================ */
let examRun = null;
let examTimerId = null, examSaveTimeout = null, examAutosaveId = null;

function newExamRun(id){
  return { id, userKey:null, loading:false, loaded:false, info:null, error:'', step:'intro', busy:false,
    attemptId:null, startedAt:0, clockOffset:0, durationMs:0, questions:[], answers:{}, flagged:{}, idx:0,
    result:null, dirty:false, saving:false, saveState:'', submitting:false, autoTried:false, startError:'' };
}
function examUserKey(){
  const s = state.session;
  return s ? (s.type + ':' + (s.phone || s.username || s.teacherId || '')) : 'anon';
}
function examStopTimers(){
  clearInterval(examTimerId); examTimerId = null;
  clearTimeout(examSaveTimeout); examSaveTimeout = null;
  clearInterval(examAutosaveId); examAutosaveId = null;
}
function scrollToExamTop(){ const el = document.querySelector('.exam-topbar') || document.querySelector('.exam-wrap'); if(el) el.scrollIntoView({ behavior:'smooth', block:'start' }); }

async function examEnsureLoaded(id){
  if(!examRun || examRun.id !== id){ examStopTimers(); examRun = newExamRun(id); }
  const run = examRun;
  if(run.step !== 'intro') return;
  const key = examUserKey();
  if(run.loading || (run.loaded && run.userKey === key)) return;
  run.loading = true; run.loaded = false; run.userKey = key;
  try{
    const { data, error } = await supabaseClient.rpc('exam_public_info', { p_id: id });
    if(error) throw error;
    run.info = data || null; run.error = '';
  }catch(e){ run.info = null; run.error = examErrMsg(e); }
  run.loading = false; run.loaded = true;
  if(examRun === run && examIdFromRoute(currentRoute()) === id) render();
}

function examInfoRowsHtml(info){
  return `<div class="exam-info-grid">
    <div>عدد الأسئلة<b>${info.questionCount}</b></div>
    <div>المدة<b>${info.durationMinutes ? info.durationMinutes + ' دقيقة' : 'بدون وقت'}</b></div>
    <div>المحاولات<b>${info.maxAttempts ? info.maxAttempts : 'غير محدودة'}</b></div>
    <div>العلامة<b style="font-size:14px;">${info.showScore ? 'تظهر مباشرة بعد التسليم' : 'يعلنها المشرف لاحقًا'}</b></div>
  </div>`;
}

function pageExam(id){
  if(!supabaseClient) return `<section class="section"><div class="exam-wrap"><div class="empty-state"><h3>إعدادات الاتصال غير مكتملة</h3></div></div></section>`;
  if(!examRun || examRun.id !== id){ examStopTimers(); examRun = newExamRun(id); }
  const r = examRun;
  const wrap = inner => `<section class="section"><div class="exam-wrap" style="max-width:760px;">${inner}</div></section>`;
  if(r.step === 'running') return examRunningHtml();
  if(r.step === 'result') return wrap(examResultHtml());
  if(!r.loaded || r.userKey !== examUserKey()){
    return wrap(`<div class="wizard-card" style="text-align:center;"><span class="loading-dot"></span> جارِ تحميل الاختبار...</div>`);
  }
  if(!r.info){
    return wrap(`<div class="empty-state"><h3>الاختبار غير موجود</h3><p>${escapeHtml(r.error || 'تأكد من صحة الرابط أو تواصل مع المشرف.')}</p></div>`);
  }
  const info = r.info, s = state.session;
  let actionHtml = '';
  if(!info.active){
    actionHtml = `<div class="form-msg error">هذا الاختبار مغلق حاليًا.</div>`;
  } else if(!s){
    actionHtml = `<p class="hint" style="text-align:center;">سجّل الدخول بحسابك على المنصة للبدء بالاختبار.</p>
      <div style="text-align:center;"><a href="/login" class="btn teal solid">تسجيل الدخول / إنشاء حساب</a></div>`;
  } else if(s.type === 'admin'){
    actionHtml = `<p class="hint">أنت مسجّل كمشرف — الاختبار للطلاب فقط. يمكنك معاينة الأسئلة أو متابعة النتائج.</p>
      <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
        <button class="btn small" id="examPreviewBtn">👁 معاينة الأسئلة</button>
        <button class="btn teal solid small" id="examGoResultsBtn">📊 نتائج الطلاب</button></div>`;
  } else if(s.type !== 'student'){
    actionHtml = `<div class="form-msg error">هذا الاختبار مخصّص لحسابات الطلاب.</div>`;
  } else {
    const used = (info.attempts || []).length;
    const exhausted = info.maxAttempts > 0 && used >= info.maxAttempts && !info.inProgress;
    const prev = (info.attempts || []).map((a, i) => `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:10px 0; border-top:1px solid var(--border); font-size:13.5px;">
        <span>المحاولة ${i+1} — ${examFmtDate(a.submittedAt)}</span>
        ${a.resultVisible ? `<span><b style="color:var(--teal);">${a.score}%</b> <button class="btn small" data-exam-result="${a.id}">عرض التفاصيل</button></span>` : `<span class="hint" style="margin:0;">بانتظار إعلان النتيجة</span>`}
      </div>`).join('');
    actionHtml = `
      ${r.startError ? `<div class="form-msg error">${escapeHtml(r.startError)}</div>` : ''}
      ${info.inProgress ? `<div class="form-msg ok">لديك محاولة قيد التنفيذ — سيُكمل العدّاد من حيث توقف.</div>` : ''}
      ${exhausted ? `<div class="form-msg error">استنفدت عدد المحاولات المسموحة.</div>` : `
        <ul class="hint" style="text-align:start; line-height:2; margin:0 0 14px; padding-inline-start:18px;">
          <li>تُحفظ إجاباتك تلقائيًا، ولو انقطع النت تقدر تكمل من نفس الرابط.</li>
          ${info.durationMinutes ? `<li>عند انتهاء الوقت يُسلَّم الاختبار تلقائيًا بما أجبت عليه.</li>` : ''}
          <li>تقدر تعلّم أي سؤال تشك فيه 🚩 وتتنقّل بين الأسئلة بحرية قبل التسليم.</li>
        </ul>
        <div style="text-align:center;"><button class="btn teal solid" id="examStartBtn" ${r.busy ? 'disabled' : ''}>${info.inProgress ? 'متابعة الاختبار' : 'ابدأ الاختبار'}</button></div>`}
      ${prev ? `<div style="margin-top:18px;"><b style="font-size:14px;">محاولاتك السابقة</b>${prev}</div>` : ''}`;
  }
  return wrap(`
    <div class="wizard-card">
      <h3 style="margin-bottom:6px;">📝 ${escapeHtml(info.title)}</h3>
      ${info.description ? `<p style="color:var(--muted); font-size:14.5px; line-height:1.8; white-space:pre-line;">${escapeHtml(info.description)}</p>` : ''}
      ${examInfoRowsHtml(info)}
      ${actionHtml}
    </div>`);
}

async function examStart(){
  const r = examRun; if(!r || r.busy) return;
  r.busy = true; r.startError = '';
  const btn = document.getElementById('examStartBtn'); if(btn) btn.disabled = true;
  try{
    const { data, error } = await supabaseClient.rpc('exam_start', { p_id: r.id });
    if(error) throw error;
    r.attemptId = data.attemptId;
    r.startedAt = Number(data.startedAt);
    r.clockOffset = Number(data.serverNow) - Date.now();
    r.durationMs = (Number(data.durationMinutes) || 0) * 60000;
    r.questions = data.questions || [];
    r.answers = data.answers || {};
    r.flagged = {}; (data.flagged || []).forEach(qid => { r.flagged[qid] = true; });
    r.idx = 0; r.result = null; r.dirty = false; r.saveState = ''; r.autoTried = false; r.submitting = false;
    r.step = 'running';
    examStartTimers();
  }catch(e){ r.startError = examErrMsg(e); r.loaded = false; }
  r.busy = false;
  await render();
  scrollToExamTop();
}

function examStartTimers(){
  examStopTimers();
  examTick();
  if(examRun.durationMs) examTimerId = setInterval(examTick, 1000);
  examAutosaveId = setInterval(()=>{ if(examRun && examRun.step === 'running' && examRun.dirty) examSaveProgress(); }, 15000);
}
function examRemainingMs(){ const r = examRun; return r.durationMs - ((Date.now() + r.clockOffset) - r.startedAt); }
function examTick(){
  const r = examRun;
  if(!r || r.step !== 'running'){ examStopTimers(); return; }
  if(!r.durationMs) return;
  const rem = examRemainingMs();
  const el = document.getElementById('examTimer');
  if(el){
    el.textContent = '⏱ ' + examFmtTime(rem);
    el.classList.toggle('warn', rem <= 300000 && rem > 60000);
    el.classList.toggle('danger', rem <= 60000);
  }
  if(rem <= 0 && !r.submitting && !r.autoTried){ r.autoTried = true; examSubmit(true); }
}

function examSetSaveState(run, st){
  run.saveState = st;
  if(run !== examRun) return;
  const el = document.getElementById('examSaveState');
  if(el) el.textContent = ({ pending:'', saving:'جارِ الحفظ…', saved:'✓ تم الحفظ', error:'⚠ تعذّر الحفظ، سيُعاد المحاولة' })[st] || '';
}
function examMarkDirty(){
  const r = examRun; if(!r) return;
  r.dirty = true;
  clearTimeout(examSaveTimeout);
  examSaveTimeout = setTimeout(()=> examSaveProgress(), 1200);
  examSetSaveState(r, 'pending');
}
async function examSaveProgress(run){
  run = run || examRun;
  if(!run || run.step !== 'running' || run.saving || run.submitting) return;
  run.saving = true; run.dirty = false;
  examSetSaveState(run, 'saving');
  const answers = JSON.parse(JSON.stringify(run.answers));
  const flagged = Object.keys(run.flagged).filter(k => run.flagged[k]);
  try{
    const { data, error } = await supabaseClient.rpc('exam_save', { p_attempt: run.attemptId, p_answers: answers, p_flagged: flagged });
    if(error) throw error;
    if(data && data.expired && run === examRun && !run.submitting){ run.saving = false; run.autoTried = true; examSubmit(true); return; }
    examSetSaveState(run, 'saved');
  }catch(e){ run.dirty = true; examSetSaveState(run, 'error'); }
  run.saving = false;
}

async function examSubmit(auto){
  const r = examRun; if(!r || r.submitting || r.step !== 'running') return;
  r.submitting = true;
  clearTimeout(examSaveTimeout);
  openModal(`<div style="text-align:center; padding:22px;"><span class="loading-dot"></span> ${auto ? 'انتهى الوقت — جارِ تسليم الاختبار تلقائيًا…' : 'جارِ تسليم الاختبار…'}</div>`);
  try{
    const flagged = Object.keys(r.flagged).filter(k => r.flagged[k]);
    const { data, error } = await supabaseClient.rpc('exam_submit', { p_attempt: r.attemptId, p_answers: r.answers, p_flagged: flagged });
    if(error) throw error;
    r.result = data; r.step = 'result'; examStopTimers();
    closeModal();
  }catch(e){
    r.submitting = false;
    openModal(`<h3>تعذّر تسليم الاختبار</h3>
      <p style="color:var(--muted); font-size:14.5px; line-height:1.8;">${escapeHtml(examErrMsg(e))}<br>إجاباتك ما زالت محفوظة — تأكد من الاتصال بالإنترنت ثم أعد المحاولة.</p>
      <div class="modal-actions"><button class="btn teal solid small" id="examRetrySubmit">إعادة المحاولة</button></div>`);
    document.getElementById('examRetrySubmit').addEventListener('click', ()=>{ closeModal(); examSubmit(auto); });
    return;
  }
  r.submitting = false;
  await render();
  window.scrollTo({ top:0, behavior:'instant' });
}

function examIsAnswered(q){
  const a = examRun.answers[q.id], t = q.type || 'mcq';
  if(t === 'written') return typeof a === 'string' && a.trim().length > 0;
  if(t === 'matching') return !!a && (q.lefts || []).length > 0 && q.lefts.every((_, i) => a[i] !== undefined && a[i] !== '');
  return typeof a === 'number';
}

function examRunningHtml(){
  const r = examRun, qs = r.questions, total = qs.length, q = qs[r.idx], type = q.type || 'mcq';
  const answered = qs.filter(examIsAnswered).length;
  const flaggedCount = qs.filter(x => r.flagged[x.id]).length;
  const a = r.answers[q.id];
  let body = '';
  if(type === 'mcq'){
    body = `<div class="quiz-options i18n-skip" dir="ltr">${(q.options || []).map((opt, i) =>
      `<button type="button" class="q-opt-badge clickable ${a === i ? 'selected' : ''} i18n-skip" data-exam-answer="${i}" dir="ltr">${quizOptionBadgeHtml(i, opt)}</button>`).join('')}</div>`;
  } else if(type === 'written'){
    body = `<div class="written-answer-box"><textarea id="examWritten" class="i18n-skip" dir="ltr" style="text-align:left;" placeholder="Type your answer here...">${escapeHtml(typeof a === 'string' ? a : '')}</textarea></div>`;
  } else {
    const rights = q.rights || [];
    body = `<div class="match-answer-list">${(q.lefts || []).map((left, i) => {
      const sel = a ? a[i] : undefined;
      return `<div class="match-answer-row"><span style="min-width:140px; font-weight:700;">${i+1}. ${escapeHtml(left)}</span>
        <select class="exam-match-select match-answer-select" data-left-index="${i}"><option value="">— اختر —</option>
        ${rights.map((rt, j) => `<option value="${j}" ${sel === rt ? 'selected' : ''}>${escapeHtml(rt)}</option>`).join('')}</select></div>`;
    }).join('')}</div>`;
  }
  const isFlagged = !!r.flagged[q.id];
  const grid = qs.map((x, i) => `<button type="button" class="exam-nb ${examIsAnswered(x) ? 'answered' : ''} ${r.flagged[x.id] ? 'flagged' : ''} ${i === r.idx ? 'current' : ''}" data-exam-goto="${i}" aria-label="السؤال ${i+1}">${i+1}</button>`).join('');
  const isLast = r.idx === total - 1;
  return `
  <section class="section">
    <div class="exam-wrap">
      <div class="exam-topbar">
        <div class="exam-title i18n-skip">${escapeHtml(r.info ? r.info.title : 'الاختبار')}</div>
        <div class="exam-meta"><span id="examSaveState">${({ saved:'✓ تم الحفظ', error:'⚠ تعذّر الحفظ، سيُعاد المحاولة', saving:'جارِ الحفظ…' })[r.saveState] || ''}</span></div>
        ${r.durationMs ? `<div class="exam-timer i18n-skip" id="examTimer">⏱ ${examFmtTime(examRemainingMs())}</div>` : `<div class="exam-meta">بدون وقت محدد</div>`}
      </div>
      <div class="exam-layout">
        <div class="wizard-card">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <b>السؤال ${r.idx + 1} من ${total}</b>
            <button type="button" class="btn small exam-flag-btn ${isFlagged ? 'on' : ''}" id="examFlagBtn">${isFlagged ? '🚩 مُعلَّم للمراجعة' : '⚑ علّم السؤال (مشكوك فيه)'}</button>
          </div>
          ${qNotesHtml(q)}
          <div class="quiz-q-text i18n-skip" dir="ltr" style="text-align:left;">${renderRichContent(q.question)}</div>
          ${body}
          <div class="wizard-nav" style="margin-top:18px;">
            <button class="btn small" id="examPrevBtn" ${r.idx === 0 ? 'disabled' : ''}>→ السابق</button>
            ${isLast
              ? `<button class="btn teal solid" id="examFinishBtn">إنهاء وتسليم الاختبار</button>`
              : `<button class="btn teal solid" id="examNextBtn">التالي ←</button>`}
          </div>
        </div>
        <aside class="exam-nav-card">
          <h4><span>🗂 الأسئلة</span><span class="exam-meta">${answered} / ${total} مُجاب</span></h4>
          <div class="exam-nav-grid">${grid}</div>
          <div class="exam-legend"><span><i class="a"></i>مُجاب</span><span><i></i>غير مُجاب</span><span>🚩 مشكوك فيه (${flaggedCount})</span></div>
          <button class="btn teal solid small" id="examFinishBtn2" style="width:100%; justify-content:center;">إنهاء وتسليم</button>
        </aside>
      </div>
    </div>
  </section>`;
}

function examConfirmFinish(){
  const r = examRun; if(!r || r.submitting) return;
  const unanswered = r.questions.map((q, i) => ({ q, i })).filter(x => !examIsAnswered(x.q));
  const flagged = r.questions.map((q, i) => ({ q, i })).filter(x => r.flagged[x.q.id]);
  const chips = (list) => list.map(x => `<button type="button" class="exam-nb" style="width:40px; display:inline-block; margin:3px;" data-exam-jump="${x.i}">${x.i + 1}</button>`).join('');
  openModal(`
    <h3>تسليم الاختبار؟</h3>
    <p style="font-size:14.5px; line-height:1.9; color:var(--muted);">أجبت عن <b style="color:var(--ink);">${r.questions.length - unanswered.length}</b> من ${r.questions.length} سؤال.</p>
    ${unanswered.length ? `<div class="form-msg error" style="text-align:start;">أسئلة بدون إجابة (${unanswered.length}):<div>${chips(unanswered)}</div></div>` : ''}
    ${flagged.length ? `<div class="form-msg" style="text-align:start; background:#fef3c7; color:#92400e;">🚩 أسئلة علّمتها للمراجعة (${flagged.length}):<div>${chips(flagged)}</div></div>` : ''}
    <p class="hint">بعد التسليم لا يمكنك تعديل إجاباتك.</p>
    <div class="modal-actions"><button class="btn small" id="examBackToExam">العودة للاختبار</button><button class="btn teal solid small" id="examConfirmSubmit">تسليم الآن</button></div>`);
  document.getElementById('examBackToExam').addEventListener('click', closeModal);
  document.getElementById('examConfirmSubmit').addEventListener('click', ()=> examSubmit(false));
  document.querySelectorAll('[data-exam-jump]').forEach(b => b.addEventListener('click', ()=>{
    closeModal(); r.idx = Number(b.dataset.examJump); render().then(scrollToExamTop);
  }));
}

/* عنصر مراجعة موحّد: يُستخدم لنتيجة الطالب (من السيرفر) وتفاصيل المحاولة عند المشرف.
   it = { type, question, options, lefts, correctIndex, correctRights, yourAnswer, isCorrect, modelAnswer, explanation, flagged } */
function examReviewItemHtml(it, i){
  const type = it.type || 'mcq', ya = it.yourAnswer;
  let tag = '', body = '';
  if(type === 'written'){
    tag = `<span class="ans-tag review">مراجعة ذاتية</span>`;
    body = `<div class="i18n-skip" style="font-size:13.5px; color:var(--muted); direction:ltr; text-align:left; white-space:pre-wrap;">إجابة الطالب: ${typeof ya === 'string' && ya.trim() ? escapeHtml(ya) : 'لم يُجب'}</div>
      ${it.modelAnswer ? explainBoxHtml(escapeHtml(it.modelAnswer), 'Model Answer:') : ''}`;
  } else if(type === 'matching'){
    tag = `<span class="ans-tag ${it.isCorrect ? 'right' : 'wrong'}">${it.isCorrect ? 'صحيح' : 'خاطئ'}</span>`;
    body = (it.lefts || []).map((left, pi) => {
      const chosen = ya && ya[pi] !== undefined ? ya[pi] : null;
      const ok = chosen !== null && chosen === (it.correctRights || [])[pi];
      return `<div class="i18n-skip" style="font-size:13px; color:${ok ? 'var(--good)' : 'var(--danger-dark)'}; direction:ltr; text-align:left;">${escapeHtml(left)} → ${escapeHtml(chosen === null ? 'لم يُجب' : chosen)}${!ok ? ' (الصحيح: ' + escapeHtml((it.correctRights || [])[pi] || '') + ')' : ''}</div>`;
    }).join('');
  } else {
    tag = `<span class="ans-tag ${it.isCorrect ? 'right' : 'wrong'}">${it.isCorrect ? 'صحيح' : 'خاطئ'}</span>`;
    body = `<div class="quiz-options i18n-skip" dir="ltr" style="margin-top:8px;">${(it.options || []).map((opt, oi) => {
      let cls = 'q-opt-badge';
      if(oi === it.correctIndex) cls += ' correct'; else if(oi === ya) cls += ' wrong';
      return `<div class="${cls}">${quizOptionBadgeHtml(oi, opt)}</div>`;
    }).join('')}</div>${ya === undefined || ya === null ? `<p class="hint" style="margin:6px 0 0;">لم تتم الإجابة عن هذا السؤال.</p>` : ''}`;
  }
  return `<div class="review-item">
    ${qNotesHtml(it)}
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:10px;">
      <b class="i18n-skip" style="color:var(--ink); font-size:14px; direction:ltr; text-align:left;">${i + 1}. ${renderRichContent(it.question)}</b>
      <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">${it.flagged ? '<span title="علّمه كمشكوك فيه">🚩</span>' : ''}${tag}</div>
    </div>
    ${body}
    ${it.explanation ? explainBoxHtml(renderRichContent(it.explanation)) : ''}
  </div>`;
}

function examResultHtml(){
  const r = examRun, res = r.result, title = r.info ? r.info.title : 'الاختبار';
  const backBtn = `<button class="btn teal solid small" id="examBackToIntro">العودة لصفحة الاختبار</button>`;
  if(!res || !res.visible){
    return `<div class="wizard-card" style="text-align:center;">
      <div style="font-size:44px;">✅</div>
      <h3>تم تسليم إجاباتك بنجاح</h3>
      <p style="color:var(--muted); font-size:14.5px; line-height:1.8;">${escapeHtml(title)}<br>ستظهر النتيجة عندما يعلنها المشرف، ارجع لنفس الرابط لاحقًا لمشاهدتها.</p>
      ${backBtn}</div>`;
  }
  const pct = res.score || 0;
  const items = (res.review || []).map((it, i) => examReviewItemHtml(Object.assign({}, it, { flagged: !!r.flagged[it.id] }), i)).join('');
  return `<div class="wizard-card" style="text-align:center;">
      <h3>${escapeHtml(title)}</h3>
      <div class="score-circle"><b>${pct}%</b><span>${res.correct} من ${res.gradable}</span></div>
      ${res.written ? `<p class="hint" style="margin-top:-14px; margin-bottom:14px;">+ ${res.written} سؤال كتابي يحتاج مراجعة (غير محتسب ضمن النسبة)</p>` : ''}
      <p style="color:var(--muted); font-size:14.5px; margin-bottom:20px;">${pct >= 70 ? 'أداء ممتاز! 👏' : 'لا بأس، راجع الأسئلة وحاول مجددًا 💪'}</p>
      ${backBtn}
    </div>
    ${res.hasReview ? `<div style="margin-top:26px; text-align:start;">${items}</div>` : ''}`;
}

async function examViewPastResult(attemptId){
  const r = examRun; if(!r) return;
  try{
    const { data, error } = await supabaseClient.rpc('exam_result', { p_attempt: attemptId });
    if(error) throw error;
    r.result = data; r.flagged = {}; r.step = 'result';
    await render(); window.scrollTo({ top:0, behavior:'instant' });
  }catch(e){ alert(examErrMsg(e)); }
}

function bindExamEvents(id){
  examEnsureLoaded(id);
  const r = examRun; if(!r) return;
  const on = (sel, fn) => { const el = document.getElementById(sel); if(el) el.addEventListener('click', fn); };
  if(r.step === 'intro'){
    if(!state.session) setAfterLoginRoute('exam/' + id);
    on('examStartBtn', examStart);
    on('examPreviewBtn', ()=> modalExamPreview(id));
    on('examGoResultsBtn', ()=>{ examAdmin.view = 'results'; examAdmin.examId = id; navigate('admin-exams'); });
    document.querySelectorAll('[data-exam-result]').forEach(b => b.addEventListener('click', ()=> examViewPastResult(b.dataset.examResult)));
  } else if(r.step === 'result'){
    on('examBackToIntro', ()=>{ r.step = 'intro'; r.loaded = false; r.result = null; r.error = ''; render().then(()=> window.scrollTo({ top:0, behavior:'instant' })); });
  } else if(r.step === 'running'){
    const q = r.questions[r.idx], type = q.type || 'mcq';
    examTick();
    if(!examTimerId && !examAutosaveId) examStartTimers();   // بعد أي إعادة رسم نتأكد إن المؤقتات شغّالة
    document.querySelectorAll('[data-exam-answer]').forEach(btn => btn.addEventListener('click', ()=>{
      const v = Number(btn.dataset.examAnswer);
      if(r.answers[q.id] === v) delete r.answers[q.id]; else r.answers[q.id] = v;   // الضغط ثانية = إلغاء الاختيار
      examMarkDirty(); render();
    }));
    const ta = document.getElementById('examWritten');
    if(ta) ta.addEventListener('input', ()=>{
      r.answers[q.id] = ta.value; examMarkDirty();
      const nb = document.querySelector('.exam-nb.current');   // تحديث خريطة الأسئلة بدون إعادة رسم حتى لا يفقد الحقل التركيز
      if(nb) nb.classList.toggle('answered', examIsAnswered(q));
    });
    document.querySelectorAll('.exam-match-select').forEach(sel => sel.addEventListener('change', ()=>{
      const li = Number(sel.dataset.leftIndex);
      r.answers[q.id] = r.answers[q.id] || {};
      if(sel.value === '') delete r.answers[q.id][li]; else r.answers[q.id][li] = q.rights[Number(sel.value)];
      examMarkDirty(); render();
    }));
    on('examFlagBtn', ()=>{ r.flagged[q.id] = !r.flagged[q.id]; if(!r.flagged[q.id]) delete r.flagged[q.id]; examMarkDirty(); render(); });
    on('examPrevBtn', ()=>{ if(r.idx > 0){ r.idx--; render().then(scrollToExamTop); } });
    on('examNextBtn', ()=>{ if(r.idx < r.questions.length - 1){ r.idx++; render().then(scrollToExamTop); } });
    on('examFinishBtn', examConfirmFinish);
    on('examFinishBtn2', examConfirmFinish);
    document.querySelectorAll('[data-exam-goto]').forEach(b => b.addEventListener('click', ()=>{ r.idx = Number(b.dataset.examGoto); render().then(scrollToExamTop); }));
  }
}

/* تحذير عند محاولة إغلاق/تحديث الصفحة أثناء اختبار جارٍ (التقدّم محفوظ تلقائيًا لكن العدّاد لا يتوقف) */
window.addEventListener('beforeunload', (e)=>{
  if(examRun && examRun.step === 'running'){ e.preventDefault(); e.returnValue = ''; }
});

/* ============================ جهة المشرف ============================ */
let examAdmin = { view:'list', examId:null, loaded:false, loading:false, error:'', exams:[], attempts:[], search:'', sort:'new' };

function mapExamRow(r){
  return { id: r.id, title: r.title, description: r.description || '', courseId: r.course_id, settings: r.settings || {},
    questions: Array.isArray(r.questions) ? r.questions : [], active: !!r.active, released: !!r.released, createdAt: Number(r.created_at) };
}
function mapAttemptRow(a){
  return { id: a.id, examId: a.exam_id, phone: a.phone || '', name: a.student_name || '', university: a.university || '', major: a.major || '',
    startedAt: a.started_at ? Date.parse(a.started_at) : null, submittedAt: a.submitted_at ? Date.parse(a.submitted_at) : null,
    score: a.score, correct: a.correct, gradable: a.gradable, written: a.written, auto: !!a.auto_submitted };
}
async function loadExamsAdmin(force){
  if(examAdmin.loading || (examAdmin.loaded && !force)) return;
  examAdmin.loading = true; examAdmin.error = '';
  try{
    const [exams, attempts] = await Promise.all([
      fetchAllRows('exams', '*', 'created_at'),
      fetchAllRows('exam_attempts', 'id,exam_id,phone,student_name,university,major,started_at,submitted_at,score,correct,gradable,written,auto_submitted', 'id'),
    ]);
    examAdmin.exams = exams.map(mapExamRow);
    examAdmin.attempts = attempts.map(mapAttemptRow);
  }catch(e){
    console.error('loadExamsAdmin failed', e);
    examAdmin.error = (e && (e.code === '42P01' || e.code === 'PGRST205')) ? 'جداول الاختبارات غير موجودة بعد — شغّل ملف exams.sql من Supabase أولًا.' : 'تعذّر تحميل الاختبارات، حاول مجددًا.';
  }
  examAdmin.loading = false; examAdmin.loaded = true;
  if(currentRoute() === 'admin-exams') render();
}

function examSettingsFieldsHtml(s){
  s = s || {};
  const chk = (name, val, label, extra) => `<label class="exam-check ${extra || ''}"><input type="checkbox" name="${name}" ${val ? 'checked' : ''}><span>${label}</span></label>`;
  return `
    <div style="display:flex; gap:12px; flex-wrap:wrap;">
      <div class="field" style="flex:1; min-width:200px;"><label>مدة الاختبار بالدقائق <span class="hint">(فارغ أو 0 = بدون عدّاد)</span></label>
        <input type="number" name="duration" min="0" max="600" value="${s.durationMinutes || ''}" placeholder="مثال: 30"></div>
      <div class="field" style="flex:1; min-width:200px;"><label>عدد المحاولات لكل طالب <span class="hint">(0 = غير محدود)</span></label>
        <input type="number" name="maxAttempts" min="0" max="50" value="${s.maxAttempts === undefined ? 1 : s.maxAttempts}"></div>
    </div>
    ${chk('showScore', s.showScore, 'إظهار العلامة للطالب مباشرة بعد التسليم <span class="hint" style="display:block;">إذا عطّلتها، تبقى العلامات عندك فقط، وتقدر تكشفها للطلاب لاحقًا بزر «إظهار النتائج».</span>')}
    ${chk('showAnswers', s.showAnswers, 'إظهار الإجابات الصحيحة ومراجعة الأسئلة مع العلامة')}
    ${chk('showExplanations', s.showExplanations, 'إظهار تفسير الإجابات (يظهر ضمن المراجعة)', 'sub')}
    ${chk('shuffleQuestions', s.shuffleQuestions, 'خلط ترتيب الأسئلة لكل طالب')}`;
}
function bindExamSettingsDeps(form){
  const ans = form.querySelector('[name="showAnswers"]'), exp = form.querySelector('[name="showExplanations"]');
  const sync = ()=>{ if(!ans.checked){ exp.checked = false; } exp.disabled = !ans.checked; };
  ans.addEventListener('change', sync); sync();
}
function readExamSettings(fd){
  const num = (k, dflt) => { const raw = fd.get(k); if(raw === null || raw === '') return dflt; const v = Math.floor(Number(raw)); return isNaN(v) ? dflt : Math.max(0, v); };
  return {
    durationMinutes: num('duration', 0), maxAttempts: num('maxAttempts', 1),
    showScore: fd.get('showScore') === 'on', showAnswers: fd.get('showAnswers') === 'on',
    showExplanations: fd.get('showAnswers') === 'on' && fd.get('showExplanations') === 'on',
    shuffleQuestions: fd.get('shuffleQuestions') === 'on',
  };
}
function examSettingsSummary(s){
  s = s || {};
  const parts = [];
  parts.push(s.durationMinutes ? `⏱ ${s.durationMinutes} دقيقة` : '⏱ بدون وقت');
  parts.push(s.showScore ? '🎯 العلامة مباشرة' : 'العلامة مخفية');
  if(s.showAnswers) parts.push(s.showExplanations ? '✅ إجابات + تفسير' : '✅ إجابات');
  parts.push(`🔁 ${s.maxAttempts === 0 ? 'محاولات غير محدودة' : (s.maxAttempts === undefined ? 1 : s.maxAttempts) + ' محاولة'}`);
  if(s.shuffleQuestions) parts.push('🔀 خلط الأسئلة');
  return parts;
}

function examStats(examId){
  const list = examAdmin.attempts.filter(a => a.examId === examId);
  const done = list.filter(a => a.submittedAt);
  const scores = done.map(a => a.score || 0);
  return { total: list.length, done: done.length, inProgress: list.length - done.length,
    avg: scores.length ? Math.round(scores.reduce((x, y) => x + y, 0) / scores.length) : null,
    max: scores.length ? Math.max(...scores) : null, min: scores.length ? Math.min(...scores) : null };
}

function examAdminCardHtml(e){
  const st = examStats(e.id);
  const course = state.courses.find(c => c.id === e.courseId);
  const link = examLink(e.id);
  const waText = encodeURIComponent(`${e.title}\n${link}`);
  return `
  <div class="card-panel" style="margin-bottom:16px; padding:20px 22px;">
    <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; align-items:flex-start;">
      <div>
        <h3 style="margin:0 0 6px; font-size:18px;" class="i18n-skip">📝 ${escapeHtml(e.title)}</h3>
        <div style="font-size:13px; color:var(--muted);" class="i18n-skip">${course ? escapeHtml(course.title) + ' • ' : ''}${e.questions.length} سؤال • أُنشئ ${examFmtDate(e.createdAt)}</div>
      </div>
      <span class="lecture-tier-tag ${e.active ? '' : 'locked'}">${e.active ? '🟢 مفتوح للطلاب' : '🔴 مغلق'}</span>
    </div>
    <div style="display:flex; gap:6px; flex-wrap:wrap; margin:12px 0;">${examSettingsSummary(e.settings).map(p => `<span class="lecture-tier-tag" style="background:var(--bg); color:var(--muted); border:1px solid var(--border);">${p}</span>`).join('')}</div>
    <div class="exam-link-row">
      <input type="text" readonly value="${link}" onclick="this.select()">
      <button class="btn small teal" data-exam-copy="${e.id}">📋 نسخ الرابط</button>
      <a class="btn small" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">${ICONS.whatsapp} واتساب</a>
    </div>
    <div style="font-size:13.5px; color:var(--muted); margin-bottom:12px;">
      👥 ${st.done} سلّموا${st.inProgress ? ` • ${st.inProgress} جارٍ` : ''}${st.avg !== null ? ` • المتوسط <b style="color:var(--teal);">${st.avg}%</b> • الأعلى ${st.max}% • الأدنى ${st.min}%` : ''}
    </div>
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      <button class="btn teal solid small" data-exam-results="${e.id}">📊 النتائج (${st.done})</button>
      <button class="btn small" data-exam-preview="${e.id}">👁 معاينة</button>
      <button class="btn edit small" data-exam-edit="${e.id}">${ICONS.edit} الإعدادات</button>
      <button class="btn edit small" data-exam-qedit="${e.id}">✏️ تعديل الأسئلة والإجابات</button>
      <button class="btn small" data-exam-toggle="${e.id}">${e.active ? '⏸ إغلاق الاختبار' : '▶️ إعادة فتحه'}</button>
      ${!(e.settings && e.settings.showScore) ? `<button class="btn small ${e.released ? '' : 'teal'}" data-exam-release="${e.id}">${e.released ? 'إخفاء النتائج عن الطلاب' : '🎯 إظهار النتائج للطلاب'}</button>` : ''}
      <button class="btn danger small" data-exam-del="${e.id}">${ICONS.trash} حذف</button>
    </div>
  </div>`;
}

function examResultsViewHtml(e){
  const st = examStats(e.id);
  let list = examAdmin.attempts.filter(a => a.examId === e.id);
  const q = (examAdmin.search || '').trim().toLowerCase();
  if(q) list = list.filter(a => (a.name || '').toLowerCase().includes(q) || (a.phone || '').includes(q));
  const sorters = {
    new: (a, b) => (b.startedAt || 0) - (a.startedAt || 0),
    high: (a, b) => (b.score ?? -1) - (a.score ?? -1),
    low: (a, b) => (a.score ?? 101) - (b.score ?? 101),
    name: (a, b) => (a.name || '').localeCompare(b.name || '', 'ar'),
  };
  list.sort(sorters[examAdmin.sort] || sorters.new);
  const rows = list.map((a, i) => {
    const mins = (a.submittedAt && a.startedAt) ? Math.max(1, Math.round((a.submittedAt - a.startedAt) / 60000)) : null;
    return `<tr>
      <td>${i + 1}</td>
      <td class="i18n-skip"><b>${escapeHtml(a.name || '—')}</b></td>
      <td class="i18n-skip" dir="ltr" style="text-align:start;">${escapeHtml(a.phone)}</td>
      <td class="i18n-skip">${escapeHtml(a.university || '—')}</td>
      <td>${a.submittedAt ? `<b style="color:${(a.score || 0) >= 50 ? 'var(--good)' : 'var(--danger-dark)'};">${a.score}%</b>` : '<span class="hint" style="margin:0;">قيد الحل…</span>'}</td>
      <td>${a.submittedAt ? `${a.correct}/${a.gradable}${a.written ? ` (+${a.written} كتابي)` : ''}` : '—'}</td>
      <td>${mins !== null ? mins + ' د' : '—'}${a.auto ? ' ⏰' : ''}</td>
      <td>${examFmtDate(a.submittedAt || a.startedAt)}</td>
      <td style="display:flex; gap:6px;">
        <button class="btn small" data-attempt-view="${a.id}" ${a.submittedAt ? '' : 'disabled'}>تفاصيل</button>
        <button class="btn danger small" data-attempt-del="${a.id}" title="حذف النتيجة">${ICONS.trash}</button>
      </td></tr>`;
  }).join('');
  return `
    <div class="toolbar">
      <h2 class="i18n-skip">📊 نتائج: ${escapeHtml(e.title)}</h2>
      <div class="toolbar-actions">
        <button class="btn small" id="examBackToList">↩ كل الاختبارات</button>
        <button class="btn small" id="examRefreshBtn">🔄 تحديث</button>
        <button class="btn small" id="examExportBtn">⬇️ تصدير Excel</button>
        <button class="btn danger small" id="examClearAllBtn">${ICONS.trash} حذف كل النتائج</button>
      </div>
    </div>
    <div class="exam-stat-row">
      <div>سلّموا<b>${st.done}</b></div><div>قيد الحل<b>${st.inProgress}</b></div>
      <div>المتوسط<b>${st.avg !== null ? st.avg + '%' : '—'}</b></div>
      <div>الأعلى<b>${st.max !== null ? st.max + '%' : '—'}</b></div>
      <div>الأدنى<b>${st.min !== null ? st.min + '%' : '—'}</b></div>
    </div>
    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
      <input type="text" id="examSearchInput" placeholder="🔍 ابحث بالاسم أو رقم الهاتف" value="${escapeHtml(examAdmin.search)}" style="flex:1; min-width:200px;">
      <select id="examSortSelect" class="bank-select" style="width:auto;">
        <option value="new" ${examAdmin.sort === 'new' ? 'selected' : ''}>الأحدث</option>
        <option value="high" ${examAdmin.sort === 'high' ? 'selected' : ''}>الأعلى علامة</option>
        <option value="low" ${examAdmin.sort === 'low' ? 'selected' : ''}>الأدنى علامة</option>
        <option value="name" ${examAdmin.sort === 'name' ? 'selected' : ''}>الاسم</option></select>
    </div>
    ${list.length ? `<div class="exam-table-wrap"><table class="exam-table"><thead><tr><th>#</th><th>الطالب</th><th>الهاتف</th><th>الجامعة</th><th>العلامة</th><th>صحيح</th><th>المدة</th><th>الوقت</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`
      : `<div class="empty-state" style="padding:26px;"><p>لا توجد نتائج ${q ? 'مطابقة للبحث' : 'بعد'}.</p></div>`}
    <p class="hint" style="margin-top:10px;">⏰ = سُلّم تلقائيًا لانتهاء الوقت. حذف نتيجة طالب يعيد له محاولة جديدة إن كانت المحاولات محدودة.</p>`;
}

function pageAdminExams(){
  if(!isAdminSession()){
    return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>غير مصرّح</h3><p>هذه الصفحة مخصّصة للمشرف فقط. <a href="/admin-login" style="color:var(--teal); font-weight:800;">تسجيل دخول المشرف</a></p></div></div></section>`;
  }
  if(examAdmin.error) return `<section class="section"><div class="container"><div class="empty-state"><h3>تعذّر التحميل</h3><p>${escapeHtml(examAdmin.error)}</p><button class="btn small" id="examRefreshBtn">🔄 إعادة المحاولة</button></div></div></section>`;
  if(!examAdmin.loaded) return `<section class="section"><div class="container" style="text-align:center;"><span class="loading-dot"></span> جارِ تحميل الاختبارات...</div></section>`;
  const exam = examAdmin.view === 'results' ? examAdmin.exams.find(x => x.id === examAdmin.examId) : null;
  if(exam) return `<section class="section"><div class="container">${examResultsViewHtml(exam)}</div></section>`;
  const exams = examAdmin.exams.slice().sort((a, b) => b.createdAt - a.createdAt);
  return `
  <section class="section"><div class="container">
    <div class="toolbar">
      <h2>📝 الاختبارات</h2>
      <div class="toolbar-actions"><button class="btn teal solid" id="examCreateBtn">${ICONS.plus} إنشاء اختبار جديد</button></div>
    </div>
    <p class="hint" style="margin:-10px 0 20px;">أنشئ اختبارًا من أسئلة بنك الأسئلة و/أو أسئلة تكتبها بنفسك (مع صور)، حدّد إعداداته (الوقت، إظهار العلامة، الإجابات، التفسير)، ثم انسخ رابطه وأرسله للطلاب. يفتحه الطالب بحسابه الموجود على المنصة وتصلك علامته هنا.</p>
    ${exams.length ? exams.map(examAdminCardHtml).join('') : `<div class="empty-state" style="padding:26px;"><p>لا توجد اختبارات بعد.</p></div>`}
  </div></section>`;
}

function copyExamLink(id, btn){
  const link = examLink(id);
  const done = ()=>{ if(btn){ const o = btn.innerHTML; btn.innerHTML = '✅ تم النسخ'; setTimeout(()=>{ btn.innerHTML = o; }, 1600); } };
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(done).catch(()=> prompt('انسخ الرابط:', link)); }
  else { prompt('انسخ الرابط:', link); }
}

function modalCreateExam(){
  if(!state.courses.length){ alert('أضف مادة واحدة على الأقل أولًا.'); return; }
  const picker = { courseId: state.courses[0].id, lectures: new Set(), nature: 'both', selected: new Set() };
  const examId = Math.random().toString(36).slice(2, 7) + Math.random().toString(36).slice(2, 7);
  const imgFolder = 'exams/' + examId;
  const customQs = [];   /* أسئلة كتبها الأدمن مباشرة داخل الاختبار */
  let editingIdx = -1;
  const poolOf = ()=> state.questions.filter(q => q.courseId === picker.courseId
    && (picker.nature === 'both' || (q.nature || 'past') === picker.nature)
    && (picker.lectures.size === 0 || (q.lectureId ? picker.lectures.has(q.lectureId) : picker.lectures.has('__none__'))));
  const courseOptions = state.courses.map(c => `<option class="i18n-skip" value="${c.id}">${escapeHtml(c.title)} — ${escapeHtml(c.university)} / ${escapeHtml(c.major || 'التمريض')}</option>`).join('');
  openModal(`
    <h3>📝 إنشاء اختبار جديد</h3>
    <form id="examForm">
      <div class="field"><label>عنوان الاختبار</label><input type="text" name="title" required placeholder="مثال: امتحان تجريبي — الوحدة الأولى"></div>
      <div class="field"><label>وصف / تعليمات للطلاب (اختياري)</label><textarea name="description" rows="2" placeholder="مثال: الاختبار يغطي المحاضرات 1-5"></textarea></div>
      <div class="field"><label>أسئلة الاختبار — اختر المادة</label>
        <select id="examCourseSel" class="bank-select">${courseOptions}</select></div>
      <div id="examLectureBox"></div>
      <div class="field"><label>طبيعة الأسئلة</label>
        <select id="examNatureSel" class="bank-select"><option value="both">كلاهما</option><option value="past">أسئلة سنوات سابقة</option><option value="ref">أسئلة مراجع</option></select></div>
      <div class="field">
        <label>اختر الأسئلة <span id="examPickCount" class="hint"></span></label>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:8px;">
          <button type="button" class="btn small" id="examSelAll">تحديد الكل</button>
          <button type="button" class="btn small" id="examSelNone">إلغاء التحديد</button>
          <span style="margin-inline-start:auto; display:flex; gap:6px; align-items:center;">
            <input type="number" id="examRandN" min="1" value="20" style="width:80px;">
            <button type="button" class="btn small teal" id="examRandBtn">🎲 اختيار عشوائي</button></span>
        </div>
        <div class="exam-qpick" id="examQList"></div>
      </div>
      <div class="field">
        <label>✍️ أسئلة تكتبها بنفسك لهذا الاختبار <span id="examCustomCount" class="hint"></span></label>
        <div id="examCustomList"></div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn small teal" id="examCustomAddBtn">${ICONS.plus} كتابة سؤال جديد</button>
          <button type="button" class="btn small" id="examImportBtn">📄 استيراد من ملف / لصق أسئلة</button>
        </div>
        <div id="examImportBox" style="display:none; margin-top:12px; padding:14px; border:1px dashed var(--teal); border-radius:12px;"></div>
        <div id="examCustomBuilder" style="display:none; margin-top:12px; padding:14px; border:1px dashed var(--teal); border-radius:12px;"></div>
      </div>
      <h4 style="margin:18px 0 8px;">⚙️ إعدادات الاختبار</h4>
      ${examSettingsFieldsHtml({ durationMinutes: 30, maxAttempts: 1, showScore: true, showAnswers: true, showExplanations: true })}
      <div id="examFormMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small" id="examSaveBtn">حفظ وإنشاء الرابط</button></div>
    </form>`, true);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  const form = document.getElementById('examForm');
  bindExamSettingsDeps(form);
  const imgSession = trackQuestionImageSession(form); /* الصور المرفوعة تُحذف إن أُغلقت النافذة بدون حفظ */
  /* منع Enter داخل حقول السؤال من حفظ الاختبار بالخطأ */
  form.addEventListener('keydown', (ev)=>{ if(ev.key === 'Enter' && ev.target.tagName === 'INPUT' && ev.target.closest('#examCustomBuilder')) ev.preventDefault(); });

  const cqTag = t => t === 'written' ? '✍️ كتابي' : t === 'matching' ? '🔗 توصيل' : '☑️ اختيار';
  const builderBox = document.getElementById('examCustomBuilder');
  const renderCustomList = ()=>{
    document.getElementById('examCustomCount').textContent = customQs.length ? `— ${customQs.length} سؤال` : '';
    document.getElementById('examCustomList').innerHTML = customQs.map((q, i) => `
      <div style="display:flex; gap:8px; align-items:center; padding:8px 10px; border:1px solid var(--border, #d9e2ec); border-radius:10px; margin-bottom:6px;">
        <span class="hint">${cqTag(q.type)}</span>
        <span class="i18n-skip" style="flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(examStripHtml(q.question).slice(0, 100) || '🖼️ سؤال بصورة')}</span>
        <button type="button" class="btn small" data-cq-edit="${i}">${ICONS.edit}</button>
        <button type="button" class="btn small danger" data-cq-del="${i}">${ICONS.trash}</button>
      </div>`).join('');
    document.querySelectorAll('[data-cq-edit]').forEach(b => b.addEventListener('click', ()=> openBuilder(Number(b.dataset.cqEdit))));
    document.querySelectorAll('[data-cq-del]').forEach(b => b.addEventListener('click', ()=>{ customQs.splice(Number(b.dataset.cqDel), 1); if(!builderBox.style.display || builderBox.style.display !== 'none') closeBuilder(); renderCustomList(); }));
  };
  const closeBuilder = ()=>{ builderBox.style.display = 'none'; builderBox.innerHTML = ''; editingIdx = -1; };
  const openBuilder = (idx)=>{
    editingIdx = idx;
    const d = idx >= 0 ? customQs[idx] : {};
    const type = d.type || 'mcq';
    builderBox.style.display = 'block';
    builderBox.innerHTML = `
      <div class="field"><label>نمط السؤال</label><select id="cqType" class="bank-select">
        <option value="mcq" ${type === 'mcq' ? 'selected' : ''}>اختيار من متعدد (حتى 5 خيارات)</option>
        <option value="written" ${type === 'written' ? 'selected' : ''}>سؤال كتابي (إجابة حرة)</option>
        <option value="matching" ${type === 'matching' ? 'selected' : ''}>سؤال توصيل (Matching)</option></select></div>
      <div class="field"><label>نص السؤال — يمكن إضافة صور وجداول وتنسيق الخط</label>
        ${rteToolbarHtml('cqQuestionEditor', imgFolder)}
        <div class="rte-editor i18n-skip" id="cqQuestionEditor" contenteditable="true" dir="ltr" style="text-align:left;" data-placeholder="Write the question here">${d.question || ''}</div></div>
      <div id="cqTypeFields">${questionTypeFieldsHtml(type, d)}</div>
      <div class="field"><label>Explanation (تفسير الإجابة، اختياري)</label>
        ${rteToolbarHtml('cqExplanationEditor', imgFolder)}
        <div class="rte-editor i18n-skip" id="cqExplanationEditor" contenteditable="true" dir="ltr" style="text-align:left;" data-placeholder="Write an explanation shown to the student with the correct answer">${d.explanation || ''}</div></div>
      ${qNotesFieldHtml(d.tags)}
      <div id="cqMsg"></div>
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn teal solid small" id="cqSave">✔ ${idx >= 0 ? 'حفظ تعديل السؤال' : 'إضافة السؤال للاختبار'}</button>
        <button type="button" class="btn small" id="cqCancel">إلغاء</button></div>`;
    wireRteToolbar(builderBox);
    bindMatchPairRows();
    document.getElementById('cqType').addEventListener('change', (e)=>{
      document.getElementById('cqTypeFields').innerHTML = questionTypeFieldsHtml(e.target.value, {});
      bindMatchPairRows();
    });
    document.getElementById('cqCancel').addEventListener('click', closeBuilder);
    document.getElementById('cqSave').addEventListener('click', ()=>{
      const msgBox = document.getElementById('cqMsg');
      const fd = new FormData(form);
      const type = document.getElementById('cqType').value;
      const qc = readRichEditor('cqQuestionEditor');
      if(!qc.hasContent){ msgBox.innerHTML = `<div class="form-msg error">يرجى كتابة نص السؤال.</div>`; return; }
      const o = { id: editingIdx >= 0 ? customQs[editingIdx].id : 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        type, question: qc.html, nature: 'past', explanation: readRichEditor('cqExplanationEditor').html };
      if(type === 'matching'){
        const r = collectMatchingFromForm();
        if(!r.ok){ msgBox.innerHTML = `<div class="form-msg error">${r.error}</div>`; return; }
        o.pairs = r.pairs;
      } else if(type === 'written'){
        o.modelAnswer = collectWrittenFromForm(fd).modelAnswer;
      } else {
        const r = collectMcqFromForm(fd);
        if(!r.ok){ msgBox.innerHTML = `<div class="form-msg error">${r.error}</div>`; return; }
        o.options = r.options; o.correctIndex = r.correctIndex;
      }
      o.tags = parseQNotes(fd.get('tags'));
      if(editingIdx >= 0) customQs[editingIdx] = o; else customQs.push(o);
      closeBuilder(); renderCustomList();
    });
  };
  document.getElementById('examCustomAddBtn').addEventListener('click', ()=> openBuilder(-1));
  document.getElementById('examImportBtn').addEventListener('click', ()=>{
    const ibox = document.getElementById('examImportBox');
    if(ibox.style.display !== 'none'){ ibox.style.display = 'none'; ibox.innerHTML = ''; ibox.dataset.pending = '0'; return; }
    ibox.style.display = 'block';
    mountExamImportPanel(ibox, list => { customQs.push(...list); renderCustomList(); });
  });
  renderCustomList();

  const renderLectures = ()=>{
    const lecs = state.lectures.filter(l => l.courseId === picker.courseId);
    const generalCount = state.questions.filter(q => q.courseId === picker.courseId && !q.lectureId).length;
    const cnt = id => state.questions.filter(q => q.courseId === picker.courseId && q.lectureId === id).length;
    const box = document.getElementById('examLectureBox');
    box.innerHTML = (lecs.length || generalCount) ? `<div class="field"><label>المحاضرات <span class="hint">(بدون تحديد = كل المحاضرات)</span></label>
      <div class="exam-qpick" style="max-height:150px;">
        ${lecs.map(l => `<label><input type="checkbox" data-exam-lec="${l.id}" ${picker.lectures.has(l.id) ? 'checked' : ''}> <span class="i18n-skip">${escapeHtml(l.title)} <span class="hint">(${cnt(l.id)})</span></span></label>`).join('')}
        ${generalCount ? `<label><input type="checkbox" data-exam-lec="__none__" ${picker.lectures.has('__none__') ? 'checked' : ''}> <span>أسئلة عامة <span class="hint">(${generalCount})</span></span></label>` : ''}
      </div></div>` : '';
    box.querySelectorAll('[data-exam-lec]').forEach(cb => cb.addEventListener('change', ()=>{
      if(cb.checked) picker.lectures.add(cb.dataset.examLec); else picker.lectures.delete(cb.dataset.examLec);
      renderList();
    }));
  };
  const updateCount = ()=>{ const pool = poolOf(); document.getElementById('examPickCount').textContent = `— المحدد ${picker.selected.size} • المتاح ${pool.length}`; };
  const typeTag = t => t === 'written' ? '✍️ كتابي' : t === 'matching' ? '🔗 توصيل' : '☑️ اختيار';
  const renderList = ()=>{
    const pool = poolOf();
    const ids = new Set(pool.map(q => q.id));
    picker.selected = new Set([...picker.selected].filter(id => ids.has(id)));
    const MAX = 400;
    document.getElementById('examQList').innerHTML = pool.length
      ? pool.slice(0, MAX).map(q => `<label><input type="checkbox" data-exam-q="${q.id}" ${picker.selected.has(q.id) ? 'checked' : ''}>
          <span class="i18n-skip"><span class="hint" style="margin-inline-end:6px;">${typeTag(q.type)}</span>${escapeHtml(examStripHtml(q.question).slice(0, 140))}</span></label>`).join('')
        + (pool.length > MAX ? `<p class="hint" style="padding:8px;">عُرض أول ${MAX} سؤال — ضيّق الفلاتر لرؤية الباقي.</p>` : '')
      : `<p class="hint" style="padding:10px;">لا توجد أسئلة مطابقة.</p>`;
    document.querySelectorAll('[data-exam-q]').forEach(cb => cb.addEventListener('change', ()=>{
      if(cb.checked) picker.selected.add(cb.dataset.examQ); else picker.selected.delete(cb.dataset.examQ);
      updateCount();
    }));
    updateCount();
  };
  document.getElementById('examCourseSel').addEventListener('change', e => { picker.courseId = e.target.value; picker.lectures.clear(); picker.selected.clear(); renderLectures(); renderList(); });
  document.getElementById('examNatureSel').addEventListener('change', e => { picker.nature = e.target.value; renderList(); });
  document.getElementById('examSelAll').addEventListener('click', ()=>{ poolOf().slice(0, 400).forEach(q => picker.selected.add(q.id)); renderList(); });
  document.getElementById('examSelNone').addEventListener('click', ()=>{ picker.selected.clear(); renderList(); });
  document.getElementById('examRandBtn').addEventListener('click', ()=>{
    const n = Math.max(1, Math.floor(Number(document.getElementById('examRandN').value) || 1));
    picker.selected = new Set(shuffleArr(poolOf()).slice(0, n).map(q => q.id)); renderList();
  });
  renderLectures(); renderList();

  form.addEventListener('submit', async (ev)=>{
    ev.preventDefault();
    const fd = new FormData(form), msg = document.getElementById('examFormMsg');
    const title = (fd.get('title') || '').trim();
    if(!title){ msg.innerHTML = `<div class="form-msg error">أدخل عنوان الاختبار.</div>`; return; }
    const chosen = state.questions.filter(q => picker.selected.has(q.id));
    if(builderBox.style.display !== 'none'){ msg.innerHTML = `<div class="form-msg error">عندك سؤال مفتوح للكتابة — اضغط «إضافة السؤال للاختبار» أو «إلغاء» أولًا.</div>`; return; }
    if(document.getElementById('examImportBox').dataset.pending === '1'){ msg.innerHTML = `<div class="form-msg error">عندك أسئلة مستخرجة من الملف لم تُضف بعد — اضغط «إضافة الأسئلة المحددة للاختبار» أو «إلغاء» أولًا.</div>`; return; }
    if(!chosen.length && !customQs.length){ msg.innerHTML = `<div class="form-msg error">اختر سؤالًا من البنك أو اكتب سؤالًا واحدًا على الأقل.</div>`; return; }
    const questions = shuffleArr([...chosen, ...customQs]).map(q => {
      const o = { id: q.id, type: q.type || 'mcq', question: q.question, nature: q.nature || 'past', explanation: q.explanation || '' };
      if(o.type === 'mcq'){ o.options = q.options || []; o.correctIndex = q.correctIndex; }
      else if(o.type === 'matching'){ o.pairs = q.pairs || []; }
      else { o.modelAnswer = q.modelAnswer || ''; }
      return o;
    });
    const btn = document.getElementById('examSaveBtn'); btn.disabled = true;
    const row = { id: examId, title,
      description: (fd.get('description') || '').trim(), course_id: picker.courseId, settings: readExamSettings(fd),
      questions, active: true, released: false, created_at: Date.now() };
    const { error } = await supabaseClient.from('exams').insert(row);
    if(error){
      console.error('exam insert failed', error);
      let reason;
      if(error.code === '42P01' || error.code === 'PGRST205'){
        reason = 'جداول الاختبارات غير موجودة — شغّل ملف exams.sql من Supabase أولًا.';
      } else if(error.code === '42501'){
        reason = 'ما عندك صلاحية إضافة اختبار (سياسة RLS ترفض الإدخال). تأكد أنك مسجّل دخول كأدمن، وأن سياسة INSERT على جدول exams مفعّلة.';
      } else if(error.code === '22003'){
        reason = 'عمود created_at في جدول exams نوعه integer وصغير على الوقت الحالي — لازم يصير bigint.';
      } else if(error.code === '22P02'){
        reason = 'نوع عمود id في جدول exams غير مطابق (غالبًا uuid) — لازم يكون text.';
      } else if(error.code === '42703' || error.code === 'PGRST204'){
        reason = 'جدول exams ناقصه أعمدة مطلوبة — أعد تشغيل exams.sql كاملًا.';
      } else if(error.code === '23505'){
        reason = 'يوجد اختبار بنفس المعرّف، حاول مرة ثانية.';
      } else if(error.code === '23502'){
        reason = 'حقل إلزامي فاضي في جدول exams: ' + escapeHtml(error.message || '');
      } else {
        reason = 'تعذّر حفظ الاختبار.';
      }
      msg.innerHTML = `<div class="form-msg error">${reason}<br><span class="hint" dir="ltr" style="display:block;margin-top:6px;">${escapeHtml((error.code || '') + ' — ' + (error.message || ''))}</span></div>`;
      btn.disabled = false; return;
    }
    examAdmin.exams.push(mapExamRow(row)); examAdmin.view = 'list';
    imgSession.markSaved(questions.flatMap(q => [q.question, q.explanation])); /* احذف الصور المرفوعة التي لم تعد مستخدمة */
    closeModal(); render();
  });
}

function modalEditExam(id){
  const e = examAdmin.exams.find(x => x.id === id); if(!e) return;
  openModal(`
    <h3>⚙️ إعدادات الاختبار</h3>
    <form id="examEditForm">
      <div class="field"><label>عنوان الاختبار</label><input type="text" name="title" required value="${escapeHtml(e.title)}"></div>
      <div class="field"><label>وصف / تعليمات</label><textarea name="description" rows="2">${escapeHtml(e.description)}</textarea></div>
      ${examSettingsFieldsHtml(e.settings)}
      <p class="hint">لتعديل الأسئلة أو الإجابات الصحيحة استخدم زر «✏️ تعديل الأسئلة والإجابات» من بطاقة الاختبار.</p>
      <div id="examEditMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small">حفظ</button></div>
    </form>`);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  const form = document.getElementById('examEditForm'); bindExamSettingsDeps(form);
  form.addEventListener('submit', async (ev)=>{
    ev.preventDefault();
    const fd = new FormData(form);
    const patch = { title: (fd.get('title') || '').trim(), description: (fd.get('description') || '').trim(), settings: readExamSettings(fd) };
    if(!patch.title) return;
    const { error } = await supabaseClient.from('exams').update(patch).eq('id', id);
    if(error){ document.getElementById('examEditMsg').innerHTML = `<div class="form-msg error">تعذّر الحفظ.</div>`; return; }
    Object.assign(e, { title: patch.title, description: patch.description, settings: patch.settings });
    closeModal(); render();
  });
}

/* ===== تعديل أسئلة وإجابات اختبار منشور =====
   - تعديل نص السؤال/الخيارات/الإجابة الصحيحة/التفسير، حذف، إعادة ترتيب، إضافة أسئلة جديدة.
   - الحفظ يتم عبر دالة السيرفر exam_admin_update_questions (ملف exams_edit_questions.sql)،
     وهي تُحدّث ترتيب أسئلة محاولات الطلاب وتعيد تصحيح النتائج المُسلَّمة اختياريًا. */
function modalEditExamQuestions(id){
  const e = examAdmin.exams.find(x => x.id === id); if(!e) return;
  const st = examStats(id);
  const qs = JSON.parse(JSON.stringify(e.questions || []));
  const imgFolder = 'exams/' + id;
  let editingIdx = -1;
  const cqTag = t => t === 'written' ? '✍️ كتابي' : t === 'matching' ? '🔗 توصيل' : '☑️ اختيار';
  openModal(`
    <h3>✏️ تعديل أسئلة الاختبار: <span class="i18n-skip">${escapeHtml(e.title)}</span></h3>
    ${(st.done || st.inProgress) ? `<div class="form-msg" style="margin-bottom:10px;">⚠️ ${st.done} طالب سلّموا${st.inProgress ? ` و${st.inProgress} يحلّون الآن` : ''}. تعديل الأسئلة يؤثر على النتائج عند إعادة التصحيح، والطلاب الذين يحلّون الآن يحتاجون تحديث الصفحة ليروا التعديلات.</div>` : ''}
    <form id="examQEditForm">
      <div id="eqList"></div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn small teal" id="eqAddBtn">${ICONS.plus} إضافة سؤال جديد</button>
        <button type="button" class="btn small" id="eqImportBtn">📄 استيراد من ملف / لصق أسئلة</button>
      </div>
      <div id="eqImportBox" style="display:none; margin-top:12px; padding:14px; border:1px dashed var(--teal); border-radius:12px;"></div>
      <div id="eqBuilder" style="display:none; margin-top:12px; padding:14px; border:1px dashed var(--teal); border-radius:12px;"></div>
      <label class="exam-check" style="margin-top:14px;"><input type="checkbox" id="eqRegrade" checked><span>إعادة تصحيح علامات الطلاب الذين سلّموا حسب الأسئلة والإجابات الجديدة <span class="hint" style="display:block;">أوقفها إذا أردت إبقاء العلامات القديمة كما هي.</span></span></label>
      <div id="eqMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="button" class="btn teal solid small" id="eqSaveBtn">💾 حفظ التعديلات</button></div>
    </form>`, true);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  const form = document.getElementById('examQEditForm');
  const imgSession = trackQuestionImageSession(form);
  form.addEventListener('submit', ev => ev.preventDefault());
  form.addEventListener('keydown', ev => { if(ev.key === 'Enter' && ev.target.tagName === 'INPUT' && ev.target.closest('#eqBuilder')) ev.preventDefault(); });
  const builderBox = document.getElementById('eqBuilder');
  const builderOpen = ()=> builderBox.style.display !== 'none';
  const closeBuilder = ()=>{ builderBox.style.display = 'none'; builderBox.innerHTML = ''; editingIdx = -1; };

  const renderList = ()=>{
    document.getElementById('eqList').innerHTML = qs.map((q, i) => {
      const t = q.type || 'mcq';
      const ans = t === 'mcq' ? `<span class="hint">✔ ${String.fromCharCode(65 + (q.correctIndex || 0))}</span>` : '';
      return `<div style="display:flex; gap:6px; align-items:center; padding:8px 10px; border:1px solid var(--border, #d9e2ec); border-radius:10px; margin-bottom:6px;">
        <b style="min-width:24px;">${i + 1}</b><span class="hint">${cqTag(t)}</span>${ans}
        <span class="i18n-skip" style="flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(examStripHtml(q.question).slice(0, 90) || '🖼️ سؤال بصورة')}</span>
        <button type="button" class="btn small" data-eq-up="${i}" ${i === 0 ? 'disabled' : ''}>↑</button>
        <button type="button" class="btn small" data-eq-down="${i}" ${i === qs.length - 1 ? 'disabled' : ''}>↓</button>
        <button type="button" class="btn small" data-eq-edit="${i}">${ICONS.edit}</button>
        <button type="button" class="btn small danger" data-eq-del="${i}">${ICONS.trash}</button>
      </div>`;
    }).join('') || `<p class="hint">لا توجد أسئلة. أضف سؤالًا واحدًا على الأقل.</p>`;
    const L = document.getElementById('eqList');
    L.querySelectorAll('[data-eq-edit]').forEach(b => b.addEventListener('click', ()=> openBuilder(Number(b.dataset.eqEdit))));
    L.querySelectorAll('[data-eq-del]').forEach(b => b.addEventListener('click', ()=>{
      if(!confirm('حذف هذا السؤال من الاختبار؟ (يُحذف أيضًا من محاولات الطلاب)')) return;
      qs.splice(Number(b.dataset.eqDel), 1); closeBuilder(); renderList();
    }));
    const move = (i, d)=>{ const j = i + d; if(j < 0 || j >= qs.length) return; [qs[i], qs[j]] = [qs[j], qs[i]]; closeBuilder(); renderList(); };
    L.querySelectorAll('[data-eq-up]').forEach(b => b.addEventListener('click', ()=> move(Number(b.dataset.eqUp), -1)));
    L.querySelectorAll('[data-eq-down]').forEach(b => b.addEventListener('click', ()=> move(Number(b.dataset.eqDown), 1)));
  };

  const openBuilder = (idx)=>{
    editingIdx = idx;
    const d = idx >= 0 ? qs[idx] : {};
    const type = d.type || 'mcq';
    builderBox.style.display = 'block';
    builderBox.innerHTML = `
      <div class="field"><label>نمط السؤال</label><select id="cqType" class="bank-select">
        <option value="mcq" ${type === 'mcq' ? 'selected' : ''}>اختيار من متعدد (حتى 5 خيارات)</option>
        <option value="written" ${type === 'written' ? 'selected' : ''}>سؤال كتابي (إجابة حرة)</option>
        <option value="matching" ${type === 'matching' ? 'selected' : ''}>سؤال توصيل (Matching)</option></select></div>
      <div class="field"><label>نص السؤال — يمكن إضافة صور وجداول وتنسيق الخط</label>
        ${rteToolbarHtml('cqQuestionEditor', imgFolder)}
        <div class="rte-editor i18n-skip" id="cqQuestionEditor" contenteditable="true" dir="ltr" style="text-align:left;" data-placeholder="Write the question here">${d.question || ''}</div></div>
      <div id="cqTypeFields">${questionTypeFieldsHtml(type, d)}</div>
      <div class="field"><label>Explanation (تفسير الإجابة، اختياري)</label>
        ${rteToolbarHtml('cqExplanationEditor', imgFolder)}
        <div class="rte-editor i18n-skip" id="cqExplanationEditor" contenteditable="true" dir="ltr" style="text-align:left;" data-placeholder="Write an explanation shown to the student with the correct answer">${d.explanation || ''}</div></div>
      ${qNotesFieldHtml(d.tags)}
      <div id="cqMsg"></div>
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn teal solid small" id="cqSave">✔ ${idx >= 0 ? 'حفظ تعديل السؤال' : 'إضافة السؤال للاختبار'}</button>
        <button type="button" class="btn small" id="cqCancel">إلغاء</button></div>`;
    wireRteToolbar(builderBox);
    bindMatchPairRows();
    document.getElementById('cqType').addEventListener('change', (ev)=>{
      document.getElementById('cqTypeFields').innerHTML = questionTypeFieldsHtml(ev.target.value, {});
      bindMatchPairRows();
    });
    document.getElementById('cqCancel').addEventListener('click', closeBuilder);
    document.getElementById('cqSave').addEventListener('click', ()=>{
      const msgBox = document.getElementById('cqMsg');
      const fd = new FormData(form);
      const type = document.getElementById('cqType').value;
      const qc = readRichEditor('cqQuestionEditor');
      if(!qc.hasContent){ msgBox.innerHTML = `<div class="form-msg error">يرجى كتابة نص السؤال.</div>`; return; }
      const prev = editingIdx >= 0 ? qs[editingIdx] : null;
      const o = { id: prev ? prev.id : 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        type, question: qc.html, nature: (prev && prev.nature) || 'past', explanation: readRichEditor('cqExplanationEditor').html };
      if(type === 'matching'){
        const r = collectMatchingFromForm();
        if(!r.ok){ msgBox.innerHTML = `<div class="form-msg error">${r.error}</div>`; return; }
        o.pairs = r.pairs;
      } else if(type === 'written'){
        o.modelAnswer = collectWrittenFromForm(fd).modelAnswer;
      } else {
        const r = collectMcqFromForm(fd);
        if(!r.ok){ msgBox.innerHTML = `<div class="form-msg error">${r.error}</div>`; return; }
        o.options = r.options; o.correctIndex = r.correctIndex;
      }
      o.tags = parseQNotes(fd.get('tags'));
      if(editingIdx >= 0) qs[editingIdx] = o; else qs.push(o);
      closeBuilder(); renderList();
    });
    builderBox.scrollIntoView({ behavior:'smooth', block:'nearest' });
  };
  document.getElementById('eqAddBtn').addEventListener('click', ()=> openBuilder(-1));
  document.getElementById('eqImportBtn').addEventListener('click', ()=>{
    const ibox = document.getElementById('eqImportBox');
    if(ibox.style.display !== 'none'){ ibox.style.display = 'none'; ibox.innerHTML = ''; ibox.dataset.pending = '0'; return; }
    ibox.style.display = 'block';
    mountExamImportPanel(ibox, list => { qs.push(...list); renderList(); });
  });
  renderList();

  document.getElementById('eqSaveBtn').addEventListener('click', async ()=>{
    const msg = document.getElementById('eqMsg');
    if(document.getElementById('eqImportBox').dataset.pending === '1'){ msg.innerHTML = `<div class="form-msg error">عندك أسئلة مستخرجة من الملف لم تُضف بعد — اضغط «إضافة الأسئلة المحددة للاختبار» أو «إلغاء» أولًا.</div>`; return; }
    if(builderOpen()){ msg.innerHTML = `<div class="form-msg error">عندك سؤال مفتوح للتعديل — اضغط «حفظ تعديل السؤال» أو «إلغاء» أولًا.</div>`; return; }
    if(!qs.length){ msg.innerHTML = `<div class="form-msg error">يجب أن يحتوي الاختبار على سؤال واحد على الأقل.</div>`; return; }
    const btn = document.getElementById('eqSaveBtn'); btn.disabled = true;
    msg.innerHTML = `<div class="form-msg">جارِ الحفظ...</div>`;
    const regrade = document.getElementById('eqRegrade').checked;
    const { data, error } = await supabaseClient.rpc('exam_admin_update_questions', { p_exam: id, p_questions: qs, p_regrade: regrade });
    if(error){
      console.error('exam update failed', error);
      let reason = 'تعذّر حفظ التعديلات.';
      if(error.code === 'PGRST202' || error.code === '42883') reason = 'الدالة غير موجودة على السيرفر — شغّل ملف exams_edit_questions.sql من Supabase SQL Editor أولًا.';
      else if(/NOT_ADMIN/.test(error.message || '')) reason = 'ما عندك صلاحية أدمن (تأكد من تسجيل الدخول كأدمن، وسجّل خروج ودخول من جديد).';
      msg.innerHTML = `<div class="form-msg error">${reason}<br><span class="hint" dir="ltr" style="display:block;margin-top:6px;">${escapeHtml((error.code || '') + ' — ' + (error.message || ''))}</span></div>`;
      btn.disabled = false; return;
    }
    const oldQs = e.questions || [];
    e.questions = qs;
    imgSession.markSaved(qs.flatMap(q => [q.question, q.explanation]));
    /* احذف صور الأسئلة المكتوبة داخل هذا الاختبار فقط إذا لم تعد مستخدمة */
    try{
      const usedNow = new Set(), before = new Set();
      qs.forEach(q => [q.question, q.explanation].forEach(h => qimgPathsInHtml(h).forEach(x => usedNow.add(x))));
      oldQs.forEach(q => [q.question, q.explanation].forEach(h => qimgPathsInHtml(h).forEach(x => before.add(x))));
      const orphan = [...before].filter(x => !usedNow.has(x) && x.startsWith('exams/' + id + '/'));
      if(orphan.length) qimgRemove(orphan);
    }catch(err){ console.error(err); }
    closeModal();
    loadExamsAdmin(true); /* حدّث العلامات بعد إعادة التصحيح */
    if(regrade && data && data.regraded) alert('✅ تم حفظ التعديلات وإعادة تصحيح ' + data.regraded + ' محاولة.');
  });
}


function modalExamPreview(id){
  const e = examAdmin.exams.find(x => x.id === id);
  const show = (ex) => openModal(`<h3 class="i18n-skip">👁 ${escapeHtml(ex.title)} — ${ex.questions.length} سؤال</h3>
    <div style="max-height:65vh; overflow:auto;">${ex.questions.map((q, i) => `<div class="q-card"><div class="q-text i18n-skip" dir="ltr" style="text-align:left;">${qNotesHtml(q)}${i + 1}. ${renderRichContent(q.question)}</div>${questionContentHtml(q)}${q.explanation ? explainBoxHtml(renderRichContent(q.explanation)) : ''}</div>`).join('')}</div>
    <div class="modal-actions"><button class="btn small" id="cancelModal">إغلاق</button></div>`, true);
  if(e){ show(e); document.getElementById('cancelModal').addEventListener('click', closeModal); return; }
  /* المشرف فتح رابط اختبار لم تُحمَّل بياناته بعد */
  supabaseClient.from('exams').select('*').eq('id', id).maybeSingle().then(({ data }) => {
    if(!data){ alert('الاختبار غير موجود.'); return; }
    show(mapExamRow(data)); document.getElementById('cancelModal').addEventListener('click', closeModal);
  });
}

async function modalExamAttemptDetails(attemptId){
  const att = examAdmin.attempts.find(a => a.id === attemptId); if(!att) return;
  const exam = examAdmin.exams.find(x => x.id === att.examId); if(!exam) return;
  openModal(`<div style="text-align:center; padding:24px;"><span class="loading-dot"></span> جارِ التحميل...</div>`, true);
  const { data, error } = await supabaseClient.from('exam_attempts').select('answers,flagged,question_order').eq('id', attemptId).maybeSingle();
  if(error || !data){ openModal(`<p>تعذّر تحميل التفاصيل.</p><div class="modal-actions"><button class="btn small" id="cancelModal">إغلاق</button></div>`); document.getElementById('cancelModal').addEventListener('click', closeModal); return; }
  const answers = data.answers || {}, flagged = new Set(data.flagged || []);
  const order = (data.question_order && data.question_order.length) ? data.question_order : exam.questions.map((_, i) => i);
  const items = order.map((qi, i) => {
    const q = exam.questions[qi]; if(!q) return '';
    const a = answers[q.id], type = q.type || 'mcq';
    let isCorrect = null;
    if(type === 'mcq') isCorrect = typeof a === 'number' && a === q.correctIndex;
    else if(type === 'matching') isCorrect = !!a && (q.pairs || []).length > 0 && q.pairs.every((p, pi) => a[pi] === p.right);
    return examReviewItemHtml({ type, question: q.question, options: q.options, lefts: (q.pairs || []).map(p => p.left),
      correctIndex: q.correctIndex, correctRights: (q.pairs || []).map(p => p.right), yourAnswer: a, isCorrect,
      modelAnswer: q.modelAnswer, explanation: q.explanation, flagged: flagged.has(q.id) }, i);
  }).join('');
  openModal(`<h3 class="i18n-skip">${escapeHtml(att.name || 'طالب')} — ${att.score}%</h3>
    <p class="hint i18n-skip" style="margin-top:-6px;">${escapeHtml(att.phone)} • ${att.correct}/${att.gradable} صحيح${att.written ? ` • ${att.written} كتابي (راجعه يدويًا)` : ''} • 🚩 = علّمه الطالب كمشكوك فيه</p>
    <div style="max-height:65vh; overflow:auto; text-align:start;">${items}</div>
    <div class="modal-actions"><button class="btn small" id="cancelModal">إغلاق</button></div>`, true);
  document.getElementById('cancelModal').addEventListener('click', closeModal);
}

async function exportExamResultsExcel(examId){
  const e = examAdmin.exams.find(x => x.id === examId); if(!e) return;
  try{ await ensureXlsxLib(); }catch(err){}
  if(typeof XLSX === 'undefined'){ alert('تعذّر تحميل مكتبة الإكسيل، تأكد من اتصالك بالإنترنت وحاول مجددًا.'); return; }
  const list = examAdmin.attempts.filter(a => a.examId === examId && a.submittedAt).sort((a, b) => (b.score || 0) - (a.score || 0));
  if(!list.length){ alert('لا توجد نتائج مُسلَّمة لتصديرها.'); return; }
  const rows = list.map(a => ({
    'اسم الطالب': a.name, 'رقم الهاتف': a.phone, 'الجامعة': a.university, 'التخصص': a.major,
    'العلامة %': a.score, 'الإجابات الصحيحة': a.correct, 'الأسئلة المصحّحة': a.gradable, 'أسئلة كتابية': a.written || 0,
    'مدة الحل (دقيقة)': a.startedAt ? Math.max(1, Math.round((a.submittedAt - a.startedAt) / 60000)) : '',
    'وقت التسليم': examFmtDate(a.submittedAt), 'تسليم تلقائي': a.auto ? 'نعم' : 'لا',
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  ws['!cols'] = [{ wch:24 }, { wch:14 }, { wch:26 }, { wch:14 }, { wch:10 }, { wch:14 }, { wch:14 }, { wch:12 }, { wch:14 }, { wch:22 }, { wch:12 }];
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'النتائج');
  XLSX.writeFile(wb, `نتائج-${(e.title || 'exam').replace(/[\\/:*?"<>|]/g, '').trim() || 'exam'}.xlsx`);
}

function bindAdminExamsEvents(){
  if(!isAdminSession()) return;
  loadExamsAdmin();
  const on = (id, fn) => { const el = document.getElementById(id); if(el) el.addEventListener('click', fn); };
  on('examRefreshBtn', async ()=>{ examAdmin.loaded = false; examAdmin.error = ''; await render(); loadExamsAdmin(true); });
  on('examCreateBtn', modalCreateExam);
  on('examBackToList', ()=>{ examAdmin.view = 'list'; examAdmin.examId = null; examAdmin.search = ''; render(); });
  on('examExportBtn', ()=> exportExamResultsExcel(examAdmin.examId));
  on('examClearAllBtn', ()=>{
    const e = examAdmin.exams.find(x => x.id === examAdmin.examId); if(!e) return;
    confirmDelete('سيتم حذف كل نتائج هذا الاختبار نهائيًا (لا يتم حذف الاختبار نفسه). هل أنت متأكد؟', async ()=>{
      const { error } = await supabaseClient.from('exam_attempts').delete().eq('exam_id', e.id);
      if(error){ alert('تعذّر حذف النتائج.'); return; }
      examAdmin.attempts = examAdmin.attempts.filter(a => a.examId !== e.id);
    });
  });
  const search = document.getElementById('examSearchInput');
  if(search) search.addEventListener('input', ()=>{
    examAdmin.search = search.value;
    render().then(()=>{ const el = document.getElementById('examSearchInput'); if(el){ el.focus(); const p = el.value.length; el.setSelectionRange(p, p); } });
  });
  const sort = document.getElementById('examSortSelect');
  if(sort) sort.addEventListener('change', ()=>{ examAdmin.sort = sort.value; render(); });

  document.querySelectorAll('[data-exam-copy]').forEach(b => b.addEventListener('click', ()=> copyExamLink(b.dataset.examCopy, b)));
  document.querySelectorAll('[data-exam-results]').forEach(b => b.addEventListener('click', ()=>{ examAdmin.view = 'results'; examAdmin.examId = b.dataset.examResults; examAdmin.search = ''; render().then(()=> window.scrollTo({ top:0, behavior:'instant' })); }));
  document.querySelectorAll('[data-exam-preview]').forEach(b => b.addEventListener('click', ()=> modalExamPreview(b.dataset.examPreview)));
  document.querySelectorAll('[data-exam-edit]').forEach(b => b.addEventListener('click', ()=> modalEditExam(b.dataset.examEdit)));
  document.querySelectorAll('[data-exam-qedit]').forEach(b => b.addEventListener('click', ()=> modalEditExamQuestions(b.dataset.examQedit)));
  document.querySelectorAll('[data-exam-toggle]').forEach(b => b.addEventListener('click', async ()=>{
    const e = examAdmin.exams.find(x => x.id === b.dataset.examToggle); if(!e) return;
    const { error } = await supabaseClient.from('exams').update({ active: !e.active }).eq('id', e.id);
    if(error){ alert('تعذّر التحديث.'); return; }
    e.active = !e.active; render();
  }));
  document.querySelectorAll('[data-exam-release]').forEach(b => b.addEventListener('click', async ()=>{
    const e = examAdmin.exams.find(x => x.id === b.dataset.examRelease); if(!e) return;
    const { error } = await supabaseClient.from('exams').update({ released: !e.released }).eq('id', e.id);
    if(error){ alert('تعذّر التحديث.'); return; }
    e.released = !e.released; render();
  }));
  document.querySelectorAll('[data-exam-del]').forEach(b => b.addEventListener('click', ()=>{
    const id = b.dataset.examDel;
    confirmDelete('سيتم حذف هذا الاختبار وكل نتائج الطلاب فيه نهائيًا، وسيتوقف رابطه عن العمل. هل أنت متأكد؟', async ()=>{
      const { error } = await supabaseClient.from('exams').delete().eq('id', id);
      if(error){ alert('تعذّر حذف الاختبار.'); return; }
      await qimgRemoveFolder('exams/' + id); /* احذف صور الأسئلة التي كُتبت داخل هذا الاختبار من Supabase Storage */
      examAdmin.exams = examAdmin.exams.filter(x => x.id !== id);
      examAdmin.attempts = examAdmin.attempts.filter(a => a.examId !== id);
    });
  }));
  document.querySelectorAll('[data-attempt-view]').forEach(b => b.addEventListener('click', ()=> modalExamAttemptDetails(b.dataset.attemptView)));
  document.querySelectorAll('[data-attempt-del]').forEach(b => b.addEventListener('click', ()=>{
    const id = b.dataset.attemptDel;
    confirmDelete('سيتم حذف نتيجة هذا الطالب نهائيًا. هل أنت متأكد؟', async ()=>{
      const { error } = await supabaseClient.from('exam_attempts').delete().eq('id', id);
      if(error){ alert('تعذّر حذف النتيجة.'); return; }
      examAdmin.attempts = examAdmin.attempts.filter(a => a.id !== id);
    });
  }));
}

/* =========================================================================
   Squad Challenge (squad.sql + squad2.sql + squad3.sql)
   - المشرف: /admin-squad → ينشئ مسابقة (عنوان + موعد + مدة السؤال/الشرح)، يضيف الأسئلة،
     يرسل الرابط كإشعار، ويتابع الترتيب مباشرة.
   - الطالب: /squad/<id> → عدّ تنازلي + تكوين الفرق، وبعد البدء شاشة لعب متزامنة
     (السيرفر هو المرجع الوحيد للوقت عبر squad_state، والهوية عبر auth.uid()).
   - كل شي (العنوان، الموعد، المدد، حالة الإرسال، الأسئلة، الفرق) بجداول squad_* فقط (squad4.sql).
     الطالب بقرأ بيانات المسابقة عبر الدالة squad_info، والمشرف عبر squad_admin_list — ولا شي من medora_data.
   ========================================================================= */
let squadData = { loaded:false, loading:false, items:[], forKey:null, err:false };
let squadMigrated = false;
let squadTimer = null;
let squadOffset = 0;                                   /* فرق ساعة السيرفر عن ساعة الجهاز (ms) */
const squadNow = () => Date.now() + squadOffset;
const SQ_LETTERS = ['أ','ب','ج','د','هـ','و'];
const squadLink = id => location.origin + '/squad/' + id;
const squadIdFromRoute = r => r && r.startsWith('squad/') ? decodeURIComponent(r.slice(6).split('/')[0]) : null;
async function squadUid(){
  try{ const { data } = await supabaseClient.auth.getSession(); return data && data.session ? data.session.user.id : null; }catch(e){ return null; }
}
/* صف squad_games (من الدوال) → الشكل اللي بيستعمله باقي الكود */
const squadFromRow = r => ({ id:r.id, title:r.title || '', startsAt:Number(r.starts_at), qSec:r.q_seconds, rSec:r.reveal_seconds,
  createdAt:r.created_at ? Number(r.created_at) : null, sentAt:r.sent_at ? Number(r.sent_at) : null });
const squadReady = id => squadData.loaded && squadData.forKey === (isAdminSession() ? 'admin' : id);

/* ترحيل لمرة وحدة: مسابقات قديمة كان عنوانها/إرسالها محفوظ بـ medora_data → تنتقل لجدول squad_games (المشرف فقط) */
async function squadMigrateLegacy(rows){
  if(squadMigrated) return false;
  squadMigrated = true;
  let legacy;
  try{ legacy = await getData('squad_challenges', [], true); }catch(e){ return false; }
  if(!Array.isArray(legacy) || !legacy.length) return false;
  let changed = false;
  for(const o of legacy){
    if(!o || !o.id) continue;
    const g = rows.find(x=>x.id === o.id), sent = o.sentAt ? new Date(o.sentAt).toISOString() : null;
    if(!g){
      const { error } = await supabaseClient.from('squad_games').insert({ challenge_id:o.id, title:String(o.title || '').slice(0,100),
        starts_at:new Date(o.startsAt).toISOString(), q_seconds:o.qSec || 20, reveal_seconds:o.rSec || 30, sent_at:sent });
      if(!error) changed = true;
    } else if(!g.title && o.title){
      const { error } = await supabaseClient.from('squad_games').update({ title:String(o.title).slice(0,100), sent_at:g.sent_at ? new Date(Number(g.sent_at)).toISOString() : sent }).eq('challenge_id', o.id);
      if(!error) changed = true;
    }
  }
  return changed;
}

async function squadLoad(force){
  const admin = isAdminSession(), key = admin ? 'admin' : squadIdFromRoute(currentRoute());
  if(squadData.loading || (squadData.loaded && !force && squadData.forKey === key)) return;
  squadData.loading = true;
  if(squadData.forKey !== key) squadData.loaded = false;
  let items = [], failed = false;
  try{
    if(admin){
      let { data, error } = await supabaseClient.rpc('squad_admin_list');
      if(error || !Array.isArray(data)) failed = true;
      else {
        if(await squadMigrateLegacy(data)){ const r2 = await supabaseClient.rpc('squad_admin_list'); if(Array.isArray(r2.data)) data = r2.data; }
        items = data.map(squadFromRow);
      }
    } else if(key){
      const { data, error } = await supabaseClient.rpc('squad_info', { p_challenge:key });
      if(error) failed = true;
      else if(data && !data.error && data.id) items = [squadFromRow(data)];
    }
  }catch(e){ failed = true; }
  squadData.items = items; squadData.err = failed; squadData.forKey = key;
  squadData.loaded = true; squadData.loading = false;
  const r = currentRoute();
  if(r === 'admin-squad' || r.startsWith('squad/')) render();
}

/* ------------------------------ المشرف ------------------------------ */
function pageAdminSquad(){
  if(!isAdminSession()) return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>غير مصرّح</h3><p>هذه الصفحة مخصّصة للمشرف فقط. <a href="/admin-login" style="color:var(--teal); font-weight:800;">تسجيل دخول المشرف</a></p></div></div></section>`;
  if(!squadData.loaded) return `<section class="section"><div class="container" style="text-align:center;"><span class="loading-dot"></span> جارِ التحميل...</div></section>`;
  const items = squadData.items.slice().sort((a,b)=> b.startsAt - a.startsAt);
  return `
  <section class="section"><div class="container">
    ${squadData.err ? `<p style="color:var(--red,#d33); font-weight:700;">تعذّر تحميل المسابقات. تأكد إن squad4.sql انشغّل.</p>` : ''}
    <div class="toolbar">
      <h2>⚔️ Squad Challenge</h2>
      <div class="toolbar-actions"><button class="btn teal solid" id="sqCreateBtn">${ICONS.plus} مسابقة جديدة</button></div>
    </div>
    <p class="hint" style="margin:-10px 0 20px;">أنشئ المسابقة، أضف أسئلتها (قبل الموعد فقط — بعد البداية بتنقفل)، بعدين أرسل الرابط للطلاب. اللعب بيمشي لحاله حسب ساعة السيرفر.</p>
    ${items.length ? items.map(c=>`
    <div class="card-panel" style="padding:16px 18px; margin-bottom:12px;">
      <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; align-items:center;">
        <div><b style="font-size:16px;">${escapeHtml(c.title)}</b>
          <div class="hint" style="margin:4px 0 0;">🗓️ ${examFmtDate(c.startsAt)} • ⏱️ ${c.qSec||20}ث سؤال + ${c.rSec||30}ث شرح${c.sentAt ? ` • 📣 أُرسل ${examFmtDate(c.sentAt)}` : ' • لم يُرسل بعد'}</div></div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn small solid teal" data-sq-q="${hubAttr(c.id)}">📝 الأسئلة</button>
          <button class="btn small" data-sq-res="${hubAttr(c.id)}">📊 النتائج</button>
          <button class="btn small teal solid" data-sq-send="${hubAttr(c.id)}">📣 إرسال للطلاب</button>
          <button class="btn small" data-sq-copy="${hubAttr(c.id)}">🔗 نسخ الرابط</button>
          <a class="btn small" href="/squad/${hubAttr(c.id)}">👁️ معاينة</a>
          <button class="btn small danger" data-sq-del="${hubAttr(c.id)}">${ICONS.trash}</button>
        </div>
      </div>
    </div>`).join('') : `<div class="empty-state" style="padding:26px;"><p>ما في مسابقات بعد. اضغط «مسابقة جديدة».</p></div>`}
  </div></section>`;
}

function squadCreateModal(){
  openModal(`
    <h3>⚔️ مسابقة جديدة</h3>
    <form id="sqForm">
      <div class="field"><label>عنوان المسابقة</label><input type="text" name="title" required maxlength="100" placeholder="مثال: تحدّي الفرق — الجهاز الدوري"></div>
      <div class="field"><label>موعد البداية</label><input type="datetime-local" name="when" required></div>
      <div class="field"><label>مدة السؤال (ثانية)</label><input type="number" name="qs" value="20" min="5" max="120"></div>
      <div class="field"><label>مدة الشرح بين الأسئلة (ثانية)</label><input type="number" name="rs" value="30" min="3" max="60"></div>
      <p class="hint" style="margin:0 0 8px;">المدد ما بتتغيّر بعد بداية المسابقة.</p>
      <div id="sqMsg" style="color:var(--red,#d33); font-weight:700; font-size:13px;"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="sqCancel">إلغاء</button><button type="submit" class="btn teal solid small">💾 حفظ</button></div>
    </form>`);
  document.getElementById('sqCancel').addEventListener('click', closeModal);
  document.getElementById('sqForm').addEventListener('submit', async e=>{
    e.preventDefault();
    const f = e.target.elements, startsAt = new Date(f['when'].value).getTime(), msg = document.getElementById('sqMsg');
    if(!f['title'].value.trim() || !startsAt){ msg.textContent = 'اكتب العنوان وحدّد الموعد.'; return; }
    const qSec = Math.min(120, Math.max(5, parseInt(f['qs'].value) || 20)), rSec = Math.min(60, Math.max(3, parseInt(f['rs'].value) || 30));
    const id = 'sq' + Date.now().toString(36);
    const title = f['title'].value.trim().slice(0,100);
    const { error } = await supabaseClient.from('squad_games').insert({ challenge_id:id, title, starts_at:new Date(startsAt).toISOString(), q_seconds:qSec, reveal_seconds:rSec });
    if(error){ msg.textContent = 'تعذّر إنشاء المسابقة بقاعدة البيانات. تأكد إن squad4.sql انشغّل.'; return; }
    squadData.items.push({ id, title, startsAt, qSec, rSec, createdAt:Date.now(), sentAt:null });
    closeModal(); render();
  });
}

function squadSendModal(c){
  openModal(`
    <h3>📣 إرسال رابط المسابقة</h3>
    <p class="hint" style="margin:0 0 10px;">«${escapeHtml(c.title)}» — بيوصل الطلاب إشعار فيه زر دخول للمسابقة.</p>
    <form id="sqSendForm">
      <div class="field"><label>لمين؟</label>
        <select name="t" class="bank-select">
          <option value="all">كل الطلاب</option>
          ${UNIVERSITIES.map(u=>`<option value="university|${hubAttr(u.name)}">جامعة: ${escapeHtml(u.name)}</option>`).join('')}
          ${MAJORS.map(m=>`<option value="major|${hubAttr(m.name)}">تخصص: ${escapeHtml(m.name)}</option>`).join('')}
        </select></div>
      <div class="modal-actions"><button type="button" class="btn small" id="sqSendCancel">إلغاء</button><button type="submit" class="btn teal solid small">📣 إرسال</button></div>
    </form>`);
  document.getElementById('sqSendCancel').addEventListener('click', closeModal);
  document.getElementById('sqSendForm').addEventListener('submit', async e=>{
    e.preventDefault();
    const [target, value] = e.target.elements['t'].value.split('|');
    state.notifications.push({ id:'n'+Date.now(), title:'⚔️ Squad Challenge — '+c.title,
      body:`مسابقة الفرق بتبدأ ${examFmtDate(c.startsAt)}. كوّن فريقك من 3 طلاب وادخل من الزر تحت.`,
      link:'/squad/'+c.id, target, targetValue: value || null, createdAt:Date.now() });
    const sentAt = Date.now();
    const [, up] = await Promise.all([ setData('notifications', state.notifications, true),
      supabaseClient.from('squad_games').update({ sent_at:new Date(sentAt).toISOString() }).eq('challenge_id', c.id) ]);
    if(!up.error) c.sentAt = sentAt;
    closeModal(); render();
  });
}

/* ---- محرر الأسئلة ---- */
let sqq = { items:[], editing:null };
async function squadQuestionsModal(c){
  const started = Date.now() >= c.startsAt;
  sqq = { items:[], editing:null };
  openModal(`<h3>📝 أسئلة «${escapeHtml(c.title)}»</h3>
    ${started ? '<p style="color:var(--red,#d33); font-weight:700;">المسابقة بدأت — الأسئلة مقفلة ولا يمكن تعديلها.</p>' : '<p class="hint" style="margin:0 0 10px;">كل سؤال له 2–6 خيارات وإجابة صحيحة واحدة. الإجابة الصحيحة ما بتنزل للطلاب إلا بمرحلة الشرح.</p>'}
    <div id="sqQList"><span class="loading-dot"></span></div>
    <div id="sqQFormBox" style="margin-top:12px;"></div>`, true);
  await sqqReload(c, started);
}
async function sqqReload(c, started){
  const { data, error } = await supabaseClient.from('squad_questions').select('*').eq('challenge_id', c.id).order('idx').order('id');
  const list = document.getElementById('sqQList'); if(!list) return;
  if(error){ list.innerHTML = `<p style="color:var(--red,#d33); font-weight:700;">تعذّر تحميل الأسئلة. تأكد إن squad3.sql انشغّل.</p>`; return; }
  sqq.items = data || [];
  sqqPaint(c, started);
}
function sqqPaint(c, started){
  const list = document.getElementById('sqQList'), fbox = document.getElementById('sqQFormBox'); if(!list || !fbox) return;
  list.innerHTML = sqq.items.length ? sqq.items.map((q,i)=>`
    <div class="card-panel" style="padding:10px 12px; margin-bottom:8px; display:flex; gap:8px; justify-content:space-between; align-items:center;">
      <div style="text-align:start;"><b>${i+1}.</b> ${escapeHtml(q.question)}
        <div class="hint" style="margin:2px 0 0;">${q.options.length} خيارات • الصحيحة: ${SQ_LETTERS[q.correct_index]}</div></div>
      <div style="display:flex; gap:4px; flex-shrink:0;">
        <button class="btn small" data-sqq-up="${q.id}" ${started||i===0?'disabled':''}>⬆️</button>
        <button class="btn small" data-sqq-dn="${q.id}" ${started||i===sqq.items.length-1?'disabled':''}>⬇️</button>
        <button class="btn small" data-sqq-edit="${q.id}" ${started?'disabled':''}>✏️</button>
        <button class="btn small danger" data-sqq-del="${q.id}" ${started?'disabled':''}>${ICONS.trash}</button>
      </div>
    </div>`).join('') : `<div class="empty-state" style="padding:18px;"><p>ما في أسئلة بعد.</p></div>`;
  const msg = t => { const m = document.getElementById('sqqMsg'); if(m) m.textContent = t; };
  const fail = error => msg(/squad_started/.test(error.message || '') ? 'المسابقة بدأت — ما بتقدر تعدّل الأسئلة.' : 'تعذّر الحفظ، جرّب مرة ثانية.');
  list.querySelectorAll('[data-sqq-edit]').forEach(b=> b.addEventListener('click', ()=>{ sqq.editing = sqq.items.find(x=>x.id===b.dataset.sqqEdit) || null; sqqPaint(c, started); fbox.scrollIntoView({ behavior:'smooth', block:'nearest' }); }));
  list.querySelectorAll('[data-sqq-del]').forEach(b=> b.addEventListener('click', async ()=>{
    if(!confirm('حذف هذا السؤال؟')) return;
    const { error } = await supabaseClient.from('squad_questions').delete().eq('id', b.dataset.sqqDel);
    if(error){ fail(error); return; }
    if(sqq.editing && sqq.editing.id === b.dataset.sqqDel) sqq.editing = null;
    sqqReload(c, started);
  }));
  const move = async (id, dir)=>{
    const i = sqq.items.findIndex(x=>x.id===id), j = i + dir; if(i < 0 || j < 0 || j >= sqq.items.length) return;
    const a = sqq.items[i], b = sqq.items[j];
    const r1 = await supabaseClient.from('squad_questions').update({ idx:b.idx }).eq('id', a.id);
    const r2 = await supabaseClient.from('squad_questions').update({ idx:a.idx }).eq('id', b.id);
    if(r1.error || r2.error){ fail(r1.error || r2.error); }
    sqqReload(c, started);
  };
  list.querySelectorAll('[data-sqq-up]').forEach(b=> b.addEventListener('click', ()=> move(b.dataset.sqqUp, -1)));
  list.querySelectorAll('[data-sqq-dn]').forEach(b=> b.addEventListener('click', ()=> move(b.dataset.sqqDn, 1)));
  if(started){ fbox.innerHTML = ''; return; }
  const e = sqq.editing;
  fbox.innerHTML = `<form id="sqqForm" class="card-panel" style="padding:14px;">
    <h4 style="margin:0 0 8px;">${e ? '✏️ تعديل السؤال' : '➕ سؤال جديد'}</h4>
    <div class="field"><label>نص السؤال</label><textarea name="q" required rows="2" maxlength="600">${escapeHtml(e ? e.question : '')}</textarea></div>
    <div class="field"><label>الخيارات (كل خيار بسطر، من 2 إلى 6)</label><textarea name="opts" required rows="4">${escapeHtml(e ? e.options.join('\n') : '')}</textarea></div>
    <div class="field"><label>الإجابة الصحيحة</label><select name="ci" class="bank-select"></select></div>
    <div class="field"><label>الشرح (اختياري)</label><textarea name="ex" rows="2" maxlength="800">${escapeHtml(e && e.explanation ? e.explanation : '')}</textarea></div>
    <div id="sqqMsg" style="color:var(--red,#d33); font-weight:700; font-size:13px;"></div>
    <div class="modal-actions" style="justify-content:flex-start;">
      <button type="submit" class="btn teal solid small">💾 ${e ? 'حفظ التعديل' : 'إضافة السؤال'}</button>
      ${e ? '<button type="button" class="btn small" id="sqqCancelEdit">إلغاء التعديل</button>' : ''}
      <button type="button" class="btn small" id="sqqClose">إغلاق</button>
    </div></form>`;
  const form = document.getElementById('sqqForm'), sel = form.elements['ci'];
  const parseOpts = () => form.elements['opts'].value.split('\n').map(s=>s.trim()).filter(Boolean);
  const fillSel = () => { const keep = sel.value || (e ? String(e.correct_index) : '0'), n = parseOpts().length;
    sel.innerHTML = parseOpts().map((o,i)=>`<option value="${i}">${SQ_LETTERS[i] || i+1} — ${escapeHtml(o.slice(0,40))}</option>`).join('');
    if(+keep < n) sel.value = keep; };
  fillSel(); form.elements['opts'].addEventListener('input', fillSel);
  document.getElementById('sqqClose').addEventListener('click', closeModal);
  const ce = document.getElementById('sqqCancelEdit'); if(ce) ce.addEventListener('click', ()=>{ sqq.editing = null; sqqPaint(c, started); });
  form.addEventListener('submit', async ev=>{
    ev.preventDefault();
    const opts = parseOpts(), question = form.elements['q'].value.trim();
    if(!question){ msg('اكتب نص السؤال.'); return; }
    if(opts.length < 2 || opts.length > 6){ msg('الخيارات لازم تكون بين 2 و6.'); return; }
    const row = { question, options:opts, correct_index:+sel.value, explanation:form.elements['ex'].value.trim() || null };
    let res;
    if(e) res = await supabaseClient.from('squad_questions').update(row).eq('id', e.id);
    else { const next = sqq.items.length ? Math.max(...sqq.items.map(x=>x.idx)) + 1 : 0;
      res = await supabaseClient.from('squad_questions').insert({ ...row, challenge_id:c.id, idx:next }); }
    if(res.error){ fail(res.error); return; }
    sqq.editing = null; sqqReload(c, started);
  });
}

/* ---- نتائج مباشرة للمشرف ---- */
function squadResultsModal(c){
  openModal(`<h3>📊 نتائج «${escapeHtml(c.title)}»</h3><div id="sqResBox"><span class="loading-dot"></span></div>`, true);
  const PH = { nogame:'ما في أسئلة/مسابقة جاهزة', waiting:'بالانتظار', question:'سؤال جاري', reveal:'مرحلة الشرح', finished:'انتهت' };
  const run = async ()=>{
    const box = document.getElementById('sqResBox'); if(!box) return false;
    const { data, error } = await supabaseClient.rpc('squad_admin_results', { p_challenge:c.id });
    if(!document.getElementById('sqResBox')) return false;
    if(error || !data || data.error){ box.innerHTML = `<p style="color:var(--red,#d33); font-weight:700;">تعذّر تحميل النتائج.</p>`; return true; }
    const teams = data.teams || [];
    box.innerHTML = `<p class="hint" style="margin:0 0 10px;">الحالة: <b>${PH[data.phase] || data.phase}</b>${data.total ? ` • سؤال ${(data.pos||0)+1} / ${data.total}` : ''}${data.answered ? ` • محسوب لحد سؤال ${data.answered}` : ''} • يتحدّث تلقائيًا</p>
      ${teams.length ? `<div style="overflow-x:auto;"><table style="width:100%; border-collapse:collapse; text-align:start;">
        <tr style="border-bottom:2px solid var(--line,#d6e4e8);"><th>#</th><th>الفريق</th><th>الأعضاء</th><th>صح</th><th>النقاط</th></tr>
        ${teams.map(t=>`<tr style="border-bottom:1px solid var(--line,#d6e4e8);"><td>${t.rk}</td><td><b>${escapeHtml(t.name)}</b></td><td>${t.members}/3</td><td>${t.correct}</td><td><b>${t.score}</b></td></tr>`).join('')}
      </table></div>` : '<div class="empty-state" style="padding:18px;"><p>ما في نتائج بعد.</p></div>'}`;
    return true;
  };
  run();
  const iv = setInterval(async ()=>{ if(!(await run())) clearInterval(iv); }, 3000);
}

function bindSquadAdminEvents(){
  squadLoad();
  const on = (id, fn) => { const el = document.getElementById(id); if(el) el.addEventListener('click', fn); };
  const find = id => squadData.items.find(x=>x.id===id);
  on('sqCreateBtn', squadCreateModal);
  document.querySelectorAll('[data-sq-send]').forEach(b=> b.addEventListener('click', ()=>{ const c = find(b.dataset.sqSend); if(c) squadSendModal(c); }));
  document.querySelectorAll('[data-sq-q]').forEach(b=> b.addEventListener('click', ()=>{ const c = find(b.dataset.sqQ); if(c) squadQuestionsModal(c); }));
  document.querySelectorAll('[data-sq-res]').forEach(b=> b.addEventListener('click', ()=>{ const c = find(b.dataset.sqRes); if(c) squadResultsModal(c); }));
  document.querySelectorAll('[data-sq-del]').forEach(b=> b.addEventListener('click', async ()=>{
    if(!confirm('حذف هذه المسابقة؟ بتنحذف معها كل الفرق والأسئلة والأصوات.')) return;
    const { error } = await supabaseClient.from('squad_games').delete().eq('challenge_id', b.dataset.sqDel);
    if(error){ alert('تعذّر حذف المسابقة من قاعدة البيانات.'); return; }
    squadData.items = squadData.items.filter(x=>x.id!==b.dataset.sqDel); render();
  }));
  document.querySelectorAll('[data-sq-copy]').forEach(b=> b.addEventListener('click', ()=>{
    const link = squadLink(b.dataset.sqCopy);
    const done = ()=>{ const o = b.innerHTML; b.innerHTML = '✅ تم النسخ'; setTimeout(()=>{ b.innerHTML = o; }, 1600); };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done).catch(()=> prompt('انسخ الرابط:', link));
    else prompt('انسخ الرابط:', link);
  }));
}

/* ------------------------------ الطالب ------------------------------ */
let sqG = { cid:null, st:null, err:false, busy:false, lastFetch:0, key:'', myChoice:null, uid:null };

/* =========================================================================
   رسائل جاهزة بين أعضاء الفريق (squad5.sql)
   - الطالب بيضغط على رسالة جاهزة (مش كتابة حرة) → بتوصل لزملاءه بنفس الفريق فقط.
   - السيرفر بيتحقق إنه عضو بالفريق وبيحدّ السرعة؛ الرسالة بتتخزّن كرقم (key) والنص من SQ_MSGS هون.
   - slot: -1 قبل البداية، سؤال n = n*2، شرح سؤال n = n*2+1 (عشان كل مرحلة إلها شات خاص فيها).
   ========================================================================= */
const SQ_MSGS = {
  1:['👍','موافق معكم'], 2:['🤔','مش متأكد'], 3:['⏰','استعجلوا، الوقت بخلص!'], 4:['💪','أنا واثق من إجابتي'], 5:['🙏','بدي مساعدتكم'],
  6:['🔄','فكّروا مرة ثانية قبل ما نثبّت'], 7:['👑','يا كابتن، قرّر!'], 8:['😅','سؤال صعب'], 9:['😎','سؤال سهل'], 10:['✅','خلّونا نصوّت على نفس الإجابة'],
  11:['🔥','يلا نكسبها!'], 12:['👋','أنا جاهز'], 13:['⏳','وينكم يا شباب؟'], 14:['🔗','ناقصنا واحد، ادعوا زميل'],
  15:['🎉','برافو يا فريق!'], 16:['😭','كنا قريبين'], 17:['💡','الشرح مفيد'], 18:['👏','كملوا هيك'], 19:['🧠','راجعوا الشرح قبل السؤال الجاي']
};
const SQ_MSG_SETS = { wait:[12,13,14,11], question:[4,2,1,10,6,5,3,7,8,9], reveal:[15,18,16,19,17,11] };
let sqChat = { cid:null, slot:null, msgs:[], shown:0, busy:false, sending:false, lastFetch:0, coolUntil:0 };

function sqChatCtx(){
  const st = sqG.st, ph = st ? st.phase : 'nogame';
  if(ph === 'question') return st.team ? { set:'question', slot:st.pos * 2 } : null;
  if(ph === 'reveal') return st.team ? { set:'reveal', slot:st.pos * 2 + 1 } : null;
  if(ph === 'waiting' || ph === 'nogame') return squadTeam.team ? { set:'wait', slot:-1 } : null;
  return null;
}
function sqChatSync(cid, ctx){
  if(sqChat.cid !== cid || sqChat.slot !== ctx.slot) sqChat = { cid, slot:ctx.slot, msgs:[], shown:0, busy:false, sending:false, lastFetch:0, coolUntil:0 };
}
async function sqChatFetch(cid){
  const ctx = sqChatCtx(); if(!ctx || !supabaseClient) return;
  sqChatSync(cid, ctx);
  if(sqChat.busy || sqChat.sending) return;
  sqChat.busy = true; sqChat.lastFetch = Date.now();
  const slot = ctx.slot; let res;
  try{ res = await supabaseClient.rpc('squad_team_msgs', { p_challenge:cid, p_slot:slot }); }catch(e){ res = { error:e }; }
  if(sqChat.cid !== cid || sqChat.slot !== slot) return;
  sqChat.busy = false;
  const { data, error } = res;
  if(error || !data || data.error || !Array.isArray(data.msgs) || sqChat.sending) return;
  sqChat.msgs = data.msgs; sqChatPaint();
}
function sqChatTick(cid){
  const ctx = sqChatCtx(); if(!ctx) return;
  sqChatSync(cid, ctx);
  const every = ctx.set === 'question' ? 3000 : ctx.set === 'reveal' ? 4000 : 6000;
  if(Date.now() - sqChat.lastFetch > every){ sqChat.lastFetch = Date.now(); setTimeout(()=> sqChatFetch(cid), Math.random() * 800); }
}
function sqChatPaint(){
  const box = document.getElementById('sqChat'); if(!box) return;
  const ctx = sqChatCtx(); if(!ctx){ box.innerHTML = ''; return; }
  const cid = sqG.cid; sqChatSync(cid, ctx);
  const me = squadTeam.uid || sqG.uid, cool = Date.now() < sqChat.coolUntil;
  const feed = sqChat.msgs.filter(m => SQ_MSGS[m.key]).slice(-4);
  box.innerHTML = `<div class="sqc">
    ${feed.length ? `<div class="sqc-feed">${feed.map(m=>{
      const d = SQ_MSGS[m.key], mine = m.user_id === me, fresh = !mine && typeof m.id === 'number' && m.id > sqChat.shown;
      return `<div class="sqc-b${mine ? ' me' : ''}${fresh ? ' new' : ''}"><span class="sqc-n">${mine ? 'أنا' : escapeHtml(m.name || '')}</span><span>${d[0]} ${escapeHtml(d[1])}</span></div>`; }).join('')}</div>` : ''}
    <div class="sqc-h">💬 رسالة سريعة لفريقك</div>
    <div class="sqc-chips">${SQ_MSG_SETS[ctx.set].map(k=>`<button type="button" class="sqc-chip" data-sq-msg="${k}" ${cool ? 'disabled' : ''}>${SQ_MSGS[k][0]} ${escapeHtml(SQ_MSGS[k][1])}</button>`).join('')}</div></div>`;
  sqChat.shown = sqChat.msgs.reduce((a, m) => typeof m.id === 'number' && m.id > a ? m.id : a, sqChat.shown);
  box.querySelectorAll('[data-sq-msg]').forEach(b => b.addEventListener('click', () => sqChatSend(cid, +b.dataset.sqMsg)));
}
async function sqChatSend(cid, key){
  const ctx = sqChatCtx(); if(!ctx || !SQ_MSGS[key] || !supabaseClient) return;
  sqChatSync(cid, ctx);
  if(Date.now() < sqChat.coolUntil) return;
  sqChat.coolUntil = Date.now() + 1500; setTimeout(()=> sqChatPaint(), 1550);
  const me = squadTeam.uid || sqG.uid, mem = squadTeam.members.find(m => m.user_id === me), slot = ctx.slot;
  sqChat.sending = true;
  sqChat.msgs = sqChat.msgs.concat([{ id:'t' + Date.now(), user_id:me, name:(mem && mem.name) || '', key, tmp:true }]); sqChatPaint();
  let res; try{ res = await supabaseClient.rpc('squad_send_msg', { p_challenge:cid, p_slot:slot, p_key:key }); }catch(e){ res = { error:e }; }
  if(sqChat.cid !== cid || sqChat.slot !== slot) return;
  sqChat.sending = false;
  const { data, error } = res;
  if(error || (data && data.error && data.error !== 'slow')){ sqChat.msgs = sqChat.msgs.filter(m => !m.tmp); sqChatPaint(); return; }
  sqChat.busy = false; sqChatFetch(cid);
}

/* ---- خلفية + شكل صفحة Squad Challenge ---- */
function injectSquadStyles(){
  if(document.getElementById('squadStyles')) return;
  const st = document.createElement('style'); st.id = 'squadStyles';
  st.textContent = `
    .sq-stage{ --sqi-fg:#16323d; --sqi-mute:#4d6a75; --sqi-accent:#2f7f8c; --sqi-glass:rgba(255,255,255,.72); --sqi-line:rgba(22,50,61,.12);
      position:relative; overflow:hidden; min-height:calc(100vh - 64px); padding:28px 0 80px;
      background: linear-gradient(170deg,#eef5f7 0%,#e7eff4 55%,#eceaf4 100%); }
    body.dark .sq-stage{ --sqi-fg:#e8f1f3; --sqi-mute:#a9bfc6; --sqi-accent:#7fc4cc; --sqi-glass:rgba(255,255,255,.06); --sqi-line:rgba(255,255,255,.12);
      background: linear-gradient(170deg,#14242c 0%,#182f3a 55%,#1f2a3f 100%); }

    .sq-card{ position:relative; max-width:560px; margin:0 auto; text-align:center; background:var(--card,#fff); color:var(--ink,#0b2530);
      border:1px solid var(--sqi-line); border-radius:22px; padding:24px 18px; box-shadow:0 10px 34px rgba(22,50,61,.10); }
    body.dark .sq-card{ box-shadow:0 14px 40px rgba(0,0,0,.3); }
    .sq-card::before{ content:''; position:absolute; top:0; left:22px; right:22px; height:3px; border-radius:0 0 6px 6px; background:linear-gradient(90deg,#5fa8b3,#a39cd3); }
    .sq-card.sq-intro-mode{ background:transparent; border-color:transparent; box-shadow:none; color:var(--sqi-fg); padding:8px 4px; }
    .sq-card.sq-intro-mode::before{ display:none; }

    .sqi{ color:var(--sqi-fg); text-align:center; }
    .sqi-badge{ display:inline-block; padding:6px 16px; border-radius:999px; font-size:12px; font-weight:800; letter-spacing:2.5px; direction:ltr;
      color:var(--sqi-accent); background:var(--sqi-glass); border:1px solid var(--sqi-line); }
    .sqi-emblem{ width:96px; height:96px; margin:22px auto 12px; display:grid; place-items:center; font-size:48px; border-radius:50%;
      background:var(--sqi-glass); border:1px solid var(--sqi-line); }
    .sqi-emblem span{ animation: sqBob 6s ease-in-out infinite; }
    @keyframes sqBob{ 50%{ transform: translateY(-4px); } }
    .sqi h1{ margin:6px 0 8px; font-size:clamp(25px,6vw,34px); font-weight:900; line-height:1.4; color:var(--sqi-fg); }
    .sqi-sub{ max-width:430px; margin:0 auto 16px; font-size:15px; line-height:1.9; color:var(--sqi-mute); }
    .sqi-chips{ display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-bottom:20px; }
    .sqi-chip{ padding:7px 13px; border-radius:12px; font-size:13px; font-weight:700; background:var(--sqi-glass); border:1px solid var(--sqi-line); }
    .sqi-steps{ display:grid; gap:10px; text-align:start; margin:0 0 22px; }
    .sqi-step{ display:flex; gap:12px; align-items:flex-start; padding:12px 14px; border-radius:16px; background:var(--sqi-glass);
      border:1px solid var(--sqi-line); opacity:0; transform:translateY(10px); animation: sqUp .6s ease forwards; }
    .sqi-step i{ font-style:normal; font-size:23px; width:44px; height:44px; flex:none; display:grid; place-items:center; border-radius:13px; background:rgba(95,168,179,.16); }
    .sqi-step b{ display:block; font-size:15px; margin-bottom:2px; }
    .sqi-step span{ font-size:13px; line-height:1.75; color:var(--sqi-mute); }
    @keyframes sqUp{ to{ opacity:1; transform:none; } }
    .sqi-cta{ border:0; cursor:pointer; font-family:inherit; font-weight:900; font-size:17px; padding:14px 38px; border-radius:999px; color:#fff;
      background:#2f7f8c; box-shadow:0 6px 18px rgba(47,127,140,.28); transition:transform .15s, background .15s; }
    .sqi-cta:hover{ background:#296f7b; }
    .sqi-cta:active{ transform:scale(.97); }
    body.dark .sqi-cta{ background:#7fc4cc; color:#0d2630; }
    .sqi-cd{ margin-top:14px; font-size:13.5px; color:var(--sqi-mute); }
    .sqi-cd b{ color:var(--sqi-accent); font-size:15px; }
    .sqi-hold *{ animation-play-state:paused !important; }
    #sqx{ position:fixed; inset:0; z-index:99999; display:grid; place-items:center; cursor:pointer; overflow:hidden; direction:ltr;
      background: radial-gradient(900px 520px at 50% 45%, #1a3a47 0%, #0f222b 60%, #0a161d 100%); transition:opacity .7s ease, visibility .7s; }
    #sqx.sqx-out{ opacity:0; visibility:hidden; }
    .sqx-box{ position:relative; display:flex; flex-direction:column; align-items:center; }
    .sqx-arena{ position:relative; width:260px; height:250px; animation: sqxShake .45s ease-in-out .62s both; }
    @keyframes sqxShake{ 0%,100%{ transform:none; } 20%{ transform:translate(-5px,3px); } 40%{ transform:translate(5px,-3px); } 60%{ transform:translate(-3px,2px); } 80%{ transform:translate(2px,-1px); } }
    .sqx-sword{ position:absolute; left:calc(50% - 26px); top:20px; width:52px; height:210px; opacity:0; filter:drop-shadow(0 6px 10px rgba(0,0,0,.45)); }
    .sqx-sword.l{ animation: sqxL 1.1s cubic-bezier(.5,0,.4,1) .1s forwards; }
    .sqx-sword.r{ animation: sqxR 1.1s cubic-bezier(.5,0,.4,1) .1s forwards; }
    @keyframes sqxL{ 0%{ transform:translateX(-230px) rotate(-25deg); opacity:0; } 12%{ opacity:1; } 50%{ transform:translateX(0) rotate(40deg); opacity:1; }
      60%{ transform:translateX(-6px) rotate(33deg); } 72%,100%{ transform:translateX(0) rotate(38deg); opacity:1; } }
    @keyframes sqxR{ 0%{ transform:translateX(230px) rotate(25deg); opacity:0; } 12%{ opacity:1; } 50%{ transform:translateX(0) rotate(-40deg); opacity:1; }
      60%{ transform:translateX(6px) rotate(-33deg); } 72%,100%{ transform:translateX(0) rotate(-38deg); opacity:1; } }
    .sqx-flash{ position:absolute; left:calc(50% - 90px); top:calc(50% - 100px); width:180px; height:180px; border-radius:50%; opacity:0;
      background: radial-gradient(circle, #fff 0%, rgba(255,236,190,.85) 25%, rgba(255,220,150,0) 68%); animation: sqxFlash .7s ease-out .6s forwards; }
    @keyframes sqxFlash{ 0%{ transform:scale(.2); opacity:1; } 100%{ transform:scale(1.7); opacity:0; } }
    .sqx-spark{ position:absolute; left:50%; top:calc(50% - 10px); width:3px; height:16px; margin-left:-1.5px; border-radius:3px; opacity:0;
      background:linear-gradient(#fff,#ffd98a); transform-origin:50% 0; animation: sqxSpark .65s ease-out .62s forwards; }
    @keyframes sqxSpark{ 0%{ opacity:1; transform:rotate(var(--a)) translateY(8px); } 100%{ opacity:0; transform:rotate(var(--a)) translateY(86px); } }
    .sqx-title{ margin-top:6px; font-weight:900; font-size:clamp(26px,8vw,46px); letter-spacing:.7em; color:#eaf4f6; text-align:center; white-space:nowrap;
      opacity:0; text-shadow:0 0 24px rgba(143,208,216,.45); animation: sqxTitle 1s ease-out 1.15s forwards; }
    @keyframes sqxTitle{ 0%{ opacity:0; letter-spacing:.9em; transform:translateY(8px); } 100%{ opacity:1; letter-spacing:.22em; transform:none; } }
    .sqx-sub{ margin-top:10px; font-size:clamp(14px,4vw,17px); font-weight:700; color:#9ec9d0; opacity:0; animation: sqxFade .8s ease-out 1.8s forwards; direction:rtl; }
    .sqx-skip{ position:absolute; bottom:26px; left:0; right:0; text-align:center; font-size:12.5px; color:rgba(255,255,255,.4); opacity:0; animation: sqxFade .8s ease-out 2s forwards; direction:rtl; }
    @keyframes sqxFade{ to{ opacity:1; } }
    .sqlb{ margin-top:18px; text-align:start; }
    .sqlb-h{ display:flex; align-items:baseline; justify-content:space-between; gap:8px; margin:0 0 12px; }
    .sqlb-h h4{ margin:0; font-size:18px; font-weight:900; }
    .sqlb-h span{ font-size:12.5px; color:var(--sqi-mute); }
    .sqlb-pod{ display:grid; grid-template-columns:1fr 1.18fr 1fr; gap:8px; align-items:end; margin:0 0 14px; direction:ltr; }
    .sqlb-pc{ position:relative; direction:rtl; text-align:center; border-radius:18px 18px 10px 10px; padding:12px 6px; color:#2b2110;
      display:flex; flex-direction:column; align-items:center; gap:3px; box-shadow:0 8px 20px rgba(0,0,0,.14); }
    .sqlb-pc.r1{ min-height:170px; background:linear-gradient(165deg,#fbe6a2 0%,#e6b345 100%); }
    .sqlb-pc.r2{ min-height:140px; background:linear-gradient(165deg,#eef2f4 0%,#b4c0c8 100%); }
    .sqlb-pc.r3{ min-height:120px; background:linear-gradient(165deg,#f0c9a6 0%,#c0804a 100%); }
    .sqlb-pc.me{ outline:3px solid var(--sqi-accent); outline-offset:2px; }
    .sqlb-medal{ font-size:30px; line-height:1; }
    .sqlb-pc.r1 .sqlb-medal{ font-size:38px; }
    .sqlb-pn{ font-weight:900; font-size:13.5px; line-height:1.4; max-width:100%; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; word-break:break-word; }
    .sqlb-pc .sqlb-sc{ font-size:24px; font-weight:900; line-height:1.1; }
    .sqlb-pc.r1 .sqlb-sc{ font-size:32px; }
    .sqlb-pm{ font-size:12px; font-weight:700; opacity:.85; display:flex; gap:6px; align-items:center; justify-content:center; flex-wrap:wrap; }
    .sqlb-tag{ margin-top:auto; font-size:11px; font-weight:900; background:rgba(0,0,0,.78); color:#fff; padding:2px 9px; border-radius:999px; }
    .sqlb-row{ display:flex; align-items:center; gap:10px; padding:9px 12px; margin-bottom:7px; border-radius:14px; background:var(--sqi-glass); border:1px solid var(--sqi-line); }
    .sqlb-row.me{ border-color:var(--sqi-accent); box-shadow:0 0 0 2px rgba(95,168,179,.28); }
    .sqlb-rk{ flex:none; width:30px; height:30px; display:grid; place-items:center; border-radius:10px; font-weight:900; font-size:14px; background:rgba(95,168,179,.16); color:var(--sqi-accent); }
    .sqlb-mid{ flex:1; min-width:0; }
    .sqlb-nm{ display:flex; align-items:center; gap:6px; font-size:14px; }
    .sqlb-nm b{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .sqlb-nm em{ font-style:normal; font-size:11px; font-weight:800; color:var(--sqi-accent); flex:none; }
    .sqlb-bar{ height:7px; margin-top:6px; border-radius:6px; background:rgba(127,127,127,.18); overflow:hidden; }
    .sqlb-bar i{ display:block; height:100%; width:var(--w); border-radius:6px; background:linear-gradient(90deg,#5fa8b3,#a39cd3); }
    .sqlb-row.me .sqlb-bar i{ background:linear-gradient(90deg,#2f7f8c,#7fc4cc); }
    .sqlb-rs{ flex:none; display:flex; flex-direction:column; align-items:flex-end; gap:2px; }
    .sqlb-rs .sqlb-sc{ font-size:18px; font-weight:900; }
    .sqlb-gain{ font-size:12px; font-weight:900; color:#1f8f4a; background:rgba(46,160,67,.14); padding:1px 8px; border-radius:999px; direction:ltr; }
    .sqlb-mv{ font-size:12px; font-weight:900; direction:ltr; flex:none; }
    .sqlb-mv.up{ color:#1f8f4a; } .sqlb-mv.dn{ color:#d33; }
    .sqlb-pc .sqlb-gain{ background:rgba(0,0,0,.12); color:#2b2110; }
    .sqlb-pc .sqlb-mv.up{ color:#14693a; } .sqlb-pc .sqlb-mv.dn{ color:#a52121; }
    .sqlb-anim .sqlb-pc{ animation: sqlbRise .7s cubic-bezier(.2,.8,.2,1) var(--d,0s) both; }
    .sqlb-anim .sqlb-row{ animation: sqlbIn .5s ease var(--d,0s) both; }
    .sqlb-anim .sqlb-bar i{ animation: sqlbGrow 1s cubic-bezier(.2,.8,.2,1) var(--d,0s) both; }
    @keyframes sqlbRise{ from{ opacity:0; transform:translateY(40px) scale(.94); } }
    @keyframes sqlbIn{ from{ opacity:0; transform:translateX(-14px); } }
    @keyframes sqlbGrow{ from{ width:0; } }
    .sqc{ margin-top:14px; text-align:start; border-top:1px dashed var(--sqi-line); padding-top:12px; }
    .sqc-feed{ display:flex; flex-direction:column; gap:6px; margin-bottom:10px; }
    .sqc-b{ align-self:flex-start; max-width:92%; display:flex; flex-direction:column; gap:1px; padding:7px 12px; border-radius:14px; background:var(--sqi-glass); border:1px solid var(--sqi-line); font-weight:700; font-size:14px; line-height:1.5; }
    .sqc-b.me{ align-self:flex-end; background:rgba(47,127,140,.14); }
    .sqc-b.new{ animation:sqcIn .35s cubic-bezier(.2,.9,.3,1.3); }
    .sqc-n{ font-size:11px; font-weight:800; color:var(--sqi-accent); }
    .sqc-h{ font-size:12px; font-weight:800; color:var(--sqi-mute); margin-bottom:6px; }
    .sqc-chips{ display:flex; flex-wrap:wrap; gap:6px; }
    .sqc-chip{ border:1px solid var(--sqi-line); background:var(--sqi-glass); color:inherit; font:inherit; font-size:13px; font-weight:700; padding:7px 11px; border-radius:999px; cursor:pointer; transition:transform .12s, background .2s; -webkit-tap-highlight-color:transparent; }
    .sqc-chip:hover{ background:rgba(47,127,140,.14); } .sqc-chip:active{ transform:scale(.95); } .sqc-chip:disabled{ opacity:.5; cursor:default; }
    @keyframes sqcIn{ from{ opacity:0; transform:translateY(8px) scale(.94); } }
    @media (prefers-reduced-motion: reduce){ .sq-stage *{ animation:none !important; } .sqi-step{ opacity:1; transform:none; } }`;
  document.head.appendChild(st);
}

function sqWrap(inner, rootId){
  injectSquadStyles();
  return `<section class="sq-stage"><div class="wizard-wrap"><div class="sq-card"${rootId ? ` id="${rootId}"` : ''}>${inner}</div></div></section>`;
}

function pageSquad(id){
  const msg = (t, p) => sqWrap(`<h3 style="margin:0 0 8px;">${t}</h3><p style="margin:0;">${p}</p>`);
  if(!state.session) return msg('سجّل دخولك أولًا', 'لازم تسجّل دخول عشان تشارك بالمسابقة. <a href="/login" style="color:var(--teal); font-weight:800;">تسجيل الدخول</a>');
  if(!squadReady(id)) return sqWrap(`<span class="loading-dot"></span> جارِ التحميل...`);
  const c = squadData.items.find(x=>x.id===id);
  if(!c && squadData.err) return msg('تعذّر تحميل المسابقة', 'صار خطأ بقاعدة البيانات. تأكد إن squad4.sql انشغّل، وجرّب مرة ثانية.');
  if(!c) return msg('المسابقة غير موجودة', 'تأكد من الرابط أو اسأل المشرف.');
  return sqWrap('', 'sqRoot');
}

/* ---- انترو المسابقة: بيظهر مرة وحدة لكل جلسة، وبس قبل بداية اللعب ---- */
const sqIntroMem = {};
const sqIntroSeen = cid => { if(sqIntroMem[cid]) return true; try{ return sessionStorage.getItem('sq_intro_' + cid) === '1'; }catch(e){ return false; } };
function sqIntroDone(cid){ sqIntroMem[cid] = true; try{ sessionStorage.setItem('sq_intro_' + cid, '1'); }catch(e){} }


/* ---- مقدمة سينمائية: سيفين بيتضاربوا وبتطلع كلمة Squad Challenge ---- */
let sqFxT = null;
let sqFxVisit = null;   /* id المسابقة اللي انعرضت لها المقدمة بهاي الزيارة؛ بتتصفّر لما الطالب يطلع من الصفحة */
const sqFxSeen = cid => { if(sqIntroMem['fx_' + cid]) return true; try{ return sessionStorage.getItem('sq_fx_' + cid) === '1'; }catch(e){ return false; } };
function sqSwordSvg(cls){
  return `<svg class="sqx-sword ${cls}" viewBox="0 0 52 210" aria-hidden="true">
    <defs><linearGradient id="sqxBlade${cls}" x1="0" x2="1"><stop offset="0" stop-color="#8fa3ad"/><stop offset=".5" stop-color="#f1f6f8"/><stop offset="1" stop-color="#8fa3ad"/></linearGradient></defs>
    <path d="M26 2 L35 30 L35 128 L17 128 L17 30 Z" fill="url(#sqxBlade${cls})"/>
    <path d="M26 8 L26 126" stroke="rgba(60,80,90,.35)" stroke-width="2"/>
    <rect x="6" y="127" width="40" height="9" rx="4.5" fill="#d6b36a"/>
    <rect x="22" y="136" width="8" height="46" rx="3" fill="#6b4a2f"/>
    <path d="M22 146 H30 M22 156 H30 M22 166 H30" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>
    <circle cx="26" cy="190" r="8" fill="#d6b36a"/></svg>`;
}
function sqFinishOpening(cid){
  const o = document.getElementById('sqx'); if(!o || o.dataset.end) return;
  o.dataset.end = '1'; clearTimeout(sqFxT);
  sqIntroMem['fx_' + cid] = true; try{ sessionStorage.setItem('sq_fx_' + cid, '1'); }catch(e){}
  o.classList.add('sqx-out');
  document.querySelectorAll('.sqi-hold').forEach(e => e.classList.remove('sqi-hold'));
  setTimeout(() => { if(o.parentNode) o.parentNode.removeChild(o); }, 800);
}
function sqPlayOpening(cid){
  if(document.getElementById('sqx')) return;
  const sparks = [-80,-55,-30,-8,12,35,60,85,115,150,-115,-150].map(a => `<i class="sqx-spark" style="--a:${a}deg;"></i>`).join('');
  const o = document.createElement('div'); o.id = 'sqx';
  o.innerHTML = `<div class="sqx-box">
      <div class="sqx-arena">${sqSwordSvg('l')}${sqSwordSvg('r')}<span class="sqx-flash"></span>${sparks}</div>
      <div class="sqx-title">SQUAD CHALLENGE</div>
      <div class="sqx-sub">تحدّي الفرق</div>
    </div><div class="sqx-skip">اضغط بأي مكان للمتابعة</div>`;
  o.addEventListener('click', () => sqFinishOpening(cid));
  document.body.appendChild(o);
  sqFxT = setTimeout(() => sqFinishOpening(cid), 3600);
}

function sqPaintIntro(root, c){
  root.classList.add('sq-intro-mode');
  const nm = state.session && state.session.name ? String(state.session.name).split(' ')[0] : '';
  const steps = [
    ['🛡️', 'كوّن فريقك', 'فريق من 3 طلاب، ومنشئ الفريق بصير المسؤول 👑 وبشارك الكود مع زميليه.'],
    ['🗳️', 'صوّتوا سوا', 'كل واحد بصوّت على الإجابة، والأغلبية بتحسم. وعند التعادل بنحسب صوت المسؤول.'],
    ['⏱️', 'سباق مع الوقت', `كل سؤال إله ${c.qSec} ثانية، وبعدها بتنكشف الإجابة الصحيحة مع الشرح والترتيب لمدة ${c.rSec || 30} ثانية قبل السؤال اللي بعده.`],
    ['🏆', 'ترتيب مباشر', 'كل إجابة صح بتجيب نقاط لفريقكم، والترتيب بيتحدّث بعد كل سؤال.']
  ];
  root.innerHTML = `<div class="sqi">
    <span class="sqi-badge">MEDORA · SQUAD CHALLENGE</span>
    <div class="sqi-emblem"><span>⚔️</span></div>
    <p style="margin:0; font-weight:700; color:var(--sqi-accent);">${nm ? 'أهلًا ' + escapeHtml(nm) + '،' : 'أهلًا فيك،'} جاهز للتحدي؟</p>
    <h1>${escapeHtml(c.title)}</h1>
    <p class="sqi-sub">مسابقة فرق مباشرة وبنفس الوقت لكل المشاركين. اجمع فريقك، فكّروا سوا، وخلّوا فريقكم يوصل للقمة.</p>
    <div class="sqi-chips"><span class="sqi-chip">🗓️ ${examFmtDate(c.startsAt)}</span><span class="sqi-chip">👥 3 طلاب بالفريق</span></div>
    <div class="sqi-steps">${steps.map((t,i)=>`<div class="sqi-step" style="animation-delay:${0.15 + i * 0.12}s;"><i>${t[0]}</i><div><b>${t[1]}</b><span>${t[2]}</span></div></div>`).join('')}</div>
    <button class="sqi-cta" id="sqEnter">ادخل الساحة ⚔️</button>
    <div class="sqi-cd">⏳ بتبدأ المسابقة بعد <b id="sqIntroCd" dir="ltr">--</b></div>
  </div>`;
  document.getElementById('sqEnter').addEventListener('click', () => {
    sqIntroDone(c.id);
    const r = document.getElementById('sqRoot'); if(!r) return;
    r.classList.remove('sq-intro-mode');
    if(sqG.st && (sqG.st.phase === 'question' || sqG.st.phase === 'reveal' || sqG.st.phase === 'finished')){ sqG.key = ''; sqPaint(c); }
    else sqPaintWaiting(r, c);
    window.scrollTo({ top:0, behavior:'smooth' });
  });
  sqPaintTimer(c);
  if(document.getElementById('sqx')){ const q = root.querySelector('.sqi'); if(q) q.classList.add('sqi-hold'); }
}

function bindSquadEvents(id){
  /* لو الطالب مش مسجّل دخول: نحفظ مسار المسابقة، وبعد تسجيل الدخول/إنشاء الحساب بيرجع لها مباشرة */
  if(!state.session && id){ setAfterLoginRoute('squad/' + id); return; }
  squadLoad();
  if(squadTimer){ clearInterval(squadTimer); squadTimer = null; }
  const c = squadData.items.find(x=>x.id===id);
  if(!c) return;
  if(squadTeam.cid !== id) squadTeam = { cid:id, loaded:false, team:null, members:[], err:'', uid:null, lastLoad:0 };
  if(sqG.cid !== id) sqG = { cid:id, st:null, err:false, busy:false, lastFetch:0, key:'', myChoice:null, uid:null };
  if(sqChat.cid !== id) sqChat = { cid:id, slot:null, msgs:[], shown:0, busy:false, sending:false, lastFetch:0, coolUntil:0 };
  sqG.key = ''; sqG.busy = false;
  squadUid().then(u=>{ sqG.uid = u; });
  squadLoadTeam(id);
  sqPaint(c);
  sqFetch(id);
  squadTimer = setInterval(()=> sqTick(id), 500);
}

async function sqFetch(cid){
  if(sqG.busy || !supabaseClient) return;
  sqG.busy = true; const t0 = Date.now();
  let res;
  try{ res = await supabaseClient.rpc('squad_state', { p_challenge:cid }); }catch(e){ res = { error:e }; }
  sqG.busy = false; sqG.lastFetch = Date.now();
  if(sqG.cid !== cid || !currentRoute().startsWith('squad/')) return;
  const { data, error } = res;
  if(error || !data || data.error){ sqG.err = true; }
  else { sqG.err = false; sqG.st = data; squadOffset = data.now - (t0 + Date.now()) / 2; }
  const c = squadData.items.find(x=>x.id===cid); if(c) sqPaint(c);
}

function sqTick(id){
  if(!currentRoute().startsWith('squad/')){ clearInterval(squadTimer); squadTimer = null; const fx = document.getElementById('sqx'); if(fx) fx.remove(); return; }
  const c = squadData.items.find(x=>x.id===id); if(!c) return;
  const st = sqG.st, sNow = squadNow(), since = Date.now() - sqG.lastFetch, ph = st ? st.phase : 'nogame';
  const endAt = ph === 'waiting' ? st.starts_at : (ph === 'question' || ph === 'reveal') ? st.phase_end : null;
  sqPaintTimer(c);
  let need = false;
  if(endAt && sNow >= endAt + 150 && since > 900) need = true;          /* الحدّ مرّ: هات الحالة الجديدة */
  else if(ph === 'question' && since > 2500) need = true;
  else if(ph === 'reveal' && since > 5000) need = true;
  else if((ph === 'waiting' || ph === 'nogame') && since > 8000) need = true;
  else if(ph === 'finished' && since > 15000) need = true;
  if(need){ sqG.lastFetch = Date.now(); setTimeout(()=> sqFetch(id), Math.random() * 500); }  /* عشوائية خفيفة تخفف الضغط على السيرفر */
  if((ph === 'waiting' || ph === 'nogame') && squadTeam.team && squadTeam.members.length < 3 && Date.now() - (squadTeam.lastLoad || 0) > 10000) squadLoadTeam(id, true);
  sqChatTick(id);
}

function sqPaint(c){
  const root = document.getElementById('sqRoot'); if(!root) return;
  const st = sqG.st, ph = st ? st.phase : 'nogame';
  if(sqG.err && !st){ root.innerHTML = `<p style="color:var(--red,#d33); font-weight:700;">تعذّر تحميل حالة المسابقة. تأكد إن squad3.sql انشغّل.</p>`; sqG.key = 'err'; return; }
  const key = (ph === 'question' || ph === 'reveal') ? ph + '|' + st.pos : ph;
  const first = key !== sqG.key; sqG.key = key;
  if(first) root.classList.remove('sq-intro-mode');
  if((ph === 'waiting' || ph === 'nogame') && sqFxVisit !== c.id){
    sqFxVisit = c.id;
    const reducedFx = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!reducedFx) sqPlayOpening(c.id);
  }
  if(ph === 'waiting' || ph === 'nogame'){ if(first){ if(sqIntroSeen(c.id)) sqPaintWaiting(root, c); else sqPaintIntro(root, c); } }
  else if(ph === 'question'){ if(first) sqPaintQuestion(root, c); sqUpdateQuestion(); }
  else if(ph === 'reveal') sqPaintReveal(root, c, first);
  else if(ph === 'finished') sqPaintFinished(root, c, first);
}

const sqTimerBar = `<div style="height:6px; background:var(--line,#d6e4e8); border-radius:6px; overflow:hidden; margin-bottom:16px;"><div id="sqBar" style="height:100%; width:100%; background:var(--teal,#1f7a8c); transition:width .5s linear;"></div></div>`;

function sqPaintWaiting(root, c){
  const box = k => `<div style="background:var(--card,#fff); border:1px solid var(--line,#d6e4e8); border-radius:14px; padding:14px 6px; min-width:72px;"><b id="sqc-${k}" style="font-size:30px; display:block; direction:ltr;">--</b><span class="hint" style="margin:0;">${{d:'يوم',h:'ساعة',m:'دقيقة',s:'ثانية'}[k]}</span></div>`;
  root.innerHTML = `<div style="font-size:42px;">⚔️</div>
    <h2 style="margin:6px 0;">${escapeHtml(c.title)}</h2>
    <p class="hint" style="margin:0 0 18px;">🗓️ ${examFmtDate(c.startsAt)}</p>
    <div style="display:flex; gap:10px; justify-content:center; margin-bottom:20px;">${['d','h','m','s'].map(box).join('')}</div>
    <p id="sqStatus" style="font-weight:800; margin:0 0 14px;"></p>
    <div id="sqTeamBox"></div>
    <div id="sqChat"></div>`;
  squadPaintTeam(c.id); sqPaintTimer(c); sqChatPaint();
}

function sqPaintTimer(c){
  const st = sqG.st, sNow = squadNow();
  const ic = document.getElementById('sqIntroCd');
  if(ic){
    const left = Math.max(0, (st && st.starts_at ? st.starts_at : c.startsAt) - sNow), s = Math.floor(left / 1000), p2 = n => String(n).padStart(2, '0');
    const d = Math.floor(s / 86400), hms = p2(Math.floor(s % 86400 / 3600)) + ':' + p2(Math.floor(s % 3600 / 60)) + ':' + p2(s % 60);
    ic.textContent = left ? (d ? d + ' يوم ' : '') + hms : 'لحظات... 🔥';
  }
  if(document.getElementById('sqc-s')){
    const target = st && st.starts_at ? st.starts_at : c.startsAt, left = Math.max(0, target - sNow), s = Math.floor(left / 1000);
    const v = { d:Math.floor(s/86400), h:Math.floor(s%86400/3600), m:Math.floor(s%3600/60), s:s%60 };
    Object.keys(v).forEach(k=>{ const el = document.getElementById('sqc-' + k); if(el) el.textContent = String(v[k]).padStart(2, '0'); });
    const t = document.getElementById('sqStatus');
    if(t) t.textContent = left ? 'المسابقة لسا ما بدأت — جهّز فريقك ⏳' : (st && st.phase === 'nogame' ? 'المسابقة لسا ما انجهزت من المشرف ⏳' : '🔥 حان موعد المسابقة! لحظات...');
  }
  const tm = document.getElementById('sqTime');
  if(tm && st && st.phase_end){
    const left = Math.max(0, st.phase_end - sNow), total = (st.phase === 'question' ? st.q_seconds : st.reveal_seconds) * 1000;
    tm.textContent = Math.ceil(left / 1000);
    const bar = document.getElementById('sqBar'); if(bar) bar.style.width = Math.min(100, left / total * 100) + '%';
  }
}

function sqPaintQuestion(root, c){
  const st = sqG.st, hasTeam = !!st.team; sqG.myChoice = null;
  root.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <span class="hint" style="margin:0;">سؤال ${st.pos + 1} / ${st.total}${hasTeam ? ' • 🛡️ ' + escapeHtml(st.team.name) : ''}</span>
      <b id="sqTime" style="font-size:22px; direction:ltr;">--</b></div>
    ${sqTimerBar}
    <h3 style="margin:0 0 14px; text-align:start; line-height:1.7;">${escapeHtml(st.question)}</h3>
    <div style="display:grid; gap:8px;">${(st.options || []).map((o,i)=>`<button class="btn" data-sq-opt="${i}" style="text-align:start; justify-content:flex-start;" ${hasTeam ? '' : 'disabled'}><b>${SQ_LETTERS[i]}</b>&nbsp; ${escapeHtml(String(o))}</button>`).join('')}</div>
    <p id="sqVoteMsg" style="color:var(--red,#d33); font-weight:700; font-size:13px; margin:8px 0 0;"></p>
    <div id="sqVotes" style="margin-top:12px; text-align:start;"></div>
    <div id="sqChat"></div>
    <p class="hint" style="margin:12px 0 0;">${hasTeam ? 'تقدر تغيّر إجابتك قبل ما يخلص الوقت. الأغلبية بتحسم، وعند التعادل صوت المسؤول 👑.' : (isAdminSession() ? 'معاينة المشرف.' : 'ما إلك فريق بهذي المسابقة — بتتفرّج بس.')}</p>`;
  root.querySelectorAll('[data-sq-opt]').forEach(b=> b.addEventListener('click', ()=> sqVote(c.id, +b.dataset.sqOpt)));
  sqChatPaint();
  sqPaintTimer(c);
}

function sqUpdateQuestion(){
  const st = sqG.st, votes = st.votes || [], mine = votes.find(v=>v.user_id === sqG.uid);
  const my = sqG.myChoice != null ? sqG.myChoice : (mine ? mine.choice : null);
  document.querySelectorAll('[data-sq-opt]').forEach(b=>{
    const on = +b.dataset.sqOpt === my;
    b.style.borderColor = on ? 'var(--teal,#1f7a8c)' : ''; b.style.background = on ? 'rgba(31,122,140,.12)' : ''; b.style.fontWeight = on ? '800' : '';
  });
  const box = document.getElementById('sqVotes'); if(!box) return;
  const cap = st.team && st.team.captain_id;
  box.innerHTML = votes.length
    ? `<div class="hint" style="margin:0 0 6px;">أصوات فريقك:</div>` + votes.map(v=>`<div>${v.user_id === cap ? '👑' : '🧑‍⚕️'} ${escapeHtml(v.name || '')} ← <b>${SQ_LETTERS[v.choice] || '?'}</b></div>`).join('')
    : (st.team ? '<div class="hint">ما حدا من فريقك صوّت لسا.</div>' : '');
}

async function sqVote(cid, i){
  const st = sqG.st; if(!st || st.phase !== 'question') return;
  const prev = sqG.myChoice, pos = st.pos, msg = document.getElementById('sqVoteMsg');
  sqG.myChoice = i; sqUpdateQuestion(); if(msg) msg.textContent = '';
  const { data, error } = await supabaseClient.rpc('squad_vote', { p_challenge:cid, p_pos:pos, p_choice:i });
  if(!sqG.st || sqG.st.pos !== pos) return;
  if(error || (data && data.error)){
    sqG.myChoice = prev; sqUpdateQuestion();
    const m = document.getElementById('sqVoteMsg');
    if(m) m.textContent = data && data.error === 'closed' ? 'انتهى وقت السؤال.' : data && data.error === 'no_team' ? 'لازم تكون بفريق عشان تصوّت.' : 'تعذّر تسجيل صوتك، جرّب مرة ثانية.';
    return;
  }
  sqFetch(cid);
}

function sqLeaderboardHtml(st, opt){
  opt = opt || {};
  const lb = st.leaderboard || [], mine = st.team && st.team.id;
  if(!lb.length) return '';
  const prevMap = {}; (opt.prev || []).forEach(p => { prevMap[p.id] = p; });
  const max = Math.max(1, ...lb.map(t => Number(t.score) || 0));
  const info = t => {
    const sc = Number(t.score) || 0, p = prevMap[t.id];
    if(opt.fromZero) return { gain:0, mv:0, from:0 };
    const known = !!p || !!opt.zero, from = p ? (Number(p.score) || 0) : 0;
    return { gain: known ? sc - from : 0, mv: (p && p.rk != null) ? p.rk - t.rk : 0, from: known ? from : sc };
  };
  const mvHtml = i => i.mv > 0 ? `<span class="sqlb-mv up">▲${i.mv}</span>` : i.mv < 0 ? `<span class="sqlb-mv dn">▼${-i.mv}</span>` : '';
  const gainHtml = i => i.gain > 0 ? `<span class="sqlb-gain">+${i.gain}</span>` : '';
  const scHtml = (t, i) => `<b class="sqlb-sc" data-cu="${Number(t.score) || 0}" data-from="${i.from}">${t.score}</b>`;
  const medals = ['👑', '🥈', '🥉'], delays = ['.8s', '.4s', '.1s'];
  const top = lb.slice(0, 3), rest = lb.slice(3);
  const order = [1, 0, 2].filter(ix => top[ix]);
  const pod = order.map(ix => {
    const t = top[ix], i = info(t), me = t.id === mine;
    return `<div class="sqlb-pc r${ix + 1}${me ? ' me' : ''}" style="--d:${delays[ix]};">
      <div class="sqlb-medal">${ix === 0 ? '👑' : medals[ix]}</div>
      <div class="sqlb-pn">${escapeHtml(t.name)}</div>
      ${scHtml(t, i)}
      <div class="sqlb-pm"><span>${t.correct} صح</span>${gainHtml(i)}${mvHtml(i)}</div>
      ${me ? '<span class="sqlb-tag">فريقكم</span>' : ''}</div>`;
  }).join('');
  const rows = rest.map((t, k) => {
    const i = info(t), me = t.id === mine, pct = Math.max(4, Math.round((Number(t.score) || 0) / max * 100));
    return `<div class="sqlb-row${me ? ' me' : ''}" style="--d:${(0.9 + k * 0.07).toFixed(2)}s;">
      <span class="sqlb-rk">${t.rk}</span>
      <div class="sqlb-mid"><div class="sqlb-nm"><b>${escapeHtml(t.name)}</b>${me ? '<em>فريقكم</em>' : ''}${mvHtml(i)}</div>
        <div class="sqlb-bar"><i style="--w:${pct}%;"></i></div></div>
      <div class="sqlb-rs">${scHtml(t, i)}${gainHtml(i)}</div></div>`;
  }).join('');
  return `<div class="sqlb${opt.anim ? ' sqlb-anim' : ''}">
    <div class="sqlb-h"><h4>🏆 ${opt.title || 'ترتيب الفرق'}</h4>${st.teams ? `<span>${st.teams} فريق</span>` : ''}</div>
    <div class="sqlb-pod">${pod}</div>${rows}</div>`;
}

/* عدّاد النقاط: الرقم بيطلع من نقاط السؤال السابق لنقاطه الجديدة */
function sqLbCountUp(root){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll('[data-cu]').forEach(el => {
    const to = +el.dataset.cu, from = +el.dataset.from;
    if(!(to > from)) return;
    el.textContent = from;
    const run = () => {
      const t0 = performance.now(), dur = 1100;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(from + (to - from) * e);
        if(k < 1 && document.body.contains(el)) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    setTimeout(run, 700);
  });
}

function sqPaintReveal(root, c, first){
  const st = sqG.st, mr = st.my_result, ci = st.correct_index, last = st.pos + 1 >= st.total;
  /* نحفظ ترتيب كل سؤال عشان نعرض الصعود/النزول وفرق النقاط عن السؤال اللي قبله */
  sqG.lbHist = sqG.lbHist || {};
  sqG.lbHist[st.pos] = (st.leaderboard || []).map(t => ({ id:t.id, rk:t.rk, score:Number(t.score) || 0 }));
  const prevLb = st.pos === 0 ? [] : sqG.lbHist[st.pos - 1];
  const banner = !st.team ? '' : (mr && mr.is_correct
    ? `<div style="padding:10px; border-radius:12px; background:rgba(46,160,67,.15); font-weight:800; margin-bottom:12px;">✅ إجابة فريقكم صح! +${mr.points} نقطة</div>`
    : `<div style="padding:10px; border-radius:12px; background:rgba(220,50,50,.12); font-weight:800; margin-bottom:12px;">${mr && mr.choice != null ? '❌ إجابة فريقكم غلط' : '⏰ فريقكم ما جاوب على هذا السؤال'}</div>`);
  root.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <span class="hint" style="margin:0;">شرح سؤال ${st.pos + 1} / ${st.total} • ${last ? 'النتيجة النهائية' : 'السؤال التالي'} بعد</span>
      <b id="sqTime" style="font-size:22px; direction:ltr;">--</b></div>
    ${sqTimerBar}
    ${banner}
    <h3 style="margin:0 0 12px; text-align:start; line-height:1.7;">${escapeHtml(st.question)}</h3>
    <div style="display:grid; gap:8px;">${(st.options || []).map((o,i)=>{
      const ok = i === ci, picked = mr && mr.choice === i;
      return `<div class="card-panel" style="padding:10px 14px; text-align:start; ${ok ? 'border-color:#2ea043; background:rgba(46,160,67,.15); font-weight:800;' : picked ? 'border-color:#d33; background:rgba(220,50,50,.12);' : 'opacity:.7;'}">
        <b>${SQ_LETTERS[i]}</b>&nbsp; ${escapeHtml(String(o))} ${ok ? '✅' : ''}${picked ? ' <span class="hint" style="margin:0;">(إجابة فريقكم)</span>' : ''}</div>`; }).join('')}</div>
    ${st.explanation ? `<div class="card-panel" style="padding:12px 14px; margin-top:12px; text-align:start;"><b>💡 الشرح</b><div style="margin-top:4px; line-height:1.8;">${escapeHtml(st.explanation)}</div></div>` : ''}
    <div id="sqChat"></div>
    ${sqLeaderboardHtml(st, { anim:!!first, prev:prevLb, zero:st.pos === 0, title:last ? 'الترتيب قبل النتيجة النهائية' : 'ترتيب الفرق بعد هذا السؤال' })}`;
  if(first) sqLbCountUp(root);
  sqPaintTimer(c);
  sqChatPaint();
}

function sqPaintFinished(root, c, first){
  const st = sqG.st, mine = st.team && (st.leaderboard || []).find(t=>t.id === st.team.id);
  root.innerHTML = `<div style="font-size:48px;">🏆</div>
    <h2 style="margin:6px 0;">انتهت المسابقة!</h2>
    <p class="hint" style="margin:0 0 6px;">${escapeHtml(c.title)}</p>
    ${mine ? `<p style="font-weight:800; margin:8px 0 0;">فريقكم «${escapeHtml(mine.name)}» بالمركز ${mine.rk} بـ ${mine.score} نقطة 🎉</p>` : ''}
    ${sqLeaderboardHtml(st, { anim:!!first, fromZero:true, title:'النتيجة النهائية' })}`;
  if(first) sqLbCountUp(root);
}

/* ---- فرق Squad (جداول squad_teams / squad_members عبر دوال squad3.sql) ---- */
let squadTeam = { cid:null, loaded:false, team:null, members:[], err:'', uid:null, lastLoad:0 };
const SQUAD_ERR = { not_found:'الكود غير صحيح، تأكد منه مع مسؤول الفريق.', full:'الفريق مكتمل (3 طلاب).', already:'إنت أصلًا بفريق بهذي المسابقة.', bad_name:'اسم الفريق لازم يكون بين 2 و30 حرف.', name_taken:'اسم الفريق مستخدم، اختر اسم ثاني.', locked:'المسابقة بدأت — ما بقدر أحد ينضم أو يطلع من الفريق.', no_game:'المسابقة لسا ما انجهزت من المشرف.', auth:'سجّل دخولك مرة ثانية.' };
async function squadLoadTeam(cid, silent){
  if(!supabaseClient || !state.session || state.session.type !== 'student') return;
  const { data, error } = await supabaseClient.rpc('squad_my_team', { p_challenge: cid });
  if(squadTeam.cid !== cid) return;
  squadTeam.lastLoad = Date.now();
  if(error || (data && data.error)){ if(!silent){ squadTeam.loaded = true; squadTeam.err = 'تعذّر تحميل الفريق. تأكد إن squad3.sql انشغّل.'; } }
  else { squadTeam.team = data.team || null; squadTeam.members = data.members || []; squadTeam.loaded = true; squadTeam.err = ''; }
  squadTeam.uid = await squadUid();
  squadPaintTeam(cid);
}
async function squadAct(cid, fn, args, msgEl){
  const { data, error } = await supabaseClient.rpc(fn, args);
  const err = error ? 'صار خطأ، جرّب مرة ثانية.' : (data && data.error ? (SQUAD_ERR[data.error] || data.error) : '');
  if(err){ if(msgEl) msgEl.textContent = err; return false; }
  squadTeam.err = ''; squadTeam.loaded = false; closeModal(); await squadLoadTeam(cid); return true;
}
function squadNameModal(cid, mode){
  const create = mode === 'create';
  openModal(`<h3>${create ? '👑 أنشئ فريقك' : '🔑 انضم بكود'}</h3>
    <form id="sqTeamForm"><div class="field"><label>${create ? 'اسم الفريق' : 'كود الفريق (6 خانات)'}</label>
    <input type="text" name="v" required maxlength="${create ? 30 : 6}" ${create ? '' : 'dir="ltr" style="letter-spacing:4px; text-transform:uppercase;"'}></div>
    <div id="sqTeamMsg" style="color:var(--red,#d33); font-weight:700; font-size:13px;"></div>
    <div class="modal-actions"><button type="button" class="btn small" id="sqTeamCancel">إلغاء</button><button type="submit" class="btn teal solid small">${create ? 'إنشاء' : 'انضمام'}</button></div></form>`);
  document.getElementById('sqTeamCancel').addEventListener('click', closeModal);
  document.getElementById('sqTeamForm').addEventListener('submit', e=>{
    e.preventDefault(); const v = e.target.elements['v'].value.trim(), msg = document.getElementById('sqTeamMsg');
    squadAct(cid, create ? 'squad_create_team' : 'squad_join_team', create ? { p_challenge:cid, p_name:v } : { p_challenge:cid, p_code:v }, msg);
  });
}
function squadPaintTeam(cid){
  const box = document.getElementById('sqTeamBox'); if(!box) return;
  sqChatPaint();
  const c = squadData.items.find(x=>x.id===cid), st = sqG.st;
  const closed = c && squadNow() >= (st && st.starts_at ? st.starts_at : c.startsAt);
  const isStudent = state.session && state.session.type === 'student';
  if(!isStudent){ box.innerHTML = `<p class="hint">معاينة المشرف — تكوين الفرق للطلاب فقط.</p>`; return; }
  if(squadTeam.err){ box.innerHTML = `<p style="color:var(--red,#d33); font-weight:700;">${escapeHtml(squadTeam.err)}</p>`; return; }
  if(!squadTeam.loaded){ box.innerHTML = `<span class="loading-dot"></span>`; return; }
  const t = squadTeam.team;
  if(!t){
    box.innerHTML = `<div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
      <button class="btn teal solid" id="sqNew" ${closed?'disabled':''}>👑 أنشئ فريقك</button><button class="btn" id="sqJoin" ${closed?'disabled':''}>🔑 انضم بكود</button></div>
      <p class="hint" style="margin:12px 0 0;">${closed ? 'انتهى وقت تكوين الفرق.' : 'كل فريق 3 طلاب، ومنشئ الفريق بكون المسؤول.'}</p>`;
    const n = document.getElementById('sqNew'), j = document.getElementById('sqJoin');
    if(n) n.addEventListener('click', ()=> squadNameModal(cid,'create')); if(j) j.addEventListener('click', ()=> squadNameModal(cid,'join'));
    return;
  }
  const me = squadTeam.uid, slots = [0,1,2].map(i=>{ const m = squadTeam.members[i];
    return m ? `<div class="card-panel" style="padding:10px 14px; display:flex; gap:8px; align-items:center;"><span>${m.user_id === t.captain_id ? '👑' : '🧑‍⚕️'}</span><b>${escapeHtml(m.name || '')}</b>${m.user_id === me ? '<span class="hint" style="margin:0;">(إنت)</span>' : ''}</div>`
      : `<div class="card-panel" style="padding:10px 14px; opacity:.55; border-style:dashed;">مقعد فاضي…</div>`; }).join('');
  box.innerHTML = `<div style="text-align:start;">
    <h3 style="margin:0 0 4px;">🛡️ ${escapeHtml(t.name)}</h3>
    <p class="hint" style="margin:0 0 12px;">شارك الكود مع زميليك: <b dir="ltr" style="letter-spacing:3px; font-size:16px;">${escapeHtml(t.code)}</b> <button class="btn small" id="sqCode">نسخ</button></p>
    <div style="display:grid; gap:8px; margin-bottom:12px;">${slots}</div>
    <p class="hint" style="margin:0 0 10px;">${squadTeam.members.length < 3 ? `ناقصكم ${3 - squadTeam.members.length} — بتقدروا تلعبوا حتى لو الفريق ناقص.` : 'فريقكم مكتمل ✅'}</p>
    ${closed ? '' : '<button class="btn small danger" id="sqLeave">خروج من الفريق</button>'}</div>`;
  document.getElementById('sqCode').addEventListener('click', e=>{ const b = e.currentTarget; const done = ()=>{ b.textContent = '✅'; setTimeout(()=>{ b.textContent = 'نسخ'; }, 1400); };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t.code).then(done).catch(()=> prompt('انسخ الكود:', t.code)); else prompt('انسخ الكود:', t.code); });
  const lv = document.getElementById('sqLeave');
  if(lv) lv.addEventListener('click', ()=>{ if(confirm('تخرج من الفريق؟')) squadAct(cid, 'squad_leave_team', { p_challenge:cid }); });
}

/* =========================================================================
   الفيدباك (Feedback)
   - المشرف: صفحة /admin-feedback لإنشاء رابط فيدباك لكل مادة/محاضرة، يرسله للطلاب،
     ويستقبل آراءهم كبطاقات جاهزة (مربع للمنشورات / 9:16 للستوري) يحمّلها كصور PNG،
     وبإمكانه "نشر" أي رأي على جدار آراء الطلاب /feedback-wall ليراه كل الطلاب.
   - الطالب: يفتح /feedback/<id> بدون تسجيل دخول، تظهر له كلمة Feedback بحركة، ثم يكتب
     الاسم الذي يريد إظهاره، يقيّم بالنجوم، ويكتب رأيه.
   - الجداول والصلاحيات المطلوبة: ملف feedback.sql (شغّله مرة واحدة من Supabase SQL Editor).
   ========================================================================= */
const FB_DONE_KEY = 'medora_fb_done_';
const FB_LABELS = ['', 'ضعيف', 'مقبول', 'جيد', 'جيد جدًا', 'ممتاز'];
const FB_LABELS_EMOJI = ['اختر تقييمك', 'ضعيف 😕', 'مقبول 🙂', 'جيد 👍', 'جيد جدًا 😍', 'ممتاز 🔥'];
const FB_THEMES = {
  medora: { label:'ألوان المنصة', a:'#eaf5f8', b:'#bfe0e9', ink:'#0f4c5c', pill:'#ffffff', pillText:'#0f4c5c', star:'#f5b942', starEdge:'#e39b14', starOff:'rgba(15,76,92,.16)',
            paper:'#f8fcfd', rule:'#bcd9e2', bind:'#e1eff3', bindEdge:'#bcd9e2', hole:'#cde3ea', holeEdge:'#a6c5cf', margin:'#8fc4d0', text:'#17394a', accent:'#1f7a8c' },
  teal:   { label:'تركوازي داكن', a:'#2a8799', b:'#0c4452', ink:'#ffffff', pill:'rgba(255,255,255,.18)', pillText:'#ffffff', star:'#fcd34d', starEdge:'#f5b942', starOff:'rgba(15,76,92,.18)',
            paper:'#f4fafb', rule:'#b4d6de', bind:'#dcecf0', bindEdge:'#b4d6de', hole:'#c5dfe6', holeEdge:'#9fc0ca', margin:'#7fbcc9', text:'#0f3a47', accent:'#1f7a8c' },
  blue:   { label:'أزرق (طب الأسنان)', a:'#eaf0fb', b:'#c4d3f0', ink:'#17306b', pill:'#ffffff', pillText:'#17306b', star:'#f5b942', starEdge:'#e39b14', starOff:'rgba(23,48,107,.16)',
            paper:'#f8faff', rule:'#c3d0ee', bind:'#e3e9f9', bindEdge:'#c3d0ee', hole:'#d3dcf3', holeEdge:'#aebde6', margin:'#9db4ea', text:'#1b2a4e', accent:'#2f5fc4' },
  night:  { label:'ليلي', a:'#122831', b:'#0c1a20', ink:'#d9f1f6', pill:'rgba(217,241,246,.10)', pillText:'#d9f1f6', star:'#fbbf24', starEdge:'#f59e0b', starOff:'rgba(217,241,246,.22)',
            paper:'#1a3541', rule:'#2c4b58', bind:'#122730', bindEdge:'#2c4b58', hole:'#0c1a20', holeEdge:'#2c4b58', margin:'#3a8fa3', text:'#dcebf0', accent:'#6fd0e2' },
};
function fbThemeSwatch(id){ const t = FB_THEMES[id]; return `linear-gradient(135deg, ${t.a}, ${t.b})`; }

let fbRun = null;
let fbAdmin = { loaded:false, loading:false, error:'', forms:[], stats:{}, formId:null, entries:[], entriesLoading:false, entriesError:'', theme:'medora', mode:'square', filter:'all', busy:'' };
let fbWall = { loaded:false, loading:false, error:'', items:[] };

function fbLink(id){ return location.origin + '/feedback/' + id; }
function fbIdFromRoute(route){ return route && route.startsWith('feedback/') ? decodeURIComponent(route.slice(9).split('/')[0]) : null; }
function fbNewId(){
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789'; let s = '';
  const r = new Uint8Array(8); (window.crypto || window.msCrypto).getRandomValues(r);
  r.forEach(n => { s += abc[n % abc.length]; });
  return s;
}
function fbErrMsg(e){
  if(e && (e.code === '42P01' || e.code === 'PGRST205')) return 'نظام الفيدباك غير مفعّل بعد — شغّل ملف feedback.sql من Supabase أولًا.';
  if(e && (e.code === '42501' || /permission denied|row-level security/i.test(String(e.message || '')))) return 'ما في صلاحية على جداول الفيدباك — شغّل ملف feedback.sql كامل (فيه أوامر grant و policies) ثم جرّب مرة ثانية.';
  if(typeof isNetworkOrServerError === 'function' && isNetworkOrServerError(e)) return SERVER_BUSY_MSG;
  const detail = e ? [e.code, e.message].filter(Boolean).join(' — ').slice(0, 160) : '';
  return 'حدث خطأ غير متوقع، حاول مرة أخرى.' + (detail ? ' (' + detail + ')' : '');
}
function fbMapForm(r){ return { id:r.id, title:r.title, description:r.description || '', active:r.active !== false, createdAt:Number(r.created_at) || 0 }; }
function fbMapEntry(r){ return { id:r.id, formId:r.form_id, formTitle:r.form_title || '', name:r.name, anonymous:r.anonymous === true, rating:Number(r.rating) || 0, comment:r.comment || '', featured:!!r.featured, createdAt:Number(r.created_at) || 0 }; }
function fbStarsHtml(n){ return '★'.repeat(n) + '<span style="opacity:.3">' + '★'.repeat(5 - n) + '</span>'; }

function injectFeedbackStyles(){
  if(document.getElementById('fbStyles')) return;
  const style = document.createElement('style');
  style.id = 'fbStyles';
  style.textContent = `
    /* ---------- صفحة الطالب (بألوان الموقع) ---------- */
    .fbk{ --f-bg:#eaf5f8; --f-ink:#0f4c5c; --f-ac:#1f7a8c; --f-ac2:#35a9c0; --f-card:#ffffff; --f-line:#d3e6eb; --f-txt:#17394a; --f-mute:#5b7b88;
      position:fixed; inset:0; width:100%; z-index:950; overflow-x:hidden; overflow-y:auto; overscroll-behavior:contain; touch-action:pan-y; -webkit-overflow-scrolling:touch; box-sizing:border-box; display:flex; align-items:center; justify-content:center; padding:24px 16px; background:var(--f-bg); color:var(--f-txt); font-family:inherit; }
    body.dark .fbk{ --f-bg:#0f1f26; --f-ink:#d9f1f6; --f-ac:#35a9c0; --f-ac2:#6fd0e2; --f-card:#15262e; --f-line:#24414c; --f-txt:#d5e6ec; --f-mute:#8fb0bb; }
    html.fbk-lock, html.fbk-lock body{ overflow:hidden !important; overscroll-behavior:none; height:100%; }
    .fbk *, .fbk *::before, .fbk *::after{ box-sizing:border-box; }
    .fbk-bg{ position:fixed; inset:0; overflow:hidden; pointer-events:none; }
    .fbk-bg i{ position:absolute; border-radius:50%; filter:blur(60px); opacity:.45; animation:fbkFloat 14s ease-in-out infinite; }
    .fbk-bg .b1{ width:420px; height:420px; background:#9fd6e2; top:-130px; right:-110px; }
    .fbk-bg .b2{ width:360px; height:360px; background:#b9e4d9; bottom:-120px; left:-90px; animation-delay:-5s; }
    .fbk-bg .b3{ width:240px; height:240px; background:#bfe3f0; top:48%; left:38%; opacity:.35; animation-delay:-9s; }
    body.dark .fbk-bg i{ opacity:.18; }
    @keyframes fbkFloat{ 0%,100%{ transform:translate(0,0) scale(1); } 50%{ transform:translate(40px,-50px) scale(1.15); } }
    .fbk-inner{ position:relative; z-index:1; width:100%; max-width:480px; margin:auto; overflow-x:clip; padding:6px 2px; }
    .fbk-center{ text-align:center; }
    .fbk-spin{ display:inline-block; width:38px; height:38px; border-radius:50%; border:4px solid var(--f-line); border-top-color:var(--f-ac); animation:fbkSpin .8s linear infinite; }
    @keyframes fbkSpin{ to{ transform:rotate(360deg); } }

    .fbk-intro{ position:relative; text-align:center; cursor:pointer; user-select:none; -webkit-user-select:none; padding:40px 0; transition:opacity .38s ease, transform .38s ease, filter .38s ease; }
    .fbk-intro.leave{ opacity:0; transform:scale(1.08) translateY(-12px); filter:blur(8px); }
    .fbk-word{ display:flex; justify-content:center; direction:ltr; font-size:clamp(46px, 15vw, 96px); font-weight:900; line-height:1.15; font-family:'Poppins','Inter',system-ui,-apple-system,'Segoe UI',sans-serif; }
    .fbk-word span{ display:inline-block; opacity:0; transform:translateY(60%) rotate(8deg) scale(.6); filter:blur(12px);
      background:linear-gradient(110deg,#0f4c5c,#1f7a8c,#35a9c0,#1f7a8c,#0f4c5c); background-size:300% 100%; -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent;
      animation:fbkLetter .85s cubic-bezier(.2,.9,.3,1.3) forwards, fbkShine 4s linear infinite;
      animation-delay:calc(var(--i) * .075s + .2s), 0s; }
    body.dark .fbk-word span{ background-image:linear-gradient(110deg,#6fd0e2,#35a9c0,#d9f1f6,#35a9c0,#6fd0e2); }
    @keyframes fbkLetter{ to{ opacity:1; transform:none; filter:blur(0); } }
    @keyframes fbkShine{ to{ background-position:300% 0; } }
    .fbk-line{ height:4px; width:0; margin:14px auto 0; border-radius:4px; background:linear-gradient(90deg,#1f7a8c,#35a9c0,#f5b942); animation:fbkLine .8s ease 1.1s forwards; }
    @keyframes fbkLine{ to{ width:150px; } }
    .fbk-sub{ margin:18px 0 0; font-size:17px; font-weight:700; color:var(--f-ink); opacity:0; animation:fbkFade .7s ease 1.4s forwards; }
    .fbk-tap{ margin-top:22px; font-size:13px; color:var(--f-mute); opacity:0; animation:fbkFade .6s ease 1.9s forwards, fbkBlink 1.6s ease-in-out 2.5s infinite; }
    @keyframes fbkFade{ to{ opacity:1; } }
    @keyframes fbkBlink{ 0%,100%{ opacity:1; } 50%{ opacity:.25; } }
    .fbk-spark{ position:absolute; color:#f5b942; font-size:22px; opacity:0; animation:fbkTwinkle 2.4s ease-in-out infinite; }
    .fbk-spark.s1{ top:6%; right:14%; animation-delay:.9s; } .fbk-spark.s2{ top:30%; left:8%; font-size:16px; animation-delay:1.5s; } .fbk-spark.s3{ bottom:8%; right:24%; font-size:18px; animation-delay:2s; }
    @keyframes fbkTwinkle{ 0%,100%{ opacity:0; transform:scale(.4) rotate(0); } 50%{ opacity:1; transform:scale(1.2) rotate(45deg); } }

    .fbk-glass{ background:var(--f-card); border:1px solid var(--f-line); border-radius:26px; padding:26px 22px; box-shadow:0 18px 50px rgba(15,76,92,.14); animation:fbkPop .6s cubic-bezier(.2,.9,.3,1.2); }
    @keyframes fbkPop{ from{ opacity:0; transform:translateY(30px) scale(.94); } to{ opacity:1; transform:none; } }
    .fbk-tag{ display:inline-block; font-size:13px; font-weight:800; padding:5px 12px; border-radius:999px; background:var(--f-line); color:var(--f-ac); margin-bottom:10px; }
    .fbk-title{ margin:0 0 6px; font-size:22px; line-height:1.4; color:var(--f-ink); }
    .fbk-desc{ margin:0 0 6px; font-size:14px; line-height:1.7; color:var(--f-mute); }
    .fbk-lab{ display:block; margin:18px 0 8px; font-size:14px; font-weight:800; color:var(--f-ink); }
    .fbk-in{ width:100%; box-sizing:border-box; background:var(--f-bg); border:1.5px solid var(--f-line); border-radius:14px; padding:13px 15px; color:var(--f-txt); font-size:16px; font-family:inherit; outline:none; transition:border-color .2s, box-shadow .2s; }
    .fbk-in:focus{ border-color:var(--f-ac); box-shadow:0 0 0 4px rgba(31,122,140,.15); }
    .fbk-stars{ display:flex; justify-content:center; gap:6px; direction:ltr; }
    .fbk-star{ appearance:none; background:none; border:0; padding:0 2px; cursor:pointer; font-size:50px; line-height:1; color:var(--f-line); transition:transform .15s, color .2s, text-shadow .2s; -webkit-tap-highlight-color:transparent; }
    .fbk-star:hover{ transform:scale(1.18); }
    .fbk-star.on{ color:#f5b942; text-shadow:0 4px 18px rgba(245,185,66,.55); }
    .fbk-star.pop{ animation:fbkStarPop .45s cubic-bezier(.2,.9,.3,1.6); }
    @keyframes fbkStarPop{ 0%{ transform:scale(.6) rotate(-25deg); } 60%{ transform:scale(1.4) rotate(10deg); } 100%{ transform:scale(1); } }
    .fbk-rlabel{ text-align:center; min-height:24px; margin-top:8px; font-weight:800; font-size:16px; color:var(--f-ac); }

    /* مربع الرأي بشكل دفتر مسطّر */
    .fbk-note{ position:relative; border-radius:10px 14px 14px 10px; background:#f8fcfd; border:1px solid #cfe3ea; box-shadow:0 6px 16px rgba(15,76,92,.10); overflow:hidden; transform:rotate(-.4deg); }
    .fbk-note::before{ content:''; position:absolute; top:0; bottom:0; right:0; width:26px; background:radial-gradient(circle at 50% 17px, #cde3ea 5px, #a6c5cf 6px, transparent 7px) 0 0/100% 34px repeat-y, #e1eff3; border-left:1px dashed #bcd9e2; pointer-events:none; }
    .fbk-note textarea{ display:block; width:100%; box-sizing:border-box; border:0; outline:0; resize:none; background-color:transparent; font-family:inherit; font-size:17px; line-height:34px; color:#17394a; height:170px; padding:0 62px 0 16px;
      background-image:linear-gradient(to left, transparent 52px, #8fc4d0 52px, #8fc4d0 54px, transparent 54px), repeating-linear-gradient(to bottom, transparent 0, transparent 33px, #bcd9e2 33px, #bcd9e2 34px);
      background-attachment:local; background-repeat:no-repeat, repeat; }
    .fbk-note textarea::placeholder{ color:#97b0b9; }
    .fbk-note:focus-within{ box-shadow:0 0 0 3px rgba(31,122,140,.18), 0 6px 16px rgba(15,76,92,.10); }
    .fbk-anon{ display:flex; align-items:flex-start; gap:10px; margin-top:10px; font-size:13px; line-height:1.6; color:var(--f-ink); cursor:pointer; }
    .fbk-anon input{ width:18px; height:18px; margin:2px 0 0; flex:none; accent-color:#1f7a8c; cursor:pointer; }
    .fbk-anon small{ display:block; font-size:12px; color:var(--f-mute); }
    .fba-anon{ display:inline-block; margin-inline-start:6px; padding:1px 8px; border-radius:999px; background:#fff3d6; color:#8a5a00; font-size:12px; font-weight:800; }
    .fbk-cnt{ text-align:left; direction:ltr; font-size:12px; color:var(--f-mute); margin-top:6px; }
    .fbk-msg{ min-height:20px; margin-top:8px; font-size:14px; font-weight:700; color:#d33; text-align:center; }
    .fbk-btn{ width:100%; margin-top:8px; border:0; border-radius:16px; padding:15px; font-size:17px; font-weight:800; font-family:inherit; color:#fff; cursor:pointer; background:var(--f-ac); box-shadow:0 10px 26px rgba(31,122,140,.28); transition:transform .15s, opacity .2s; }
    .fbk-btn:hover{ transform:translateY(-2px); filter:brightness(1.06); } .fbk-btn:active{ transform:scale(.98); } .fbk-btn:disabled{ opacity:.6; cursor:default; }
    @keyframes fbkShine2{ to{ background-position:200% 0; } }
    .fbk-link{ background:none; border:0; color:var(--f-mute); font-size:14px; font-family:inherit; text-decoration:underline; cursor:pointer; margin-top:14px; }
    .fbk-emoji{ font-size:54px; margin-bottom:8px; }
    .fbk-done h2{ margin:14px 0 6px; font-size:24px; color:var(--f-ink); }
    .fbk-done p{ margin:0; color:var(--f-mute); line-height:1.8; }
    .fbk-check{ width:92px; height:92px; }
    .fbk-check circle{ stroke-dasharray:152; stroke-dashoffset:152; animation:fbkDraw .8s ease forwards; }
    .fbk-check path{ stroke-dasharray:40; stroke-dashoffset:40; animation:fbkDraw .5s ease .6s forwards; }
    @keyframes fbkDraw{ to{ stroke-dashoffset:0; } }
    .fbk-stars-ro{ margin-top:14px; font-size:30px; color:#f5b942; direction:ltr; text-shadow:0 4px 14px rgba(245,185,66,.5); }
    .fbk-confetti{ position:fixed; inset:0; pointer-events:none; overflow:hidden; z-index:2; }
    .fbk-confetti i{ position:absolute; top:-20px; width:10px; height:16px; border-radius:3px; opacity:0; animation:fbkFall linear forwards; }
    @keyframes fbkFall{ 0%{ opacity:1; transform:translateY(0) rotate(0); } 100%{ opacity:.9; transform:translateY(105vh) rotate(720deg); } }

    /* ---------- صفحة المشرف ---------- */
    .fba-stats{ display:flex; gap:22px; flex-wrap:wrap; align-items:center; margin-bottom:16px; }
    .fba-avg{ text-align:center; min-width:110px; }
    .fba-avg b{ display:block; font-size:44px; line-height:1; color:var(--teal); }
    .fba-avg .st{ color:#f59e0b; font-size:18px; direction:ltr; }
    .fba-dist{ flex:1; min-width:220px; }
    .fba-dist div{ display:flex; align-items:center; gap:8px; font-size:13px; margin:3px 0; direction:ltr; }
    .fba-dist .bar{ flex:1; height:8px; border-radius:6px; background:rgba(0,0,0,.08); overflow:hidden; }
    .fba-dist .bar i{ display:block; height:100%; background:linear-gradient(90deg,#f59e0b,#fbbf24); border-radius:6px; }
    .fba-controls{ display:flex; flex-wrap:wrap; gap:12px; align-items:center; margin-bottom:18px; }
    .fba-sw{ width:30px; height:30px; border-radius:50%; border:3px solid transparent; cursor:pointer; box-shadow:0 0 0 1px rgba(0,0,0,.15); padding:0; }
    .fba-sw.on{ border-color:var(--teal); box-shadow:0 0 0 2px #fff inset, 0 0 0 1px rgba(0,0,0,.2); transform:scale(1.12); }
    .fba-seg{ display:inline-flex; border:1px solid var(--border); border-radius:12px; overflow:hidden; }
    .fba-seg button{ border:0; background:transparent; padding:8px 14px; font-family:inherit; font-weight:700; font-size:13px; cursor:pointer; }
    .fba-seg button.on{ background:var(--teal); color:#fff; }
    .fba-grid{ display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:18px; }
    .fba-item{ border:1px solid var(--border); border-radius:18px; padding:10px; background:#fff; }
    .fba-item canvas{ width:100%; height:auto; display:block; border-radius:12px; background:#eef2f3; }
    .fba-acts{ display:flex; gap:6px; flex-wrap:wrap; margin-top:10px; }
    .fba-acts .btn{ flex:1; justify-content:center; min-width:0; padding-inline:8px; }
    .fba-meta{ font-size:12px; color:var(--muted); margin-top:8px; }

    /* ---------- جدار آراء الطلاب ---------- */
    .fbw-grid{ columns:3 280px; column-gap:18px; }
    .fbw-card{ position:relative; break-inside:avoid; margin-bottom:18px; padding:0 66px 0 14px; border-radius:14px; overflow:hidden; background-color:#f8fcfd; border:1px solid #cfe3ea; box-shadow:0 10px 26px rgba(15,76,92,.12);
      font-size:15px; line-height:34px; color:#17394a;
      background-image:linear-gradient(to left, transparent 52px, #8fc4d0 52px, #8fc4d0 54px, transparent 54px), repeating-linear-gradient(to bottom, transparent 0, transparent 33px, #bcd9e2 33px, #bcd9e2 34px); background-repeat:no-repeat, repeat; }
    .fbw-card::before{ content:''; position:absolute; top:0; bottom:0; right:0; width:26px; background:radial-gradient(circle at 50% 17px, #cde3ea 5px, #a6c5cf 6px, transparent 7px) 0 0/100% 34px repeat-y, #e1eff3; border-left:1px dashed #bcd9e2; }
    .fbw-card .hd{ display:flex; align-items:center; justify-content:space-between; gap:8px; height:34px; }
    .fbw-card .nm{ font-weight:800; color:#1f7a8c; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:62%; }
    .fbw-card .st{ color:#f5b942; font-size:14px; direction:ltr; white-space:nowrap; }
    .fbw-card .st s{ text-decoration:none; color:rgba(15,76,92,.2); }
    .fbw-card .q{ white-space:pre-wrap; word-break:break-word; }
    .fbw-card .q.lbl{ font-weight:800; color:#1f7a8c; font-size:18px; }
    .fbw-card .for{ font-size:12px; color:#5b7b88; }
    @media (max-width:640px){ .fbk-star{ font-size:44px; } .fba-grid{ grid-template-columns:1fr 1fr; gap:10px; } }
  `;
  document.head.appendChild(style);
}
injectFeedbackStyles();

/* ============================ جهة الطالب ============================ */
function fbEnsureRun(id){
  if(!fbRun || fbRun.id !== id){
    if(fbRun && fbRun.timer) clearTimeout(fbRun.timer);
    let done = false; try{ done = localStorage.getItem(FB_DONE_KEY + id) === '1'; }catch(e){}
    fbRun = { id, form:null, loading:false, error:'', stage: done ? 'done' : 'intro', already:done, name:'', anon:false, rating:0, comment:'', sending:false, timer:null };
  }
  return fbRun;
}

function pageFeedback(id){
  const r = fbEnsureRun(id);
  const wrap = inner => `<div class="fbk" id="fbkRoot"><div class="fbk-bg"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div><div class="fbk-inner">${inner}</div></div>`;
  if(r.error) return wrap(`<div class="fbk-glass fbk-center"><div class="fbk-emoji">😕</div><h2 style="color:#fff;font-size:19px;line-height:1.7;margin:0;">${escapeHtml(r.error)}</h2></div>`);
  if(!r.form) return wrap(`<div class="fbk-center"><span class="fbk-spin"></span></div>`);
  const title = escapeHtml(r.form.title);

  if(r.stage === 'intro'){
    return wrap(`
      <div class="fbk-intro" id="fbkIntro">
        <span class="fbk-spark s1">✦</span><span class="fbk-spark s2">✧</span><span class="fbk-spark s3">✦</span>
        <div class="fbk-word i18n-skip" dir="ltr" aria-label="Feedback">${'Feedback'.split('').map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</div>
        <div class="fbk-line"></div>
        <p class="fbk-sub i18n-skip">${title}</p>
        <div class="fbk-tap">اضغط للمتابعة</div>
      </div>`);
  }

  if(r.stage === 'done'){
    const colors = ['#1f7a8c', '#35a9c0', '#0f4c5c', '#f5b942', '#9fd6e2', '#b9e4d9'];
    const confetti = r.already ? '' : `<div class="fbk-confetti">${Array.from({ length:34 }, () =>
      `<i style="left:${(Math.random() * 100).toFixed(1)}%; background:${colors[Math.floor(Math.random() * colors.length)]}; animation-duration:${(2.6 + Math.random() * 2.4).toFixed(2)}s; animation-delay:${(Math.random() * 1.2).toFixed(2)}s;"></i>`).join('')}</div>`;
    return wrap(`
      <div class="fbk-glass fbk-center fbk-done">
        <svg class="fbk-check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="none" stroke="#1f7a8c" stroke-width="3"/><path d="M14 27l8 8 16-17" fill="none" stroke="#1f7a8c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h2 class="i18n-skip">${r.already ? 'شكرًا، وصلنا رأيك سابقًا 💙' : 'شكرًا ' + escapeHtml(r.name.trim()) + '! 💙'}</h2>
        <p>رأيك وصل، وبيساعدنا نطوّر الشرح أكثر وأكثر.</p>
        ${r.rating ? `<div class="fbk-stars-ro">${'★'.repeat(r.rating)}</div>` : ''}
        <button class="fbk-link" id="fbkAgain" type="button">إرسال رأي جديد</button>
      </div>${confetti}`);
  }

  return wrap(`
    <form class="fbk-glass" id="fbkForm" autocomplete="off" novalidate>
      <span class="fbk-tag">💬 Feedback</span>
      <h2 class="fbk-title i18n-skip">${title}</h2>
      ${r.form.description ? `<p class="fbk-desc i18n-skip">${escapeHtml(r.form.description)}</p>` : ''}
      <label class="fbk-lab" for="fbkName">اسمك (الاسم اللي بدك يظهر مع رأيك)</label>
      <input class="fbk-in" id="fbkName" maxlength="40" value="${hubAttr(r.name)}">
      <label class="fbk-anon" for="fbkAnon"><input type="checkbox" id="fbkAnon"${r.anon ? ' checked' : ''}><span>أخفِ اسمي عن باقي الطلاب<small>اسمك بيظهر للمدرس فقط، ولن يظهر لأي طالب آخر.</small></span></label>
      <label class="fbk-lab">تقييمك للشرح</label>
      <div class="fbk-stars" id="fbkStars" role="radiogroup" aria-label="التقييم">${[1, 2, 3, 4, 5].map(n => `<button type="button" class="fbk-star${n <= r.rating ? ' on' : ''}" data-star="${n}" aria-label="${n} من 5">★</button>`).join('')}</div>
      <div class="fbk-rlabel" id="fbkRLabel">${FB_LABELS_EMOJI[r.rating]}</div>
      <label class="fbk-lab" for="fbkComment">رأيك (اختياري)</label>
      <div class="fbk-note"><textarea id="fbkComment" maxlength="500" placeholder="اكتب رأيك هنا...">${escapeHtml(r.comment)}</textarea></div>
      <div class="fbk-cnt"><span id="fbkCnt">${r.comment.length}</span>/500</div>
      <input type="text" id="fbkHp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute; left:-9999px; width:0; height:0; opacity:0;">
      <div class="fbk-msg" id="fbkMsg"></div>
      <button class="fbk-btn" id="fbkSend" type="submit">ارسل الـ Feedback</button>
    </form>`);
}

async function fbLoadForm(id){
  const r = fbRun; if(!r || r.id !== id || r.loading) return;
  r.loading = true;
  try{
    if(!supabaseClient) throw new Error('no client');
    const { data, error } = await supabaseClient.from('feedback_forms').select('*').eq('id', id).maybeSingle();
    if(error) throw error;
    if(!data || data.active === false) r.error = 'هذا الرابط غير متاح حاليًا.';
    else r.form = fbMapForm(data);
  }catch(e){ console.error('fbLoadForm failed', e); r.error = fbErrMsg(e); }
  r.loading = false;
  if(fbRun === r && currentRoute().startsWith('feedback/')) render();
}

function fbGoForm(){
  const r = fbRun; if(!r || r.stage !== 'intro') return;
  if(r.timer){ clearTimeout(r.timer); r.timer = null; }
  const el = document.getElementById('fbkIntro'); if(el) el.classList.add('leave');
  setTimeout(() => { if(fbRun === r && r.stage === 'intro' && currentRoute().startsWith('feedback/')){ r.stage = 'form'; render(); } }, 380);
}

async function fbSubmit(){
  const r = fbRun; if(!r || r.sending || !r.form) return;
  const msg = document.getElementById('fbkMsg'), btn = document.getElementById('fbkSend');
  const say = t => { if(msg) msg.textContent = t; };
  const name = r.name.trim();
  if(!name){ say('اكتب اسمك لو سمحت 🙏'); const n = document.getElementById('fbkName'); if(n) n.focus(); return; }
  if(!r.rating){ say('اختر تقييمك بالنجوم ⭐'); return; }
  say('');
  const hp = document.getElementById('fbkHp');
  if(hp && hp.value){ r.stage = 'done'; r.already = false; render(); return; } /* بوت: نتظاهر بالنجاح بدون حفظ */
  r.sending = true; if(btn){ btn.disabled = true; btn.textContent = 'جارِ الإرسال...'; }
  try{
    const { error } = await supabaseClient.from('feedback_entries').insert({
      form_id: r.form.id, form_title: r.form.title, name: name.slice(0, 40), anonymous: !!r.anon, rating: r.rating,
      comment: r.comment.trim().slice(0, 500), created_at: Date.now(),
    });
    if(error) throw error;
    try{ localStorage.setItem(FB_DONE_KEY + r.form.id, '1'); }catch(e){}
    r.sending = false; r.already = false; r.stage = 'done'; render();
  }catch(e){
    console.error('fbSubmit failed', e);
    r.sending = false;
    say(fbErrMsg(e));
    if(btn){ btn.disabled = false; btn.textContent = 'ارسل الـ Feedback'; }
  }
}

function bindFeedbackEvents(id){
  const r = fbEnsureRun(id);
  if(!r.form && !r.loading && !r.error){ fbLoadForm(id); return; }
  if(!r.form) return;
  if(r.stage === 'intro'){
    const intro = document.getElementById('fbkIntro');
    if(intro) intro.addEventListener('click', fbGoForm);
    if(r.timer) clearTimeout(r.timer);
    r.timer = setTimeout(fbGoForm, 3300);
  }
  if(r.stage === 'done'){
    const again = document.getElementById('fbkAgain');
    if(again) again.addEventListener('click', () => { r.stage = 'form'; r.rating = 0; r.comment = ''; r.already = false; render(); });
  }
  if(r.stage === 'form'){
    const stars = Array.from(document.querySelectorAll('#fbkStars .fbk-star'));
    const lab = document.getElementById('fbkRLabel');
    const paint = n => { stars.forEach((s, i) => s.classList.toggle('on', i < n)); if(lab) lab.textContent = FB_LABELS_EMOJI[n]; };
    stars.forEach((s, i) => {
      s.addEventListener('mouseenter', () => paint(i + 1));
      s.addEventListener('click', () => {
        r.rating = i + 1; paint(r.rating);
        s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop');
        const m = document.getElementById('fbkMsg'); if(m) m.textContent = '';
      });
    });
    const box = document.getElementById('fbkStars');
    if(box) box.addEventListener('mouseleave', () => paint(r.rating));
    const nameEl = document.getElementById('fbkName'), comEl = document.getElementById('fbkComment'), cnt = document.getElementById('fbkCnt');
    if(nameEl) nameEl.addEventListener('input', () => { r.name = nameEl.value; });
    const anonEl = document.getElementById('fbkAnon');
    if(anonEl) anonEl.addEventListener('change', () => { r.anon = anonEl.checked; });
    if(comEl) comEl.addEventListener('input', () => { r.comment = comEl.value; if(cnt) cnt.textContent = comEl.value.length; });
    const form = document.getElementById('fbkForm');
    if(form) form.addEventListener('submit', e => { e.preventDefault(); fbSubmit(); });
  }
}

/* ============================ رسم البطاقات (Canvas) ============================ */
let fbLogoPromise = null;
function fbLogoImg(){
  if(!fbLogoPromise) fbLogoPromise = new Promise(res => {
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => res(img); img.onerror = () => res(null);
    img.src = MEDORA_LOGO_SM;
  });
  return fbLogoPromise;
}
function fbRoundRect(ctx, x, y, w, h, r){
  ctx.beginPath(); ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function fbStarPath(ctx, cx, cy, R){
  ctx.beginPath();
  for(let i = 0; i < 10; i++){
    const rad = i % 2 === 0 ? R : R * 0.48, ang = -Math.PI / 2 + i * Math.PI / 5;
    const x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
    if(i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
}
function fbWrap(ctx, text, maxW){
  const out = [];
  String(text).split(/\n/).forEach(par => {
    const words = par.split(/\s+/).filter(Boolean); let line = '';
    if(!words.length){ out.push(''); return; }
    words.forEach(w => {
      const t = line ? line + ' ' + w : w;
      if(ctx.measureText(t).width > maxW && line){ out.push(line); line = w; } else line = t;
    });
    out.push(line);
  });
  return out;
}
function fbFit(ctx, text, maxW){
  text = String(text);
  if(ctx.measureText(text).width <= maxW) return text;
  while(text.length > 1 && ctx.measureText(text + '…').width > maxW) text = text.slice(0, -1);
  return text.trim() + '…';
}

async function fbDrawCard(canvas, e, courseTitle, themeId, mode, scale){
  const T = FB_THEMES[themeId] || FB_THEMES.medora;
  const W = 1080, H = mode === 'story' ? 1920 : 1080;
  canvas.width = Math.round(W * scale); canvas.height = Math.round(H * scale);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const fam = getComputedStyle(document.body).fontFamily || 'sans-serif';
  try{ if(document.fonts && document.fonts.load){ await Promise.all([document.fonts.load('800 48px ' + fam, 'ابتث'), document.fonts.load('700 48px ' + fam, 'ابتث')]); } }catch(_){}
  const logo = await fbLogoImg();

  /* خلفية سادة متدرّجة بألوان المنصة */
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, T.a); bg.addColorStop(1, T.b);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  /* الرأس: الشعار + اسم المنصة + المادة */
  const padX = 90, top = mode === 'story' ? 250 : 80, ls = 84, lx = W - padX - ls;
  ctx.save(); ctx.beginPath(); ctx.arc(lx + ls / 2, top + ls / 2, ls / 2, 0, Math.PI * 2); ctx.clip();
  if(logo){ ctx.drawImage(logo, lx, top, ls, ls); }
  else { ctx.fillStyle = T.accent; ctx.fillRect(lx, top, ls, ls); ctx.fillStyle = '#fff'; ctx.font = `800 44px ${fam}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('M', lx + ls / 2, top + ls / 2 + 2); }
  ctx.restore();
  ctx.direction = 'ltr'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = T.ink; ctx.font = `800 40px ${fam}`;
  ctx.fillText('MEDORA', lx - 20, top + ls / 2 + 2);
  ctx.direction = 'rtl';
  if(courseTitle){
    ctx.font = `700 30px ${fam}`;
    const ct = fbFit(ctx, courseTitle, 380), pw = Math.min(ctx.measureText(ct).width + 56, 436), ph = 64;
    fbRoundRect(ctx, padX, top + (ls - ph) / 2, pw, ph, 32); ctx.fillStyle = T.pill; ctx.fill();
    ctx.fillStyle = T.pillText; ctx.textAlign = 'center'; ctx.fillText(ct, padX + pw / 2, top + ls / 2 + 2);
  }

  /* قياسات الدفتر */
  const bottomReserve = mode === 'story' ? 330 : 90;
  const areaTop = top + ls + 50, areaBot = H - bottomReserve, maxPH = areaBot - areaTop;
  const px0 = padX, px1 = W - padX, bindW = 76, marginX = px1 - bindW - 50;
  const textR = marginX - 26, textL = px0 + 46, maxW = textR - textL;
  const padTop = 24, padBot = 30;
  const comment = (e.comment || '').trim(), hasComment = !!comment;
  let lines = [], fs = 44, lh = 70;
  const availRows = () => Math.floor((maxPH - padTop - padBot) / lh) - 1; /* ناقص سطر الرأس (الاسم + النجوم) */
  if(hasComment){
    for(fs = 46; fs >= 26; fs -= 2){ ctx.font = `600 ${fs}px ${fam}`; lh = Math.max(56, Math.round(fs * 1.62)); lines = fbWrap(ctx, comment, maxW); if(lines.length <= availRows()) break; }
    const maxLines = Math.max(1, availRows());
    if(lines.length > maxLines){ lines = lines.slice(0, maxLines); lines[maxLines - 1] = fbFit(ctx, lines[maxLines - 1] + ' …', maxW); }
  } else { fs = 60; lh = 92; lines = [FB_LABELS[e.rating] || '']; }
  const minPH = mode === 'story' ? 620 : 420;
  const pH = Math.min(maxPH, Math.max(minPH, padTop + (lines.length + 3) * lh + padBot));
  const pTop = areaTop + (maxPH - pH) / 2, pBot = pTop + pH;

  ctx.save();
  const pcx = W / 2, pcy = (pTop + pBot) / 2;
  ctx.translate(pcx, pcy); ctx.rotate(-0.012); ctx.translate(-pcx, -pcy);
  /* ظل + ورقة */
  ctx.save(); ctx.shadowColor = 'rgba(15,76,92,.28)'; ctx.shadowBlur = 46; ctx.shadowOffsetY = 16;
  fbRoundRect(ctx, px0, pTop, px1 - px0, pH, 26); ctx.fillStyle = T.paper; ctx.fill(); ctx.restore();
  ctx.save(); fbRoundRect(ctx, px0, pTop, px1 - px0, pH, 26); ctx.clip();
  /* شريط التجليد + الثقوب */
  ctx.fillStyle = T.bind; ctx.fillRect(px1 - bindW, pTop, bindW, pH);
  ctx.strokeStyle = T.bindEdge; ctx.lineWidth = 3; ctx.setLineDash([12, 10]);
  ctx.beginPath(); ctx.moveTo(px1 - bindW, pTop); ctx.lineTo(px1 - bindW, pBot); ctx.stroke(); ctx.setLineDash([]);
  for(let hy = pTop + 56; hy < pBot - 20; hy += 96){
    ctx.beginPath(); ctx.arc(px1 - bindW / 2, hy, 15, 0, Math.PI * 2); ctx.fillStyle = T.hole; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = T.holeEdge; ctx.stroke();
  }
  /* السطور + خط الهامش */
  const lineTop = pTop + padTop;
  ctx.strokeStyle = T.rule; ctx.lineWidth = 2.5;
  for(let ly = lineTop + lh; ly < pBot - 10; ly += lh){ ctx.beginPath(); ctx.moveTo(px0, ly); ctx.lineTo(px1 - bindW, ly); ctx.stroke(); }
  ctx.strokeStyle = T.margin; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(marginX, pTop); ctx.lineTo(marginX, pBot); ctx.stroke();

  /* سطر الرأس: الاسم يمين، النجوم الصغيرة يسار */
  const headBase = lineTop + lh - Math.round(lh * 0.27);
  ctx.direction = 'rtl'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'right';
  ctx.font = `800 40px ${fam}`; ctx.fillStyle = T.accent;
  ctx.fillText(fbFit(ctx, e.anonymous ? 'طالب من المنصة' : (e.name || ''), maxW - 330), textR, headBase);
  const sR = 21, sGap = 50;
  for(let i = 1; i <= 5; i++){
    const cx = textL + sR + (5 - i) * sGap, cy = headBase - 15, on = i <= e.rating;
    ctx.save();
    fbStarPath(ctx, cx, cy, sR); ctx.fillStyle = on ? T.star : T.starOff; ctx.fill();
    ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = on ? T.starEdge : T.starOff; ctx.stroke();
    ctx.restore();
  }

  /* نص الرأي تحت الاسم */
  ctx.textAlign = 'right';
  ctx.fillStyle = hasComment ? T.text : T.accent;
  ctx.font = `${hasComment ? 600 : 800} ${fs}px ${fam}`;
  lines.forEach((ln, i) => ctx.fillText(ln, textR, lineTop + (i + 2) * lh - Math.round(lh * 0.27)));
  ctx.restore();
  ctx.restore();
  return canvas;
}

function fbCanvasBlob(canvas){ return new Promise(res => canvas.toBlob(res, 'image/png')); }
async function fbExportBlob(e, courseTitle){
  const cv = document.createElement('canvas');
  await fbDrawCard(cv, e, courseTitle, fbAdmin.theme, fbAdmin.mode, 1);
  return fbCanvasBlob(cv);
}
function fbFileName(e, i){
  const base = String(e.anonymous ? 'student' : (e.name || 'student')).replace(/[\\/:*?"<>|\s]+/g, '-').slice(0, 30);
  return `feedback-${i != null ? (i + 1) + '-' : ''}${base}-${fbAdmin.mode}.png`;
}
function fbSaveBlob(blob, name){
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; a.setAttribute('data-external', '');
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
async function ensureJsZipLib(){
  await loadScriptOnce('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js', () => !!window.JSZip);
}

/* ============================ جهة المشرف ============================ */
async function fbLoadAdmin(force){
  if(fbAdmin.loading || (fbAdmin.loaded && !force)) return;
  fbAdmin.loading = true; fbAdmin.error = '';
  try{
    const { data, error } = await supabaseClient.from('feedback_forms').select('*').order('created_at', { ascending:false });
    if(error) throw error;
    fbAdmin.forms = (data || []).map(fbMapForm);
    const st = await supabaseClient.from('feedback_entries').select('form_id,rating').range(0, 9999);
    const stats = {};
    (st.data || []).forEach(x => { const s = stats[x.form_id] || (stats[x.form_id] = { n:0, sum:0 }); s.n++; s.sum += Number(x.rating) || 0; });
    fbAdmin.stats = stats;
  }catch(e){ console.error('fbLoadAdmin failed', e); fbAdmin.error = fbErrMsg(e); }
  fbAdmin.loading = false; fbAdmin.loaded = true;
  if(currentRoute() === 'admin-feedback') render();
}
async function fbLoadEntries(formId){
  fbAdmin.formId = formId; fbAdmin.entries = []; fbAdmin.entriesLoading = true; fbAdmin.entriesError = ''; render();
  try{
    const { data, error } = await supabaseClient.from('feedback_entries').select('*').eq('form_id', formId).order('created_at', { ascending:false }).range(0, 999);
    if(error) throw error;
    fbAdmin.entries = (data || []).map(fbMapEntry);
  }catch(e){ console.error('fbLoadEntries failed', e); fbAdmin.entriesError = fbErrMsg(e); }
  fbAdmin.entriesLoading = false;
  if(currentRoute() === 'admin-feedback') render();
}

function fbAdminCardHtml(f){
  const s = fbAdmin.stats[f.id] || { n:0, sum:0 };
  const avg = s.n ? (s.sum / s.n).toFixed(1) : '—';
  const link = fbLink(f.id), waText = encodeURIComponent(`${f.title}\nشاركنا رأيك بالشرح 👇\n${link}`);
  return `
  <div class="card-panel" style="margin-bottom:16px; padding:20px 22px;">
    <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; align-items:flex-start;">
      <div>
        <h3 style="margin:0 0 6px; font-size:18px;" class="i18n-skip">💬 ${escapeHtml(f.title)}</h3>
        <div style="font-size:13px; color:var(--muted);" class="i18n-skip">${s.n} رأي • ⭐ ${avg} • ${examFmtDate(f.createdAt)}</div>
      </div>
      <span class="lecture-tier-tag ${f.active ? '' : 'locked'}">${f.active ? '🟢 يستقبل آراء' : '🔴 متوقف'}</span>
    </div>
    <div class="exam-link-row">
      <input type="text" readonly value="${hubAttr(link)}" onclick="this.select()">
      <button class="btn small teal" data-fb-copy="${hubAttr(f.id)}">📋 نسخ الرابط</button>
      <a class="btn small" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">${ICONS.whatsapp} واتساب</a>
    </div>
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      <button class="btn small teal solid" data-fb-entries="${hubAttr(f.id)}">🗂 عرض الآراء (${s.n})</button>
      <button class="btn small" data-fb-open="${hubAttr(f.id)}">👁 معاينة</button>
      <button class="btn small edit" data-fb-edit="${hubAttr(f.id)}">${ICONS.edit} تعديل</button>
      <button class="btn small" data-fb-toggle="${hubAttr(f.id)}">${f.active ? '⏸ إيقاف' : '▶️ تفعيل'}</button>
      <button class="btn small danger" data-fb-del="${hubAttr(f.id)}">${ICONS.trash} حذف</button>
    </div>
  </div>`;
}

function fbFilteredEntries(){
  const f = fbAdmin.filter;
  return fbAdmin.entries.filter(e => f === 'comment' ? !!e.comment.trim() : f === 'featured' ? e.featured : true);
}

function pageAdminFeedback(){
  if(!isAdminSession()){
    return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>غير مصرّح</h3><p>هذه الصفحة مخصّصة للمشرف فقط. <a href="/admin-login" style="color:var(--teal); font-weight:800;">تسجيل دخول المشرف</a></p></div></div></section>`;
  }
  if(fbAdmin.error) return `<section class="section"><div class="container"><div class="empty-state"><h3>تعذّر التحميل</h3><p>${escapeHtml(fbAdmin.error)}</p><button class="btn small" id="fbRefreshBtn">🔄 إعادة المحاولة</button></div></div></section>`;
  if(!fbAdmin.loaded) return `<section class="section"><div class="container" style="text-align:center;"><span class="loading-dot"></span> جارِ التحميل...</div></section>`;

  /* --- عرض آراء مادة معيّنة --- */
  const form = fbAdmin.formId ? fbAdmin.forms.find(f => f.id === fbAdmin.formId) : null;
  if(form){
    const all = fbAdmin.entries, shown = fbFilteredEntries();
    const n = all.length, avg = n ? all.reduce((a, e) => a + e.rating, 0) / n : 0;
    const dist = [5, 4, 3, 2, 1].map(k => ({ k, c: all.filter(e => e.rating === k).length }));
    const canShare = typeof navigator !== 'undefined' && !!navigator.share;
    return `
    <section class="section"><div class="container">
      <div class="toolbar">
        <h2 class="i18n-skip">💬 ${escapeHtml(form.title)}</h2>
        <div class="toolbar-actions"><button class="btn small" id="fbBackBtn">→ كل الروابط</button><button class="btn small" id="fbReloadBtn">🔄 تحديث</button></div>
      </div>
      ${fbAdmin.entriesLoading ? `<div style="text-align:center; padding:30px;"><span class="loading-dot"></span> جارِ تحميل الآراء...</div>` :
        fbAdmin.entriesError ? `<div class="empty-state"><p>${escapeHtml(fbAdmin.entriesError)}</p></div>` :
        !n ? `<div class="empty-state" style="padding:26px;"><p>ما وصل أي رأي لهذا الرابط بعد. انسخ الرابط وأرسله للطلاب 👆</p></div>` : `
      <div class="card-panel" style="padding:18px 20px; margin-bottom:16px;">
        <div class="fba-stats">
          <div class="fba-avg"><b>${avg.toFixed(1)}</b><div class="st">${'★'.repeat(Math.round(avg))}${'☆'.repeat(5 - Math.round(avg))}</div><div class="hint">${n} رأي</div></div>
          <div class="fba-dist">${dist.map(d => `<div><span>${d.k}★</span><span class="bar"><i style="width:${n ? Math.round(d.c / n * 100) : 0}%"></i></span><span>${d.c}</span></div>`).join('')}</div>
        </div>
        <div class="fba-controls">
          <span style="font-weight:800; font-size:13px;">لون البطاقة:</span>
          ${Object.keys(FB_THEMES).map(k => `<button type="button" class="fba-sw${fbAdmin.theme === k ? ' on' : ''}" data-fb-theme="${k}" title="${FB_THEMES[k].label}" style="background:${fbThemeSwatch(k)}"></button>`).join('')}
          <span class="fba-seg"><button type="button" data-fb-mode="square" class="${fbAdmin.mode === 'square' ? 'on' : ''}">⬛ مربع (منشور)</button><button type="button" data-fb-mode="story" class="${fbAdmin.mode === 'story' ? 'on' : ''}">📱 ستوري 9:16</button></span>
          <select id="fbFilter" class="bank-select" style="width:auto;">
            <option value="all" ${fbAdmin.filter === 'all' ? 'selected' : ''}>كل الآراء (${n})</option>
            <option value="comment" ${fbAdmin.filter === 'comment' ? 'selected' : ''}>اللي معها تعليق (${all.filter(e => e.comment.trim()).length})</option>
            <option value="featured" ${fbAdmin.filter === 'featured' ? 'selected' : ''}>المنشورة على المنصة (${all.filter(e => e.featured).length})</option>
          </select>
          <button class="btn small teal solid" id="fbZipBtn" ${fbAdmin.busy ? 'disabled' : ''}>${fbAdmin.busy || '📦 تحميل الكل (ZIP)'}</button>
        </div>
        <p class="hint" style="margin:0;">«🌟 نشر» يضيف الرأي لجدار آراء الطلاب بالمنصة (<a href="/feedback-wall" style="color:var(--teal); font-weight:800;">/feedback-wall</a>) ليشوفه كل الطلاب.</p>
      </div>
      <div class="fba-grid">
        ${shown.map(e => `
        <div class="fba-item">
          <canvas data-fb-prev="${hubAttr(e.id)}" aria-label="بطاقة رأي ${hubAttr(e.anonymous ? 'طالب' : e.name)}"></canvas>
          <div class="fba-meta i18n-skip">${escapeHtml(e.name)}${e.anonymous ? ' <span class="fba-anon">مخفي عن الطلاب</span>' : ''} • ${examFmtDate(e.createdAt)}</div>
          <div class="fba-acts">
            <button class="btn small teal solid" data-fb-dl="${hubAttr(e.id)}">⬇️ تحميل</button>
            ${canShare ? `<button class="btn small" data-fb-share="${hubAttr(e.id)}">↗️ مشاركة</button>` : ''}
            <button class="btn small ${e.featured ? 'teal solid' : ''}" data-fb-feat="${hubAttr(e.id)}">${e.featured ? '🌟 منشور' : '🌟 نشر'}</button>
            <button class="btn small danger" data-fb-delentry="${hubAttr(e.id)}">${ICONS.trash}</button>
          </div>
        </div>`).join('') || `<div class="empty-state" style="grid-column:1/-1; padding:20px;"><p>ما في آراء بهذا الفلتر.</p></div>`}
      </div>`}
    </div></section>`;
  }

  /* --- قائمة الروابط --- */
  return `
  <section class="section"><div class="container">
    <div class="toolbar">
      <h2>💬 الفيدباك</h2>
      <div class="toolbar-actions"><a class="btn small" href="/feedback-wall">🌟 جدار آراء الطلاب</a><button class="btn teal solid" id="fbCreateBtn">${ICONS.plus} رابط فيدباك جديد</button></div>
    </div>
    <p class="hint" style="margin:-10px 0 20px;">أنشئ رابطًا لكل مادة أو محاضرة وأرسله للطلاب. الطالب بيفتح الرابط بدون تسجيل دخول، بيكتب اسمه، بيقيّم بالنجوم وبيكتب رأيه، وبيوصلك على شكل بطاقات جاهزة للتحميل كصور (منشور أو ستوري) أو للنشر على المنصة.</p>
    ${fbAdmin.forms.length ? fbAdmin.forms.map(fbAdminCardHtml).join('') : `<div class="empty-state" style="padding:26px;"><p>ما في روابط فيدباك بعد. اضغط «رابط فيدباك جديد».</p></div>`}
  </div></section>`;
}

function fbFormModal(f){
  openModal(`
    <h3>${f.id ? '✏️ تعديل رابط الفيدباك' : '💬 رابط فيدباك جديد'}</h3>
    <form id="fbFormEl">
      <div class="field"><label>اسم المادة / المحاضرة (يظهر للطالب وعلى البطاقة)</label><input type="text" name="title" required maxlength="120" value="${hubAttr(f.title)}" placeholder="مثال: Medical Surgical — محاضرة الدورة الدموية"></div>
      <div class="field"><label>رسالة قصيرة للطالب (اختياري)</label><textarea name="description" rows="2" maxlength="300" placeholder="مثال: رأيك يهمني عشان أطوّر الشرح 💙">${escapeHtml(f.description || '')}</textarea></div>
      <label style="display:flex; gap:8px; align-items:center; margin:8px 0;"><input type="checkbox" name="active" ${f.active ? 'checked' : ''}> يستقبل آراء</label>
      <div id="fbFormMsg" style="color:var(--red,#d33); font-weight:700; font-size:13px;"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="fbCancel">إلغاء</button><button type="submit" class="btn teal solid small" id="fbSaveBtn">💾 حفظ</button></div>
    </form>`);
  document.getElementById('fbCancel').addEventListener('click', closeModal);
  document.getElementById('fbFormEl').addEventListener('submit', async ev => {
    ev.preventDefault();
    const fd = ev.target.elements, title = fd['title'].value.trim();
    if(!title) return;
    const btn = document.getElementById('fbSaveBtn'); btn.disabled = true;
    const row = { title, description: fd['description'].value.trim(), active: fd['active'].checked };
    let error = null;
    if(f.id){ ({ error } = await supabaseClient.from('feedback_forms').update(row).eq('id', f.id)); }
    else { ({ error } = await supabaseClient.from('feedback_forms').insert(Object.assign({ id: fbNewId(), created_at: Date.now() }, row))); }
    if(error){ document.getElementById('fbFormMsg').textContent = fbErrMsg(error); btn.disabled = false; return; }
    closeModal(); fbAdmin.loaded = false; fbLoadAdmin(true);
  });
}

async function fbPaintPreviews(){
  const form = fbAdmin.forms.find(f => f.id === fbAdmin.formId); if(!form) return;
  for(const cv of Array.from(document.querySelectorAll('canvas[data-fb-prev]'))){
    const e = fbAdmin.entries.find(x => x.id === cv.dataset.fbPrev);
    if(e && cv.isConnected){ try{ await fbDrawCard(cv, e, form.title, fbAdmin.theme, fbAdmin.mode, 0.36); }catch(err){ console.error(err); } }
  }
}

function bindFeedbackAdminEvents(){
  fbLoadAdmin();
  const on = (id, fn) => { const el = document.getElementById(id); if(el) el.addEventListener('click', fn); };
  const findForm = id => fbAdmin.forms.find(x => x.id === id);
  const findEntry = id => fbAdmin.entries.find(x => x.id === id);
  on('fbCreateBtn', () => fbFormModal({ id:null, title:'', description:'', active:true }));
  on('fbRefreshBtn', () => { fbAdmin.error = ''; fbAdmin.loaded = false; fbLoadAdmin(true); });
  on('fbBackBtn', () => { fbAdmin.formId = null; fbAdmin.entries = []; fbAdmin.loaded = false; fbLoadAdmin(true); render(); });
  on('fbReloadBtn', () => fbLoadEntries(fbAdmin.formId));

  document.querySelectorAll('[data-fb-copy]').forEach(b => b.addEventListener('click', () => {
    const link = fbLink(b.dataset.fbCopy);
    const done = () => { const o = b.innerHTML; b.innerHTML = '✅ تم النسخ'; setTimeout(() => { b.innerHTML = o; }, 1600); };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done).catch(() => prompt('انسخ الرابط:', link));
    else prompt('انسخ الرابط:', link);
  }));
  document.querySelectorAll('[data-fb-open]').forEach(b => b.addEventListener('click', () => { window.open(fbLink(b.dataset.fbOpen), '_blank', 'noopener'); }));
  document.querySelectorAll('[data-fb-entries]').forEach(b => b.addEventListener('click', () => fbLoadEntries(b.dataset.fbEntries)));
  document.querySelectorAll('[data-fb-edit]').forEach(b => b.addEventListener('click', () => { const f = findForm(b.dataset.fbEdit); if(f) fbFormModal(f); }));
  document.querySelectorAll('[data-fb-toggle]').forEach(b => b.addEventListener('click', async () => {
    const f = findForm(b.dataset.fbToggle); if(!f) return;
    b.disabled = true;
    const { error } = await supabaseClient.from('feedback_forms').update({ active: !f.active }).eq('id', f.id);
    if(error){ alert(fbErrMsg(error)); b.disabled = false; return; }
    f.active = !f.active; render();
  }));
  document.querySelectorAll('[data-fb-del]').forEach(b => b.addEventListener('click', () => {
    const f = findForm(b.dataset.fbDel); if(!f) return;
    confirmDelete('سيتم حذف الرابط وكل الآراء الواصلة عليه نهائيًا. هل أنت متأكد؟', async () => {
      const { error } = await supabaseClient.from('feedback_forms').delete().eq('id', f.id);
      if(error){ alert(fbErrMsg(error)); return; }
      fbAdmin.forms = fbAdmin.forms.filter(x => x.id !== f.id); delete fbAdmin.stats[f.id]; render();
    });
  }));

  /* --- عرض الآراء --- */
  document.querySelectorAll('[data-fb-theme]').forEach(b => b.addEventListener('click', () => {
    fbAdmin.theme = b.dataset.fbTheme;
    document.querySelectorAll('[data-fb-theme]').forEach(x => x.classList.toggle('on', x === b));
    fbPaintPreviews();
  }));
  document.querySelectorAll('[data-fb-mode]').forEach(b => b.addEventListener('click', () => { fbAdmin.mode = b.dataset.fbMode; render(); }));
  const flt = document.getElementById('fbFilter'); if(flt) flt.addEventListener('change', () => { fbAdmin.filter = flt.value; render(); });
  if(document.querySelector('canvas[data-fb-prev]')) fbPaintPreviews();

  const formOf = () => fbAdmin.forms.find(f => f.id === fbAdmin.formId);
  document.querySelectorAll('[data-fb-dl]').forEach(b => b.addEventListener('click', async () => {
    const e = findEntry(b.dataset.fbDl), f = formOf(); if(!e || !f) return;
    const o = b.innerHTML; b.disabled = true; b.textContent = '...';
    try{ fbSaveBlob(await fbExportBlob(e, f.title), fbFileName(e)); }catch(err){ console.error(err); alert('تعذّر إنشاء الصورة.'); }
    b.disabled = false; b.innerHTML = o;
  }));
  document.querySelectorAll('[data-fb-share]').forEach(b => b.addEventListener('click', async () => {
    const e = findEntry(b.dataset.fbShare), f = formOf(); if(!e || !f) return;
    try{
      const blob = await fbExportBlob(e, f.title), file = new File([blob], fbFileName(e), { type:'image/png' });
      if(navigator.canShare && navigator.canShare({ files:[file] })) await navigator.share({ files:[file] });
      else fbSaveBlob(blob, fbFileName(e));
    }catch(err){ if(err && err.name !== 'AbortError'){ console.error(err); alert('تعذّرت المشاركة.'); } }
  }));
  document.querySelectorAll('[data-fb-feat]').forEach(b => b.addEventListener('click', async () => {
    const e = findEntry(b.dataset.fbFeat); if(!e) return;
    b.disabled = true;
    const { error } = await supabaseClient.from('feedback_entries').update({ featured: !e.featured }).eq('id', e.id);
    if(error){ alert(fbErrMsg(error)); b.disabled = false; return; }
    e.featured = !e.featured; fbWall.loaded = false; render();
  }));
  document.querySelectorAll('[data-fb-delentry]').forEach(b => b.addEventListener('click', () => {
    const e = findEntry(b.dataset.fbDelentry); if(!e) return;
    confirmDelete('حذف هذا الرأي نهائيًا؟', async () => {
      const { error } = await supabaseClient.from('feedback_entries').delete().eq('id', e.id);
      if(error){ alert(fbErrMsg(error)); return; }
      fbAdmin.entries = fbAdmin.entries.filter(x => x.id !== e.id);
      const s = fbAdmin.stats[e.formId]; if(s){ s.n = Math.max(0, s.n - 1); s.sum -= e.rating; }
      fbWall.loaded = false; render();
    });
  }));
  on('fbZipBtn', async () => {
    const f = formOf(), list = fbFilteredEntries(); if(!f || !list.length || fbAdmin.busy) return;
    const btn = document.getElementById('fbZipBtn');
    const setBusy = t => { fbAdmin.busy = t; if(btn){ btn.disabled = !!t; btn.textContent = t || '📦 تحميل الكل (ZIP)'; } };
    try{
      setBusy('جارِ التحضير...');
      await ensureJsZipLib();
      const zip = new JSZip();
      for(let i = 0; i < list.length; i++){
        setBusy(`${i + 1} / ${list.length}`);
        zip.file(fbFileName(list[i], i), await fbExportBlob(list[i], f.title));
      }
      setBusy('جارِ الضغط...');
      fbSaveBlob(await zip.generateAsync({ type:'blob' }), `feedback-${String(f.title).replace(/[\\/:*?"<>|\s]+/g, '-').slice(0, 30)}-${fbAdmin.mode}.zip`);
    }catch(err){ console.error(err); alert('تعذّر إنشاء ملف ZIP، تحقق من اتصال الإنترنت وحاول مرة أخرى.'); }
    setBusy('');
  });
}

/* ============================ جدار آراء الطلاب (عام) ============================ */
async function fbLoadWall(){
  if(fbWall.loading || fbWall.loaded) return;
  fbWall.loading = true; fbWall.error = '';
  try{
    const { data, error } = await supabaseClient.from('feedback_entries').select('*').eq('featured', true).order('created_at', { ascending:false }).limit(60);
    if(error) throw error;
    fbWall.items = (data || []).map(fbMapEntry);
  }catch(e){ console.error('fbLoadWall failed', e); fbWall.error = fbErrMsg(e); }
  fbWall.loading = false; fbWall.loaded = true;
  if(currentRoute() === 'feedback-wall') render();
}
function pageFeedbackWall(){
  const head = `<div class="toolbar"><h2>🌟 آراء الطلاب</h2></div><p class="hint" style="margin:-10px 0 20px;">تقييمات حقيقية من طلاب المنصة عن الشرح والمواد.</p>`;
  if(fbWall.error) return `<section class="section"><div class="container">${head}<div class="empty-state"><p>${escapeHtml(fbWall.error)}</p></div></div></section>`;
  if(!fbWall.loaded) return `<section class="section"><div class="container" style="text-align:center;"><span class="loading-dot"></span> جارِ التحميل...</div></section>`;
  return `<section class="section"><div class="container">${head}
    ${fbWall.items.length ? `<div class="fbw-grid">${fbWall.items.map(e => `
      <div class="fbw-card">
        <div class="hd i18n-skip"><span class="nm">${e.anonymous ? 'طالب من المنصة' : escapeHtml(e.name)}</span><span class="st">${'★'.repeat(e.rating)}<s>${'★'.repeat(5 - e.rating)}</s></span></div>
        <div class="q i18n-skip${e.comment.trim() ? '' : ' lbl'}">${e.comment.trim() ? escapeHtml(e.comment) : escapeHtml(FB_LABELS[e.rating])}</div>
        ${e.formTitle ? `<div class="for i18n-skip">${escapeHtml(e.formTitle)}</div>` : ''}
      </div>`).join('')}</div>` : `<div class="empty-state" style="padding:26px;"><p>لا توجد آراء منشورة بعد.</p></div>`}
  </div></section>`;
}


/* =========================================================================
   مجلدات المواد (Study Hubs)
   - المشرف: صفحة /admin-hubs لإنشاء مجلد يجمع ملفات High Yield + اختبارات لنفس المادة،
     ويرتّبها ويسمّي المحاضرات، ثم ينسخ رابطًا واحدًا /folder/<id> ويرسله للطلاب.
   - الطالب: يفتح الرابط، يسجّل دخوله، يختار (ملخصات / أسئلة) ثم المحاضرة، ويُحوَّل
     لنفس صفحات /hy/<id> و /exam/<id> الحالية — فكل التتبّع والنتائج والإحصائيات تبقى كما هي.
   - الجدول والدالة المطلوبة: study_hubs و hub_get (راجع hubs.sql).
   ========================================================================= */
const HUB_BACK_KEY = 'medora_hub_back';
let hubAdmin = { loaded:false, loading:false, error:'', items:[], hys:[], exams:[] };
let hubRun = null;

/* أنواع المجلدات الخاصة (واجهة مكثفات + اختيار الدفعة). 'standard' = المجلد العادي القديم */
const HUB_THEMES = {
  nursing:   { label:'🩺 التمريض',     badge:'جديد · لطلاب التمريض',     cls:'hx-nursing' },
  dentistry: { label:'🦷 طب الأسنان', badge:'جديد · لطلاب طب الأسنان', cls:'hx-dentistry' },
};
/* يقبل t.me/xxx أو @xxx أو رابط كامل من تيليجرام فقط، وغير هيك بيرجّع فاضي */
/* شعار تيليجرام الرسمي (SVG) بدل الإيموجي */
function hubTgIcon(size, color){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" aria-hidden="true" style="flex:none;vertical-align:middle;"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`;
}
function hubTgButton(u){
  u = hubTgUrl(u);
  return u ? `<a class="hx-tg" href="${hubAttr(u)}" target="_blank" rel="noopener noreferrer">${hubTgIcon(22, '#fff')} انضم لقروب التيليجرام</a>` : '';
}
function hubTgUrl(v){
  v = String(v || '').trim(); if(!v) return '';
  if(/^@?[A-Za-z0-9_]{4,}$/.test(v)) return 'https://t.me/' + v.replace(/^@/, '');
  if(/^(t\.me|telegram\.me|telegram\.dog)\//i.test(v)) v = 'https://' + v;
  return /^https:\/\/(t\.me|telegram\.me|telegram\.dog)\/[^\s]+$/i.test(v) ? v : '';
}
function hubLink(id){ return location.origin + '/folder/' + id; }
function hubIdFromRoute(route){ return route && route.startsWith('folder/') ? decodeURIComponent(route.slice(7).split('/')[0]) : null; }
function hubAttr(s){ return escapeHtml(String(s == null ? '' : s)).replace(/"/g, '&quot;'); }
function hubErrMsg(e){
  const m = String((e && (e.message || e.details)) || '');
  if(e && (e.code === '42P01' || e.code === 'PGRST205' || e.code === 'PGRST202' || e.code === '42883')) return 'نظام المجلدات غير مفعّل بعد — شغّل ملف hubs.sql من Supabase أولًا.';
  if(/NOT_AUTHENTICATED/.test(m)) return 'سجّل الدخول أولًا للمتابعة.';
  return (typeof isNetworkOrServerError === 'function' && isNetworkOrServerError(e)) ? SERVER_BUSY_MSG : 'حدث خطأ غير متوقع، حاول مرة أخرى.';
}
function hubMapRow(r){
  const items = (Array.isArray(r.items) ? r.items : [])
    .filter(i => i && (i.type === 'hy' || i.type === 'exam') && i.id)
    .map(i => ({ type:i.type, id:String(i.id), lecture:String(i.lecture || '') }));
  const cfg = (r.config && typeof r.config === 'object') ? r.config : {};
  const kind = HUB_THEMES[r.kind] ? r.kind : 'standard';
  const batches = (Array.isArray(cfg.batches) ? cfg.batches : []).filter(b => b && b.id && b.name).map(b => ({ id:String(b.id), name:String(b.name), telegram:hubTgUrl(b.telegram),
    folders:(Array.isArray(b.folders) ? b.folders : []).filter(f => f && f.id && f.name).map(f => ({ id:String(f.id), name:String(f.name), icon:String(f.icon || '') })) }));
  const tags = (Array.isArray(cfg.tags) ? cfg.tags : []).map(t => String(t).trim()).filter(Boolean);
  const rawItems = Array.isArray(r.items) ? r.items : [];
  items.forEach(it => { const src = rawItems.find(x => x && x.type === it.type && String(x.id) === it.id); it.batch = src && src.batch ? String(src.batch) : ''; it.folder = src && src.folder ? String(src.folder) : ''; });
  return { id:r.id, title:r.title, description:r.description || '', courseId:r.course_id || '', items,
    kind, batches, tags, telegram:hubTgUrl(cfg.telegram), brand:String(cfg.brand || '').trim().slice(0, 30), word:String(cfg.word || '').trim().slice(0, 30), active:r.active !== false, createdAt:Number(r.created_at) || 0 };
}

function injectHubStyles(){
  if(document.getElementById('hubStyles')) return;
  const style = document.createElement('style');
  style.id = 'hubStyles';
  style.textContent = `
    .hub-wrap{ max-width: 980px; margin: 0 auto; padding: 0 14px; }
    .hub-hero{ position:relative; overflow:hidden; border-radius:24px; padding:28px 26px; margin-bottom:20px; color:#fff;
      background: linear-gradient(135deg, var(--teal) 0%, #0b4f5e 100%); box-shadow:0 10px 30px rgba(11,79,94,.22); }
    .hub-hero::before{ content:''; position:absolute; width:260px; height:260px; border-radius:50%; background:rgba(255,255,255,.08); top:-90px; inset-inline-end:-60px; }
    .hub-hero::after{ content:''; position:absolute; width:150px; height:150px; border-radius:50%; background:rgba(255,255,255,.06); bottom:-60px; inset-inline-start:30px; }
    .hub-hero > *{ position:relative; z-index:1; }
    .hub-hero-ic{ width:54px; height:54px; border-radius:16px; background:rgba(255,255,255,.18); display:flex; align-items:center; justify-content:center; font-size:28px; margin-bottom:14px; }
    .hub-hero h1{ margin:0 0 8px; font-size:26px; line-height:1.4; font-weight:800; color:#fff; }
    .hub-hero p{ margin:0; font-size:14.5px; line-height:1.9; opacity:.92; white-space:pre-line; max-width:640px; }
    .hub-stats{ display:flex; gap:8px; flex-wrap:wrap; margin-top:16px; }
    .hub-stat{ font-size:12.5px; font-weight:800; padding:6px 13px; border-radius:99px; background:rgba(255,255,255,.17); backdrop-filter:blur(4px); }
    .hub-ask{ font-weight:800; font-size:15px; margin:0 0 10px; }
    .hub-choose{ display:flex; gap:6px; padding:5px; background:var(--card); border:1px solid var(--border); border-radius:16px; margin-bottom:16px; }
    .hub-choice{ flex:1; font-family:inherit; font-weight:800; font-size:13.5px; padding:11px 8px; border-radius:12px; border:0; background:transparent; color:var(--muted); cursor:pointer; transition:.15s; }
    .hub-choice b{ display:inline-block; margin-inline-start:5px; font-size:11.5px; padding:1px 8px; border-radius:99px; background:var(--bg); }
    .hub-choice.on{ background:var(--teal); color:#fff; box-shadow:0 4px 12px rgba(0,0,0,.12); }
    .hub-choice.on b{ background:rgba(255,255,255,.25); color:#fff; }
    .hub-search{ width:100%; box-sizing:border-box; padding:12px 16px; border-radius:14px; border:1.5px solid var(--border); background:var(--card); color:var(--ink); font-family:inherit; font-size:14px; margin-bottom:16px; }
    .hub-grid{ display:grid; grid-template-columns:repeat(auto-fill, minmax(290px, 1fr)); gap:14px; }
    .hub-lec{ background:var(--card); border:1px solid var(--border); border-radius:20px; padding:16px; transition:.15s; }
    .hub-lec:hover{ box-shadow:0 8px 24px rgba(0,0,0,.07); transform:translateY(-2px); }
    .hub-lec-head{ display:flex; align-items:center; gap:12px; margin-bottom:14px; }
    .hub-num{ flex:none; width:36px; height:36px; border-radius:12px; background:var(--teal-light); color:var(--teal); display:flex; align-items:center; justify-content:center; font-weight:800; font-size:15px; }
    .hub-lec-title{ font-weight:800; font-size:15px; line-height:1.5; }
    .hub-tiles{ display:flex; flex-direction:column; gap:8px; }
    .hub-tile{ display:flex; align-items:center; gap:12px; width:100%; box-sizing:border-box; font-family:inherit; text-align:start; cursor:pointer; padding:11px 12px; border-radius:14px; border:1.5px solid var(--border); background:var(--bg); color:var(--ink); transition:.15s; }
    .hub-tile:hover{ transform:translateX(-2px); }
    .hub-tile-ic{ flex:none; width:40px; height:40px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:19px; }
    .hub-tile-tx{ flex:1; min-width:0; }
    .hub-tile-tx strong{ display:block; font-size:13.5px; font-weight:800; }
    .hub-tile-tx small{ display:block; font-size:12px; color:var(--muted); margin-top:2px; font-weight:600; }
    .hub-tile-go{ flex:none; font-size:20px; color:var(--muted); line-height:1; }
    .hub-tile.hy{ border-color:color-mix(in srgb, #f59e0b 45%, var(--border)); background:color-mix(in srgb, #f59e0b 9%, var(--card)); }
    .hub-tile.hy .hub-tile-ic{ background:color-mix(in srgb, #f59e0b 22%, var(--card)); }
    .hub-tile.hy strong{ color:#d97706; }
    .hub-tile.exam{ border-color:color-mix(in srgb, var(--teal) 45%, var(--border)); background:color-mix(in srgb, var(--teal) 8%, var(--card)); }
    .hub-tile.exam .hub-tile-ic{ background:color-mix(in srgb, var(--teal) 20%, var(--card)); }
    .hub-tile.exam strong{ color:var(--teal); }
    .hub-back{ display:inline-block; margin:10px 16px 0; font-weight:800; font-size:13.5px; color:var(--teal); text-decoration:none; }
    .hub-pick-grid{ display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:14px; }
    .hub-pick{ max-height:210px; overflow:auto; border:1px solid var(--border); border-radius:12px; padding:6px; background:var(--bg); margin-top:6px; }
    .hub-pick-row{ display:flex; gap:8px; align-items:flex-start; padding:7px; border-radius:8px; cursor:pointer; font-size:13px; line-height:1.5; }
    .hub-pick-row:hover{ background:var(--card); }
    .hub-sel-row{ display:grid; grid-template-columns:auto 1fr; gap:6px 10px; align-items:center; padding:10px; border:1px solid var(--border); border-radius:12px; margin-bottom:8px; background:var(--card); }
    .hub-sel-row .t{ font-size:13px; font-weight:700; }
    .hub-sel-row input[type=text]{ grid-column:1 / -1; }
    .hub-sel-row .ctl{ grid-column:1 / -1; display:flex; gap:6px; }
    /* ===== واجهة مجلدات التمريض / طب الأسنان ===== */
    .hx{ --hx-bg:#eaf5f8; --hx-ink:#0f4c5c; --hx-ac:#1f7a8c; --hx-card:#fff; --hx-line:#d3e6eb; --hx-soft:#e6f3f7; --hx-txt:#17394a;
      background:var(--hx-bg); border-radius:28px; padding:26px 22px 28px; color:var(--hx-txt); font-family:'Alexandria','Readex Pro',inherit,sans-serif; }
    .hx-dentistry{ --hx-bg:#eaf0fb; --hx-ink:#17306b; --hx-ac:#2f5fc4; --hx-line:#d2dcf2; --hx-soft:#e4ecfb; --hx-txt:#1b2a4e; }
    body.dark .hx{ --hx-bg:#0f1f26; --hx-ink:#d9f1f6; --hx-ac:#35a9c0; --hx-card:#15262e; --hx-line:#24414c; --hx-soft:#183039; --hx-txt:#d5e6ec; }
    body.dark .hx-dentistry{ --hx-bg:#10172b; --hx-ink:#dbe5ff; --hx-ac:#6f98f0; --hx-card:#161f38; --hx-line:#27345c; --hx-soft:#1a2542; --hx-txt:#d3dcf5; }
    .hx-head{ display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:22px; }
    .hx-badge{ background:var(--hx-ac); color:#fff; font-weight:700; font-size:13px; padding:9px 18px; border-radius:99px; }
    .hx-logo{ font-family:Georgia,'Times New Roman',serif; font-weight:800; letter-spacing:.3em; color:var(--hx-ink); font-size:15px; direction:ltr; }
    .hx-title{ margin:0; font-size:clamp(34px,8vw,58px); line-height:1.12; font-weight:800; color:var(--hx-ink); }
    .hx-title span{ display:block; }
    .hx-title em{ display:block; font-style:normal; color:var(--hx-ac); font-size:.74em; }
    .hx-sub{ margin:14px 0 0; font-size:clamp(16px,3.6vw,22px); font-weight:300; }
    .hx-desc{ margin:8px 0 0; font-size:13.5px; line-height:1.9; opacity:.85; white-space:pre-line; }
    .hx-card{ background:var(--hx-card); border:1.5px solid var(--hx-line); border-radius:28px; padding:20px; margin-top:24px; }
    .hx-q{ margin:2px 0 4px; font-size:20px; font-weight:800; color:var(--hx-ink); }
    .hx-hint{ margin:0 0 16px; font-size:13px; opacity:.75; }
    .hx-batches{ display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:12px; }
    .hx-batch{ font-family:inherit; cursor:pointer; text-align:start; display:flex; align-items:center; gap:12px; padding:14px; border-radius:20px; border:1.5px solid var(--hx-line); background:var(--hx-soft); color:var(--hx-txt); transition:.15s; }
    .hx-batch:hover{ border-color:var(--hx-ac); transform:translateY(-2px); box-shadow:0 8px 22px rgba(0,0,0,.08); }
    .hx-batch-n{ flex:none; width:40px; height:40px; border-radius:14px; background:var(--hx-ac); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800; }
    .hx-batch b{ display:block; font-size:15px; font-weight:800; color:var(--hx-ink); }
    .hx-batch small{ display:block; font-size:12px; opacity:.7; margin-top:2px; }
    .hx-bar{ display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:16px; }
    .hx-tabs{ display:flex; gap:8px; flex-wrap:wrap; }
    .hx-tab{ font-family:inherit; font-weight:700; font-size:14px; padding:10px 18px; border-radius:16px; border:1.5px solid var(--hx-line); background:var(--hx-card); color:var(--hx-ink); cursor:pointer; }
    .hx-tab.on{ background:var(--hx-ac); border-color:var(--hx-ac); color:#fff; }
    .hx-tab i{ font-style:normal; opacity:.7; margin-inline-start:6px; font-size:12px; }
    .hx-pill{ font-family:inherit; font-weight:700; font-size:13.5px; padding:10px 16px; border-radius:99px; border:0; background:var(--hx-soft); color:var(--hx-ink); cursor:pointer; }
    .hx-pill small{ opacity:.65; margin-inline-start:6px; }
    .hx-chips{ display:flex; flex-wrap:wrap; gap:10px; margin-top:22px; }
    .hx-chip{ background:var(--hx-ac); color:#fff; font-weight:700; font-size:15px; padding:12px 22px; border-radius:99px; }
    .hx-tg{ display:inline-flex; align-items:center; gap:8px; margin-top:16px; padding:11px 20px; border-radius:99px; background:#229ed9; color:#fff !important; font-weight:700; font-size:14px; text-decoration:none; }
    .hx-tg:hover{ filter:brightness(1.07); }
    .hx-folders{ display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:14px; margin-bottom:6px; }
    .hx-folder{ --fc:#1f7a8c; position:relative; overflow:hidden; font-family:inherit; text-align:start; cursor:pointer; display:flex; flex-direction:column; gap:10px; min-height:150px; padding:18px 16px 16px; border-radius:24px; border:1.5px solid var(--hx-line); background:linear-gradient(160deg, color-mix(in srgb, var(--fc) 14%, var(--hx-card)), var(--hx-card) 65%); color:var(--hx-txt); transition:.18s; }
    .hx-folder::after{ content:''; position:absolute; width:110px; height:110px; border-radius:50%; background:var(--fc); opacity:.08; top:-38px; inset-inline-end:-30px; pointer-events:none; }
    .hx-folder:hover{ transform:translateY(-4px); border-color:var(--fc); box-shadow:0 14px 30px color-mix(in srgb, var(--fc) 25%, transparent); }
    .hx-folder-ic{ flex:none; width:54px; height:54px; border-radius:18px; background:var(--fc); display:flex; align-items:center; justify-content:center; font-size:27px; box-shadow:0 6px 14px color-mix(in srgb, var(--fc) 35%, transparent); }
    .hx-folder b{ font-size:16.5px; font-weight:800; color:var(--hx-ink); line-height:1.45; }
    .hx-folder-meta{ display:flex; gap:6px; flex-wrap:wrap; margin-top:auto; padding-inline-end:26px; }
    .hx-folder-meta i{ font-style:normal; font-size:12px; font-weight:700; padding:4px 10px; border-radius:99px; background:color-mix(in srgb, var(--fc) 14%, var(--hx-card)); color:var(--hx-ink); }
    .hx-folder-go{ position:absolute; bottom:12px; inset-inline-end:16px; font-size:24px; line-height:1; color:var(--fc); }
    .hx-f0{ --fc:#1f7a8c; } .hx-f1{ --fc:#7c5cf6; } .hx-f2{ --fc:#e08a1e; } .hx-f3{ --fc:#d6457a; } .hx-f4{ --fc:#2e9e6b; } .hx-f5{ --fc:#2f5fc4; }
    .hx-back{ font-family:inherit; font-weight:700; font-size:14px; border:0; background:var(--hx-soft); color:var(--hx-ink); padding:9px 16px; border-radius:99px; cursor:pointer; }
    .hx-fhead{ display:flex; align-items:center; gap:12px; margin:14px 0 16px; }
    .hx-fhead .hx-folder-ic{ width:46px; height:46px; font-size:23px; border-radius:15px; background:var(--hx-ac); box-shadow:none; }
    .hx-fhead .hx-q{ margin:0; }
    .hx-sec{ margin:22px 0 10px; font-weight:800; color:var(--hx-ink); font-size:15px; }
    .hx .hub-search{ margin-bottom:14px; }
    .hx .hub-lec{ border-color:var(--hx-line); }
    .hx .hub-num{ background:var(--hx-soft); color:var(--hx-ac); }
    @media (max-width: 640px){ .hx{ padding:20px 14px 22px; border-radius:22px; } .hx-card{ padding:14px; } .hub-pick-grid{ grid-template-columns:1fr; } .hub-hero{ padding:22px 18px; } .hub-hero h1{ font-size:21px; } .hub-grid{ grid-template-columns:1fr; } }
  `;
  document.head.appendChild(style);
}
injectHubStyles();

/* ============================ جهة المشرف ============================ */
async function hubLoadAdmin(force){
  if(hubAdmin.loading || (hubAdmin.loaded && !force)) return;
  hubAdmin.loading = true; hubAdmin.error = '';
  try{
    const { data, error } = await supabaseClient.from('study_hubs').select('*').order('created_at', { ascending:false });
    if(error) throw error;
    hubAdmin.items = (data || []).map(hubMapRow);
    const [hy, ex] = await Promise.all([
      supabaseClient.from('high_yields').select('id,title,course_id,active,created_at').order('created_at', { ascending:false }),
      supabaseClient.from('exams').select('id,title,course_id,active,created_at').order('created_at', { ascending:false }),
    ]);
    hubAdmin.hys = hy.data || []; hubAdmin.exams = ex.data || [];
  }catch(e){ console.error('hubLoadAdmin failed', e); hubAdmin.error = hubErrMsg(e); }
  hubAdmin.loading = false; hubAdmin.loaded = true;
  if(currentRoute() === 'admin-hubs') render();
}

function hubAdminCardHtml(h){
  const course = state.courses.find(x => x.id === h.courseId);
  const nHy = h.items.filter(i => i.type === 'hy').length, nEx = h.items.filter(i => i.type === 'exam').length;
  const link = hubLink(h.id);
  const waText = encodeURIComponent(`${h.title}\n${link}`);
  return `
  <div class="card-panel" style="margin-bottom:16px; padding:20px 22px;">
    <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; align-items:flex-start;">
      <div>
        <h3 style="margin:0 0 6px; font-size:18px;" class="i18n-skip">📁 ${escapeHtml(h.title)}${h.kind !== 'standard' ? ` <span class="lecture-tier-tag">${HUB_THEMES[h.kind].label}</span>` : ''}</h3>
        <div style="font-size:13px; color:var(--muted);" class="i18n-skip">${course ? escapeHtml(course.title) + ' • ' : ''}${nHy} ملخص • ${nEx} اختبار${h.batches.length ? ' • ' + h.batches.length + ' دفعة' : ''} • ${examFmtDate(h.createdAt)}</div>
      </div>
      <span class="lecture-tier-tag ${h.active ? '' : 'locked'}">${h.active ? '🟢 منشور' : '🔴 متوقف'}</span>
    </div>
    <div class="exam-link-row">
      <input type="text" readonly value="${hubAttr(link)}" onclick="this.select()">
      <button class="btn small teal" data-hub-copy="${hubAttr(h.id)}">📋 نسخ الرابط</button>
      <a class="btn small" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">${ICONS.whatsapp} واتساب</a>
    </div>
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      <button class="btn small" data-hub-open="${hubAttr(h.id)}">👁 فتح</button>
      <button class="btn small edit" data-hub-edit="${hubAttr(h.id)}">${ICONS.edit} تعديل</button>
      <button class="btn small" data-hub-toggle="${hubAttr(h.id)}">${h.active ? '⏸ إيقاف' : '▶️ تفعيل'}</button>
      <button class="btn small danger" data-hub-del="${hubAttr(h.id)}">${ICONS.trash} حذف</button>
    </div>
  </div>`;
}

function pageAdminHubs(){
  if(!isAdminSession()){
    return `<section class="section"><div class="wizard-wrap"><div class="empty-state"><h3>غير مصرّح</h3><p>هذه الصفحة مخصّصة للمشرف فقط. <a href="/admin-login" style="color:var(--teal); font-weight:800;">تسجيل دخول المشرف</a></p></div></div></section>`;
  }
  if(hubAdmin.error) return `<section class="section"><div class="container"><div class="empty-state"><h3>تعذّر التحميل</h3><p>${escapeHtml(hubAdmin.error)}</p><button class="btn small" id="hubRefreshBtn">🔄 إعادة المحاولة</button></div></div></section>`;
  if(!hubAdmin.loaded) return `<section class="section"><div class="container" style="text-align:center;"><span class="loading-dot"></span> جارِ التحميل...</div></section>`;
  return `
  <section class="section"><div class="container">
    <div class="toolbar">
      <h2>📁 مجلدات المواد</h2>
      <div class="toolbar-actions"><button class="btn teal solid" id="hubCreateBtn">${ICONS.plus} مجلد جديد</button></div>
    </div>
    <p class="hint" style="margin:-10px 0 20px;">اجمع ملفات High Yield والاختبارات الخاصة بنفس المادة داخل مجلد واحد، وأرسل للطلاب رابطًا واحدًا. الطالب يختار إذا بده يدرس ملخص أو يحل أسئلة، ثم يختار المحاضرة. لا يفتحه إلا من لديه حساب مسجّل.</p>
    ${hubAdmin.items.length ? hubAdmin.items.map(hubAdminCardHtml).join('') : `<div class="empty-state" style="padding:26px;"><p>لا توجد مجلدات بعد.</p></div>`}
  </div></section>`;
}

function hubModal(d){
  const sel = (d.items || []).map(x => ({ type:x.type, id:x.id, lecture:x.lecture || '', batch:x.batch || '', folder:x.folder || '' }));
  const batches = (d.batches || []).map(b => ({ id:b.id, name:b.name, telegram:b.telegram || '', folders:(b.folders || []).map(f => ({ id:f.id, name:f.name, icon:f.icon || '' })) }));
  let defaultBatch = '', defaultFolder = '';
  const newFolderId = () => 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const newBatchId = () => 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const titleOf = (type, id) => {
    const x = (type === 'hy' ? hubAdmin.hys : hubAdmin.exams).find(y => y.id === id);
    return x ? x.title : null;
  };
  openModal(`
    <h3>${d.id ? '✏️ تعديل المجلد' : '📁 مجلد جديد'}</h3>
    <form id="hubForm">
      <div class="field"><label>اسم المجلد</label><input type="text" name="title" required maxlength="120" value="${hubAttr(d.title)}" placeholder="مثال: Medical Surgical Nursing — الميد"></div>
      <div class="field"><label>وصف / تعليمات للطلاب (اختياري)</label><textarea name="description" rows="2" maxlength="400">${escapeHtml(d.description || '')}</textarea></div>
      <div class="field"><label>المادة</label><select name="course" class="bank-select">${hyCourseOptions(d.courseId)}</select></div>
      <div class="field"><label>نوع المجلد</label>
        <select name="kind" class="bank-select">
          <option value="standard" ${d.kind === 'standard' || !d.kind ? 'selected' : ''}>📁 مجلد عادي (مادة واحدة)</option>
          <option value="nursing" ${d.kind === 'nursing' ? 'selected' : ''}>🩺 مجلد التمريض — واجهة مكثفات + اختيار الدفعة</option>
          <option value="dentistry" ${d.kind === 'dentistry' ? 'selected' : ''}>🦷 مجلد طب الأسنان — واجهة مكثفات + اختيار الدفعة</option>
        </select>
      </div>
      <div id="hubBatchBox" style="display:none; border:1px solid var(--border); border-radius:14px; padding:12px; margin-bottom:14px;">
        <b>🎓 الدفعات / السنوات</b>
        <div class="hint" style="margin:4px 0 8px;">الطالب يختار دفعته أول ما يفتح المجلد، وبعدها يشوف بس المحتوى المربوط بدفعته (والعناصر المحددة «للجميع»).</div>
        <div id="hubBatchList"></div>
        <button type="button" class="btn small" id="hubBatchAdd">${ICONS.plus} إضافة دفعة</button>
        <div class="field" style="margin-top:12px;"><label>${hubTgIcon(16, '#229ed9')} رابط تيليجرام للمجلد (اختياري)</label>
          <input type="text" name="telegram" maxlength="200" dir="ltr" value="${hubAttr(d.telegram || '')}" placeholder="https://t.me/your_group">
          <div class="hint">بيظهر للطالب كزر «انضم لقروب التيليجرام». ممكن تحدد رابط مختلف لكل دفعة من الحقل الثاني جنب اسم الدفعة، وإذا تركته فاضي بينعرض رابط المجلد.</div></div>
        <div class="field" style="margin-top:12px;"><label>النص أعلى الصفحة (يمين/شمال الشعار) — الافتراضي: MEDORA</label>
          <input type="text" name="brand" maxlength="30" value="${hubAttr(d.brand || '')}" placeholder="MEDORA"></div>
        <div class="field" style="margin-top:12px;"><label>الكلمة بجانب اسم المجلد — الافتراضي: التفاعلية</label>
          <input type="text" name="word" maxlength="30" value="${hubAttr(d.word || '')}" placeholder="التفاعلية">
          <div class="hint">اتركهم فاضيين لإظهار النص الافتراضي.</div></div>
        <div class="field" style="margin-top:12px;"><label>وسوم تظهر أسفل الصفحة (اختياري، افصل بينها بفاصلة)</label>
          <input type="text" name="tags" maxlength="300" value="${hubAttr((d.tags || []).join('، '))}" placeholder="أدلت، فارما، باثوفسيو، تشريح"></div>
      </div>
      <div class="field"><label>اختر المحتوى</label>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <input type="text" id="hubSearch" placeholder="ابحث بالعنوان..." style="flex:1; min-width:160px;">
          <label style="display:flex; gap:6px; align-items:center; font-size:13px;"><input type="checkbox" id="hubAllCourses"> إظهار كل المواد</label>
        </div>
      </div>
      <div class="hub-pick-grid">
        <div><b>🔥 ملخصات High Yield</b><div class="hub-pick" id="hubPickHy"></div></div>
        <div><b>📝 اختبارات</b><div class="hub-pick" id="hubPickEx"></div></div>
      </div>
      <div class="field" id="hubDefaultBatchField" style="display:none;"><label>أي عنصر أختاره الآن يُضاف إلى الدفعة:</label><select id="hubDefaultBatch" class="bank-select"></select>
        <select id="hubDefaultFolder" class="bank-select" style="margin-top:6px; display:none;"></select></div>
      <div class="field"><label>المحتوى داخل المجلد — رتّبه وسمِّ المحاضرة</label>
        <div id="hubSelList"></div>
        <datalist id="hubLecList"></datalist>
        <div class="hint">اكتب نفس اسم المحاضرة للملخص والاختبار ليظهروا للطالب تحت محاضرة واحدة. إذا تركته فاضي يظهر العنصر باسمه.</div>
      </div>
      <label style="display:flex; gap:8px; align-items:center; margin:8px 0;"><input type="checkbox" name="active" ${d.active ? 'checked' : ''}> منشور (يظهر للطلاب)</label>
      <div id="hubFormMsg"></div>
      <div class="modal-actions"><button type="button" class="btn small" id="cancelModal">إلغاء</button><button type="submit" class="btn teal solid small" id="hubSaveBtn">💾 حفظ</button></div>
    </form>`, true);

  const form = document.getElementById('hubForm');
  const isThemed = () => form.elements['kind'].value !== 'standard';
  const itemFolderSelect = (s, i) => {
    const b = batches.find(x => x.id === s.batch);
    const fl = b ? (b.folders || []).filter(f => (f.name || '').trim()) : [];
    if(!isThemed() || !fl.length) return '';
    return `<select data-hub-folder="${i}" class="bank-select" style="grid-column:1 / -1;"><option value="">📂 بدون مجلد (يظهر مباشرة)</option>${fl.map(f => `<option value="${hubAttr(f.id)}" ${s.folder === f.id ? 'selected' : ''}>${hubAttr((f.icon || '📁') + ' ' + f.name)}</option>`).join('')}</select>`;
  };
  const renderBatches = () => {
    document.getElementById('hubBatchBox').style.display = isThemed() ? '' : 'none';
    document.getElementById('hubBatchList').innerHTML = batches.length ? batches.map((b, i) => `
      <div style="border:1px dashed var(--border); border-radius:12px; padding:8px; margin-bottom:10px;"><div style="display:flex; gap:6px; margin-bottom:6px;">
        <input type="text" data-hub-bname="${i}" maxlength="60" value="${hubAttr(b.name)}" placeholder="مثال: دفعة 2023 / السنة الثانية" style="flex:1;">
        <input type="text" data-hub-btg="${i}" maxlength="200" dir="ltr" value="${hubAttr(b.telegram || '')}" placeholder="رابط تيليجرام للدفعة (اختياري)" style="flex:1;">
        <button type="button" class="btn small danger" data-hub-brm="${i}">✕</button>
      </div>
      <div style="margin-top:6px; padding-inline-start:12px;">
        <div class="hint" style="margin:0 0 4px;">📂 مجلدات هذه الدفعة (بتظهر للطالب كبطاقات)</div>
        ${(b.folders || []).map((f, fi) => `<div style="display:flex; gap:6px; margin-bottom:4px;">
          <input type="text" data-hub-ficon="${i}:${fi}" maxlength="4" value="${hubAttr(f.icon || '')}" placeholder="📁" style="width:58px; text-align:center;">
          <input type="text" data-hub-fname="${i}:${fi}" maxlength="60" value="${hubAttr(f.name)}" placeholder="اسم المجلد (مثال: فارما)" style="flex:1;">
          <button type="button" class="btn small danger" data-hub-frm="${i}:${fi}">✕</button></div>`).join('')}
        <button type="button" class="btn small" data-hub-fadd="${i}">${ICONS.plus} إضافة مجلد</button>
      </div></div>`).join('') : `<div class="hint">لا توجد دفعات بعد — أضف دفعة واحدة على الأقل.</div>`;
    const dd = document.getElementById('hubDefaultBatch');
    dd.innerHTML = `<option value="">🌐 للجميع</option>` + batches.map(b => `<option value="${hubAttr(b.id)}" ${defaultBatch === b.id ? 'selected' : ''}>🎓 ${hubAttr(b.name || 'دفعة بدون اسم')}</option>`).join('');
    document.getElementById('hubDefaultBatchField').style.display = (isThemed() && batches.length) ? '' : 'none';
    const dfl = (batches.find(b => b.id === defaultBatch) || { folders:[] }).folders.filter(f => (f.name || '').trim());
    const df = document.getElementById('hubDefaultFolder');
    df.style.display = dfl.length ? '' : 'none';
    df.innerHTML = `<option value="">📂 بدون مجلد</option>` + dfl.map(f => `<option value="${hubAttr(f.id)}" ${defaultFolder === f.id ? 'selected' : ''}>${hubAttr((f.icon || '📁') + ' ' + f.name)}</option>`).join('');
  };
  const renderPick = () => {
    const qv = (document.getElementById('hubSearch').value || '').trim().toLowerCase();
    const course = form.elements['course'].value;
    const all = document.getElementById('hubAllCourses').checked;
    const mk = (arr, type) => {
      const rows = arr.filter(x => (all || !course || !x.course_id || x.course_id === course) && (!qv || String(x.title).toLowerCase().includes(qv)));
      return rows.length ? rows.map(x => `<label class="hub-pick-row"><input type="checkbox" data-hub-pick="${type}:${hubAttr(x.id)}" ${sel.some(s => s.type === type && s.id === x.id) ? 'checked' : ''}><span class="i18n-skip">${escapeHtml(x.title)}${x.active === false ? ' <em>(متوقف)</em>' : ''}</span></label>`).join('')
        : `<div class="hint" style="padding:8px; margin:0;">لا يوجد.</div>`;
    };
    document.getElementById('hubPickHy').innerHTML = mk(hubAdmin.hys, 'hy');
    document.getElementById('hubPickEx').innerHTML = mk(hubAdmin.exams, 'exam');
  };
  const renderSel = () => {
    const box = document.getElementById('hubSelList');
    box.innerHTML = sel.length ? sel.map((s, i) => {
      const t = titleOf(s.type, s.id);
      return `<div class="hub-sel-row">
        <span>${s.type === 'hy' ? '🔥' : '📝'}</span><span class="t i18n-skip">${t == null ? '(محذوف)' : escapeHtml(t)}</span>
        <input type="text" data-hub-lec="${i}" list="hubLecList" maxlength="120" value="${hubAttr(s.lecture)}" placeholder="اسم المحاضرة (مثال: Lecture 3 — Cardiovascular)">
        ${isThemed() && batches.length ? `<select data-hub-batch="${i}" class="bank-select" style="grid-column:1 / -1;"><option value="">🌐 للجميع (كل الدفعات)</option>${batches.map(b => `<option value="${hubAttr(b.id)}" ${s.batch === b.id ? 'selected' : ''}>🎓 ${hubAttr(b.name || 'دفعة بدون اسم')}</option>`).join('')}</select>` : ''}
        ${itemFolderSelect(s, i)}
        <div class="ctl">
          <button type="button" class="btn small" data-hub-up="${i}" ${i === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="btn small" data-hub-down="${i}" ${i === sel.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="btn small danger" data-hub-rm="${i}">✕</button>
        </div></div>`;
    }).join('') : `<div class="hint">لم تختر أي محتوى بعد.</div>`;
    const names = [...new Set(sel.map(s => s.lecture.trim()).filter(Boolean))];
    document.getElementById('hubLecList').innerHTML = names.map(n => `<option value="${hubAttr(n)}"></option>`).join('');
  };
  renderBatches(); renderPick(); renderSel();
  form.elements['kind'].addEventListener('change', () => {
    if(isThemed() && !batches.length) batches.push({ id:newBatchId(), name:'', telegram:'', folders:[] });
    renderBatches(); renderSel();
  });
  document.getElementById('hubBatchAdd').addEventListener('click', () => { batches.push({ id:newBatchId(), name:'', telegram:'', folders:[] }); renderBatches(); renderSel(); });
  document.getElementById('hubDefaultBatch').addEventListener('change', (e) => { defaultBatch = e.target.value; defaultFolder = ''; renderBatches(); });
  document.getElementById('hubDefaultFolder').addEventListener('change', (e) => { defaultFolder = e.target.value; });
  form.addEventListener('input', (e) => {
    const fn = e.target.closest('[data-hub-fname]'); if(fn){ const [bi, fi] = fn.dataset.hubFname.split(':').map(Number); batches[bi].folders[fi].name = fn.value; return; }
    const fic = e.target.closest('[data-hub-ficon]'); if(fic){ const [bi, fi] = fic.dataset.hubFicon.split(':').map(Number); batches[bi].folders[fi].icon = fic.value; return; }
    const g = e.target.closest('[data-hub-btg]'); if(g){ batches[Number(g.dataset.hubBtg)].telegram = g.value; return; }
    const n = e.target.closest('[data-hub-bname]'); if(!n) return;
    batches[Number(n.dataset.hubBname)].name = n.value;
  });
  form.addEventListener('change', (e) => {
    if(e.target.closest('[data-hub-bname],[data-hub-fname],[data-hub-ficon]')){ renderBatches(); renderSel(); return; }
    const sb = e.target.closest('[data-hub-batch]'); if(sb){ const it = sel[Number(sb.dataset.hubBatch)]; it.batch = sb.value; it.folder = ''; renderSel(); return; }
    const sf = e.target.closest('[data-hub-folder]'); if(sf) sel[Number(sf.dataset.hubFolder)].folder = sf.value;
  });
  form.addEventListener('click', (e) => {
    const fa = e.target.closest('[data-hub-fadd]'); if(fa){ batches[Number(fa.dataset.hubFadd)].folders.push({ id:newFolderId(), name:'', icon:'' }); renderBatches(); renderSel(); return; }
    const fr = e.target.closest('[data-hub-frm]'); if(fr){
      const [bi, fi] = fr.dataset.hubFrm.split(':').map(Number);
      const gf = batches[bi].folders.splice(fi, 1)[0];
      if(gf){ sel.forEach(s => { if(s.folder === gf.id) s.folder = ''; }); if(defaultFolder === gf.id) defaultFolder = ''; }
      renderBatches(); renderSel(); return;
    }
    const b = e.target.closest('[data-hub-brm]'); if(!b) return;
    const gone = batches.splice(Number(b.dataset.hubBrm), 1)[0];
    if(gone) sel.forEach(s => { if(s.batch === gone.id){ s.batch = ''; s.folder = ''; } });
    if(defaultBatch === (gone && gone.id)) defaultBatch = '';
    renderBatches(); renderSel();
  });

  document.getElementById('hubSearch').addEventListener('input', renderPick);
  document.getElementById('hubAllCourses').addEventListener('change', renderPick);
  form.elements['course'].addEventListener('change', renderPick);
  form.addEventListener('change', (e) => {
    const p = e.target.closest('[data-hub-pick]'); if(!p) return;
    const [type, ...rest] = p.dataset.hubPick.split(':'), id = rest.join(':');
    const at = sel.findIndex(s => s.type === type && s.id === id);
    if(p.checked && at < 0) sel.push({ type, id, lecture:'', batch: isThemed() ? defaultBatch : '', folder: (isThemed() && defaultBatch) ? defaultFolder : '' });
    if(!p.checked && at >= 0) sel.splice(at, 1);
    renderSel();
  });
  form.addEventListener('input', (e) => {
    const l = e.target.closest('[data-hub-lec]'); if(!l) return;
    sel[Number(l.dataset.hubLec)].lecture = l.value;
  });
  form.addEventListener('click', (e) => {
    const b = e.target.closest('[data-hub-up],[data-hub-down],[data-hub-rm]'); if(!b) return;
    if(b.dataset.hubUp != null){ const i = Number(b.dataset.hubUp); if(i > 0){ [sel[i-1], sel[i]] = [sel[i], sel[i-1]]; } }
    else if(b.dataset.hubDown != null){ const i = Number(b.dataset.hubDown); if(i < sel.length - 1){ [sel[i+1], sel[i]] = [sel[i], sel[i+1]]; } }
    else { sel.splice(Number(b.dataset.hubRm), 1); }
    renderSel(); renderPick();
  });
  document.getElementById('cancelModal').addEventListener('click', closeModal);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form), msg = document.getElementById('hubFormMsg');
    const title = (fd.get('title') || '').trim();
    if(!title){ msg.innerHTML = `<div class="form-msg error">اكتب اسمًا للمجلد.</div>`; return; }
    if(!sel.length){ msg.innerHTML = `<div class="form-msg error">اختر ملخصًا أو اختبارًا واحدًا على الأقل.</div>`; return; }
    const btn = document.getElementById('hubSaveBtn'); btn.disabled = true;
    const kind = fd.get('kind') || 'standard';
    const tgRaw = String(fd.get('telegram') || '').trim();
    const tgMain = hubTgUrl(tgRaw);
    if(kind !== 'standard' && tgRaw && !tgMain){ msg.innerHTML = `<div class="form-msg error">رابط تيليجرام غير صحيح — لازم يكون مثل https://t.me/اسم_القروب</div>`; return; }
    const badTg = kind !== 'standard' && batches.some(b => (b.telegram || '').trim() && !hubTgUrl(b.telegram));
    if(badTg){ msg.innerHTML = `<div class="form-msg error">أحد روابط تيليجرام الخاصة بالدفعات غير صحيح.</div>`; return; }
    const cleanBatches = kind === 'standard' ? [] : batches.map(b => ({ id:b.id, name:(b.name || '').trim(), telegram:hubTgUrl(b.telegram),
      folders:(b.folders || []).map(f => ({ id:f.id, name:(f.name || '').trim(), icon:(f.icon || '').trim() || '📁' })).filter(f => f.name) })).filter(b => b.name);
    if(kind !== 'standard' && !cleanBatches.length){ msg.innerHTML = `<div class="form-msg error">أضف دفعة واحدة على الأقل (واكتب اسمها).</div>`; return; }
    const okIds = new Set(cleanBatches.map(b => b.id));
    const row = { id: d.id || hyNewId(), title, description:(fd.get('description') || '').trim(), course_id: fd.get('course') || null,
      items: sel.map(s => { const o = { type:s.type, id:s.id, lecture:s.lecture.trim() }; if(kind !== 'standard' && s.batch && okIds.has(s.batch)){ o.batch = s.batch; const cb = cleanBatches.find(x => x.id === s.batch); if(s.folder && cb && cb.folders.some(f => f.id === s.folder)) o.folder = s.folder; } return o; }),
      active: !!fd.get('active'), created_at: d.createdAt || Date.now() };
    /* الأعمدة الجديدة ما نرسلها للمجلد العادي (عشان يشتغل حتى قبل تشغيل ملف SQL الجديد) */
    if(kind !== 'standard' || (d.kind && d.kind !== 'standard')){
      row.kind = kind;
      row.config = { telegram: kind === 'standard' ? '' : tgMain, batches: cleanBatches, tags: String(fd.get('tags') || '').split(/[,،]/).map(t => t.trim()).filter(Boolean),
        brand: String(fd.get('brand') || '').trim().slice(0, 30), word: String(fd.get('word') || '').trim().slice(0, 30) };
    }
    const { error } = await supabaseClient.from('study_hubs').upsert(row);
    if(error){ console.error('hub save failed', error); btn.disabled = false; msg.innerHTML = `<div class="form-msg error">${escapeHtml(hubErrMsg(error))}</div>`; return; }
    closeModal(); await hubLoadAdmin(true);
  });
}

function bindHubAdminEvents(){
  hubLoadAdmin();
  const on = (id, fn) => { const el = document.getElementById(id); if(el) el.addEventListener('click', fn); };
  on('hubCreateBtn', () => hubModal({ id:null, title:'', description:'', courseId:'', active:true, items:[], kind:'standard', batches:[], tags:[], brand:'', word:'' }));
  on('hubRefreshBtn', () => { hubAdmin.error = ''; hubAdmin.loaded = false; hubLoadAdmin(true); });
  const find = id => hubAdmin.items.find(x => x.id === id);
  document.querySelectorAll('[data-hub-copy]').forEach(b => b.addEventListener('click', () => {
    const link = hubLink(b.dataset.hubCopy);
    const done = () => { const o = b.innerHTML; b.innerHTML = '✅ تم النسخ'; setTimeout(() => { b.innerHTML = o; }, 1600); };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done).catch(() => prompt('انسخ الرابط:', link));
    else prompt('انسخ الرابط:', link);
  }));
  document.querySelectorAll('[data-hub-open]').forEach(b => b.addEventListener('click', () => navigate('folder/' + b.dataset.hubOpen)));
  document.querySelectorAll('[data-hub-edit]').forEach(b => b.addEventListener('click', () => { const h = find(b.dataset.hubEdit); if(h) hubModal(h); }));
  document.querySelectorAll('[data-hub-toggle]').forEach(b => b.addEventListener('click', async () => {
    const h = find(b.dataset.hubToggle); if(!h) return;
    b.disabled = true;
    const { error } = await supabaseClient.from('study_hubs').update({ active: !h.active }).eq('id', h.id);
    if(error){ alert(hubErrMsg(error)); b.disabled = false; return; }
    h.active = !h.active; render();
  }));
  document.querySelectorAll('[data-hub-del]').forEach(b => b.addEventListener('click', () => {
    const h = find(b.dataset.hubDel); if(!h) return;
    confirmDelete('سيتم حذف المجلد فقط (الملخصات والاختبارات نفسها تبقى كما هي). هل أنت متأكد؟', async () => {
      const { error } = await supabaseClient.from('study_hubs').delete().eq('id', h.id);
      if(error){ alert(hubErrMsg(error)); return; }
      hubAdmin.items = hubAdmin.items.filter(x => x.id !== h.id);
    });
  }));
}

/* ============================ جهة الطالب ============================ */
function hubNewRun(id){ return { id, batch:undefined, folder:undefined, loading:false, loaded:false, userKey:null, data:null, error:'', filter:'hy', pub:null, pubLoading:false, pubLoaded:false }; }

/* اسم ووصف المجلد متاحان حتى قبل تسجيل الدخول (دالة hub_public_info) عشان يظهر اسم المجلد على صفحة الدخول */
async function hubEnsurePublic(id){
  const r = hubRun; if(!r || r.pubLoading || r.pubLoaded) return;
  r.pubLoading = true;
  try{
    let res = await supabaseClient.rpc('hub_public_info2', { p_id: id });
    if(res.error) res = await supabaseClient.rpc('hub_public_info', { p_id: id });   /* احتياط: قبل تشغيل ملف SQL الجديد */
    if(!res.error && res.data) r.pub = res.data;
  }catch(e){ console.warn('hub public info failed', e); }
  r.pubLoading = false; r.pubLoaded = true;
  if(hubRun === r && hubIdFromRoute(currentRoute()) === id) render();
}

async function hubEnsureLoaded(id){
  const r = hubRun; if(!r || !state.session) return;
  const key = examUserKey();
  if(r.loading || (r.loaded && r.userKey === key)) return;
  r.loading = true; r.userKey = key;
  try{
    let res = await supabaseClient.rpc('hub_get2', { p_id: id });
    if(res.error && ['PGRST202','42883','PGRST205'].includes(res.error.code)) res = await supabaseClient.rpc('hub_get', { p_id: id });   /* احتياط: قبل تشغيل ملف SQL الجديد */
    const { data, error } = res;
    if(error) throw error;
    if(data){ r.data = data; r.error = ''; }
    else { r.data = null; r.error = 'هذا المجلد غير موجود أو غير متاح حاليًا.'; }
  }catch(e){ console.error('hub load failed', e); r.data = null; r.error = hubErrMsg(e); }
  r.loading = false; r.loaded = true;
  if(hubRun === r && hubIdFromRoute(currentRoute()) === id) render();
}

function hubHeroHtml(title, desc, stats){
  return `<div class="hub-hero">
    <div class="hub-hero-ic">📁</div>
    <h1 class="i18n-skip">${escapeHtml(title)}</h1>
    ${desc ? `<p class="i18n-skip">${escapeHtml(desc)}</p>` : ''}
    ${stats ? `<div class="hub-stats">${stats}</div>` : ''}
  </div>`;
}
/* النص المخصّص للشعار والكلمة التفاعلية: يُقرأ من الحقل المباشر أو من config، وبدون قيمة بيرجع للافتراضي */
function hubBW(src, fallback){
  const g = (o, k) => o ? String(o[k] || (o.config && o.config[k]) || '').trim() : '';
  return { brand: g(src, 'brand') || g(fallback, 'brand'), word: g(src, 'word') || g(fallback, 'word') };
}
function hubThemedHero(kind, title, desc, extraHtml, bw){
  const t = HUB_THEMES[kind];
  bw = bw || {};
  const brand = bw.brand || 'MEDORA';
  const word = bw.word ? `<em class="i18n-skip">${escapeHtml(bw.word)}</em>` : `<em>التفاعلية</em>`;
  return `<div class="hx-head"><span class="hx-badge">${t.badge}</span><span class="hx-logo i18n-skip">${escapeHtml(brand)}</span></div>
    <h1 class="hx-title"><span class="i18n-skip">${escapeHtml(title || '')}</span>${word}</h1>
    <p class="hx-sub">اضغط · احفظ · اختبر نفسك</p>
    ${desc ? `<p class="hx-desc i18n-skip">${escapeHtml(desc)}</p>` : ''}${extraHtml || ''}`;
}
function hubFolderKey(id){ return 'medora_hub_folder:' + id; }
function hubBatchKey(id){ return 'medora_hub_batch:' + id; }
function hubGroupItems(items){
  const groups = [], byKey = {};
  items.forEach(i => {
    const lec = String(i.lecture || '').trim();
    const key = lec ? 'L:' + lec : 'I:' + i.type + ':' + i.id;
    if(!byKey[key]){ byKey[key] = { label: lec || i.title, items: [] }; groups.push(byKey[key]); }
    byKey[key].items.push(i);
  });
  return groups;
}

function pageHub(id){
  const wrap = inner => `<section class="section"><div class="hub-wrap">${inner}</div></section>`;
  if(!supabaseClient) return wrap(`<div class="empty-state"><h3>إعدادات الاتصال غير مكتملة</h3></div>`);
  if(!hubRun || hubRun.id !== id) hubRun = hubNewRun(id);
  const r = hubRun;
  if(!state.session){
    const p = r.pub;
    if(!p && !r.pubLoaded) return wrap(`<div class="wizard-card" style="text-align:center;"><span class="loading-dot"></span> جارِ التحميل...</div>`);
    if(p && HUB_THEMES[p.kind]) return wrap(`<div class="hx ${HUB_THEMES[p.kind].cls}">${hubThemedHero(p.kind, p.title, p.description, hubTgButton(p.telegram), hubBW(p))}
      <div class="hx-card" style="text-align:center;"><p class="hx-hint">محتوى هذا المجلد متاح للطلاب المسجّلين فقط. سجّل الدخول بحسابك على المنصة للمتابعة.</p>
      <a href="/login" class="btn teal solid">تسجيل الدخول / إنشاء حساب</a></div></div>`);
    return wrap(`${hubHeroHtml(p ? p.title : 'مجلد المادة', p ? p.description : '', '')}
      <div class="wizard-card" style="text-align:center;">
        <p class="hint" style="margin-top:0;">محتوى هذا المجلد متاح للطلاب المسجّلين فقط. سجّل الدخول بحسابك على المنصة للمتابعة.</p>
        <a href="/login" class="btn teal solid">تسجيل الدخول / إنشاء حساب</a></div>`);
  }
  if(!r.loaded || r.userKey !== examUserKey()){
    return wrap(`${r.pub ? ((HUB_THEMES[r.pub.kind]) ? `<div class="hx ${HUB_THEMES[r.pub.kind].cls}">${hubThemedHero(r.pub.kind, r.pub.title, r.pub.description, hubTgButton(r.pub.telegram), hubBW(r.pub))}</div><div style="height:14px"></div>` : hubHeroHtml(r.pub.title, r.pub.description, '')) : ''}<div class="wizard-card" style="text-align:center;"><span class="loading-dot"></span> جارِ التحميل...</div>`);
  }
  if(!r.data) return wrap(`<div class="empty-state"><h3>المجلد غير متاح</h3><p>${escapeHtml(r.error || 'تأكد من صحة الرابط أو تواصل مع المشرف.')}</p></div>`);

  let all = Array.isArray(r.data.items) ? r.data.items : [];
  const kind = HUB_THEMES[r.data.kind] ? r.data.kind : 'standard';
  const themed = kind !== 'standard';
  const batches = Array.isArray(r.data.batches) ? r.data.batches : [];
  const tgBtn = hubTgButton;
  const folderTg = hubTgUrl(r.data.telegram || (r.data.config && r.data.config.telegram) || (r.pub && r.pub.telegram));
  const tags = (Array.isArray(r.data.tags) ? r.data.tags : (r.data.config && r.data.config.tags) || []);
  if(themed){
    if(r.batch === undefined){ let b = null; try{ b = localStorage.getItem(hubBatchKey(r.id)); }catch(e){} r.batch = batches.some(x => x.id === b) ? b : null; }
    const chips = tags.length ? `<div class="hx-chips">${tags.map(t => `<span class="hx-chip i18n-skip">${escapeHtml(t)}</span>`).join('')}</div>` : '';
    if(!r.batch){
      const picks = batches.map((b, i) => {
        const n = all.filter(x => x.batch === b.id).length;
        return `<button type="button" class="hx-batch" data-hub-batch-pick="${hubAttr(b.id)}"><span class="hx-batch-n">${i + 1}</span><span><b class="i18n-skip">${escapeHtml(b.name)}</b><small>${n ? n + ' عنصر' : 'قريبًا'}</small></span></button>`;
      }).join('');
      return wrap(`<div class="hx ${HUB_THEMES[kind].cls}">${hubThemedHero(kind, r.data.title, r.data.description, tgBtn(folderTg), hubBW(r.data, r.pub))}
        <div class="hx-card"><p class="hx-q">🎓 اختر دفعتك</p><p class="hx-hint">رح تظهرلك الملخصات والأسئلة الخاصة بدفعتك بس.</p>
        ${picks ? `<div class="hx-batches">${picks}</div>` : `<div class="empty-state"><p>لا توجد دفعات في هذا المجلد حاليًا.</p></div>`}</div>${chips}</div>`);
    }
    all = all.filter(i => !i.batch || i.batch === r.batch);
    const bFolders = ((batches.find(x => x.id === r.batch) || {}).folders) || [];
    if(r.folder === undefined){ let f = null; try{ f = sessionStorage.getItem(hubFolderKey(r.id)); }catch(e){} r.folder = f; }
    if(r.folder && !bFolders.some(f => f.id === r.folder)) r.folder = null;
    r.batchAll = all;
    const inFolders = new Set(bFolders.map(f => f.id));
    all = r.folder ? all.filter(i => i.folder === r.folder) : all.filter(i => !i.folder || !inFolders.has(i.folder));
  }
  const nHy = all.filter(i => i.type === 'hy').length, nEx = all.filter(i => i.type === 'exam').length;
  if(nHy === 0) r.filter = 'exam'; else if(nEx === 0) r.filter = 'hy'; else if(r.filter !== 'hy' && r.filter !== 'exam') r.filter = 'hy';
  const shown = all.filter(i => r.filter === 'all' || i.type === r.filter);
  const groups = hubGroupItems(shown);
  const nLec = hubGroupItems(all).length;

  const stats = `${nHy ? `<span class="hub-stat">📖 ${nHy} ملخص</span>` : ''}${nEx ? `<span class="hub-stat">📝 ${nEx} اختبار</span>` : ''}`;
  const choice = (v, label, n) => `<button type="button" class="hub-choice ${r.filter === v ? 'on' : ''}" data-hub-filter="${v}">${label}<b>${n}</b></button>`;
  const chooser = (nHy && nEx) ? `
    <p class="hub-ask">شو بدك تعمل اليوم؟ 👇</p>
    <div class="hub-choose">${choice('hy', '📖 ملخصات', nHy)}${choice('exam', '📝 أسئلة', nEx)}</div>` : '';
  const search = nLec > 5 ? `<input type="search" class="hub-search" id="hubSearchInput" placeholder="🔎 ابحث عن محاضرة...">` : '';

  const tile = (i, multi) => {
    const isHy = i.type === 'hy';
    const n = Number(i.count) || 0;
    const sub = multi ? `<span class="i18n-skip">${escapeHtml(i.title)}</span>` : (n ? (isHy ? n + ' نقطة مهمة' : n + ' سؤال') : '');
    return `<button type="button" class="hub-tile ${i.type}" data-hub-go="${hubAttr(i.type + ':' + i.id)}">
      <span class="hub-tile-ic">${isHy ? '📖' : '📝'}</span>
      <span class="hub-tile-tx"><strong>${isHy ? 'ملخص High Yield' : 'حل الأسئلة'}</strong>${sub ? `<small>${sub}</small>` : ''}</span>
      <span class="hub-tile-go">‹</span></button>`;
  };
  const cards = groups.map((g, gi) => {
    const nh = g.items.filter(i => i.type === 'hy').length, ne = g.items.length - nh;
    return `<div class="hub-lec" data-hub-name="${hubAttr(g.label.toLowerCase())}">
      <div class="hub-lec-head"><span class="hub-num">${gi + 1}</span><div class="hub-lec-title i18n-skip">${escapeHtml(g.label)}</div></div>
      <div class="hub-tiles">${g.items.map(i => tile(i, (i.type === 'hy' ? nh : ne) > 1)).join('')}</div></div>`;
  }).join('');

  if(themed){
    const bObj = batches.find(x => x.id === r.batch);
    const tab = (v, label, n) => `<button type="button" class="hx-tab ${r.filter === v ? 'on' : ''}" data-hub-filter="${v}">${label}<i>${n}</i></button>`;
    const tabs = (nHy && nEx) ? `<div class="hx-tabs">${tab('hy', 'ملخصات', nHy)}${tab('exam', 'أسئلة', nEx)}</div>` : '<span></span>';
    const chips = tags.length ? `<div class="hx-chips">${tags.map(t => `<span class="hx-chip i18n-skip">${escapeHtml(t)}</span>`).join('')}</div>` : '';
    const bFolders = (bObj && bObj.folders) || [];
    const curF = r.folder ? bFolders.find(f => f.id === r.folder) : null;
    const pill = `<button type="button" class="hx-pill" data-hub-batch-change>🎓 <span class="i18n-skip">${escapeHtml(bObj ? bObj.name : '')}</span><small>تغيير</small></button>`;
    const grid = cards ? `<div class="hub-grid" id="hubGrid">${cards}</div>` : '';
    const showFolders = !curF && bFolders.length;
    let body;
    if(showFolders){
      const fcards = bFolders.map((f, fi) => {
        const its = (r.batchAll || []).filter(i => i.folder === f.id);
        const nh = its.filter(i => i.type === 'hy').length, ne = its.length - nh;
        return `<button type="button" class="hx-folder hx-f${fi % 6}" data-hub-folder-open="${hubAttr(f.id)}"><span class="hx-folder-ic">${escapeHtml(f.icon || '📁')}</span><b class="i18n-skip">${escapeHtml(f.name)}</b><span class="hx-folder-meta">${nh ? `<i>📖 ${nh}</i>` : ''}${ne ? `<i>📝 ${ne}</i>` : ''}${its.length ? '' : '<i>قريبًا</i>'}</span><span class="hx-folder-go">‹</span></button>`;
      }).join('');
      body = `<div class="hx-bar"><span class="hx-q" style="margin:0;font-size:17px;">📂 المجلدات</span>${pill}</div><div class="hx-folders">${fcards}</div>
        ${cards ? `<p class="hx-sec">📄 ملفات عامة</p><div class="hx-bar">${tabs}<span></span></div>${search}${grid}` : ''}`;
    } else {
      const fhead = curF ? `<button type="button" class="hx-back" data-hub-folder-back>→ <span class="i18n-skip">${escapeHtml(bObj.name)}</span></button><div class="hx-fhead"><span class="hx-folder-ic">${escapeHtml(curF.icon || '📁')}</span><h2 class="hx-q i18n-skip">${escapeHtml(curF.name)}</h2></div>` : '';
      body = `${fhead}<div class="hx-bar">${tabs}${pill}</div>${search}${grid || `<div class="empty-state"><p>${curF ? 'لا يوجد محتوى بهذا المجلد حاليًا، ترقّب التحديثات قريبًا.' : 'لا يوجد محتوى لدفعتك حاليًا، ترقّب التحديثات قريبًا.'}</p></div>`}`;
    }
    return wrap(`<div class="hx ${HUB_THEMES[kind].cls}">${hubThemedHero(kind, r.data.title, r.data.description, tgBtn((bObj && bObj.telegram) || folderTg), hubBW(r.data, r.pub))}
      <div class="hx-card">${body}
      </div>${chips}</div>`);
  }
  return wrap(`
    ${hubHeroHtml(r.data.title, r.data.description, stats)}
    ${chooser}${search}
    ${cards ? `<div class="hub-grid" id="hubGrid">${cards}</div>` : `<div class="empty-state"><p>لا يوجد محتوى في هذا المجلد حاليًا.</p></div>`}`);
}

function bindHubEvents(id){
  hubEnsurePublic(id);
  if(!state.session){ setAfterLoginRoute('folder/' + id); return; }
  hubEnsureLoaded(id);
  const si = document.getElementById('hubSearchInput');
  if(si) si.addEventListener('input', () => {
    const q = si.value.trim().toLowerCase();
    document.querySelectorAll('#hubGrid .hub-lec').forEach(c => { c.style.display = (!q || c.dataset.hubName.includes(q)) ? '' : 'none'; });
  });
  document.querySelectorAll('[data-hub-folder-open]').forEach(b => b.addEventListener('click', () => {
    if(!hubRun) return;
    hubRun.folder = b.dataset.hubFolderOpen; hubRun.filter = 'hy';
    try{ sessionStorage.setItem(hubFolderKey(id), hubRun.folder); }catch(e){}
    render(); window.scrollTo({ top:0, behavior:'smooth' });
  }));
  document.querySelectorAll('[data-hub-folder-back]').forEach(b => b.addEventListener('click', () => {
    if(!hubRun) return;
    hubRun.folder = null; hubRun.filter = 'hy';
    try{ sessionStorage.removeItem(hubFolderKey(id)); }catch(e){}
    render(); window.scrollTo({ top:0, behavior:'smooth' });
  }));
  document.querySelectorAll('[data-hub-batch-pick]').forEach(b => b.addEventListener('click', () => {
    if(!hubRun) return;
    hubRun.folder = null; try{ sessionStorage.removeItem(hubFolderKey(id)); }catch(e){}
    hubRun.batch = b.dataset.hubBatchPick; hubRun.filter = 'hy';
    try{ localStorage.setItem(hubBatchKey(id), hubRun.batch); }catch(e){}
    render(); window.scrollTo({ top:0, behavior:'smooth' });
  }));
  document.querySelectorAll('[data-hub-batch-change]').forEach(b => b.addEventListener('click', () => {
    if(!hubRun) return;
    hubRun.folder = null; try{ sessionStorage.removeItem(hubFolderKey(id)); }catch(e){}
    hubRun.batch = null; hubRun.filter = 'hy';
    try{ localStorage.removeItem(hubBatchKey(id)); }catch(e){}
    render(); window.scrollTo({ top:0, behavior:'smooth' });
  }));
  document.querySelectorAll('[data-hub-filter]').forEach(b => b.addEventListener('click', () => {
    if(hubRun){ hubRun.filter = b.dataset.hubFilter; render(); }
  }));
  document.querySelectorAll('[data-hub-go]').forEach(b => b.addEventListener('click', () => {
    const [type, ...rest] = b.dataset.hubGo.split(':'), tid = rest.join(':');
    try{ sessionStorage.setItem(HUB_BACK_KEY, id); }catch(e){}
    navigate((type === 'hy' ? 'hy/' : 'exam/') + tid);
  }));
}

function bindPageEvents(route){
  if(!route.startsWith('squad/')) sqFxVisit = null;   /* الطالب طلع من صفحة المسابقة: المرة الجاية تنعرض المقدمة من جديد */
  /* الاختبارات: لو الطالب غادر صفحة الاختبار أثناء الحل نحفظ تقدّمه ونوقف المؤقتات (المحاولة تبقى محفوظة بالسيرفر وتُستأنف من الرابط) */
  if(examRun && !route.startsWith('exam/')){
    if(examRun.step === 'running' && examRun.dirty) examSaveProgress(examRun);
    examStopTimers(); examRun = null;
  }
  if(hyRun && !route.startsWith('hy/')){ hyFlush(); hyRun = null; }
  if(hubRun && !route.startsWith('folder/')) hubRun = null;
  if(fbRun && !route.startsWith('feedback/')){ if(fbRun.timer) clearTimeout(fbRun.timer); fbRun = null; }
  if(rcRun && !(route === 'recall' || route.startsWith('recall/'))){ rcRun.files.forEach(f => { try{ URL.revokeObjectURL(f.url); }catch(e){} }); rcRun = null; }
  /* زر الرجوع للمجلد: يظهر فوق صفحة الملخص/الاختبار إذا الطالب وصلها من مجلد */
  if(route.startsWith('hy/') || route.startsWith('exam/')){
    let back = null; try{ back = sessionStorage.getItem(HUB_BACK_KEY); }catch(e){}
    const app = document.getElementById('app');
    if(back && app && !app.querySelector('.hub-back')){
      const a = document.createElement('a'); a.className = 'hub-back'; a.href = '/folder/' + encodeURIComponent(back);
      a.textContent = '→ رجوع إلى المجلد'; app.insertBefore(a, app.firstChild);
    }
  } else if(!route.startsWith('folder/')){ try{ sessionStorage.removeItem(HUB_BACK_KEY); }catch(e){} }
  if(route !== 'login' && !route.startsWith('exam/') && !route.startsWith('hy/') && !route.startsWith('folder/') && !route.startsWith('squad/') && !(route === 'recall' || route.startsWith('recall/'))){ try{ sessionStorage.removeItem(EXAM_RETURN_KEY); }catch(e){} }
  if(route.startsWith('hy/')) bindHyEvents(hyIdFromRoute(route));
  if(route === 'admin-highyield') bindHyAdminEvents();
  if(route.startsWith('folder/')) bindHubEvents(hubIdFromRoute(route));
  if(route === 'admin-hubs') bindHubAdminEvents();
  if(route.startsWith('feedback/')) bindFeedbackEvents(fbIdFromRoute(route));
  document.documentElement.classList.toggle('fbk-lock', route.startsWith('feedback/'));
  if(route === 'admin-feedback') bindFeedbackAdminEvents();
  if(route === 'recall' || route.startsWith('recall/')) bindRecallEvents(rcIdFromRoute(route));
  if(route === 'my-recall') bindMyRecallEvents();
  if(route === 'admin-recall') bindRecallAdminEvents();
  if(route === 'feedback-wall') fbLoadWall();
  if(route === 'admin-squad') bindSquadAdminEvents();
  if(route.startsWith('squad/')) bindSquadEvents(squadIdFromRoute(route));
  if(route.startsWith('exam/')) bindExamEvents(examIdFromRoute(route));
  if(route === 'admin-exams') bindAdminExamsEvents();
  document.querySelectorAll('[data-self-enroll]').forEach(btn=>{
    btn.addEventListener('click', ()=> selfEnroll(btn.dataset.selfEnroll));
  });
  document.querySelectorAll('[data-self-enroll-section]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.preventDefault(); e.stopPropagation();
      const [cId, section] = btn.dataset.selfEnrollSection.split('|');
      selfEnrollSection(cId, section);
    });
  });
  if(route === 'courses'){
    const majorSel = document.getElementById('majorFilterSelect');
    if(majorSel) majorSel.addEventListener('change', ()=>{ state.majorFilter = majorSel.value; state.coursePage = 1; render(); });
    const uniSel = document.getElementById('uniFilterSelect');
    if(uniSel) uniSel.addEventListener('change', ()=>{ state.courseFilter = uniSel.value; state.coursePage = 1; render(); });
    const searchInput = document.getElementById('courseSearchInput');
    if(searchInput){
      searchInput.addEventListener('input', ()=>{
        state.courseSearch = searchInput.value;
        state.coursePage = 1;
        render().then(()=>{
          const el = document.getElementById('courseSearchInput');
          if(el){ el.focus(); const pos = el.value.length; el.setSelectionRange(pos,pos); }
        });
      });
    }
    const pagePrevBtn = document.getElementById('coursePagePrev');
    if(pagePrevBtn) pagePrevBtn.addEventListener('click', ()=>{
      if(state.coursePage > 1){ state.coursePage -= 1; render().then(()=> scrollToCourseCanvas()); }
    });
    const pageNextBtn = document.getElementById('coursePageNext');
    if(pageNextBtn) pageNextBtn.addEventListener('click', ()=>{
      state.coursePage = (state.coursePage || 1) + 1; render().then(()=> scrollToCourseCanvas());
    });
    const addBtn = document.getElementById('addCourseBtn');
    if(addBtn) addBtn.addEventListener('click', modalAddCourse);
    document.querySelectorAll('[data-edit-course]').forEach(btn=>{
      btn.addEventListener('click', ()=> modalEditCourse(btn.dataset.editCourse));
    });
    document.querySelectorAll('[data-del-course]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.delCourse;
        confirmDelete('سيتم حذف هذا الكورس ومحاضراته وأسئلته نهائيًا. هل أنت متأكد؟', async ()=>{
          const delQs = state.questions.filter(q=>q.courseId===id);
          state.courses = state.courses.filter(c=>c.id!==id);
          state.lectures = state.lectures.filter(l=>l.courseId!==id);
          state.questions = state.questions.filter(q=>q.courseId!==id);
          await setData('courses', state.courses, true);
          await setData('lectures', state.lectures, true);
          const { error: delQErr } = await supabaseClient.from('questions').delete().eq('course_id', id);
          if(!delQErr) await qimgCleanup(delQs.flatMap(qimgPathsInQuestion));
        });
      });
    });
  }

  if(route === 'store' && window.MedixStore && isStoreAllowed()) window.MedixStore.bind();
  if(route === 'library'){
    document.querySelectorAll('[data-lib-crumb-depth]').forEach(el=>{
      el.addEventListener('click', ()=>{
        const depth = parseInt(el.dataset.libCrumbDepth, 10) || 0;
        const path = Array.isArray(state.libraryOpenPath) ? state.libraryOpenPath : [];
        state.libraryOpenPath = path.slice(0, depth);
        libraryPushHistory();
        render().then(()=> scrollToLibraryTop());
      });
    });
    document.querySelectorAll('[data-toggle-node]').forEach(el=>{
      el.addEventListener('click', (e)=>{
        if(e.target.closest('[data-edit-folder],[data-edit-file],[data-del-node]')) return;
        const id = el.dataset.toggleNode;
        const depth = parseInt(el.dataset.depth, 10) || 0;
        const path = Array.isArray(state.libraryOpenPath) ? state.libraryOpenPath.slice(0, depth) : [];
        if(state.libraryOpenPath && state.libraryOpenPath[depth] === id){
          state.libraryOpenPath = path; // إغلاق: نفس العنصر مضغوط عليه مرة ثانية
        } else {
          path[depth] = id; // فتح: نبقي آباءه بالمسار ونقفل أي فرع أعمق كان مفتوحًا
          state.libraryOpenPath = path;
        }
        libraryPushHistory();
        render().then(()=> scrollToLibraryTop());
      });
    });
    document.querySelectorAll('[data-lib-back]').forEach(el=>{
      el.addEventListener('click', ()=>{
        const path = Array.isArray(state.libraryOpenPath) ? state.libraryOpenPath : [];
        /* لو وصلنا للمجلد عبر النقر (فيه سجل تنقّل)، نستخدم history.back ليبقى زر الرجوع بالمتصفح متسقًا */
        if(history.state && Array.isArray(history.state.libPath) && history.state.libPath.length === path.length && path.length){
          history.back();
          return;
        }
        state.libraryOpenPath = path.slice(0, -1);
        try{ history.replaceState({ libPath: state.libraryOpenPath.slice() }, '', location.href); }catch(e){}
        render().then(()=> scrollToLibraryTop());
      });
    });
    const addSubjectBtn = document.getElementById('addSubjectBtn');
    if(addSubjectBtn) addSubjectBtn.addEventListener('click', ()=> modalAddFolder(null));
    const librarySearchInput = document.getElementById('librarySearchInput');
    if(librarySearchInput){
      librarySearchInput.addEventListener('input', ()=>{
        state.librarySearch = librarySearchInput.value;
        render().then(()=>{
          const el = document.getElementById('librarySearchInput');
          if(el){ el.focus(); const pos = el.value.length; el.setSelectionRange(pos,pos); }
        });
      });
    }
    document.querySelectorAll('[data-add-folder-to]').forEach(btn=>{
      btn.addEventListener('click', (e)=>{ e.stopPropagation(); modalAddFolder(btn.dataset.addFolderTo); });
    });
    document.querySelectorAll('[data-add-file-to]').forEach(btn=>{
      btn.addEventListener('click', (e)=>{ e.stopPropagation(); modalAddFile(btn.dataset.addFileTo); });
    });
    document.querySelectorAll('[data-open-file]').forEach(el=>{
      el.addEventListener('click', (e)=>{
        if(e.target.closest('[data-edit-file],[data-del-node],[data-move-node],[data-move-node-up],[data-move-node-down]')) return;
        window.open(el.dataset.openFile, '_blank', 'noopener');
      });
    });
    document.querySelectorAll('[data-edit-folder]').forEach(btn=>{
      btn.addEventListener('click', (e)=>{ e.stopPropagation(); modalEditFolder(btn.dataset.editFolder); });
    });
    document.querySelectorAll('[data-edit-file]').forEach(btn=>{
      btn.addEventListener('click', (e)=>{ e.stopPropagation(); modalEditFile(btn.dataset.editFile); });
    });
    document.querySelectorAll('[data-move-node-up]').forEach(btn=>{
      btn.addEventListener('click', async (e)=>{
        e.stopPropagation();
        if(moveLibraryNodeOrder(btn.dataset.moveNodeUp, -1)){
          await setData('books', state.books, true);
          render();
        }
      });
    });
    document.querySelectorAll('[data-move-node-down]').forEach(btn=>{
      btn.addEventListener('click', async (e)=>{
        e.stopPropagation();
        if(moveLibraryNodeOrder(btn.dataset.moveNodeDown, 1)){
          await setData('books', state.books, true);
          render();
        }
      });
    });
    document.querySelectorAll('[data-move-node]').forEach(btn=>{
      btn.addEventListener('click', (e)=>{ e.stopPropagation(); modalMoveNode(btn.dataset.moveNode); });
    });
    document.querySelectorAll('[data-del-node]').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        e.stopPropagation();
        const id = btn.dataset.delNode;
        const node = libraryNode(id);
        const isFolder = node && node.type === 'folder';
        confirmDelete(
          isFolder ? 'سيتم حذف هذا المجلد وكل ما بداخله (مجلدات وملفات) نهائيًا. هل أنت متأكد؟' : 'سيتم حذف هذا الملف نهائيًا. هل أنت متأكد؟',
          async ()=>{ deleteLibraryNode(id); await setData('books', state.books, true); }
        );
      });
    });
  }

  if(route === 'my-summaries'){
    const addSummaryBtn = document.getElementById('addSummaryBtn');
    if(addSummaryBtn) addSummaryBtn.addEventListener('click', modalAddSummary);
    document.querySelectorAll('[data-pdf-summary]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const s = state.summaries.find(x=>x.id===btn.dataset.pdfSummary);
        if(s){
          const sCourse = s.courseId ? state.courses.find(c=>c.id===s.courseId) : null;
          const sLecture = s.lectureId ? state.lectures.find(l=>l.id===s.lectureId) : null;
          downloadSummaryAsPdf(s.title, s.content, { courseTitle: sCourse?.title, lectureTitle: sLecture?.title });
        }
      });
    });
    document.querySelectorAll('[data-edit-summary]').forEach(btn=>{
      btn.addEventListener('click', ()=> modalEditSummary(btn.dataset.editSummary));
    });
    document.querySelectorAll('[data-del-summary]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.delSummary;
        confirmDelete('سيتم حذف هذا الملخص نهائيًا. هل أنت متأكد؟', async ()=>{
          const { error } = await supabaseClient.from('summaries').delete().eq('id', id);
          if(error){ console.error('summary delete failed', error); alert('تعذّر حذف الملخص، حاول مرة ثانية.'); return; }
          state.summaries = state.summaries.filter(s=>s.id!==id);
        });
      });
    });
  }

  if(route === 'ai-summary'){ wireAiSummaryPage(); }

  if(route.startsWith('course/')){
    const courseId = route.slice(7);
    const addLectureBtn = document.getElementById('addLectureBtn');
    if(addLectureBtn) addLectureBtn.addEventListener('click', ()=> modalAddLecture(courseId));
    const editCourseBtn = document.getElementById('editCourseBtn');
    if(editCourseBtn) editCourseBtn.addEventListener('click', ()=> modalEditCourse(courseId));
    const enrollBtn = document.getElementById('enrollStudentBtn');
    if(enrollBtn) enrollBtn.addEventListener('click', ()=> modalEnrollStudent(courseId));
    const exportEnrollBtn = document.getElementById('exportEnrollBtn');
    if(exportEnrollBtn) exportEnrollBtn.addEventListener('click', ()=> exportEnrollmentsExcel(courseId));
    const importEnrollBtn = document.getElementById('importEnrollBtn');
    if(importEnrollBtn) importEnrollBtn.addEventListener('click', ()=> modalImportEnrollments(courseId));
    const resetDeviceBtn = document.getElementById('resetDeviceBtn');
    if(resetDeviceBtn) resetDeviceBtn.addEventListener('click', modalResetStudentDevice);
    /* زر "إدارة بنك أسئلة هذه المادة" بصفحة تفاصيل الكورس (يظهر للمدرّس مالك المادة فقط):
       يوديه مباشرة لواجهة إدارة بنك الأسئلة مفلترة على هذا الكورس تحديدًا، بدل ما يروح
       لصفحة /bank ويختار الكورس يدويًا من القائمة المنسدلة */
    const manageBankBtn = document.getElementById('manageBankBtn');
    if(manageBankBtn) manageBankBtn.addEventListener('click', ()=>{
      state.bankAdminView = true;
      state.bankManageCourseId = courseId;
      state.bankManageLectureId = '';
      navigate('bank');
    });
    /* زر "إرسال إشعار للمشتركين" (يظهر للمدرّس مالك المادة فقط): يفتح مودال مبسّط
       يرسل إشعارًا مستهدَفًا فقط لطلاب هذه المادة المشتركين بها */
    const sendCourseNotifBtn = document.getElementById('sendCourseNotifBtn');
    if(sendCourseNotifBtn) sendCourseNotifBtn.addEventListener('click', ()=> modalSendCourseNotification(courseId));
    document.querySelectorAll('[data-del-course-notif]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.delCourseNotif;
        confirmDelete('سيتم حذف هذا الإشعار نهائيًا. هل أنت متأكد؟', async ()=>{
          state.notifications = state.notifications.filter(n=>n.id!==id);
          await setData('notifications', state.notifications, true);
        });
      });
    });
    document.querySelectorAll('[data-unenroll]').forEach(btn=>{
      btn.addEventListener('click', async ()=>{
        const phone = btn.dataset.unenroll;
        const section = btn.dataset.unenrollSection;
        const dbErr = await dbRemoveEnrollments(courseId, [phone], section);
        if(dbErr){ console.error(dbErr); alert('تعذّر إلغاء التفعيل، حاول مرة ثانية.'); return; }
        state.enrollments = state.enrollments.filter(e=> !(e.courseId===courseId && e.phone===phone && (e.section===section || !e.section)));
        render();
      });
    });
    document.querySelectorAll('[data-edit-lecture]').forEach(btn=>{
      btn.addEventListener('click', ()=> modalEditLecture(btn.dataset.editLecture));
    });
    document.querySelectorAll('[data-move-lecture-up], [data-move-lecture-down]').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        e.preventDefault(); e.stopPropagation(); /* منع فتح/إغلاق المحاضرة عند الضغط على السهم */
        const up = btn.dataset.moveLectureUp;
        moveLecture(up || btn.dataset.moveLectureDown, up ? -1 : 1);
      });
    });
    document.querySelectorAll('[data-share-lecture]').forEach(btn=>{
      btn.addEventListener('click', ()=> modalShareLecture(btn.dataset.shareLecture));
    });
    document.querySelectorAll('[data-toggle-lecture-hidden]').forEach(btn=>{
      btn.addEventListener('click', ()=> toggleLectureHidden(btn.dataset.toggleLectureHidden));
    });
    document.querySelectorAll('[data-del-lecture]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.delLecture;
        confirmDelete('سيتم حذف هذه المحاضرة نهائيًا. هل أنت متأكد؟', async ()=>{
          state.lectures = state.lectures.filter(l=>l.id!==id);
          await setData('lectures', state.lectures, true);
        });
      });
    });
    document.querySelectorAll('[data-watch-toggle]').forEach(cb=>{
      cb.addEventListener('click', (e)=> e.stopPropagation());
      cb.addEventListener('change', async ()=>{
        await toggleLectureWatched(cb.dataset.watchToggle);
        render();
      });
    });
  }

  if(route === 'bank'){
    const isAdmin = state.session && state.session.type === 'admin';
    if((isAdmin || isTeacherSession()) && state.bankAdminView){
      const toExam = document.getElementById('toExamModeBtn');
      if(toExam) toExam.addEventListener('click', ()=>{ state.bankAdminView = false; resetQuiz(); render(); });
      const addBtn = document.getElementById('addQuestionBtn');
      if(addBtn) addBtn.addEventListener('click', ()=> modalAddQuestion({
        courseId: state.bankManageCourseId,
        lectureId: (state.bankManageLectureId && state.bankManageLectureId !== '__none__') ? state.bankManageLectureId : null,
      }));
      const importBtn = document.getElementById('importQuestionsBtn');
      if(importBtn) importBtn.addEventListener('click', modalImportQuestions);
      const bankCourseSelect = document.getElementById('bankManageCourseSelect');
      if(bankCourseSelect) bankCourseSelect.addEventListener('change', ()=>{
        state.bankManageCourseId = bankCourseSelect.value;
        state.bankManageLectureId = '';
        render();
      });
      const bankLectureSelect = document.getElementById('bankManageLectureSelect');
      if(bankLectureSelect) bankLectureSelect.addEventListener('change', ()=>{
        state.bankManageLectureId = bankLectureSelect.value;
        render();
      });
      document.querySelectorAll('[data-edit-question]').forEach(btn=>{
        btn.addEventListener('click', ()=> modalEditQuestion(btn.dataset.editQuestion));
      });
      document.querySelectorAll('[data-del-question]').forEach(btn=>{
        btn.addEventListener('click', ()=>{
          const id = btn.dataset.delQuestion;
          confirmDelete('سيتم حذف هذا السؤال نهائيًا. هل أنت متأكد؟', async ()=>{
            const oldQ = state.questions.find(q=>q.id===id);
            state.questions = state.questions.filter(q=>q.id!==id);
            const { error: delErr } = await supabaseClient.from('questions').delete().eq('id', id);
            if(!delErr && oldQ) await qimgCleanup(qimgPathsInQuestion(oldQ)); /* احذف صور السؤال من Supabase Storage */
          });
        });
      });
      return;
    }

    // unified setup page
    const toManageBtn = document.getElementById('toManageBtn');
    if(toManageBtn) toManageBtn.addEventListener('click', ()=>{ state.bankAdminView = true; render(); });
    const toMyNotesBtn = document.getElementById('toMyNotesBtn');
    if(toMyNotesBtn) toMyNotesBtn.addEventListener('click', ()=>{ state.bankNotesView = true; render(); });
    const backFromNotesBtn = document.getElementById('backFromNotesBtn');
    if(backFromNotesBtn) backFromNotesBtn.addEventListener('click', ()=>{ state.bankNotesView = false; render(); });

    document.querySelectorAll('[data-toggle-save]').forEach(btn=>{
      btn.addEventListener('click', async ()=>{
        await toggleSaveQuestion(btn.dataset.toggleSave);
        render();
      });
    });

    if(quiz.step === 'setup'){
      const majorSelect = document.getElementById('bankMajorSelect');
      if(majorSelect) majorSelect.addEventListener('change', ()=>{
        quiz.major = majorSelect.value || null;
        quiz.courseId = null; quiz.selectedLectures = null; quiz.nature = 'both'; quiz.count = 10; quiz.mode = 'study';
        render();
      });
      const universitySelect = document.getElementById('bankUniversitySelect');
      if(universitySelect) universitySelect.addEventListener('change', ()=>{
        quiz.university = universitySelect.value || null;
        quiz.courseId = null; quiz.selectedLectures = null; quiz.nature = 'both'; quiz.count = 10; quiz.mode = 'study';
        render();
      });
      const courseSelect = document.getElementById('bankCourseSelect');
      if(courseSelect) courseSelect.addEventListener('change', ()=>{
        quiz.courseId = courseSelect.value || null;
        quiz.selectedLectures = null; quiz.nature = 'both'; quiz.count = 10; quiz.mode = 'study';
        render();
      });
      document.querySelectorAll('[data-nature]').forEach(card=>{
        card.addEventListener('click', ()=>{ quiz.nature = card.dataset.nature; render(); });
      });
      document.querySelectorAll('[data-lecture-toggle]').forEach(cb=>{
        cb.addEventListener('change', ()=>{
          const lid = cb.dataset.lectureToggle;
          const allIds = state.lectures.filter(l=>l.courseId===quiz.courseId).map(l=>l.id);
          if(quiz.selectedLectures === null) quiz.selectedLectures = [...allIds];
          if(quiz.selectedLectures.includes(lid)) quiz.selectedLectures = quiz.selectedLectures.filter(x=>x!==lid);
          else quiz.selectedLectures.push(lid);
          render();
        });
      });
      const toggleAllBtn = document.getElementById('toggleAllLectures');
      if(toggleAllBtn) toggleAllBtn.addEventListener('click', ()=>{
        const allIds = state.lectures.filter(l=>l.courseId===quiz.courseId).map(l=>l.id);
        const allSelected = quiz.selectedLectures === null || allIds.every(id=>quiz.selectedLectures.includes(id));
        quiz.selectedLectures = allSelected ? [] : [...allIds];
        render();
      });
      const customCountInput = document.getElementById('customCountInput');
      if(customCountInput){
        customCountInput.addEventListener('change', ()=>{
          let val = Math.floor(Number(customCountInput.value));
          if(!val || val < 1) val = 1;
          if(val > 100) val = 100;
          quiz.count = val;
          render();
        });
        customCountInput.addEventListener('click', (e)=> e.stopPropagation());
      }
      document.querySelectorAll('[data-mode]').forEach(card=>{
        card.addEventListener('click', ()=>{ quiz.mode = card.dataset.mode; render(); });
      });
      const startBtn = document.getElementById('startQuizBtn');
      if(startBtn) startBtn.addEventListener('click', startQuiz);
    }
    if(quiz.step === 'browse'){
      document.querySelectorAll('[data-browse-back]').forEach(btn=>{
        btn.addEventListener('click', ()=>{ quiz.step = 'setup'; render().then(()=> scrollToQuizTop()); });
      });
    }
    if(quiz.step === 'no-questions'){
      const back = document.getElementById('backToCourseBtn'); if(back) back.addEventListener('click', ()=>{ quiz.step='setup'; render(); });
    }
    if(quiz.step === 'running'){
      const q = quiz.pool[quiz.idx];
      const type = q.type || 'mcq';
      const nextBtn = document.getElementById('quizNextBtn');
      if(type === 'mcq'){
        document.querySelectorAll('[data-answer]').forEach(btn=>{
          btn.addEventListener('click', ()=>{
            if(quiz.answers[q.id] !== undefined && quiz.mode === 'study') return;
            quiz.answers[q.id] = Number(btn.dataset.answer);
            if(quiz.mode === 'study'){ fetchQuestionStats(q, quiz.answers[q.id]); recordQuizAttempt(q); }
            render();
          });
        });
      } else if(type === 'written'){
        const ta = document.getElementById('writtenAnswerInput');
        if(ta){
          ta.addEventListener('input', ()=>{
            quiz.answers[q.id] = ta.value;
            if(nextBtn) nextBtn.disabled = !ta.value.trim().length;
          });
        }
        const revealBtn = document.getElementById('revealWrittenBtn');
        if(revealBtn) revealBtn.addEventListener('click', ()=>{
          quiz.revealedWritten = quiz.revealedWritten || {};
          quiz.revealedWritten[q.id] = !quiz.revealedWritten[q.id];
          render();
        });
      } else if(type === 'matching'){
        document.querySelectorAll('.match-answer-select').forEach(sel=>{
          sel.addEventListener('change', ()=>{
            const li = Number(sel.dataset.leftIndex);
            quiz.answers[q.id] = quiz.answers[q.id] || {};
            if(sel.value === '') delete quiz.answers[q.id][li];
            else quiz.answers[q.id][li] = Number(sel.value);
            const allAnswered = (q.pairs||[]).every((_,i)=> quiz.answers[q.id][i] !== undefined);
            if(nextBtn) nextBtn.disabled = !allAnswered;
            if(quiz.mode === 'study' && allAnswered) render();
          });
        });
      }
      if(nextBtn) nextBtn.addEventListener('click', ()=>{
        if(quiz.idx < quiz.pool.length - 1){ quiz.idx++; render().then(()=> scrollToQuizTop()); }
        else { bankConfirmFinish(); }
      });
      const flagBtn = document.getElementById('quizFlagBtn');
      if(flagBtn) flagBtn.addEventListener('click', ()=>{
        quiz.flagged = quiz.flagged || {};
        if(quiz.flagged[q.id]) delete quiz.flagged[q.id]; else quiz.flagged[q.id] = true;
        render();
      });
      const finishBtn = document.getElementById('quizFinishBtn');
      if(finishBtn) finishBtn.addEventListener('click', bankConfirmFinish);
      const prevBtn = document.getElementById('quizPrevBtn');
      if(prevBtn) prevBtn.addEventListener('click', ()=>{
        if(quiz.idx > 0){ quiz.idx--; render().then(()=> scrollToQuizTop()); }
      });
      document.querySelectorAll('[data-quiz-goto]').forEach(b=> b.addEventListener('click', ()=>{
        const to = Number(b.dataset.quizGoto);
        if(to !== quiz.idx){ quiz.idx = to; render().then(()=> scrollToQuizTop()); }
      }));
    }
    if(quiz.step === 'results'){
      const newBtn = document.getElementById('newQuizBtn'); if(newBtn) newBtn.addEventListener('click', ()=>{ resetQuiz(); render().then(()=> scrollToQuizTop()); });
    }
  }

  if(route === 'contact'){
    const form = document.getElementById('contactForm');
    if(form) form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const fd = new FormData(e.target);
      const msgRow = { id:'m'+Date.now()+Math.random().toString(36).slice(2,6), name:fd.get('name').trim(), email:fd.get('email').trim(), message:fd.get('message').trim() };
      const { error: mErr } = await supabaseClient.from('messages').insert(msgRow);   // بدون select: الزائر ما عنده صلاحية قراءة
      if(mErr){
        console.error('contact insert failed', mErr);
        document.getElementById('contactMsg').innerHTML = `<div class="form-msg error">تعذّر إرسال رسالتك حاليًا، حاول مرة ثانية بعد قليل.</div>`;
        return;
      }
      if(state.session && state.session.type === 'admin') state.messages.push(msgRow);
      document.getElementById('contactMsg').innerHTML = `<div class="form-msg ok">تم إرسال رسالتك بنجاح، سنتواصل معك قريبًا.</div>`;
      e.target.reset();
    });
    document.querySelectorAll('[data-del-message]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.delMessage;
        confirmDelete('سيتم حذف هذه الرسالة نهائيًا. هل أنت متأكد؟', async ()=>{
          const { error } = await supabaseClient.from('messages').delete().eq('id', id);
          if(error){ console.error(error); alert('تعذّر حذف الرسالة.'); return; }
          state.messages = state.messages.filter(m=>m.id!==id);
        });
      });
    });
  }

  if(route === 'student-space'){
    const couponForm = document.getElementById('couponRedeemForm');
    /* يعرض داخل couponRedeemMsg نتيجة نهائية (نجاح/خطأ) لعملية تفعيل الكوبون */
    const showCouponResult = async (result)=>{
      const msgBox = document.getElementById('couponRedeemMsg');
      if(!msgBox) return;
      if(result.ok){
        await render(); // يعيد رسم الصفحة لتحديث عدّاد "دورة مفعّلة" والأقسام المفتوحة
        const freshMsgBox = document.getElementById('couponRedeemMsg');
        if(freshMsgBox){
          freshMsgBox.innerHTML = `<div class="form-msg ok">${result.msg}</div>`;
          if(result.card) await renderCouponCardPreview(result.card, freshMsgBox);
        }
      } else {
        msgBox.innerHTML = `<div class="form-msg error">${result.msg}</div>`;
      }
    };
    /* كوبون "المادة من اختيار الطالب": بدل رسالة الخطأ، نعرض قائمة مواد منسدلة
       ليختار الطالب منها ثم يؤكد، فنعيد استدعاء redeemCoupon بنفس الكود مع المادة المختارة */
    const showCourseChoiceStep = (code)=>{
      const msgBox = document.getElementById('couponRedeemMsg');
      if(!msgBox) return;
      const studentUni = state.session && state.session.type === 'student' ? state.session.university : null;
      const studentMajor = state.session && state.session.type === 'student' ? state.session.major : null;
      // إذا ما كانت جامعة/تخصص الطالب محفوظة في حسابه (حساب قديم أو بيانات ناقصة)،
      // لا نعرض كل المواد كبديل، بل نطلب منه استكمال بياناته أولًا
      if(!studentUni || !studentMajor){
        msgBox.innerHTML = `<div class="form-msg error">جامعتك أو تخصصك غير محدَّدين في حسابك، الرجاء تحديثهما من صفحة الملف الشخصي ثم إعادة المحاولة.</div>`;
        return;
      }
      const eligible = state.courses.filter(c => (c.university === studentUni || c.university === 'عام') && (c.major || 'التمريض') === studentMajor);
      if(!eligible.length){
        msgBox.innerHTML = `<div class="form-msg error">لا توجد مواد متاحة لجامعتك وتخصصك حاليًا لتفعيل هذا الكوبون عليها.</div>`;
        return;
      }
      const courseCardsHtml = eligible.map((c,i)=>`
        <label style="display:flex; align-items:center; justify-content:space-between; gap:10px; cursor:pointer; padding:12px 14px; border-radius:12px; border:2px solid var(--border); background:var(--card);">
          <span class="i18n-skip" style="display:flex; flex-direction:column; gap:3px;">
            <b style="font-size:15px;">${escapeHtml(c.title)}</b>
            <span style="font-size:12.5px; color:var(--muted); font-weight:400;">${escapeHtml(c.university)} — ${escapeHtml(c.major || 'التمريض')}</span>
          </span>
          <input type="radio" name="couponChooseCourse" value="${c.id}" ${i===0?'checked':''} style="width:18px; height:18px; accent-color:var(--teal); flex-shrink:0;">
        </label>
      `).join('');
      msgBox.innerHTML = `
        <div class="form-msg" style="background:var(--teal-light); color:var(--teal); border:1px solid var(--teal);">
          🧑‍🎓 هذا الكوبون يتيح لك اختيار المادة بنفسك (من مواد جامعتك وتخصصك).
        </div>
        <div class="field" style="margin-top:10px;">
          <label>اختر المادة</label>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:6px;">${courseCardsHtml}</div>
        </div>
        <button type="button" class="btn teal solid small" style="margin-top:14px;" id="confirmCouponCourseBtn">تأكيد وتفعيل الكوبون</button>
      `;
      const confirmBtn = document.getElementById('confirmCouponCourseBtn');
      if(confirmBtn) confirmBtn.addEventListener('click', async ()=>{
        confirmBtn.disabled = true;
        const checked = document.querySelector('input[name="couponChooseCourse"]:checked');
        const chosenCourseId = checked ? checked.value : '';
        const result = await redeemCoupon(code, chosenCourseId);
        confirmBtn.disabled = false;
        await showCouponResult(result);
      });
    };
    /* كوبون الباقة: الطالب يختار مواده (checkbox) والسعر يتحدد حسب العدد، ثم يؤكد */
    const showBundleChoiceStep = (code, bundle)=>{
      const msgBox = document.getElementById('couponRedeemMsg');
      if(!msgBox) return;
      const studentUni = state.session && state.session.type === 'student' ? state.session.university : null;
      const studentMajor = state.session && state.session.type === 'student' ? state.session.major : null;
      if(!studentUni || !studentMajor){
        msgBox.innerHTML = `<div class="form-msg error">جامعتك أو تخصصك غير محدَّدين في حسابك، الرجاء تحديثهما من صفحة الملف الشخصي ثم إعادة المحاولة.</div>`;
        return;
      }
      const tiers = (bundle.tiers||[]).slice().sort((a,b)=>a.n-b.n);
      const maxN = tiers.length ? Number(tiers[tiers.length-1].n) : 0;
      const sec = bundle.section || null;
      const eligible = state.courses.filter(c =>
        (c.university === studentUni || c.university === 'عام') && (c.major || 'التمريض') === studentMajor
        && !courseIsAllFree(c)
        && (!(bundle.course_ids && bundle.course_ids.length) || bundle.course_ids.includes(c.id))
        && (sec ? (courseSections(c.id).includes(sec) && !sectionUnlocked(c.id, sec)) : !courseFullyUnlocked(c.id)));
      if(!eligible.length){
        msgBox.innerHTML = `<div class="form-msg error">لا توجد مواد مدفوعة متاحة لجامعتك وتخصصك حاليًا لتفعيل هذا الكوبون عليها.</div>`;
        return;
      }
      const tiersHtml = tiers.map(t=>`<span class="lecture-tier-tag" style="margin-inline-end:6px;">${t.n} ${t.n===1?'مادة':'مواد'}: ${t.original?`<s style="opacity:.6;">${t.original}</s> `:''}<b>${t.price}</b></span>`).join('');
      const cardsHtml = eligible.map(c=>`
        <label style="display:flex; align-items:center; justify-content:space-between; gap:10px; cursor:pointer; padding:12px 14px; border-radius:12px; border:2px solid var(--border); background:var(--card);">
          <span class="i18n-skip" style="display:flex; flex-direction:column; gap:3px;">
            <b style="font-size:15px;">${escapeHtml(c.title)}</b>
            <span style="font-size:12.5px; color:var(--muted); font-weight:400;">${escapeHtml(c.university)} — ${escapeHtml(c.major || 'التمريض')}</span>
          </span>
          <input type="checkbox" name="bundleCourse" value="${c.id}" style="width:18px; height:18px; accent-color:var(--teal); flex-shrink:0;">
        </label>`).join('');
      msgBox.innerHTML = `
        <div class="form-msg" style="background:var(--teal-light); color:var(--teal); border:1px solid var(--teal);">
          📦 كوبون باقة: اختر المواد التي تريدها (حتى ${maxN}) والسعر بيتحدد تلقائيًا حسب عدد المواد.${sec ? ` (ينطبق على قسم ${SECTION_LABELS[sec]} فقط)` : ''}
        </div>
        <div style="margin-top:10px;">${tiersHtml}</div>
        <div class="field" style="margin-top:10px;">
          <label>اختر المواد</label>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:6px;">${cardsHtml}</div>
        </div>
        <div id="bundleSummary" style="margin-top:12px; font-weight:700;"></div>
        <button type="button" class="btn teal solid small" style="margin-top:14px;" id="confirmBundleBtn" disabled>تأكيد وتفعيل الكوبون</button>`;
      const boxes = Array.from(msgBox.querySelectorAll('input[name="bundleCourse"]'));
      const summary = document.getElementById('bundleSummary');
      const confirmBtn = document.getElementById('confirmBundleBtn');
      const update = ()=>{
        const n = boxes.filter(b=>b.checked).length;
        boxes.forEach(b=>{ if(!b.checked) b.disabled = n >= maxN; });
        const tier = bundleTierFor(tiers, n);
        if(!n) summary.innerHTML = 'اختر مادة واحدة على الأقل.';
        else if(!tier) summary.innerHTML = `<span style="color:var(--danger);">لا يوجد سعر محدد لـ ${n} مواد في هذا الكوبون.</span>`;
        else summary.innerHTML = `${n} ${n===1?'مادة':'مواد'} ← السعر: <span style="color:var(--teal); font-size:18px;">${tier.price} ${BUNDLE_CURRENCY}</span>${tier.original ? ` <s style="opacity:.6; font-weight:400;">${tier.original}</s>` : ''}`;
        confirmBtn.disabled = !tier;
      };
      boxes.forEach(b=>b.addEventListener('change', update));
      update();
      confirmBtn.addEventListener('click', async ()=>{
        const ids = boxes.filter(b=>b.checked).map(b=>b.value);
        if(!ids.length) return;
        confirmBtn.disabled = true;
        const result = await redeemBundleCoupon(code, ids);
        if(!result.ok) confirmBtn.disabled = false;
        await showCouponResult(result);
      });
    };
    if(couponForm) couponForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const fd = new FormData(e.target);
      const code = normalizeCouponCode(fd.get('couponCode'));
      const submitBtn = e.target.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      const result = await redeemAnyCoupon(code);
      submitBtn.disabled = false;
      if(result.needsBundleChoice){ showBundleChoiceStep(code, result.bundle); return; }
      if(result.needsCourseChoice){ showCourseChoiceStep(code); return; }
      await showCouponResult(result);
    });
  }

  if(route === 'admin-coupons'){
    const addBtn = document.getElementById('addCouponBtn');
    if(addBtn) addBtn.addEventListener('click', modalCreateCoupon);
    const addBankBtn = document.getElementById('addBankCouponBtn');
    if(addBankBtn) addBankBtn.addEventListener('click', modalCreateBankCoupon);
    document.querySelectorAll('[data-toggle-bank-coupon]').forEach(btn=>{
      btn.addEventListener('click', async ()=>{
        const coupon = state.bankCoupons.find(c=>c.id===btn.dataset.toggleBankCoupon);
        if(!coupon) return;
        const { error } = await supabaseClient.from('bank_coupons').update({ active: !coupon.active }).eq('id', coupon.id);
        if(error){ console.error(error); alert('تعذّر تحديث حالة الكوبون.'); return; }
        coupon.active = !coupon.active;
        render();
      });
    });
    document.querySelectorAll('[data-del-bank-coupon]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.delBankCoupon;
        confirmDelete('سيتم حذف كوبون بنك الأسئلة نهائيًا (الطلاب اللي فعّلوه بيحتفظوا بالوصول). هل أنت متأكد؟', async ()=>{
          const { error } = await supabaseClient.from('bank_coupons').delete().eq('id', id);
          if(error){ console.error(error); alert('تعذّر حذف الكوبون.'); return; }
          state.bankCoupons = state.bankCoupons.filter(c=>c.id!==id);
        });
      });
    });
    document.querySelectorAll('[data-toggle-coupon]').forEach(btn=>{
      btn.addEventListener('click', async ()=>{
        const coupon = state.coupons.find(c=>c.id===btn.dataset.toggleCoupon);
        if(!coupon) return;
        const { error } = await supabaseClient.from('coupons').update({ active: !coupon.active }).eq('id', coupon.id);
        if(error){ console.error(error); alert('تعذّر تحديث حالة الكوبون.'); return; }
        coupon.active = !coupon.active;
        render();
      });
    });
    document.querySelectorAll('[data-del-coupon]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.delCoupon;
        confirmDelete('سيتم حذف هذا الكوبون نهائيًا. هل أنت متأكد؟', async ()=>{
          const { error } = await supabaseClient.from('coupons').delete().eq('id', id);
          if(error){ console.error(error); alert('تعذّر حذف الكوبون.'); return; }
          state.coupons = state.coupons.filter(c=>c.id!==id);
        });
      });
    });
  }

  if(route === 'admin-analytics'){
    const addTeacherBtn = document.getElementById('addTeacherBtn');
    if(addTeacherBtn) addTeacherBtn.addEventListener('click', modalCreateTeacher);
    const studentSearchInput = document.getElementById('studentSearchInput');
    if(studentSearchInput) studentSearchInput.addEventListener('input', ()=>{
      const q = studentSearchInput.value.trim().toLowerCase();
      document.querySelectorAll('.student-row').forEach(row=>{
        const hay = (row.dataset.studentSearch||'').toLowerCase();
        row.style.display = hay.includes(q) ? '' : 'none';
      });
    });
    document.querySelectorAll('[data-reset-student-pw]').forEach(btn=>{
      btn.addEventListener('click', ()=> modalAdminResetStudentPassword(btn.dataset.resetStudentPw));
    });
    document.querySelectorAll('[data-reset-student-device]').forEach(btn=>{
      btn.addEventListener('click', ()=> modalResetOneStudentDevice(btn.dataset.resetStudentDevice));
    });
    const analyticsResetDeviceBtn = document.getElementById('resetDeviceBtn');
    if(analyticsResetDeviceBtn) analyticsResetDeviceBtn.addEventListener('click', modalResetStudentDevice);
    document.querySelectorAll('[data-del-student]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const phone = btn.dataset.delStudent;
        const student = state.students.find(s=>s.phone===phone);
        confirmDelete(`سيتم حذف حساب "${student ? (student.fullName||phone) : phone}" نهائيًا مع كل تفعيلاته وملخصاته، ولن يقدر يدخل به مرة أخرى. هل أنت متأكد؟`, async ()=>{
          await deleteStudent(phone);
        });
      });
    });
    document.querySelectorAll('[data-edit-teacher]').forEach(btn=>{
      btn.addEventListener('click', ()=> modalEditTeacher(btn.dataset.editTeacher));
    });
    document.querySelectorAll('[data-del-teacher]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.delTeacher;
        const teacher = state.teachers.find(t=>t.id===id);
        confirmDelete(`سيتم حذف حساب "${teacher ? (teacher.fullName||teacher.username) : ''}" وفك ربطه عن كل موادّه، ولن يقدر يدخل للوحة التحكم بعدها. هل أنت متأكد؟`, async ()=>{
          await deleteTeacher(id);
        });
      });
    });
    const sendNotifBtn = document.getElementById('sendNotifBtn');
    if(sendNotifBtn) sendNotifBtn.addEventListener('click', modalSendNotification);
    document.querySelectorAll('[data-del-notif]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.delNotif;
        confirmDelete('سيتم حذف هذا الإشعار نهائيًا. هل أنت متأكد؟', async ()=>{
          state.notifications = state.notifications.filter(n=>n.id!==id);
          await setData('notifications', state.notifications, true);
        });
      });
    });
  }

  if(route === 'student-stats'){ bindStudentStats(); }
  if(route === 'student-settings'){
    const fileInput = document.getElementById('avatarInput');
    const chooseBtn = document.getElementById('chooseAvatarBtn');
    const removeBtn = document.getElementById('removeAvatarBtn');
    const avatarPreviewEl = document.getElementById('avatarPreview');
    const msgBox = document.getElementById('settingsMsg');
    // undefined = لا تغيير، null = إزالة، Blob = صورة جديدة (لم تُرفع/تُحفظ بعد)
    let pendingAvatarBlob;

    if(chooseBtn && fileInput) chooseBtn.addEventListener('click', ()=> fileInput.click());
    if(fileInput) fileInput.addEventListener('change', async ()=>{
      const file = fileInput.files[0];
      if(!file) return;
      if(file.size > 2*1024*1024){
        if(msgBox) msgBox.innerHTML = `<div class="form-msg error">حجم الصورة كبير جدًا، اختر صورة أقل من 2MB.</div>`;
        return;
      }
      try{
        const blob = await resizeImageFile(file);
        pendingAvatarBlob = blob;
        // معاينة محلية فورية عبر object URL (بلا أي رفع أو base64)، تُحرَّر لاحقًا بـ revokeObjectURL
        const previewUrl = URL.createObjectURL(blob);
        if(avatarPreviewEl) avatarPreviewEl.innerHTML = `<img src="${previewUrl}" alt="الصورة الشخصية" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">`;
        if(msgBox) msgBox.innerHTML = `<div class="form-msg info">تم اختيار الصورة، اضغط "حفظ التعديلات" لتثبيتها.</div>`;
      }catch(e){
        if(msgBox) msgBox.innerHTML = `<div class="form-msg error">تعذّرت معالجة الصورة، جرّب صورة أخرى.</div>`;
      }
    });
    if(removeBtn) removeBtn.addEventListener('click', ()=>{
      pendingAvatarBlob = null;
      if(avatarPreviewEl) avatarPreviewEl.innerHTML = majorEmblem(state.session.major);
      if(msgBox) msgBox.innerHTML = `<div class="form-msg info">تم اختيار إزالة الصورة، اضغط "حفظ التعديلات" لتثبيت ذلك.</div>`;
    });

    const fontSel = document.getElementById('fontSizeSelect');
    if(fontSel) getData('fontScale', 'medium', false).then(v => fontSel.value = v || 'medium');
    const langSel = document.getElementById('languageSelect');
    if(langSel) langSel.value = LANG;

    const resetPwBtn = document.getElementById('resetPasswordBtn');
    if(resetPwBtn) resetPwBtn.addEventListener('click', modalResetPassword);
    const deleteAccBtn = document.getElementById('deleteAccountBtn');
    if(deleteAccBtn) deleteAccBtn.addEventListener('click', confirmDeleteAccount);

    const saveBtn = document.getElementById('saveSettingsBtn');
    if(saveBtn) saveBtn.addEventListener('click', async ()=>{
      if(pendingAvatarBlob !== undefined){
        if(pendingAvatarBlob === null){
          await saveAvatar(null);
        } else {
          if(msgBox) msgBox.innerHTML = `<div class="form-msg info">جارِ رفع الصورة...</div>`;
          try{
            const url = await uploadAvatarBlob(pendingAvatarBlob, state.session.phone);
            await saveAvatar(url);
          }catch(e){
            if(msgBox) msgBox.innerHTML = `<div class="form-msg error">تعذّر رفع الصورة، حاول مجددًا.</div>`;
            return;
          }
        }
      }
      if(fontSel){ applyFontScale(fontSel.value); await setData('fontScale', fontSel.value, false); }
      if(langSel && langSel.value !== LANG) await setLanguage(langSel.value);
      const freshMsgBox = document.getElementById('settingsMsg');
      if(freshMsgBox) freshMsgBox.innerHTML = `<div class="form-msg success">تم حفظ التعديلات بنجاح.</div>`;
    });
  }
  if(route === 'login'){
    const switchBtn = document.getElementById('switchAuth');
    if(switchBtn) switchBtn.addEventListener('click', ()=>{ authMode = authMode==='login' ? 'register' : 'login'; render(); });
    const form = document.getElementById('authForm');
    if(form) form.addEventListener('submit', handleAuthSubmit);
  }
  if(route === 'admin-login'){
    const form = document.getElementById('adminForm');
    if(form) form.addEventListener('submit', handleAdminSubmit);
  }
}

function startQuiz(){
  let pool = state.questions.filter(q=>q.courseId===quiz.courseId);
  if(quiz.nature !== 'both') pool = pool.filter(q => (q.nature||'past') === quiz.nature);
  pool = pool.filter(q => !q.lectureId || (isLectureIncluded(q.lectureId) && isLectureAccessibleForBank(q.lectureId)));
  pool = shuffleArr(pool);
  if(quiz.count) pool = pool.slice(0, quiz.count);
  quiz.pool = pool; quiz.idx = 0; quiz.answers = {}; quiz.revealed = {}; quiz.revealedWritten = {}; quiz.flagged = {}; quiz.stats = {}; quiz.recorded = {};
  quiz.step = pool.length ? (quiz.mode === 'browse' ? 'browse' : 'running') : 'no-questions';
  render().then(()=> scrollToQuizTop());
}

/* رقم الهاتف هو معرّف دخول الطالب. نطبّعه (نحذف المسافات والشرطات والأقواس)
   ثم نبني منه "بريد وهمي" ثابت يُستخدم فقط داخليًا مع Supabase Auth،
   فالمصادقة الفعلية (كلمة المرور، الجلسة، التوكن) تبقى بالكامل من Supabase. */
function normalizePhone(raw){
  return (raw||'').trim().replace(/[\s\-()]/g,'');
}
function isValidPhone(phone){
  return /^07[0-9]{8}$/.test(phone);
}
function phoneToPseudoEmail(phone){
  return 's'+phone.replace(/\D/g,'')+'@medora.app';
}

/* رسالة موحّدة لأخطاء الشبكة/الازدحام (Timeout، فشل الاتصال، إلخ) تُميَّز عن خطأ
   "بيانات دخول خاطئة" الحقيقي، حتى لا يظن الطالب أنه أخطأ برقمه أو كلمة سره بينما
   السبب الفعلي هو ازدحام مؤقت على السيرفر. */
function isNetworkOrServerError(error){
  if(!error) return false;
  const msg = (error.message || '').toLowerCase();
  return /fetch|network|timeout|timed out|failed to fetch|503|504|gateway|too many/i.test(msg);
}
const SERVER_BUSY_MSG = 'تعذّر الاتصال بالسيرفر (قد يكون هناك ازدحام مؤقت). يرجى الانتظار قليلًا والمحاولة مرة أخرى.';

async function handleAuthSubmit(e){
  e.preventDefault();
  const submitBtn = document.getElementById('authSubmitBtn');
  if(submitBtn && submitBtn.disabled) return; // يمنع الضغط المتكرر أثناء إرسال سابق لم ينتهِ بعد
  const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
  if(submitBtn){ submitBtn.disabled = true; submitBtn.innerHTML = `<span class="ai-spinner" style="width:16px;height:16px;border-width:2px;margin-left:8px;"></span> جارِ الإرسال...`; }
  try{
    const fd = new FormData(e.target);
    const phone = normalizePhone(fd.get('phone'));
    const password = fd.get('password');
    const msgBox = document.getElementById('authMsg');
    if(!supabaseClient){ msgBox.innerHTML = `<div class="form-msg error">إعدادات الاتصال بقاعدة البيانات غير مكتملة.</div>`; return; }
    if(!isValidPhone(phone)){ msgBox.innerHTML = `<div class="form-msg error">الرجاء إدخال رقم الهاتف الأردني والذي يبدأ ب 07.</div>`; return; }
    const pseudoEmail = phoneToPseudoEmail(phone);
    if(authMode === 'register'){
      const fullName = fd.get('fullName').trim();
      const university = (fd.get('university') || '').trim();
      const major = (fd.get('major') || '').trim();
      if(!major){ msgBox.innerHTML = `<div class="form-msg error">يرجى اختيار التخصص.</div>`; return; }
      if(!university){ msgBox.innerHTML = `<div class="form-msg error">يرجى اختيار الجامعة.</div>`; return; }
      const { data, error } = await supabaseClient.auth.signUp({
        email: pseudoEmail,
        password,
        options: { data: { phone, fullName, university, major } }
      });
      if(error){
        const msg = isNetworkOrServerError(error) ? SERVER_BUSY_MSG
          : /registered|exists/i.test(error.message) ? 'رقم الهاتف هذا مسجّل بالفعل، جرّب تسجيل الدخول بدلًا من ذلك.'
          : 'تعذّر إنشاء الحساب، تأكد أن كلمة المرور 6 أحرف على الأقل.';
        msgBox.innerHTML = `<div class="form-msg error">${msg}</div>`; return;
      }
      if(!data.session){
        msgBox.innerHTML = `<div class="form-msg error">تم إنشاء الحساب، لكن يبدو أن تأكيد البريد مفعّل في إعدادات Supabase. عطّل خيار "Confirm email" من Authentication → Providers → Email ثم أعد المحاولة.</div>`; return;
      }
      await enforceDeviceLock(phone, data.user.id); // أول تسجيل للحساب، يربط هذا الجهاز به تلقائيًا
      state.session = { type:'student', phone, name: fullName, university, major, avatar: null };
      const { error: stErr } = await supabaseClient.from('students').insert({ phone, full_name: fullName, university, major });
      if(stErr) console.error('students insert failed', stErr);
      await loadUserData();
      state.courseFilter = university;
      state.majorFilter = major;
      watchDeviceLock(phone);
      navigate(popAfterLoginRoute() || 'home'); render();
    } else {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email: pseudoEmail, password });
      if(error){
        msgBox.innerHTML = `<div class="form-msg error">${isNetworkOrServerError(error) ? SERVER_BUSY_MSG : 'رقم الهاتف أو كلمة المرور غير صحيحة.'}</div>`;
        return;
      }
      const meta = data.user.user_metadata || {};
      if(meta.accountDeleted){
        await supabaseClient.auth.signOut();
        msgBox.innerHTML = `<div class="form-msg error">هذا الحساب تم حذفه. يمكنك إنشاء حساب جديد من صفحة التسجيل.</div>`;
        return;
      }
      const finalPhone = meta.phone || phone;
      const allowed = await enforceDeviceLock(finalPhone, data.user.id);
      if(!allowed){
        msgBox.innerHTML = `<div class="form-msg error">${ICONS.lock} هذا الحساب مسجَّل دخول بالفعل على جهاز آخر، ولا يمكن استخدام أكثر من جهاز واحد لنفس الحساب. للدخول من هذا الجهاز، تواصل مع الإدارة لإعادة تعيين جهاز حسابك.</div>`;
        return;
      }
      state.session = { type:'student', phone: finalPhone, name: meta.fullName||phone, university: meta.university||null, major: meta.major||null, avatar: meta.avatar||null };
      await loadUserData();
      if(state.session.university) state.courseFilter = state.session.university;
      if(state.session.major) state.majorFilter = state.session.major;
      watchDeviceLock(finalPhone);
      navigate(popAfterLoginRoute() || 'home'); render();
    }
  }catch(e){
    const msgBox = document.getElementById('authMsg');
    if(msgBox) msgBox.innerHTML = `<div class="form-msg error">${SERVER_BUSY_MSG}</div>`;
  }finally{
    if(submitBtn){ submitBtn.disabled = false; submitBtn.innerHTML = originalBtnHtml; }
  }
}

async function handleAdminSubmit(e){
  e.preventDefault();
  const fd = new FormData(e.target);
  const username = fd.get('username').trim();
  const password = fd.get('password');
  const msgBox = document.getElementById('adminMsg');
  if(!supabaseClient){ msgBox.innerHTML = `<div class="form-msg error">إعدادات الاتصال بقاعدة البيانات غير مكتملة.</div>`; return; }
  const pseudoEmail = username.toLowerCase()+'@medora.app';
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email: pseudoEmail, password });
  if(error){ msgBox.innerHTML = `<div class="form-msg error">بيانات دخول المشرف غير صحيحة.</div>`; return; }
  const meta = data.user.user_metadata || {};
  const role = (data.user.app_metadata || {}).role; /* من app_metadata فقط */
  if(role !== 'admin' && role !== 'teacher'){
    await supabaseClient.auth.signOut();
    msgBox.innerHTML = `<div class="form-msg error">هذا الحساب لا يملك صلاحية دخول لوحة التحكم.</div>`; return;
  }
  if(role === 'teacher'){
    const stillActive = state.teachers.some(t=>t.id===data.user.id);
    if(!stillActive){
      await supabaseClient.auth.signOut();
      msgBox.innerHTML = `<div class="form-msg error">تم حذف هذا الحساب من قبل إدارة المنصة، ولم يعد بإمكانك الدخول به.</div>`; return;
    }
    state.session = { type:'teacher', teacherId: data.user.id, username: meta.username||username, name: meta.fullName || 'مدرّس' };
  } else {
    state.session = { type:'admin', username: meta.username||username, name: meta.fullName || 'مشرف المنصة' };
  }
  await loadUserData();
  navigate('home'); render();
}

document.getElementById('mobileToggle').addEventListener('click', ()=>{ document.getElementById('navLinks').classList.toggle('open'); });
document.getElementById('navLinks').addEventListener('click', (e)=>{ if(e.target.tagName === 'A') document.getElementById('navLinks').classList.remove('open'); });

document.body.addEventListener('click', (e)=>{
  const editBtnEl = e.target.closest('[data-edit-content]');
  if(editBtnEl){ modalEditContent(editBtnEl.dataset.editContent); }
});

document.body.addEventListener('click', (e)=>{
  const watchBtn = e.target.closest('.watch-secure');
  if(watchBtn){ toggleSecurePlayer(watchBtn); }
});

(function(){
  const notifBtn = document.getElementById('notifBtn');
  const notifPanel = document.getElementById('notifPanel');
  const notifBadge = document.getElementById('notifBadge');
  notifBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    notifPanel.classList.toggle('open');
    notifBadge.style.display = 'none';
  });
  document.addEventListener('click', (e)=>{
    if(!notifPanel.contains(e.target) && e.target!==notifBtn){
      notifPanel.classList.remove('open');
    }
  });
})();

/* Interactive glass tilt + spotlight effect for course cards */
(function(){
  const MAX_TILT = 10;
  document.body.addEventListener('mousemove', (e)=>{
    const card = e.target.closest && e.target.closest('.course-card');
    if(!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    const rx = ((y / rect.height) - 0.5) * -MAX_TILT;
    const ry = ((x / rect.width) - 0.5) * MAX_TILT;
    card.style.setProperty('--mx', px + '%');
    card.style.setProperty('--my', py + '%');
    card.style.transform = `translateY(-6px) scale(1.02) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  document.body.addEventListener('mouseleave', (e)=>{
    document.querySelectorAll('.course-card').forEach(c=>{ c.style.transform=''; });
  }, true);
  document.body.addEventListener('mouseout', (e)=>{
    const card = e.target.closest && e.target.closest('.course-card');
    if(!card) return;
    const related = e.relatedTarget;
    if(related && card.contains(related)) return;
    card.style.transform = '';
  });
})();

function applyTheme(dark){
  document.body.classList.toggle('dark', !!dark);
  const btn = document.getElementById('themeToggleBtn');
  if(btn) btn.textContent = dark ? '☀️' : '🌙';
}
document.getElementById('themeToggleBtn').addEventListener('click', async ()=>{
  const dark = !document.body.classList.contains('dark');
  applyTheme(dark);
  await setData('darkMode', dark, false);
});

const FONT_SCALE_MAP = { small:0.92, medium:1, large:1.14 };
function applyFontScale(size){
  document.body.style.zoom = FONT_SCALE_MAP[size] || 1;
}

(async function boot(){
  /* دعم الروابط القديمة من نوع #/route (مفضّلات محفوظة، روابط قديمة متداولة):
     إذا وصل المستخدم برابط فيه هاش، نحوّله لمسار عادي عبر History API فورًا. */
  if(location.hash && location.hash.startsWith('#/')){
    const legacyRoute = location.hash.replace('#/', '');
    history.replaceState(null, '', '/' + legacyRoute);
  } else if(!location.pathname || location.pathname === '' ){
    history.replaceState(null, '', '/home');
  }
  const savedLang = await getData('language', 'ar', false);
  LANG = (savedLang === 'en') ? 'en' : 'ar';
  applyLangAttrs();
  render(); // إظهار شاشة التحميل فورًا بدل ترك المحتوى فارغًا أثناء جلب البيانات
  translateSubtree(document.body);
  await initData();
  applyDesignVars(state.design);
  const savedTheme = await getData('darkMode', false, false);
  applyTheme(savedTheme);
  const personalFontScale = await getData('fontScale', null, false);
  if(personalFontScale) applyFontScale(personalFontScale);
  await render();
  window.__PRERENDER_READY__ = true; /* إشارة لسكربت الـ prerender إن الصفحة جاهزة */
})();

/* ---- تنبيه المتصفح الداخلي (واتساب/فيسبوك/إنستغرام...) + طلب تثبيت التخزين ---- */
(function(){
  try{ navigator.storage && navigator.storage.persist && navigator.storage.persist(); }catch(e){}
  if(/FBAN|FBAV|Instagram|WhatsApp|Telegram|; wv\)/i.test(navigator.userAgent)){
    document.addEventListener('DOMContentLoaded', function(){
      const b = document.createElement('div');
      b.style.cssText = 'background:#fff3cd;color:#664d03;padding:10px 14px;text-align:center;font-size:13.5px;position:sticky;top:0;z-index:9999;';
      b.textContent = 'للحصول على أفضل تجربة وتجنّب مشاكل تسجيل الدخول، افتح الموقع من متصفح كروم أو سفاري (اضغط ⋮ ثم "فتح في المتصفح").';
      document.body.prepend(b);
    });
  }
})();
