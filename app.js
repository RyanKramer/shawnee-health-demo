// Verified Shawnee Health Service & Development Corp. (SHSDC) Clinic Directory (15 Locations)
const CLINICS = [
  {
    name: "Shawnee Health, Carbondale",
    town: "Carbondale",
    type: "Comprehensive Clinic",
    address: "400 S. Lewis Lane, Carbondale, IL 62901",
    phone: "(618) 519-9200",
    hours: "Mon, Wed–Fri: 8am–5pm · Tue: 8am–7pm",
    specialties: ["Primary Care", "Behavioral Health", "Pharmacy"],
    tags: ["Family Medicine", "Pediatrics", "Internal Medicine", "Addiction Medicine", "Counseling", "Pharmacy"],
    url: "https://www.shawneehealth.com/locations/shc-carbondale/"
  },
  {
    name: "Shawnee Health, Same Day Walk-In",
    town: "Carbondale",
    type: "7-Day Walk-In Clinic",
    address: "404 S. Lewis Lane, Carbondale, IL 62901",
    phone: "(618) 519-9200",
    hours: "Mon–Fri: 8am–7pm · Sat: 8am–5pm · Sun: 11am–4pm",
    specialties: ["Same-Day", "Primary Care"],
    tags: ["Walk-In Care", "No Appointment Needed", "Minor Illness & Injury"],
    url: "https://www.shawneehealth.com/locations/same-day/"
  },
  {
    name: "Shawnee Health, Dental (Carbondale)",
    town: "Carbondale",
    type: "Dental Clinic",
    address: "402 S. Lewis Lane, Carbondale, IL 62901",
    phone: "(618) 519-9200",
    hours: "Mon–Thu: 7:30am–5:30pm · Fri: 7:30am–5pm",
    specialties: ["Dental"],
    tags: ["General Dentistry", "Pediatric Dentistry"],
    url: "https://www.shawneehealth.com/locations/shc-dental-carbondale/"
  },
  {
    name: "Shawnee Health, Behavioral Health",
    town: "Carbondale",
    type: "Behavioral Health",
    address: "404 S. Lewis Lane, Carbondale, IL 62901",
    phone: "(618) 519-9200",
    hours: "Mon & Wed: 8am–7pm · Thu: 8am–6pm · Tue & Fri: 8am–5pm",
    specialties: ["Behavioral Health", "Social Services"],
    tags: ["Behavioral Health Treatment", "Counseling", "Case Management", "Enrollment Assistance"],
    url: "https://www.shawneehealth.com/locations/behavioral-health-services/"
  },
  {
    name: "Shawnee Health, Carbondale OB/GYN",
    town: "Carbondale",
    type: "Women's Health",
    address: "101 S. Wall St., Carbondale, IL 62901",
    phone: "(618) 519-9200",
    hours: "Mon–Fri: 8:00am–5:00pm",
    specialties: ["OB/GYN", "Behavioral Health"],
    tags: ["OB/GYN", "Prenatal Care", "Counseling", "Nutrition", "Enrollment Assistance"],
    url: "https://www.shawneehealth.com/locations/shc-obgyn-peds/"
  },
  {
    name: "Shawnee Health, Carbondale Pharmacy",
    town: "Carbondale",
    type: "Drive-Thru Pharmacy",
    address: "400 S. Lewis Lane, Carbondale, IL 62901",
    phone: "(618) 519-9200",
    hours: "Mon–Fri: 8:30am–5:30pm (Drive-Thru Available)",
    specialties: ["Pharmacy"],
    tags: ["Drive-Thru Window", "Affordable Prescriptions"],
    url: "https://www.shawneehealth.com/shawnee-health-carbondale-pharmacy/"
  },
  {
    name: "Terrier Care & Carbondale District 95",
    town: "Carbondale",
    type: "School-Based Health",
    address: "1301 E. Walnut St., Room K107, Carbondale, IL 62901",
    phone: "(618) 956-9690",
    hours: "Mon–Fri: 8:00am–4:30pm (School Year)",
    specialties: ["School-Based", "Primary Care", "Behavioral Health"],
    tags: ["Students, Families & Staff", "District 95 School Counseling"],
    url: "https://www.shawneehealth.com/terrier-care/"
  },
  {
    name: "Shawnee Health, Carterville",
    town: "Carterville",
    type: "Family Medicine Clinic",
    address: "1006 S. Division St., Carterville, IL 62918",
    phone: "(618) 519-9200",
    hours: "Mon–Fri: 8am–5pm (2nd & 4th Wed until 7pm)",
    specialties: ["Primary Care", "Behavioral Health"],
    tags: ["Family Medicine", "Addiction Medicine", "Counseling", "Case Management"],
    url: "https://www.shawneehealth.com/locations/shc-carterville/"
  },
  {
    name: "Shawnee Health, Social Services",
    town: "Carterville",
    type: "18-County Social Services",
    address: "6355 Brandhorst Dr., Suite A, Carterville, IL 62918",
    phone: "(618) 519-9200",
    hours: "Mon–Fri: 8am–5pm · 24/7 Emergency Response",
    specialties: ["Social Services"],
    tags: ["Adult Protective Services", "Enrollment Assistance", "Healthy Families IL", "SAVVY Caregiver"],
    url: "https://www.shawneehealth.com/locations/shawnee-alliance/"
  },
  {
    name: "Shawnee Health, Marion Family Medicine",
    town: "Marion",
    type: "Comprehensive Clinic",
    address: "3111 Williamson County Pkwy, Marion, IL 62959",
    phone: "(618) 519-9200",
    hours: "Mon–Wed: 8am–5:15pm · Thu: 8am–6:15pm · Fri: 8am–5pm",
    specialties: ["Primary Care", "Behavioral Health", "Pharmacy"],
    tags: ["Family Medicine", "Internal Medicine", "Addiction Medicine", "ScriptCenter Pharmacy"],
    url: "https://www.shawneehealth.com/locations/shc-marion/"
  },
  {
    name: "Shawnee Health, Marion OB/GYN",
    town: "Marion",
    type: "Women's Health",
    address: "1506 Sioux Drive, Marion, IL 62959",
    phone: "(618) 519-9200",
    hours: "Mon–Fri: 8:00am–5:00pm",
    specialties: ["OB/GYN", "Behavioral Health"],
    tags: ["OB/GYN", "Counseling", "Nutrition", "Enrollment Assistance"],
    url: "https://www.shawneehealth.com/shawnee-health-marion-ob-gyn/"
  },
  {
    name: "Children's Dental Center",
    town: "Marion",
    type: "Pediatric Dental Center",
    address: "Marion, IL (Regional Pediatric Dental Facility)",
    phone: "(618) 519-9200",
    hours: "By Appointment · General Care (Suite A) & Advanced Care (Suite B)",
    specialties: ["Dental"],
    tags: ["Ages 12mo–12yr", "Special Healthcare Needs", "Pediatric Dentistry"],
    url: "https://www.shawneehealth.com/childrens-dental-center/"
  },
  {
    name: "Marion Wellness, Mobile Unit & CUSD #2",
    town: "Marion",
    type: "School-Based Health",
    address: "1700 Wildcat Dr., Suite A, Marion, IL 62959",
    phone: "(618) 969-8228",
    hours: "Mon–Thu: 7:30am–5pm · Fri: 7:30am–12pm (School Year)",
    specialties: ["School-Based", "Primary Care", "Behavioral Health"],
    tags: ["Family Medicine", "Mobile Medical Unit", "Marion CUSD #2 Counseling"],
    url: "https://www.shawneehealth.com/locations/marion-wellness/"
  },
  {
    name: "Shawnee Health, Murphysboro & Pharmacy",
    town: "Murphysboro",
    type: "Clinic + Drive-Thru Pharmacy",
    address: "7 S. Hospital Dr., Murphysboro, IL 62966",
    phone: "(618) 519-9200",
    hours: "Clinic Mon, Wed–Fri: 7:45am–5pm · Tue: 7:45am–7pm · Pharmacy 8:30am–5:30pm",
    specialties: ["Primary Care", "Pharmacy", "Behavioral Health", "Social Services"],
    tags: ["Family Medicine", "Drive-Thru Pharmacy", "Addiction Medicine", "Farmworker Health"],
    url: "https://www.shawneehealth.com/locations/shc-murphysboro/"
  },
  {
    name: "Shawnee Health, Murphysboro Wellness",
    town: "Murphysboro",
    type: "School-Based Health",
    address: "2125 Spruce St., Door W3, Murphysboro, IL 62966",
    phone: "(618) 684-9496",
    hours: "Mon & Thu: 8:00am–4:30pm (School Year)",
    specialties: ["School-Based", "Primary Care", "Behavioral Health"],
    tags: ["Students, Families & Staff", "Family Medicine", "Counseling"],
    url: "https://www.shawneehealth.com/locations/murphy-wellness/"
  }
];

// Multilingual UI Translations (RFP Section 2.1: English, Spanish, Arabic RTL, Chinese)
const TRANSLATIONS = {
  en: {
    dir: "ltr",
    skipToMain: "Skip to main content",
    careersOneClick: "Careers & Open Jobs",
    brandSub: "Southern Illinois Community Health",
    navLocations: "Locations (15)",
    navServices: "Services",
    navSameDay: "Same-Day Care",
    navFinancial: "Sliding Fee & Aid",
    navCareers: "Join Our Team",
    btnPortal: "Patient Portal",
    heroEyebrow: "Federally Qualified Health Center · Jackson & Williamson Counties",
    heroTitle: "Compassionate, affordable healthcare close to home.",
    heroLead: "Primary care, pediatric & adult dental, OB/GYN, behavioral health, pharmacy, and 7-day walk-in care across 15 Southern Illinois locations. Everyone is welcome—insured, Medicaid, Medicare, or uninsured.",
    ctaFindCare: "Find a Clinic in 3 Taps",
    ctaCallNow: "Call (618) 519-9200",
    sameDayBadge: "Open 7 Days a Week",
    sameDayCardTitle: "Same-Day Walk-In Care",
    sameDayCardDesc: "No appointment needed for minor illnesses, fevers, flu, sprains, rashes, cuts, or allergies.",
    tileBook: "Book Appointment",
    tileBookSub: "Online via Patient Portal or phone",
    tilePortal: "Patient Portal",
    tilePortalSub: "Labs, messages & forms (athenahealth)",
    tileLocations: "Find a Clinic",
    tileLocationsSub: "15 sites in 4 Southern IL towns",
    tileAid: "Sliding Fee & Aid",
    tileAidSub: "Medicaid, uninsured & enrollment help",
    tilePay: "Pay Your Bill",
    tilePaySub: "Fast online payment via Portal",
    finderKicker: "Interactive Directory · 3 Taps to Care",
    finderTitle: "Find a Shawnee Health Clinic Near You",
    finderSub: "Filter all 15 verified Shawnee Health locations across Carbondale, Carterville, Marion, and Murphysboro by town or specialty.",
    filterTown: "1. Choose Town",
    filterSpecialty: "2. Choose Specialty",
    filterKeyword: "Search Clinic or Service",
    servicesTitle: "Care for Every Stage of Life"
  },
  es: {
    dir: "ltr",
    skipToMain: "Saltar al contenido principal",
    careersOneClick: "Empleos y Carreras",
    brandSub: "Salud Comunitaria del Sur de Illinois",
    navLocations: "Ubicaciones (15)",
    navServices: "Servicios",
    navSameDay: "Atención el Mismo Día",
    navFinancial: "Ayuda Financiera",
    navCareers: "Únete al Equipo",
    btnPortal: "Portal del Paciente",
    heroEyebrow: "Centro de Salud Federalmente Calificado · Condados de Jackson y Williamson",
    heroTitle: "Atención médica compasiva y accesible cerca de casa.",
    heroLead: "Medicina familiar, dental pediátrica y para adultos, obstetricia y ginecología, salud mental, farmacia y atención sin cita los 7 días en 15 ubicaciones. Todos son bienvenidos, con o sin seguro.",
    ctaFindCare: "Encuentra una Clínica",
    ctaCallNow: "Llamar (618) 519-9200",
    sameDayBadge: "Abierto los 7 Días",
    sameDayCardTitle: "Atención Sin Cita (Same Day)",
    sameDayCardDesc: "No necesita cita para enfermedades menores, fiebre, gripe, esguinces, cortes o alergias.",
    tileBook: "Agendar Cita",
    tileBookSub: "En línea por el Portal o teléfono",
    tilePortal: "Portal del Paciente",
    tilePortalSub: "Resultados, mensajes y formularios",
    tileLocations: "Buscar Clínica",
    tileLocationsSub: "15 centros en 4 ciudades",
    tileAid: "Escala de Descuentos",
    tileAidSub: "Medicaid, sin seguro e inscripción",
    tilePay: "Pagar Factura",
    tilePaySub: "Pago rápido en línea por el Portal",
    finderKicker: "Directorio Interactivo · 3 Pasos",
    finderTitle: "Encuentra una Clínica de Shawnee Health",
    finderSub: "Filtra las 15 ubicaciones verificadas en Carbondale, Carterville, Marion y Murphysboro por ciudad o especialidad.",
    filterTown: "1. Elegir Ciudad",
    filterSpecialty: "2. Elegir Especialidad",
    filterKeyword: "Buscar Clínica o Servicio",
    servicesTitle: "Cuidado para Cada Etapa de la Vida"
  },
  ar: {
    dir: "rtl",
    skipToMain: "انتقل إلى المحتوى الرئيسي",
    careersOneClick: "الوظائف الشاغرة",
    brandSub: "الرعاية الصحية المجتمعية في جنوب إلينوي",
    navLocations: "المواقع (15)",
    navServices: "الخدمات",
    navSameDay: "رعاية نفس اليوم",
    navFinancial: "المساعدة المالية",
    navCareers: "انضم لفريقنا",
    btnPortal: "بوابة المريض",
    heroEyebrow: "مركز صحي معتمد فيدرالياً · مقاطعتا جاكسون وويليامسون",
    heroTitle: "رعاية صحية رحيمة وميسورة التكلفة بالقرب من منزلك.",
    heroLead: "الرعاية الأولية، طب الأسنان للأطفال والبالغين، أمراض النساء والتوليد، الصحة السلوكية، الصيدلية، والرعاية الفورية 7 أيام في الأسبوع عبر 15 موقعاً. نرحب بالجميع مع تأمين أو بدونه.",
    ctaFindCare: "ابحث عن عيادة الآن",
    ctaCallNow: "اتصل (618) 519-9200",
    sameDayBadge: "مفتوح 7 أيام في الأسبوع",
    sameDayCardTitle: "رعاية فورية بدون موعد",
    sameDayCardDesc: "لا حاجة لموعد مسبق للحالات الطارئة البسيطة مثل الحمى والإنفلونزا والالتواءات والجروح البسيطة.",
    tileBook: "حجز موعد",
    tileBookSub: "عبر بوابة المريض أو الهاتف",
    tilePortal: "بوابة المريض",
    tilePortalSub: "نتائج المختبر والرسائل (athenahealth)",
    tileLocations: "ابحث عن عيادة",
    tileLocationsSub: "15 موقعاً في 4 مدن",
    tileAid: "الرسوم المخفضة",
    tileAidSub: "مساعدة التأمين وغير المؤمن عليهم",
    tilePay: "دفع الفاتورة",
    tilePaySub: "دفع إلكتروني آمن عبر البوابة",
    finderKicker: "دليل العيادات التفاعلي",
    finderTitle: "ابحث عن عيادة Shawnee Health القريبة منك",
    finderSub: "قم بتصفية جميع المواقع الـ 15 في كاربونديل وكارتيرفيل وماريون ومورفيسبورو حسب المدينة أو التخصص.",
    filterTown: "1. اختر المدينة",
    filterSpecialty: "2. اختر التخصص",
    filterKeyword: "ابحث عن عيادة أو خدمة",
    servicesTitle: "رعاية متكاملة لكل مراحل الحياة"
  },
  zh: {
    dir: "ltr",
    skipToMain: "跳至主要内容",
    careersOneClick: "招聘与职位",
    brandSub: "南伊利诺伊州社区医疗中心",
    navLocations: "诊所位置 (15)",
    navServices: "医疗服务",
    navSameDay: "当日免预约门诊",
    navFinancial: "费用减免援助",
    navCareers: "加入我们",
    btnPortal: "患者门户",
    heroEyebrow: "联邦认证社区医疗中心 (FQHC) · 杰克逊与威廉姆森县",
    heroTitle: "家门口贴心、可负担的优质医疗服务。",
    heroLead: "在南伊利诺伊州 15 个地点提供全科、儿童与成人牙科、妇产科、心理健康、药房及每周 7 天免预约门诊。无论是否有医保，我们都欢迎您。",
    ctaFindCare: "3步查找附近诊所",
    ctaCallNow: "致电 (618) 519-9200",
    sameDayBadge: "每周7天开放",
    sameDayCardTitle: "当日免预约门诊 (Same Day)",
    sameDayCardDesc: "发烧、流感、扭伤、皮疹、轻微外伤或过敏无需预约，直接就诊。",
    tileBook: "预约挂号",
    tileBookSub: "通过患者门户或电话预约",
    tilePortal: "患者门户",
    tilePortalSub: "检验报告、消息与表格",
    tileLocations: "查找诊所",
    tileLocationsSub: "4座城镇共15个服务点",
    tileAid: "滑动费用折扣",
    tileAidSub: "Medicaid、无保险援助与注册",
    tilePay: "在线缴费",
    tilePaySub: "通过安全门户快速支付账单",
    finderKicker: "交互式诊所目录 · 3步就医",
    finderTitle: "查找您附近的 Shawnee Health 诊所",
    finderSub: "按城镇或专科筛选位于 Carbondale、Carterville、Marion 和 Murphysboro 的全部 15 个认证诊所。",
    filterTown: "1. 选择城镇",
    filterSpecialty: "2. 选择专科",
    filterKeyword: "搜索诊所或服务",
    servicesTitle: "覆盖人生每个阶段的综合医疗"
  }
};

let activeTown = "all";
let activeService = "all";
let searchQuery = "";

const clinicGrid = document.getElementById("clinic-grid");
const clinicCount = document.getElementById("clinic-count");
const resetBtn = document.getElementById("reset-filters-btn");
const searchInput = document.getElementById("clinic-search-input");

function renderClinics() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = CLINICS.filter((c) => {
    const matchTown = activeTown === "all" || c.town === activeTown;
    const matchService = activeService === "all" || c.specialties.includes(activeService);
    const haystack = (c.name + " " + c.town + " " + c.type + " " + c.address + " " + c.tags.join(" ")).toLowerCase();
    const matchSearch = !q || haystack.includes(q);
    return matchTown && matchService && matchSearch;
  });

  clinicCount.textContent = `Showing ${filtered.length} of ${CLINICS.length} locations`;
  resetBtn.hidden = activeTown === "all" && activeService === "all" && !q;

  if (filtered.length === 0) {
    clinicGrid.innerHTML = `<div class="clinic-card" style="grid-column: 1 / -1; text-align:center; padding: 32px;">
      <h3>No clinics matched your filter</h3>
      <p class="clinic-card__addr">Try clearing your search or selecting "All Towns" to view all 15 Shawnee Health locations.</p>
    </div>`;
    return;
  }

  clinicGrid.innerHTML = filtered.map((c) => {
    const telHref = "tel:" + c.phone.replace(/[^0-9]/g, "");
    const tagsHtml = c.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    return `<article class="clinic-card">
      <div class="clinic-card__top">
        <span class="town-badge">${c.town}</span>
        <span class="clinic-type">${c.type}</span>
      </div>
      <h3>${c.name}</h3>
      <p class="clinic-card__addr">${c.address}</p>
      <p class="clinic-card__hours">${c.hours}</p>
      <div class="tag-list">${tagsHtml}</div>
      <div class="clinic-card__actions">
        <a href="${telHref}" class="btn btn--primary">Call ${c.phone}</a>
        <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">Clinic Page</a>
      </div>
    </article>`;
  }).join("");
}

// Pill filter wiring
document.querySelectorAll("#town-pills .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeTown = btn.dataset.town;
    document.querySelectorAll("#town-pills .pill").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderClinics();
  });
});

document.querySelectorAll("#service-pills .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeService = btn.dataset.service;
    document.querySelectorAll("#service-pills .pill").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderClinics();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderClinics();
});

resetBtn.addEventListener("click", () => {
  activeTown = "all";
  activeService = "all";
  searchQuery = "";
  searchInput.value = "";
  document.querySelectorAll("#town-pills .pill, #service-pills .pill").forEach((b) => {
    const isAll = b.dataset.town === "all" || b.dataset.service === "all";
    b.classList.toggle("is-active", isAll);
    b.setAttribute("aria-pressed", String(isAll));
  });
  renderClinics();
});

// Language Switcher (EN / ES / AR RTL / ZH)
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.dataset.lang;
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    document.documentElement.dir = dict.dir;
    document.querySelectorAll(".lang-btn").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
  });
});

// Mobile Nav Toggle
const navToggle = document.getElementById("nav-toggle");
const primaryNav = document.getElementById("primary-nav");
navToggle.addEventListener("click", () => {
  const open = primaryNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// External Redirect Expectation Modal (RFP Section 2.1)
const modal = document.getElementById("external-modal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalUrlPreview = document.getElementById("modal-url-preview");
const modalContinue = document.getElementById("modal-continue-btn");
const modalCancel = document.getElementById("modal-cancel-btn");
let lastFocusedEl = null;

function openExternalModal(url, name, desc, triggerEl) {
  lastFocusedEl = triggerEl;
  modalTitle.textContent = `Opening ${name}`;
  modalDesc.textContent = desc;
  modalUrlPreview.textContent = `Destination: ${url}`;
  modalContinue.href = url;
  modal.hidden = false;
  modalCancel.focus();
}

function closeExternalModal() {
  modal.hidden = true;
  if (lastFocusedEl) lastFocusedEl.focus();
}

document.querySelectorAll("[data-external-url]").forEach((el) => {
  el.addEventListener("click", () => {
    openExternalModal(
      el.dataset.externalUrl,
      el.dataset.externalName || "External Site",
      el.dataset.externalDesc || "You are leaving shawneehealth.com to visit an external service.",
      el
    );
  });
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeExternalModal);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeExternalModal();
});

// Initial render
renderClinics();


// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
