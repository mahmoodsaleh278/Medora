/* MEDORA — صور اللاب: /lab  ثم /lab/<courseId>  ثم /lab/<courseId>/<topicId> */
(function(){
const css = `.lab-wrap{max-width:900px;margin:0 auto;padding:32px 16px}
.lab-list{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));margin-top:18px}
.lab-box{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:10px}
.lab-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.lab-fig{position:relative;margin-top:18px;user-select:none}
.lab-fig img{width:100%;min-height:200px;object-fit:contain;border-radius:10px;cursor:zoom-in;-webkit-touch-callout:none}
.lab-wm{position:absolute;top:40%;left:0;right:0;text-align:center;transform:rotate(-20deg);pointer-events:none;color:rgba(255,255,255,.4);text-shadow:0 0 3px rgba(0,0,0,.5);font-weight:800}
.lab-cap{white-space:pre-wrap}
.lab-cap table{border-collapse:collapse;width:100%;white-space:normal}.lab-cap td{border:1px solid var(--border);padding:6px 10px}
.lab-wrap textarea,.lab-wrap input[type=text],.lab-wrap select{width:100%;padding:10px;border:1.5px solid var(--border);border-radius:10px;font-family:inherit;background:var(--card);color:var(--text)}
.lab-zoom{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.94);overflow:auto;display:flex;cursor:zoom-out}
.lab-zoom img{margin:auto;max-width:100%;max-height:100%}`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

const BUCKET = 'lab';
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const isAdmin = () => !!(state.session && state.session.type === 'admin');
const parts = route => route.split('?')[0].split('/').map(decodeURIComponent);
const must = r => { if(r.error) throw r.error; return r.data; };
let quiz = false, run = 0;
/* نص عادي، والأسطر اللي بتبدأ وبتنتهي بـ | بتصير جدول */
const fmt = text => e(text).replace(/(^\|.*\|[ \t\r]*(\n|$))+/gm, block => '<table>' + block.trim().split('\n')
  .filter(l => !/^[|\s:-]+$/.test(l))
  .map(l => '<tr>' + l.trim().slice(1, -1).split('|').map(c => `<td>${c.trim()}</td>`).join('') + '</tr>').join('') + '</table>');

/* الشرح العربي بينحفظ بنفس حقل caption بعد سطر [AR]، فما بدنا تعديل على قاعدة البيانات */
/* صور داخل الشرح: سطر بالشكل [img:المسار] */
const IMG_TAG = /\[img:([^\]\n]+)\]/g;
const refs = text => [...String(text || '').matchAll(IMG_TAG)].map(m => m[1].trim());
async function uploadImg(topicId, file){
  const blob = await compress(file);
  const path = `${topicId}/${crypto.randomUUID()}.${blob.type.split('/')[1]}`;
  must(await supabaseClient.storage.from(BUCKET).upload(path, blob, { contentType: blob.type }));
  return path;
}
/* التفسير المفصّل (نفس شكل بنك الأسئلة) بينحفظ: [EX] وبعده JSON */
const joinCap = x => (x.explanation && typeof x.explanation === 'object' ? '[EX]' + JSON.stringify(x.explanation) : String(x.caption || x.explanation || '')) + (x.caption_ar ? `\n[AR]\n${x.caption_ar}` : '');
const body = (text, rich) => {
  if(!text.startsWith('[EX]')) return `<div dir="auto">${rich(text)}</div>`;
  const end = text.lastIndexOf('}') + 1;
  try{
    const html = buildExplanationHtml(JSON.parse(text.slice(4, end)), []);
    return `<div class="q-explain-body" dir="auto">${html}</div>${rich(text.slice(end).trim())}`;
  }catch(err){ return `<div dir="auto">${rich(text)}</div>`; }
};
const capHtml = (text, url) => {
  const tags = html => html.replace(IMG_TAG, (m, path) => url[path.trim()] ? `<img loading="lazy" draggable="false" src="${e(url[path.trim()])}" alt="">` : '');
  const rich = t => tags(fmt(t));
  const [en, ...rest] = String(text || '').split('[AR]');
  const ar = rest.join('[AR]').trim();
  return tags(body(en.trim(), fmt)) + (ar ? `<details><summary class="btn small">اشرحلي بالعربي</summary><div dir="rtl">${rich(ar)}</div></details>` : '');
};

window.pageLab = () => `<div class="lab-wrap" id="labRoot"><span class="loading-dot"></span> جارِ التحميل...</div>`;

window.bindLabEvents = async function(route){
  const root = document.getElementById('labRoot'), mine = ++run;
  const [, courseId, topicId] = parts(route);
  if(!state.session){
    if(courseId) sessionStorage.setItem('labReturn', route);
    root.innerHTML = '<div class="empty-state"><h3>سجّل دخولك أولاً</h3><p>صور اللاب متاحة للمسجّلين فقط.</p><a class="btn solid" href="/login">تسجيل الدخول</a></div>';
    return;
  }
  try{
    if(!courseId) return showCourses(root);
    const course = state.courses.find(c => c.id === courseId);
    const topics = must(await supabaseClient.from('lab_topics').select('*').eq('course_id', courseId).order('created_at'));
    if(mine !== run) return;
    const ids = (topicId || '').split(',');
    const chosen = topics.filter(t => ids.includes(t.id) && (t.is_free || isAdmin() || isEnrolled(courseId)));
    if(chosen.length) await showTopic(root, course, chosen, mine);
    else if(!isAdmin()) await showStudentList(root, course, courseId, topics, mine);
    else showTopics(root, course, courseId, topics);
  }catch(err){
    console.error(err);
    root.innerHTML = `<div class="empty-state"><h3>تعذّر التحميل</h3><p>${e(err.message)}</p></div>`;
  }
};

const picker = id => `<label>المادة<select id="labCourse"><option value="">— اختر المادة —</option>${state.courses.map(c =>
  `<option value="${e(c.id)}" ${c.id === id ? 'selected' : ''}>${e(c.title)} — ${e(c.university)}</option>`).join('')}</select></label>`;
const bindPicker = root => root.querySelector('#labCourse').onchange = ev =>
  navigate(ev.target.value ? `lab/${encodeURIComponent(ev.target.value)}` : 'lab');
const SAMPLE = '[{"title":"العنوان الكبير","subtitle":"العنوان الفرعي","images":[{"file":"1.jpg","explanation":{"concept":"...","pearl":"..."},"caption_ar":"شرح مختصر"}]}]';
const fileKey = s => String(s).trim().toLowerCase().replace(/\.[a-z0-9]+$/, '');

/* استيراد JSON + صور: بيعمل المواضيع حسب العناوين ويوزّع الصور والشرح عليها */
async function importJson(root, courseId, topics){
  const btn = root.querySelector('#labImport'), status = root.querySelector('#labImportStatus');
  try{
    const jsonFile = root.querySelector('#labJsonFile').files[0];
    const text = (jsonFile ? await jsonFile.text() : root.querySelector('#labJsonText').value)
      .trim().replace(/^```(json)?|```$/g, '');
    if(!text) throw new Error('الصق نص JSON أو اختر ملف');
    const data = JSON.parse(text);
    const list = Array.isArray(data) ? data : data.topics;
    if(!Array.isArray(list) || list.some(t => !String(t.title || '').trim() || !Array.isArray(t.images)))
      throw new Error('كل عنصر لازم يكون فيه title و images');
    const files = [...root.querySelector('#labImportFiles').files];
    const byName = new Map(files.map(f => [fileKey(f.name), f]));
    const missing = [], used = new Set();
    const plan = list.map(t => ({ title: [t.title, t.subtitle].map(v => String(v || '').trim()).filter(Boolean).join(' :: '), images: t.images.flatMap(x => {
      const file = byName.get(fileKey(x.file));
      if(!file){ missing.push(x.file); return []; }
      used.add(file);
      for(const name of refs(joinCap(x))){
        const extra = byName.get(fileKey(name));
        if(extra) used.add(extra); else missing.push(name);
      }
      return [{ file, caption: joinCap(x) }];
    }) }));
    const unused = files.filter(f => !used.has(f)).map(f => f.name);
    if(!confirm(`${plan.map(t => `• ${t.title}: ${t.images.length} صورة`).join('\n')}`
      + (missing.length ? `\n\nصور مذكورة بالـ JSON وما اخترتها: ${missing.join('، ')}` : '')
      + (unused.length ? `\n\nصور اخترتها ومش مذكورة: ${unused.join('، ')}` : '') + '\n\nمتابعة؟')) return;
    btn.disabled = true;
    const failed = [];
    for(const t of plan){
      let topic = topics.find(x => x.title.trim() === t.title);
      if(!topic){
        topic = must(await supabaseClient.from('lab_topics').insert({ course_id: courseId, title: t.title }).select().single());
        topics.push(topic);
      }
      const old = must(await supabaseClient.from('lab_images').select('file_name,position').eq('topic_id', topic.id));
      const have = new Set(old.map(i => i.file_name));
      let pos = old.reduce((m, i) => Math.max(m, i.position), 0);
      for(const { file, caption } of t.images){
        if(have.has(file.name)) continue;
        status.textContent = `${t.title}: جارِ رفع ${file.name}... لا تسكر الصفحة`;
        try{
          const path = await uploadImg(topic.id, file);
          let text = caption;
          for(const name of refs(caption)){
            const extra = byName.get(fileKey(name));
            if(extra) text = text.replace(`[img:${name}]`, `[img:${await uploadImg(topic.id, extra)}]`);
          }
          must(await supabaseClient.from('lab_images').insert({ topic_id: topic.id, path, file_name: file.name, position: ++pos, caption: text }));
          have.add(file.name);
        }catch(err){ console.error(err); failed.push(file.name); }
      }
    }
    alert(failed.length ? 'ما انرفعت: ' + failed.join('، ') : 'تم الاستيراد ✓');
    render();
  }catch(err){ alert('تعذّر الاستيراد: ' + err.message); }
  finally{ btn.disabled = false; status.textContent = ''; }
}

function showCourses(root){
  if(!isAdmin()){
    root.innerHTML = '<div class="empty-state"><h3>الصفحة غير متاحة</h3><p>افتح صور اللاب من الرابط اللي وصلك.</p></div>';
    return;
  }
  root.innerHTML = `<h2>🔬 صور اللاب</h2><div class="lab-box">${picker('')}</div>`;
  bindPicker(root);
}

/* "العنوان الكبير :: العنوان الفرعي" */
const splitTitle = title => { const [main, ...sub] = String(title).split('::'); return [main.trim(), sub.join('::').trim() || main.trim()]; };

async function showStudentList(root, course, courseId, topics, mine){
  const count = {};
  for(let from = 0; topics.length; from += 1000){
    const rows = must(await supabaseClient.from('lab_images').select('topic_id').in('topic_id', topics.map(t => t.id)).order('id').range(from, from + 999));
    rows.forEach(r => count[r.topic_id] = (count[r.topic_id] || 0) + 1);
    if(rows.length < 1000) break;
  }
  if(mine !== run) return;
  const groups = new Map();
  topics.forEach(t => { const [main, sub] = splitTitle(t.title); if(!groups.has(main)) groups.set(main, []); groups.get(main).push({ ...t, sub }); });
  const open = t => t.is_free || isEnrolled(courseId);
  root.innerHTML = `<h2>🔬 ${e(course ? course.title : 'صور اللاب')}</h2>
  ${[...groups].map(([main, subs]) => `<details class="lab-box" style="display:block;margin-top:12px">
    <summary style="cursor:pointer"><b>${e(main)}</b> — ${subs.reduce((n, t) => n + (count[t.id] || 0), 0)} سلايد</summary>
    <label style="display:block;margin-top:12px"><input type="checkbox" class="lab-all"> <b>تحديد الكل</b></label>
    ${subs.map(t => `<label style="display:block;margin-top:8px"><input type="checkbox" class="lab-pick" value="${t.id}" ${open(t) ? '' : 'disabled'}> ${open(t) ? '' : '🔒 '}${e(t.sub)} (${count[t.id] || 0})</label>`).join('')}
  </details>`).join('') || '<div class="empty-state">لا توجد مواضيع بعد</div>'}
  ${topics.some(t => !open(t)) ? `<p><a href="/course/${encodeURIComponent(courseId)}">🔒 سجّل بالمادة لفتح المقفول</a></p>` : ''}
  <button class="btn teal solid" id="labStart" style="margin-top:16px" disabled>ابدأ الدراسة</button>`;
  const start = root.querySelector('#labStart');
  const picked = () => [...root.querySelectorAll('.lab-pick:checked')].map(x => x.value);
  root.onchange = ev => {
    if(ev.target.classList.contains('lab-all'))
      ev.target.closest('details').querySelectorAll('.lab-pick:not(:disabled)').forEach(x => x.checked = ev.target.checked);
    start.disabled = !picked().length;
  };
  start.onclick = () => navigate(`lab/${encodeURIComponent(courseId)}/${picked().join(',')}`);
}

/* أمر جاهز للذكاء الاصطناعي: رقم البداية وعناوين المادة بيتحدثوا من قاعدة البيانات وقت النسخ */
async function copyPrompt(course, topics){
  const rows = [];
  for(let from = 0; topics.length; from += 1000){
    const page = must(await supabaseClient.from('lab_images').select('file_name').in('topic_id', topics.map(t => t.id)).order('id').range(from, from + 999));
    rows.push(...page);
    if(page.length < 1000) break;
  }
  const next = rows.reduce((m, r) => Math.max(m, parseInt(r.file_name, 10) || 0), rows.length) + 1;
  const titles = topics.map(t => `- ${splitTitle(t.title).join(' :: ')}`).join('\n') || '(لا يوجد بعد)';
  const sample = [{ title: 'العنوان الكبير', subtitle: 'العنوان الفرعي', images: [{ file: `${next}.jpg`,
    explanation: { warning: '...', concept: '...', sections: [{ title: '...', items: ['...'] }], tables: [{ title: 'Comparison', headers: ['Feature', 'This', 'Similar'], rows: [['...', '...', '...']] }], mnemonic: 'only if a real one exists', pearl: '...', takeaway: '...' },
    caption_ar: 'شرح عربي مختصر' }] }];
  const text = `اشتغل صور اللاب المرفقة لمادة ${course ? course.title : ''}.
الموجود بالموقع: ${rows.length} صورة. رقّم الصور الجديدة ابتداءً من ${next} (${next}.jpg ثم ${next + 1}.jpg ...)، ورجّعلي الصور بالأسماء الجديدة مع ملف JSON.
العناوين الموجودة (استخدمها بنفس الكتابة، والصيغة: كبير :: فرعي):
${titles}
الشرح بالإنجليزي ومفصّل مع مقارنات، بنفس أسلوب تفسير بنك الأسئلة، وشرح عربي مختصر. إذا مش متأكد من صورة ابدأ concept بـ "Needs review".
صيغة JSON:
${JSON.stringify(sample, null, 2)}`;
  try{ await navigator.clipboard.writeText(text); alert(`انتسخ ✓ الترقيم بيبدأ من ${next}`); }
  catch(err){ prompt('انسخ النص:', text); }
}

function showTopics(root, course, courseId, topics){
  const open = t => t.is_free || isAdmin() || isEnrolled(courseId);
  const base = `/lab/${encodeURIComponent(courseId)}`;
  root.innerHTML = `<h2>🔬 ${e(course ? course.title : 'صور اللاب')}</h2>
  ${isAdmin() ? `<div class="lab-box">${picker(courseId)}
    <div class="lab-row"><input type="text" id="labMain" placeholder="العنوان الكبير" style="flex:1"><input type="text" id="labNew" placeholder="العنوان الفرعي" style="flex:1"><button class="btn solid" id="labAdd">إضافة موضوع</button></div>
    <details><summary>استيراد JSON (مواضيع + صور + شرح)</summary>
      <p>الصيغة:</p><p dir="ltr"><code>${e(SAMPLE)}</code></p>
      <label>١. اختر كل الصور<input type="file" id="labImportFiles" accept="image/*" multiple></label>
      <label>٢. ملف JSON<input type="file" id="labJsonFile" accept=".json,application/json"></label>
      <textarea id="labJsonText" rows="7" dir="ltr" placeholder="أو الصق نص JSON هون"></textarea>
      <button class="btn teal solid" id="labImport">استيراد</button> <span id="labImportStatus"></span></details>
    <button class="btn teal small" id="labCopy">نسخ رابط الطلاب</button> <button class="btn small" id="labPrompt">📋 نسخ صيغة الذكاء الاصطناعي</button></div>` : ''}
  <div class="lab-list">${topics.map(t => `<div class="lab-box">
    <b>${open(t) ? '' : '🔒 '}${e(t.title)}</b>${t.is_free ? '<span class="lecture-tier-tag">مجاني</span>' : ''}
    ${open(t) ? `<a class="btn teal solid" href="${base}/${t.id}">${isAdmin() ? 'إدارة الصور' : 'ادرس'}</a>`
      : `<a class="btn" href="/course/${encodeURIComponent(courseId)}">سجّل بالمادة</a>`}
    ${isAdmin() ? `<div class="lab-row"><label><input type="checkbox" data-free="${t.id}" ${t.is_free ? 'checked' : ''}> مجاني</label><button class="btn danger" data-del="${t.id}">حذف</button></div>` : ''}
  </div>`).join('') || '<div class="empty-state">لا توجد مواضيع بعد</div>'}</div>`;
  if(!isAdmin()) return;
  bindPicker(root);
  root.querySelector('#labPrompt').onclick = () => copyPrompt(course, topics).catch(err => alert(err.message));
  root.querySelector('#labImport').onclick = () => importJson(root, courseId, topics);
  const act = async fn => { try{ await fn(); render(); }catch(err){ alert(err.message); } };
  root.querySelector('#labAdd').onclick = () => {
    const title = [root.querySelector('#labMain').value.trim(), root.querySelector('#labNew').value.trim()].filter(Boolean).join(' :: ');
    if(title) act(async () => must(await supabaseClient.from('lab_topics').insert({ course_id: courseId, title })));
  };
  root.querySelector('#labCopy').onclick = () => prompt('رابط الطلاب:', location.origin + base);
  root.querySelectorAll('[data-free]').forEach(x => x.onchange = () =>
    act(async () => must(await supabaseClient.from('lab_topics').update({ is_free: x.checked }).eq('id', x.dataset.free))));
  root.querySelectorAll('[data-del]').forEach(x => x.onclick = () => {
    if(!confirm('حذف الموضوع وكل صوره؟')) return;
    act(async () => {
      const imgs = must(await supabaseClient.from('lab_images').select('path,caption').eq('topic_id', x.dataset.del));
      if(imgs.length) must(await supabaseClient.storage.from(BUCKET).remove(imgs.flatMap(i => [i.path, ...refs(i.caption)])));
      must(await supabaseClient.from('lab_topics').delete().eq('id', x.dataset.del));
    });
  });
}

async function showTopic(root, course, chosen, mine){
  const topic = chosen[0];
  const order = chosen.map(t => t.id);
  const imgs = must(await supabaseClient.from('lab_images').select('*').in('topic_id', order).order('position'))
    .sort((a, b) => order.indexOf(a.topic_id) - order.indexOf(b.topic_id) || a.position - b.position);
  const signed = imgs.length ? must(await supabaseClient.storage.from(BUCKET).createSignedUrls([...new Set(imgs.flatMap(i => [i.path, ...refs(i.caption)]))], 14400)) : [];
  if(mine !== run) return;
  const url = Object.fromEntries(signed.map(s => [s.path, s.signedUrl]));
  const who = state.session ? `${state.session.name} - ${state.session.phone || ''}` : 'MEDORA';
  const admin = isAdmin();
  root.innerHTML = `<div class="breadcrumb"><a href="/lab/${encodeURIComponent(topic.course_id)}">→ كل المواضيع</a></div>
  <h2>${e(chosen.length > 1 ? (course ? course.title : 'صور اللاب') : topic.title)} (${imgs.length})</h2>
  ${admin ? `<button class="btn teal small" id="labCopyTopic">نسخ رابط هذا الموضوع</button><div class="lab-box"><label>ارفع الصور (اختر كل صور الموضوع مرة وحدة)<input type="file" id="labFiles" accept="image/*" multiple></label><span id="labStatus"></span>
    <details><summary>لصق الشروحات من Excel</summary><p>سطر لكل صورة: اسم الملف ثم Tab ثم الشرح (انسخ عمودين من Excel)</p><textarea id="labBulk" rows="6"></textarea><button class="btn teal small" id="labBulkSave">حفظ الشروحات</button></details>
    <details><summary>استيراد الشرح من ملف JSON</summary><p>رقم n بالملف هو رقم الصورة بالصفحة. الشرح الموجود لنفس الرقم بينستبدل.</p><input type="file" id="labJson" accept=".json,application/json"></details></div>`
  : `<button class="btn teal" id="labQuiz">${quiz ? 'إظهار الشرح' : '🧠 اختبر حالك'}</button>`}
  ${imgs.map((i, n) => `${chosen.length > 1 && (!n || imgs[n - 1].topic_id !== i.topic_id) ? `<h3 style="margin-top:28px">${e(chosen.find(t => t.id === i.topic_id).title.replace('::', '—'))}</h3>` : ''}<div class="lab-box lab-fig" data-id="${i.id}"><small>صورة ${i.position}${admin ? ' · ' + e(i.file_name) : ''}</small>
    <div style="position:relative"><img loading="lazy" draggable="false" src="${e(url[i.path])}" alt=""><div class="lab-wm">${e(who)}</div></div>
    ${admin ? `<textarea rows="5" placeholder="شرح الصورة">${e(i.caption)}</textarea><label>أضف صورة للشرح<input type="file" class="lab-extra" accept="image/*"></label><details><summary>معاينة الشرح</summary>${capHtml(i.caption, url)}</details><div class="lab-row"><span class="lab-saved"></span><button class="btn danger">حذف الصورة</button></div>`
    : `${quiz ? '<button class="btn small lab-reveal">إظهار الجواب</button>' : ''}<div class="lab-cap ${quiz ? 'hidden' : ''}">${capHtml(i.caption, url)}</div>`}
  </div>`).join('')}`;

  root.querySelectorAll('.lab-fig img').forEach(img => {
    img.oncontextmenu = ev => ev.preventDefault();
    img.onclick = () => {
      document.body.insertAdjacentHTML('beforeend', `<div class="lab-zoom"><img src="${e(img.src)}" alt=""><div class="lab-wm">${e(who)}</div></div>`);
      const z = document.body.lastElementChild;
      z.onclick = () => z.remove();
      z.oncontextmenu = ev => ev.preventDefault();
    };
  });
  if(!admin){
    root.querySelector('#labQuiz').onclick = () => { quiz = !quiz; render(); };
    root.querySelectorAll('.lab-reveal').forEach(b => b.onclick = () => { b.nextElementSibling.classList.remove('hidden'); b.remove(); });
    return;
  }
  root.querySelector('#labCopyTopic').onclick = () =>
    prompt('رابط الموضوع:', `${location.origin}/lab/${encodeURIComponent(topic.course_id)}/${topic.id}`);
  const save = async (id, caption) => must(await supabaseClient.from('lab_images').update({ caption }).eq('id', id));
  root.querySelectorAll('.lab-fig').forEach(fig => {
    const img = imgs.find(i => i.id === fig.dataset.id), note = fig.querySelector('.lab-saved');
    fig.querySelector('textarea').onchange = async ev => {
      try{ await save(img.id, ev.target.value); img.caption = ev.target.value; note.textContent = '✓ انحفظ'; }
      catch(err){ note.textContent = 'ما انحفظ: ' + err.message; }
    };
    fig.querySelector('.lab-extra').onchange = async ev => {
      try{
        note.textContent = 'جارِ الرفع...';
        const tag = `[img:${await uploadImg(topic.id, ev.target.files[0])}]`;
        const [en, ...ar] = fig.querySelector('textarea').value.split('[AR]');
        await save(img.id, [`${en.trimEnd()}\n${tag}\n`, ...ar].join('[AR]'));
        render();
      }catch(err){ note.textContent = 'ما انرفعت: ' + err.message; }
    };
    fig.querySelector('.btn.danger').onclick = async () => {
      if(!confirm('حذف الصورة؟')) return;
      try{
        must(await supabaseClient.storage.from(BUCKET).remove([img.path, ...refs(img.caption)]));
        must(await supabaseClient.from('lab_images').delete().eq('id', img.id));
        fig.remove();
      }catch(err){ alert(err.message); }
    };
  });
  root.querySelector('#labBulkSave').onclick = async () => {
    const key = s => s.trim().toLowerCase().replace(/\.[a-z0-9]+$/, '');
    let done = 0; const missed = [];
    try{
      for(const line of root.querySelector('#labBulk').value.split('\n').filter(l => l.trim())){
        const [name, ...rest] = line.split('\t');
        const img = imgs.find(i => key(i.file_name) === key(name));
        if(!img || !rest.length){ missed.push(name); continue; }
        await save(img.id, rest.join(' ').trim()); done++;
      }
      alert(`انحفظ ${done}` + (missed.length ? `\nما لقيت: ${missed.join('، ')}` : ''));
      render();
    }catch(err){ alert(err.message); }
  };
  root.querySelector('#labJson').onchange = async ev => {
    try{
      const items = JSON.parse(await ev.target.files[0].text());
      if(!Array.isArray(items)) throw new Error('الملف لازم يكون قائمة [ ... ]');
      const pairs = items.map(x => [imgs.find(i => i.position === x.n), x]);
      const bad = pairs.filter(([img, x]) => !img || typeof x.caption !== 'string').map(([, x]) => x.n);
      const good = pairs.filter(([img, x]) => img && typeof x.caption === 'string');
      if(!confirm(`رح ينحفظ شرح ${good.length} صورة${bad.length ? `، وفي أرقام ما إلها صورة أو شرح: ${bad.join(', ')}` : ''}. متابعة؟`)) return;
      for(const [img, x] of good) await save(img.id, joinCap(x));
      render();
    }catch(err){ alert('تعذّر الاستيراد: ' + err.message); }
    finally{ ev.target.value = ''; }
  };
  root.querySelector('#labFiles').onchange = async ev => {
    const input = ev.target, status = root.querySelector('#labStatus');
    const files = [...input.files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    let pos = imgs.reduce((m, i) => Math.max(m, i.position), 0);
    const failed = [];
    input.disabled = true;
    for(const [n, file] of files.entries()){
      status.textContent = `جارِ رفع ${n + 1} من ${files.length}... لا تسكر الصفحة`;
      try{
        const blob = await compress(file);
        const path = `${topic.id}/${crypto.randomUUID()}.${blob.type.split('/')[1]}`;
        must(await supabaseClient.storage.from(BUCKET).upload(path, blob, { contentType: blob.type }));
        must(await supabaseClient.from('lab_images').insert({ topic_id: topic.id, path, file_name: file.name, position: ++pos }));
      }catch(err){ console.error(err); failed.push(file.name); }
    }
    if(failed.length) alert('ما انرفعت: ' + failed.join('، '));
    render();
  };
}

/* تصغير لأقصى بعد 1600px قبل الرفع */
async function compress(file){
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  x.drawImage(bmp, 0, 0, c.width, c.height);
  const to = type => new Promise(res => c.toBlob(res, type, .82));
  let out = await to('image/webp');
  if(!out || out.type !== 'image/webp') out = await to('image/jpeg');
  return out;
}
})();
