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

window.pageLab = () => `<div class="lab-wrap" id="labRoot"><span class="loading-dot"></span> جارِ التحميل...</div>`;

window.bindLabEvents = async function(route){
  const root = document.getElementById('labRoot'), mine = ++run;
  const [, courseId, topicId] = parts(route);
  try{
    if(!courseId) return showCourses(root);
    const course = state.courses.find(c => c.id === courseId);
    const topics = must(await supabaseClient.from('lab_topics').select('*').eq('course_id', courseId).order('created_at'));
    if(mine !== run) return;
    const topic = topicId && topics.find(t => t.id === topicId);
    if(topic) await showTopic(root, course, topic, mine);
    else showTopics(root, course, courseId, topics);
  }catch(err){
    console.error(err);
    root.innerHTML = `<div class="empty-state"><h3>تعذّر التحميل</h3><p>${e(err.message)}</p></div>`;
  }
};

function showCourses(root){
  if(!isAdmin()){
    root.innerHTML = '<div class="empty-state"><h3>الصفحة غير متاحة</h3><p>افتح صور اللاب من الرابط اللي وصلك.</p></div>';
    return;
  }
  root.innerHTML = `<h2>🔬 صور اللاب</h2><div class="lab-list">${state.courses.map(c =>
    `<a class="lab-box" href="/lab/${encodeURIComponent(c.id)}"><b>${e(c.title)}</b><span>${e(c.university)}</span></a>`).join('')}</div>`;
}

function showTopics(root, course, courseId, topics){
  const open = t => t.is_free || isAdmin() || isEnrolled(courseId);
  const base = `/lab/${encodeURIComponent(courseId)}`;
  root.innerHTML = `<h2>🔬 ${e(course ? course.title : 'صور اللاب')}</h2>
  ${isAdmin() ? `<div class="lab-box"><div class="lab-row"><input type="text" id="labNew" placeholder="اسم الموضوع الجديد" style="flex:1"><button class="btn solid" id="labAdd">إضافة موضوع</button></div>
    <button class="btn teal small" id="labCopy">نسخ رابط الطلاب</button></div>` : ''}
  <div class="lab-list">${topics.map(t => `<div class="lab-box">
    <b>${open(t) ? '' : '🔒 '}${e(t.title)}</b>${t.is_free ? '<span class="lecture-tier-tag">مجاني</span>' : ''}
    ${open(t) ? `<a class="btn teal solid" href="${base}/${t.id}">${isAdmin() ? 'إدارة الصور' : 'ادرس'}</a>`
      : `<a class="btn" href="/course/${encodeURIComponent(courseId)}">سجّل بالمادة</a>`}
    ${isAdmin() ? `<div class="lab-row"><label><input type="checkbox" data-free="${t.id}" ${t.is_free ? 'checked' : ''}> مجاني</label><button class="btn danger" data-del="${t.id}">حذف</button></div>` : ''}
  </div>`).join('') || '<div class="empty-state">لا توجد مواضيع بعد</div>'}</div>`;
  if(!isAdmin()) return;
  const act = async fn => { try{ await fn(); render(); }catch(err){ alert(err.message); } };
  root.querySelector('#labAdd').onclick = () => {
    const title = root.querySelector('#labNew').value.trim();
    if(title) act(async () => must(await supabaseClient.from('lab_topics').insert({ course_id: courseId, title })));
  };
  root.querySelector('#labCopy').onclick = () => prompt('رابط الطلاب:', location.origin + base);
  root.querySelectorAll('[data-free]').forEach(x => x.onchange = () =>
    act(async () => must(await supabaseClient.from('lab_topics').update({ is_free: x.checked }).eq('id', x.dataset.free))));
  root.querySelectorAll('[data-del]').forEach(x => x.onclick = () => {
    if(!confirm('حذف الموضوع وكل صوره؟')) return;
    act(async () => {
      const imgs = must(await supabaseClient.from('lab_images').select('path').eq('topic_id', x.dataset.del));
      if(imgs.length) must(await supabaseClient.storage.from(BUCKET).remove(imgs.map(i => i.path)));
      must(await supabaseClient.from('lab_topics').delete().eq('id', x.dataset.del));
    });
  });
}

async function showTopic(root, course, topic, mine){
  const imgs = must(await supabaseClient.from('lab_images').select('*').eq('topic_id', topic.id).order('position'));
  const signed = imgs.length ? must(await supabaseClient.storage.from(BUCKET).createSignedUrls(imgs.map(i => i.path), 14400)) : [];
  if(mine !== run) return;
  const url = Object.fromEntries(signed.map(s => [s.path, s.signedUrl]));
  const who = state.session ? `${state.session.name} - ${state.session.phone || ''}` : 'MEDORA';
  const admin = isAdmin();
  root.innerHTML = `${admin ? `<div class="breadcrumb"><a href="/lab/${encodeURIComponent(topic.course_id)}">→ كل المواضيع</a></div>` : ''}
  <h2>${e(topic.title)} (${imgs.length})</h2>
  ${admin ? `<button class="btn teal small" id="labCopyTopic">نسخ رابط هذا الموضوع</button><div class="lab-box"><label>ارفع الصور (اختر كل صور الموضوع مرة وحدة)<input type="file" id="labFiles" accept="image/*" multiple></label><span id="labStatus"></span>
    <details><summary>لصق الشروحات من Excel</summary><p>سطر لكل صورة: اسم الملف ثم Tab ثم الشرح (انسخ عمودين من Excel)</p><textarea id="labBulk" rows="6"></textarea><button class="btn teal small" id="labBulkSave">حفظ الشروحات</button></details>
    <details><summary>استيراد الشرح من ملف JSON</summary><p>رقم n بالملف هو رقم الصورة بالصفحة. الشرح الموجود لنفس الرقم بينستبدل.</p><input type="file" id="labJson" accept=".json,application/json"></details></div>`
  : `<button class="btn teal" id="labQuiz">${quiz ? 'إظهار الشرح' : '🧠 اختبر حالك'}</button>`}
  ${imgs.map(i => `<div class="lab-box lab-fig" data-id="${i.id}"><small>صورة ${i.position}${admin ? ' · ' + e(i.file_name) : ''}</small>
    <div style="position:relative"><img loading="lazy" draggable="false" src="${e(url[i.path])}" alt=""><div class="lab-wm">${e(who)}</div></div>
    ${admin ? `<textarea rows="3" placeholder="شرح الصورة">${e(i.caption)}</textarea><div class="lab-row"><span class="lab-saved"></span><button class="btn danger">حذف الصورة</button></div>`
    : `${quiz ? '<button class="btn small lab-reveal">إظهار الجواب</button>' : ''}<div class="lab-cap ${quiz ? 'hidden' : ''}">${fmt(i.caption)}</div>`}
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
    fig.querySelector('.btn.danger').onclick = async () => {
      if(!confirm('حذف الصورة؟')) return;
      try{
        must(await supabaseClient.storage.from(BUCKET).remove([img.path]));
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
      for(const [img, x] of good) await save(img.id, x.caption);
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
