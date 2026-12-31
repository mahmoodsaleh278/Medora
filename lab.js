<!DOCTYPE html>
<html lang="ar" dir="rtl" translate="no" class="notranslate">
<head>
<script>
/* ====== GitHub Pages SPA redirect decoder ======
   404.html بيحوّل أي رابط مباشر مثل /courses إلى:
   /?/courses  (لأن GitHub Pages ما بيقدر يعمل rewrite على مستوى السيرفر).
   هالسكربت لازم يشتغل قبل أي راوتر آخر: يقرأ الشكل /?/courses ويرجّعه
   لمساره الطبيعي /courses عبر history.replaceState بدون أي فلاش أو تحميل صفحة إضافية. */
(function(l){
  if(l.search && l.search[1] === '/'){
    var decoded = l.search.slice(1).split('&').map(function(s){ return s.replace(/~and~/g, '&'); }).join('?');
    window.history.replaceState(null, null, l.pathname.slice(0, -1) + decoded + l.hash);
  }
})(window.location);
</script>
<meta charset="UTF-8">
<!-- يخلي أي مسار نسبي بالصفحة (styles.css, app.js, ...) يترجم دايمًا من جذر
     الموقع بغض النظر عن المسار الحالي (مثلاً /courses)، عشان ما تنكسر
     الملفات عند عمل Refresh على مسار داخلي -->
<base href="/">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="google" content="notranslate">
<meta http-equiv="Content-Language" content="ar">
<title>MEDORA | أكاديمية طلاب التخصصات الطبية في الأردن</title>
<!-- ====== وسوم SEO/Meta الأساسية — يتم تحديثها ديناميكيًا عند كل تنقّل عبر updateSeoMeta() بدل React Helmet ====== -->
<meta id="metaDescription" name="description" content="منصة MEDORA (أكاديمية) لطلاب التخصصات الطبية في الأردن — تمريض، طب أسنان: شرح، دورات، محاضرات، ملخصات، وبنك أسئلة تفاعلي لكل الجامعات.">
<meta id="metaRobots" name="robots" content="index,follow">
<link id="metaCanonical" rel="canonical" href="">
<meta id="metaOgTitle" property="og:title" content="MEDORA | أكاديمية طلاب التخصصات الطبية في الأردن">
<meta id="metaOgDescription" property="og:description" content="منصة MEDORA (أكاديمية) لطلاب التخصصات الطبية في الأردن — تمريض، طب أسنان: شرح، دورات، محاضرات، ملخصات، وبنك أسئلة تفاعلي لكل الجامعات.">
<meta id="metaOgUrl" property="og:url" content="">
<meta property="og:type" content="website">
<meta property="og:locale" content="ar_AR">
<meta id="metaOgImage" property="og:image" content="/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta id="metaTwitterTitle" name="twitter:title" content="MEDORA | أكاديمية طلاب التخصصات الطبية في الأردن">
<meta id="metaTwitterDescription" name="twitter:description" content="منصة MEDORA (أكاديمية) لطلاب التخصصات الطبية في الأردن — تمريض، طب أسنان: شرح، دورات، محاضرات، ملخصات، وبنك أسئلة تفاعلي لكل الجامعات.">
<meta id="metaTwitterImage" name="twitter:image" content="/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<!-- ====== بيانات هيكلية Schema.org — تساعد غوغل يفهم هوية المنصة بدقة (الاسم، النوع، الموقع الجغرافي، حسابات التواصل) ====== -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "MEDORA",
  "alternateName": ["ميدورا", "MEDORA Academy", "أكاديمية ميدورا"],
  "description": "منصة MEDORA (أكاديمية) تعليمية أردنية لطلاب التخصصات الطبية — تمريض وطب أسنان: شرح، دورات، محاضرات، ملخصات، وبنك أسئلة تفاعلي لكل الجامعات.",
  "url": "https://www.medora-academy.com",
  "logo": "https://mihbguavqplpwaabwbbu.supabase.co/storage/v1/object/public/assets/logo-medora.jpg",
  "image": "https://www.medora-academy.com/og-image.jpg",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "JO"
  },
  "areaServed": "JO",
  "sameAs": [
    "https://web.facebook.com/profile.php?id=61591931514506&locale=ar_AR",
    "https://www.youtube.com/@MEDORA_Academy",
    "https://www.instagram.com/medora___academy",
    "https://t.me/MEDORACADEMY",
    "https://wa.me/962781492144"
  ]
}
</script>
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://mihbguavqplpwaabwbbu.supabase.co">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&family=Aref+Ruqaa:wght@700&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<!-- ملاحظة: xlsx.js / html2pdf.js / tus.min.js انشالت من هون — كانت تتحمّل إجباريًا
     لكل زائر رغم إنها تُستخدم فقط بلحظات محددة بلوحة التحكم (تصدير/استيراد إكسيل،
     تصدير PDF، رفع فيديو). هلأ بتتحمّل تلقائيًا وكسوليًا من app.js فقط أول مرة
     تُستخدم فعليًا (عبر ensureXlsxLib/ensureHtml2PdfLib/ensureTusLib)، فيخف حجم
     أول تحميل بشكل ملموس لكل الطلاب اللي أصلاً ما بيستخدموها. -->
<link rel="stylesheet" href="/styles.css?v=10">
</head>
<body class="notranslate" translate="no">

<header>
  <div class="nav-wrap">
    <div class="brand">
      <img src="https://mihbguavqplpwaabwbbu.supabase.co/storage/v1/object/public/assets/logo-medora.jpg" alt="MEDORA logo">
      <span class="wordmark">MED<span>O</span>RA</span>
    </div>
    <button class="mobile-toggle" id="mobileToggle" aria-label="فتح القائمة">☰</button>
    <nav class="links" id="navLinks">
      <a href="/home" data-route="home">الصفحة الرئيسية</a>
      <a href="/courses" data-route="courses">الدورات</a>
      <a href="/bank" data-route="bank" id="navBankLink">بنك الأسئلة</a>
      <a href="/store" data-route="store" id="navStoreLink" class="hidden">🛍️ MEDIX STORE</a>
      <a href="/lab" data-route="lab" id="navLabLink" class="hidden">🔬 صور اللاب</a>
      <a href="/about" data-route="about">من نحن</a>
      <a href="/contact" data-route="contact">تواصل معنا</a>
      <a href="/my-courses" data-route="my-courses" id="navMyCoursesLink" class="hidden">دوراتي</a>
      <a href="/my-courses" data-route="my-courses" id="navMyTeachCoursesLink" class="hidden">موادي</a>
      <a href="/student-space" data-route="student-space" id="navStudentSpaceLink" class="hidden">مساحة الطالب</a>
      <a href="/admin-analytics" data-route="admin-analytics" id="navAnalyticsLink" class="hidden">📊 التحليلات</a>
      <a href="/admin-coupons" data-route="admin-coupons" id="navCouponsLink" class="hidden">🎟️ الكوبونات</a>
      <a href="/admin-exams" data-route="admin-exams" id="navExamsLink" class="hidden">📝 الاختبارات</a>
      <a href="/login" data-route="login" id="navLoginLink">تسجيل الدخول</a>
    </nav>
    <div class="nav-actions">
      <div class="notif-wrap">
        <button class="icon-toggle" id="notifBtn" aria-label="مركز الإشعارات" title="مركز الإشعارات">🔔<span class="notif-badge" id="notifBadge"></span></button>
        <div class="notif-panel" id="notifPanel">
          <div class="notif-panel-title">الإشعارات</div>
          <div id="notifDynamicList"></div>
        </div>
      </div>
      <button class="icon-toggle" id="themeToggleBtn" aria-label="تبديل الوضع الليلي" title="الوضع الليلي">🌙</button>
      <div class="nav-cta" id="navUserArea"></div>
    </div>
  </div>
</header>

<div id="adminBannerWrap"></div>

<main id="app"><div style="min-height:80vh; display:flex; align-items:center; justify-content:center; text-align:center; padding:20px;"><span class="loading-dot"></span> جارِ التحميل...</div></main>

<footer>
  <div class="footer-inner">
    <div>
      <div class="footer-brand">
        <img src="https://mihbguavqplpwaabwbbu.supabase.co/storage/v1/object/public/assets/logo-medora.jpg" alt="MEDORA">
        <span class="wordmark">MED<span>O</span>RA</span>
      </div>
      <p id="footerDescText" style="margin-top:14px; max-width:280px; font-size:13.5px;">منصة تعليمية متخصصة لطلاب التخصصات الطبية، تجمع الدورات، المحاضرات، وبنك الأسئلة في مكان واحد لدعم رحلتكم الأكاديمية.</p>
      <div class="footer-social">
        <a href="https://wa.me/962781492144" target="_blank" rel="noopener" class="social-ic wa" aria-label="واتساب" title="واتساب"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.9c0 1.77.46 3.5 1.34 5.02L2.05 22l5.2-1.36a9.94 9.94 0 0 0 4.78 1.22h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.13-2.9-7C17.16 3.03 14.68 2 12.04 2m0 1.67c2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.81c0 4.53-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.18-1.15l-.3-.17-3.09.81.82-3-.2-.32a8.15 8.15 0 0 1-1.25-4.4c0-4.53 3.7-8.23 8.21-8.23m-4.5 4.73c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02s.87 2.34 1 2.5c.12.17 1.7 2.69 4.19 3.7 2.32.9 2.32.6 2.74.56.42-.04 1.36-.55 1.55-1.09.19-.54.19-1 .13-1.09-.06-.1-.22-.15-.46-.27-.24-.12-1.4-.7-1.62-.77-.22-.08-.37-.12-.53.12s-.62.77-.75.93c-.14.15-.28.17-.52.05-.24-.12-1.01-.37-1.92-1.19-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.02-.36.1-.48.11-.11.24-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.53-1.3-.73-1.78-.19-.46-.39-.4-.53-.41z"/></svg></a>
        <a href="https://web.facebook.com/profile.php?id=61591931514506&locale=ar_AR" target="_blank" rel="noopener" class="social-ic fb" aria-label="فيسبوك" title="فيسبوك"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z"/></svg></a>
        <a href="https://www.youtube.com/@MEDORA_Academy" target="_blank" rel="noopener" class="social-ic yt" aria-label="يوتيوب" title="يوتيوب"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M23.5 6.2s-.23-1.64-.94-2.36c-.9-.94-1.9-.95-2.36-1C16.9 2.5 12 2.5 12 2.5h-.01s-4.9 0-8.19.34c-.46.05-1.46.06-2.36 1C.73 4.56.5 6.2.5 6.2S.25 8.14.25 10.07v1.75c0 1.93.25 3.87.25 3.87s.23 1.64.94 2.36c.9.94 2.08.91 2.6 1.01 1.89.18 8.06.35 8.06.35s4.9-.01 8.19-.35c.46-.05 1.46-.07 2.36-1 .71-.72.94-2.36.94-2.36s.25-1.93.25-3.87v-1.75c0-1.93-.25-3.87-.25-3.87zM9.75 14.9V7.98l6.5 3.46-6.5 3.46z"/></svg></a>
        <a href="https://www.instagram.com/medora___academy" target="_blank" rel="noopener" class="social-ic ig" aria-label="انستغرام" title="انستغرام"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg></a>
        <a href="https://t.me/MEDORACADEMY" target="_blank" rel="noopener" class="social-ic tg" aria-label="تيليجرام" title="تيليجرام"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg></a>
      </div>
    </div>
    <div class="footer-cols">
      <div class="footer-col">
        <h5>روابط سريعة</h5>
        <a href="/courses">الدورات</a>
        <a href="/bank" id="footerBankLink">بنك الأسئلة</a>
        <a href="/library" id="footerLibraryLink" class="hidden">مكتبة التمريض</a>
        <a href="/store" id="footerStoreLink" class="hidden">MEDIX STORE</a>
        <a href="/about">من نحن</a>
        <a href="/contact">تواصل معنا</a>
        <a href="/privacy">سياسة الخصوصية</a>
        <a href="/terms">الشروط والأحكام</a>
      </div>
      <div class="footer-col">
        <h5>التخصصات</h5>
        <p>التمريض</p>
        <p>طب الأسنان</p>
      </div>
      <div class="footer-col">
        <h5>الجامعات المستهدفة</h5>
        <p>جامعة مؤتة</p>
        <p>جامعة العلوم التطبيقية الخاصة</p>
        <p>جامعة العلوم والتكنولوجيا الأردنية</p>
        <p>جامعة البترا</p>
      </div>
    </div>
  </div>
  <div class="footer-bottom" id="footerCopyText">© 2027 MEDORA — جميع الحقوق محفوظة</div>
</footer>

<div id="modalRoot"></div>

<script src="/lab.js?v=6" defer></script>
<script src="/app.js?v=17" defer></script>
</body>
</html>
