/* Setiausaha Kewangan KMUM — interactions & BM/EN language switcher (no dependencies) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var currentLang = 'ms';

  /* ---- Translations (BM / EN) ---- */
  var dict = {
    ms: {
      page_title: 'Setiausaha Kewangan KMUM 2026/2027 · Lee Wen Qua',
      docs_page_title: 'Dokumen Penting · Setiausaha Kewangan KMUM 2026/2027',
      skip: 'Langkau ke kandungan',
      nav_profil: 'Profil',
      nav_hubungi: 'Hubungi',
      nav_kumpulan: 'Kumpulan',
      nav_dokumen: 'Dokumen Penting',
      nav_struktur: 'Struktur',
      nav_join: 'Sertai Kumpulan',
      hero_pill_top: 'Pejabat Kewangan KMUM',
      hero_pill_sub: 'Sesi 2026/2027 · UMSU Finance',
      hero_title_html: '<span class="t-blue">Setiausaha</span><span class="t-gold">Kewangan</span><span class="t-gold t-xl">KMUM</span>',
      hero_lead_html: 'Portfolio Kewangan Kesatuan Mahasiswa Universiti Malaya <span class="nowrap">(UMSU)</span> sesi 2025/2026, menyokong urusan kewangan kelab &amp; persatuan dengan telus dan cekap.',
      hero_contact: 'Hubungi Saya',
      hero_group: 'Sertai Kumpulan WhatsApp',
      profile_eyebrow_card: 'Setiausaha Kewangan',
      profile_role: 'Setiausaha Kewangan · KMUM 2026/2027',
      profile_eyebrow_html: 'Profil <span class="eyebrow__en">/ Profile</span>',
      profile_heading_html: 'Pejabat Kewangan <span class="t-gold">KMUM</span>',
      profile_intro: 'Pejabat Setiausaha Kewangan bertanggungjawab menguruskan hal ehwal kewangan Kesatuan Mahasiswa Universiti Malaya serta menjadi rujukan utama bagi bendahari kelab dan persatuan di bawah KMUM.',
      duty1_title: 'Pengurusan Kewangan',
      duty1_desc: 'Merancang dan memantau belanjawan serta aliran kewangan kesatuan.',
      duty2_title: 'Sokongan Bendahari',
      duty2_desc: 'Membimbing bendahari kelab & persatuan dalam urusan kewangan aktiviti.',
      duty3_title: 'Tuntutan & Dokumentasi',
      duty3_desc: 'Menyelaras tuntutan, resit dan laporan kewangan dengan teratur.',
      duty4_title: 'Ketelusan & Audit',
      duty4_desc: 'Memastikan setiap ringgit diurus secara telus dan boleh diaudit.',
      contact_eyebrow_html: 'Hubungi <span class="eyebrow__en">/ Contact</span>',
      contact_heading_html: 'Hubungi <span class="t-gold">Lee Wen Qua</span>',
      contact_sub: 'Ada pertanyaan tentang kewangan kelab, tuntutan atau belanjawan? Hubungi terus melalui saluran di bawah.',
      contact_wa_cta: 'Mula berbual',
      contact_primary_tag: 'Saluran Utama',
      contact_ig_cta: 'Lihat profil',
      contact_tel_label: 'Telefon',
      contact_tel_cta: 'Panggil sekarang',
      contact_office_ig_label: 'Instagram Pejabat',
      contact_office_ig_cta: 'Ikuti akaun rasmi',
      contact_office_email_label: 'E-mel Rasmi Pejabat',
      contact_office_email_cta: 'Hantar e-mel',
      sec_role: 'Ketua Sekretariat Pejabat Kewangan',
      sec_scope: 'Mengurus hal-ehwal akaun bank KMUM',
      copy_btn: 'Salin',
      copied_btn: 'Disalin',
      copy_toast: '{num} disalin',
      copy_err: 'Tidak dapat menyalin. Sila salin secara manual.',
      group_eyebrow_html: 'Kumpulan WhatsApp <span class="eyebrow__en">/ Group</span>',
      group_title_html: 'Bendahari Kelab &amp; Persatuan <span class="t-gold">KMUM 2026/2027</span>',
      group_desc: 'Kumpulan rasmi untuk semua bendahari kelab dan persatuan KMUM. Dapatkan makluman terkini, panduan tuntutan, tarikh penting dan sokongan terus daripada Pejabat Kewangan.',
      group_p1: 'Makluman & pekeliling kewangan',
      group_p2: 'Panduan tuntutan & dokumen',
      group_p3: 'Sesi soal jawab bersama Setiausaha Kewangan',
      group_card_title: 'Bendahari Kelab & Persatuan KMUM 2026/2027',
      group_card_sub: 'Untuk bendahari kelab & persatuan berdaftar',
      group_card_cta: 'Sertai Kumpulan',
      docs_eyebrow_html: 'Dokumen Penting <span class="eyebrow__en">/ Key Documents</span>',
      docs_heading_html: 'Rujukan <span class="t-gold">Bendahari</span>',
      docs_page_hero_eyebrow_html: 'Pejabat Kewangan KMUM <span class="eyebrow__en">/ 2026/2027</span>',
      docs_page_hero_title_html: '<span class="t-blue">Dokumen</span> <span class="t-gold">Penting</span>',
      docs_sub: 'Tatacara permohonan subsidi, senarai vendor berdaftar Universiti Malaya, serta slaid taklimat rasmi untuk bendahari kelab & persatuan KMUM.',
      doc1_badge: 'PDF · Garis Panduan',
      doc1_desc: 'Panduan dan prosedur rasmi bagi permohonan subsidi kewangan kelab dan persatuan untuk sesi 2025/2026.',
      doc1_cta: 'Buka dokumen',
      doc2_badge: 'XLSX · Google Sheets',
      doc2_desc: 'Senarai vendor yang berdaftar dengan Universiti Malaya sebagai rujukan urusan perolehan, pembelian dan tuntutan.',
      doc2_cta: 'Lihat senarai',
      doc3_badge: 'PDF · Pembentangan',
      doc3_desc: 'Slaid pembentangan sesi Townhall Kewangan KMUM merangkumi taklimat belanjawan, garis masa dan aliran tuntutan.',
      doc3_cta: 'Buka slaid',
      docs_help_title: 'Perlukan bantuan lanjut?',
      docs_help_desc: 'Jika anda mempunyai pertanyaan berkaitan dokumen atau permohonan subsidi, hubungi Setiausaha Kewangan atau ajukan soalan di kumpulan bendahari.',
      docs_help_contact: 'Hubungi Lee Wen Qua',
      docs_help_group: 'Kumpulan WhatsApp',
      org_eyebrow_html: 'Struktur Organisasi <span class="eyebrow__en">/ Structure</span>',
      org_heading_html: 'Pejabat <span class="t-gold">Kewangan</span>',
      org_role: 'Setiausaha Kewangan',
      org_lead_role: 'Ketua Sekretariat · Unit Teknologi',
      org_u1: 'Unit Kewangan Badan Pelajar',
      org_u2: 'Unit Media',
      org_u3: 'Unit Teknologi',
      org_u4: 'Unit Perancangan',
      org_u5: 'Unit Audit',
      footer_title: 'Pejabat Kewangan KMUM',
      footer_copy_html: '&copy; 2026/2027 Setiausaha Kewangan KMUM &middot; <em>Mahasiswa Merakyat</em>',
      footer_top: 'Kembali ke atas ↑',
      menu_open: 'Buka menu',
      menu_close: 'Tutup menu',
      guide_skip: 'Langkau',
      guide_back: 'Kembali',
      guide_next: 'Seterusnya',
      guide_done: 'Selesai',
      guide_replay_btn: 'Panduan Pengguna Baharu',
      guide_steps: [
        {
          target: '.lang-toggle',
          icon: 'logo',
          title: 'Tukar Bahasa (BM / EN)',
          text: 'Klik butang ini untuk menukar bahasa laman web antara Bahasa Melayu dan English pada bila-bila masa.'
        },
        {
          target: '.hero__actions .btn--gold',
          icon: '#i-whatsapp',
          title: 'Sertai Kumpulan Bendahari',
          text: 'Tekan di sini untuk menyertai kumpulan WhatsApp rasmi Bendahari Kelab & Persatuan KMUM 2026/2027.'
        },
        {
          target: '#hubungi .contact-grid',
          icon: '#i-mail',
          title: 'Hubungi Pejabat Kewangan',
          text: 'Hubungi Lee Wen Qua (WhatsApp/IG), ikut IG pejabat, salin e-mel rasmi, atau hubungi Looi Yu Zhi di bawah untuk hal-ehwal akaun bank KMUM.'
        },
        {
          target: '#dokumen .docs-grid',
          icon: '#i-file',
          title: 'Dokumen Penting Bendahari',
          text: 'Buka Tatacara Permohonan Subsidi, Senarai Vendor Berdaftar UM, dan Slide Townhall terus daripada sini.'
        }
      ]
    },
    en: {
      page_title: 'UMSU Financial Secretary 2026/2027 · Lee Wen Qua',
      docs_page_title: 'Key Documents · UMSU Financial Secretary 2026/2027',
      skip: 'Skip to content',
      nav_profil: 'Profile',
      nav_hubungi: 'Contact',
      nav_kumpulan: 'Group',
      nav_dokumen: 'Key Documents',
      nav_struktur: 'Structure',
      nav_join: 'Join Group',
      hero_pill_top: 'UMSU Finance Office',
      hero_pill_sub: '2026/2027 Session · Pejabat Kewangan',
      hero_title_html: '<span class="t-blue">Financial</span><span class="t-gold">Secretary</span><span class="t-gold t-xl">UMSU</span>',
      hero_lead_html: 'Finance Portfolio of the University of Malaya Student Union <span class="nowrap">(UMSU / KMUM)</span> 2025/2026 session, supporting club &amp; society finances transparently and efficiently.',
      hero_contact: 'Contact Me',
      hero_group: 'Join WhatsApp Group',
      profile_eyebrow_card: 'Financial Secretary',
      profile_role: 'Financial Secretary · UMSU 2026/2027',
      profile_eyebrow_html: 'Profile <span class="eyebrow__en">/ Profil</span>',
      profile_heading_html: 'UMSU <span class="t-gold">Finance Office</span>',
      profile_intro: 'The Office of the Financial Secretary oversees the financial affairs of the University of Malaya Student Union and serves as the main point of reference for club and society treasurers under UMSU.',
      duty1_title: 'Financial Management',
      duty1_desc: 'Planning and monitoring the union budget and financial cash flow.',
      duty2_title: 'Treasurer Support',
      duty2_desc: 'Guiding club & society treasurers on event and activity finances.',
      duty3_title: 'Claims & Documentation',
      duty3_desc: 'Coordinating reimbursements, receipts, and financial reports systematically.',
      duty4_title: 'Transparency & Audit',
      duty4_desc: 'Ensuring every ringgit is managed transparently and remains audit-ready.',
      contact_eyebrow_html: 'Contact <span class="eyebrow__en">/ Hubungi</span>',
      contact_heading_html: 'Contact <span class="t-gold">Lee Wen Qua</span>',
      contact_sub: 'Have questions about club finances, claims, or budgets? Reach out directly through any channel below.',
      contact_wa_cta: 'Start chatting',
      contact_primary_tag: 'Primary Channel',
      contact_ig_cta: 'View profile',
      contact_tel_label: 'Phone',
      contact_tel_cta: 'Call now',
      contact_office_ig_label: 'Office Instagram',
      contact_office_ig_cta: 'Follow official account',
      contact_office_email_label: 'Official Office Email',
      contact_office_email_cta: 'Send email',
      sec_role: 'Head of Secretariat, Finance Office',
      sec_scope: 'Managing KMUM bank account affairs',
      copy_btn: 'Copy',
      copied_btn: 'Copied',
      copy_toast: '{num} copied',
      copy_err: 'Unable to copy. Please copy manually.',
      group_eyebrow_html: 'WhatsApp Group <span class="eyebrow__en">/ Kumpulan</span>',
      group_title_html: 'Club &amp; Society Treasurers <span class="t-gold">UMSU 2026/2027</span>',
      group_desc: 'Official group for all UMSU club and society treasurers. Receive the latest announcements, claim guidelines, key deadlines, and direct support from the Finance Office.',
      group_p1: 'Financial announcements & circulars',
      group_p2: 'Claim & documentation guidelines',
      group_p3: 'Direct Q&A with the Financial Secretary',
      group_card_title: 'UMSU Club & Society Treasurers 2026/2027',
      group_card_sub: 'For registered club & society treasurers',
      group_card_cta: 'Join Group',
      docs_eyebrow_html: 'Key Documents <span class="eyebrow__en">/ Dokumen Penting</span>',
      docs_heading_html: 'Treasurer <span class="t-gold">Resources</span>',
      docs_page_hero_eyebrow_html: 'UMSU Finance Office <span class="eyebrow__en">/ 2026/2027</span>',
      docs_page_hero_title_html: '<span class="t-blue">Key</span> <span class="t-gold">Documents</span>',
      docs_sub: 'Subsidy application guidelines, University of Malaya registered vendor list, and official briefing slides for UMSU club & society treasurers.',
      doc1_badge: 'PDF · Guidelines',
      doc1_desc: 'Official guidelines and procedures for club and society financial subsidy applications for the 2025/2026 session.',
      doc1_cta: 'Open document',
      doc2_badge: 'XLSX · Google Sheets',
      doc2_desc: 'Official list of University of Malaya registered vendors for procurement, purchasing, and reimbursement reference.',
      doc2_cta: 'View list',
      doc3_badge: 'PDF · Presentation',
      doc3_desc: 'Presentation slides from the UMSU Finance Townhall covering budget briefings, timelines, and claim workflows.',
      doc3_cta: 'Open slides',
      docs_help_title: 'Need further assistance?',
      docs_help_desc: 'If you have questions regarding these documents or subsidy applications, contact the Financial Secretary or ask in the treasurers group.',
      docs_help_contact: 'Contact Lee Wen Qua',
      docs_help_group: 'WhatsApp Group',
      org_eyebrow_html: 'Organisation Structure <span class="eyebrow__en">/ Struktur</span>',
      org_heading_html: 'Finance <span class="t-gold">Office</span>',
      org_role: 'Financial Secretary',
      org_lead_role: 'Head of Secretariat · Technology Unit',
      org_u1: 'Student Body Finance Unit',
      org_u2: 'Media Unit',
      org_u3: 'Technology Unit',
      org_u4: 'Planning Unit',
      org_u5: 'Audit Unit',
      footer_title: 'UMSU Finance Office',
      footer_copy_html: '&copy; 2026/2027 UMSU Financial Secretary &middot; <em>Mahasiswa Merakyat</em>',
      footer_top: 'Back to top ↑',
      menu_open: 'Open menu',
      menu_close: 'Close menu',
      guide_skip: 'Skip',
      guide_back: 'Back',
      guide_next: 'Next',
      guide_done: 'Done',
      guide_replay_btn: 'New User Tutorial',
      guide_steps: [
        {
          target: '.lang-toggle',
          icon: 'logo',
          title: 'Switch Language (BM / EN)',
          text: 'Click this toggle anytime to switch the website between Bahasa Melayu and English.'
        },
        {
          target: '.hero__actions .btn--gold',
          icon: '#i-whatsapp',
          title: 'Join the Treasurers Group',
          text: 'Tap here to join the official 2026/2027 UMSU Club & Society Treasurers WhatsApp group.'
        },
        {
          target: '#hubungi .contact-grid',
          icon: '#i-mail',
          title: 'Contact Finance Office',
          text: 'Message Lee Wen Qua (WhatsApp/IG), follow our official IG, copy the office email, or reach Looi Yu Zhi below for KMUM bank account matters.'
        },
        {
          target: '#dokumen .docs-grid',
          icon: '#i-file',
          title: 'Key Treasurer Documents',
          text: 'Open Subsidy Guidelines, the UM Registered Vendor List, and Townhall Slides directly from here.'
        }
      ]
    }
  };

  function applyLang(lang, animate) {
    if (!dict[lang]) lang = 'ms';
    currentLang = lang;
    var t = dict[lang];

    function updateDom() {
      document.documentElement.lang = lang;
      var titleKey = document.body.dataset.pageTitle || 'page_title';
      if (t[titleKey]) document.title = t[titleKey];

      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) el.textContent = t[key];
      });
      document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
        var key = el.getAttribute('data-i18n-html');
        if (t[key] !== undefined) el.innerHTML = t[key];
      });
      if (typeof renderGuideStep === 'function') renderGuideStep();
    }

    var toggleWrap = document.querySelector('.lang-toggle');
    if (toggleWrap) {
      toggleWrap.setAttribute('data-lang', lang);
      toggleWrap.querySelectorAll('.lang-toggle__btn').forEach(function (btn) {
        btn.setAttribute('aria-pressed', String(btn.dataset.setLang === lang));
      });
    }

    if (animate && !reduceMotion) {
      document.body.classList.add('is-lang-switching');
      setTimeout(function () {
        updateDom();
        document.body.classList.remove('is-lang-switching');
      }, 150);
    } else {
      updateDom();
    }

    try { localStorage.setItem('kmum_lang', lang); } catch (e) {}
  }

  var langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.querySelectorAll('.lang-toggle__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.dataset.setLang;
        if (next && next !== currentLang) applyLang(next, true);
      });
    });
  }

  try {
    var saved = localStorage.getItem('kmum_lang');
    if (saved === 'en' || saved === 'ms') applyLang(saved, false);
  } catch (e) {}

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('nav-menu');

  function setMenu(open) {
    var t = dict[currentLang] || dict.ms;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? t.menu_close : t.menu_open);
    menu.classList.toggle('is-open', open);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (menu.classList.contains('is-open') && !e.target.closest('.nav')) setMenu(false);
    });
  }

  /* ---- Toast ---- */
  var toast = document.querySelector('.toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2400);
  }

  /* ---- Copy phone number ---- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (err) { reject(err); }
      document.body.removeChild(ta);
    });
  }

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    var label = btn.querySelector('.copy-btn__text');
    btn.addEventListener('click', function () {
      var t = dict[currentLang] || dict.ms;
      copyText(btn.dataset.copy).then(function () {
        btn.classList.add('is-copied');
        if (label) label.textContent = t.copied_btn;
        showToast(t.copy_toast.replace('{num}', btn.dataset.copy));
        setTimeout(function () {
          btn.classList.remove('is-copied');
          if (label) label.textContent = (dict[currentLang] || dict.ms).copy_btn;
        }, 2000);
      }).catch(function () {
        showToast(t.copy_err);
      });
    });
  });

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    reveals.forEach(function (el) {
      var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
        return c.classList.contains('reveal');
      });
      el.style.transitionDelay = Math.min(siblings.indexOf(el), 6) * 60 + 'ms';
      io.observe(el);
    });
  }

  /* ---- Active nav link ---- */
  var links = Array.prototype.filter.call(document.querySelectorAll('.nav__links a'), function (a) {
    var href = a.getAttribute('href');
    return href && href.charAt(0) === '#' && href.length > 1;
  });
  var sections = links.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });
  if (links.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = '#' + entry.target.id;
          links.forEach(function (a) {
            var active = a.getAttribute('href') === id;
            a.classList.toggle('is-active', active);
            if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) spy.observe(s); });
  }

  /* ---- First-visit spotlight new user tutorial ---- */
  var guideModal = document.getElementById('guide-modal');
  var spotlightEl = document.getElementById('tour-spotlight');
  var popoverEl = document.getElementById('tour-popover');
  var guideOpenBtn = document.getElementById('open-guide');
  var guideStepIdx = 0;

  function positionSpotlight() {
    if (!guideModal || !guideModal.classList.contains('is-open') || !spotlightEl || !popoverEl) return;
    var t = dict[currentLang] || dict.ms;
    var steps = t.guide_steps || [];
    var step = steps[guideStepIdx];
    if (!step) return;
    var target = document.querySelector(step.target);
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var pad = 8;

    if (!target) {
      spotlightEl.style.width = '0px';
      spotlightEl.style.height = '0px';
      popoverEl.style.left = Math.max(16, (vw - popoverEl.offsetWidth) / 2) + 'px';
      popoverEl.style.top = Math.max(16, (vh - popoverEl.offsetHeight) / 2) + 'px';
      return;
    }

    var rect = target.getBoundingClientRect();
    var boxTop = Math.max(8, rect.top - pad);
    var boxLeft = Math.max(8, rect.left - pad);
    var boxW = Math.min(vw - 16, rect.width + pad * 2);
    var boxH = Math.min(vh - 16, rect.height + pad * 2);
    var cs = window.getComputedStyle(target);
    var rad = parseFloat(cs.borderRadius) || 12;

    spotlightEl.style.top = boxTop + 'px';
    spotlightEl.style.left = boxLeft + 'px';
    spotlightEl.style.width = boxW + 'px';
    spotlightEl.style.height = boxH + 'px';
    spotlightEl.style.borderRadius = Math.min(rad + 4, 28) + 'px';

    var popW = popoverEl.offsetWidth || 340;
    var popH = popoverEl.offsetHeight || 220;
    var gap = 14;

    var popTop;
    if (boxTop + boxH + gap + popH <= vh - 12) {
      popTop = boxTop + boxH + gap;
    } else if (boxTop - gap - popH >= 12) {
      popTop = boxTop - gap - popH;
    } else {
      popTop = Math.max(12, vh - popH - 16);
    }

    var idealLeft = boxLeft + boxW / 2 - popW / 2;
    var popLeft = Math.max(16, Math.min(vw - popW - 16, idealLeft));

    popoverEl.style.top = popTop + 'px';
    popoverEl.style.left = popLeft + 'px';
  }

  function renderGuideStep(shouldScroll) {
    if (!guideModal) return;
    var t = dict[currentLang] || dict.ms;
    var steps = t.guide_steps || [];
    if (!steps.length) return;
    var step = steps[guideStepIdx] || steps[0];

    var badge = document.getElementById('guide-step-badge');
    var iconBox = document.getElementById('guide-icon');
    var titleEl = document.getElementById('guide-title');
    var textEl = document.getElementById('guide-text');
    var prevBtn = document.getElementById('guide-prev');
    var nextBtn = document.getElementById('guide-next');
    var dots = document.querySelectorAll('#guide-dots span');

    if (badge) badge.textContent = (guideStepIdx + 1) + ' / ' + steps.length;
    if (titleEl) titleEl.textContent = step.title;
    if (textEl) textEl.textContent = step.text;
    if (iconBox) {
      if (step.icon === 'logo') {
        iconBox.innerHTML = '<img src="assets/kmum-logo.webp" alt="" width="24" height="24">';
      } else {
        iconBox.innerHTML = '<svg class="icon" aria-hidden="true"><use href="' + step.icon + '"/></svg>';
      }
    }
    dots.forEach(function (d, i) { d.classList.toggle('is-active', i === guideStepIdx); });

    if (prevBtn) prevBtn.textContent = guideStepIdx === 0 ? t.guide_skip : t.guide_back;
    if (nextBtn) nextBtn.textContent = guideStepIdx === steps.length - 1 ? t.guide_done : t.guide_next;

    var target = step.target ? document.querySelector(step.target) : null;
    if (shouldScroll && target) {
      var rect = target.getBoundingClientRect();
      var outOfView = rect.top < 76 || rect.bottom > window.innerHeight - 40;
      if (outOfView) {
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        setTimeout(positionSpotlight, reduceMotion ? 20 : 380);
        return;
      }
    }
    requestAnimationFrame(positionSpotlight);
  }

  function openGuide() {
    if (!guideModal) return;
    guideStepIdx = 0;
    guideModal.hidden = false;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    requestAnimationFrame(function () {
      guideModal.classList.add('is-open');
      renderGuideStep(false);
      setTimeout(positionSpotlight, reduceMotion ? 20 : 320);
      if (popoverEl) popoverEl.focus();
    });
  }

  function closeGuide(markSeen) {
    if (!guideModal) return;
    guideModal.classList.remove('is-open');
    setTimeout(function () { guideModal.hidden = true; }, reduceMotion ? 0 : 220);
    if (markSeen) {
      try { localStorage.setItem('kmum_guide_seen', '1'); } catch (e) {}
    }
  }

  if (guideModal) {
    var prevBtn = document.getElementById('guide-prev');
    var nextBtn = document.getElementById('guide-next');

    guideModal.querySelectorAll('[data-guide-close]').forEach(function (el) {
      el.addEventListener('click', function () { closeGuide(true); });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (guideStepIdx === 0) {
          closeGuide(true);
        } else {
          guideStepIdx -= 1;
          renderGuideStep(true);
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var total = ((dict[currentLang] || dict.ms).guide_steps || []).length;
        if (guideStepIdx >= total - 1) {
          closeGuide(true);
        } else {
          guideStepIdx += 1;
          renderGuideStep(true);
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!guideModal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeGuide(true);
    });

    window.addEventListener('resize', positionSpotlight);
    window.addEventListener('scroll', positionSpotlight, { passive: true });

    if (guideOpenBtn) guideOpenBtn.addEventListener('click', openGuide);
    document.querySelectorAll('[data-open-guide]').forEach(function (btn) {
      btn.addEventListener('click', openGuide);
    });

    // Show automatically once on every new device
    var seen = /[?&]notour=1/.test(window.location.search);
    if (!seen) {
      try { seen = localStorage.getItem('kmum_guide_seen') === '1'; } catch (e) {}
    }
    if (!seen) {
      setTimeout(openGuide, 450);
    }
  }
})();
