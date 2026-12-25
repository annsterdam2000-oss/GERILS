const translations = {
  en: {
    navProjects:"Projects",navAbout:"About",navUpdates:"Updates",navRules:"Charter",
    heroEyebrow:"INDEPENDENT SOFTWARE ECOSYSTEM",heroTitle:'Tools built to<br><span>look deeper.</span>',
    heroDescription:"GERILS is an independent ecosystem bringing together software projects focused on exploration, diagnostics, and practical engineering.",
    exploreProjects:"Explore projects",followDevlog:"Follow the devlog",heroFoot:"INDEPENDENT BY DESIGN",
    projectsLabel:"PROJECTS",projectsTitle:"A growing toolkit.",projectsNote:"Separate tools. A shared engineering mindset.",
    activeDevelopment:"ACTIVE DEVELOPMENT",geryonType:"DISTRIBUTED OSINT SYSTEM",
    geryonDescription:"A modular reconnaissance platform built around a server, agents, and a web panel. Designed to gather and organize publicly available information through dedicated modules.",
    irisType:"SYSTEM & NETWORK DIAGNOSTICS",
    irisDescription:"A cross-platform, read-only utility for inspecting system and network information. Offers a CLI dashboard, keyboard-driven interface, and TXT/JSON export.",
    horizonType:"BROWSER-BASED INCREMENTAL GAME",
    horizonDescription:"A browser-based incremental game about restoring an abandoned infrastructure, deploying agents, handling incidents, and uncovering the story through archived records.",
    viewRepository:"View repository",aboutLabel:"ABOUT",aboutTitle:'Independent projects.<br><span>One direction.</span>',
    aboutP1:"GERILS is a shared home for independent software projects. Each project has its own purpose, repository, and release cycle.",
    aboutP2:"The focus is on useful tools, transparent development, and learning through building — not on promises or unnecessary complexity.",
    updatesLabel:"UPDATES",updatesTitle:"Follow the work.",updatesNote:"Development notes and project news.",
    telegramTitle:"RAPTURE Devlog",telegramDescription:"Project progress, technical notes, and updates on Telegram.",
    footerLine:"Independent software. Built with intent.",
    pageProjectsTitle:"A growing toolkit.",pageProjectsDescription:"Separate tools. A shared engineering mindset.",pageAboutTitle:"Independent by design.",pageAboutDescription:"A shared home for independent software projects.",pageDevlogTitle:"Follow the work.",pageDevlogDescription:"Development notes and project news.",
    overviewProjectsTitle:"Explore the tools.",overviewProjectsText:"Geryon Recon, IRIS, and New HORIZON.",overviewAboutTitle:"Understand the ecosystem.",overviewAboutText:"Purpose, principles, and direction.",overviewDevlogTitle:"Follow development.",overviewDevlogText:"Notes and project updates.",overviewCharterTitle:"The charter.",overviewCharterText:"Rules of the Monetka community."
  },
  ru: {
    navProjects:"Проекты",navAbout:"О проекте",navUpdates:"Обновления",navRules:"Устав",
    heroEyebrow:"НЕЗАВИСИМАЯ ЭКОСИСТЕМА ПРОГРАММ",heroTitle:'Инструменты,<br><span>которые идут глубже.</span>',
    heroDescription:"GERILS — независимая экосистема программных проектов, объединённых интересом к исследованию, диагностике и практической инженерии.",
    exploreProjects:"Смотреть проекты",followDevlog:"Читать девлог",heroFoot:"НЕЗАВИСИМОСТЬ — ОСНОВА",
    projectsLabel:"ПРОЕКТЫ",projectsTitle:"Набор инструментов.",projectsNote:"Разные инструменты. Общий инженерный подход.",
    activeDevelopment:"В РАЗРАБОТКЕ",geryonType:"РАСПРЕДЕЛЁННАЯ OSINT-СИСТЕМА",
    geryonDescription:"Модульная платформа для сбора и систематизации общедоступной информации. Архитектура включает сервер, агентов и веб-панель.",
    irisType:"ДИАГНОСТИКА СИСТЕМЫ И СЕТИ",
    irisDescription:"Кроссплатформенная утилита только для чтения, предназначенная для просмотра системной и сетевой информации. Включает CLI-панель, управление с клавиатуры и экспорт в TXT/JSON.",
    horizonType:"БРАУЗЕРНАЯ INCREMENTAL-ИГРА",
    horizonDescription:"Браузерная incremental-игра о восстановлении заброшенной инфраструктуры, развёртывании агентов, системных инцидентах и раскрытии сюжета через архивные записи.",
    viewRepository:"Открыть репозиторий",aboutLabel:"О ПРОЕКТЕ",aboutTitle:'Независимые проекты.<br><span>Общее направление.</span>',
    aboutP1:"GERILS — общая площадка для независимых программных проектов. У каждого проекта свои задачи, репозиторий и цикл разработки.",
    aboutP2:"В центре внимания — полезные инструменты, открытый процесс разработки и обучение через практику, а не громкие обещания и лишняя сложность.",
    updatesLabel:"ОБНОВЛЕНИЯ",updatesTitle:"Следите за разработкой.",updatesNote:"Заметки о разработке и новости проектов.",
    telegramTitle:"RAPTURE Devlog",telegramDescription:"Ход разработки, технические заметки и обновления в Telegram.",
    footerLine:"Независимое ПО. Создано с пониманием цели.",
    pageProjectsTitle:"Набор инструментов.",pageProjectsDescription:"Разные инструменты. Общий инженерный подход.",pageAboutTitle:"Независимость — основа.",pageAboutDescription:"Общая площадка для независимых программных проектов.",pageDevlogTitle:"Следите за разработкой.",pageDevlogDescription:"Заметки о разработке и новости проектов.",
    overviewProjectsTitle:"Изучить проекты.",overviewProjectsText:"Geryon Recon, IRIS и New HORIZON.",overviewAboutTitle:"Об экосистеме.",overviewAboutText:"Цели, принципы и направление.",overviewDevlogTitle:"Следить за разработкой.",overviewDevlogText:"Заметки и обновления проектов.",overviewCharterTitle:"Устав Монетки.",overviewCharterText:"Правила Пивзавода «Монетка». "
  }
};
const root = document.documentElement;
const langButtons = document.querySelectorAll("[data-lang]");
function setLanguage(lang){
  const activeLang = lang === "ru" ? "ru" : "en";
  const dict = translations[activeLang];
  root.lang = activeLang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const value = dict[el.dataset.i18n];
    if(value !== undefined) el.innerHTML = value;
  });
  langButtons.forEach(button=>{
    const active = button.dataset.lang === activeLang;
    button.classList.toggle("active",active);
    button.setAttribute("aria-pressed",String(active));
  });
  try{localStorage.setItem("gerils-lang",activeLang);}catch(e){}
}
langButtons.forEach(button=>button.addEventListener("click",()=>setLanguage(button.dataset.lang)));
let savedLang = "en";
try{savedLang = localStorage.getItem("gerils-lang") || "en";}catch(e){}
setLanguage(savedLang);

const themeButton = document.querySelector(".theme-toggle");
function setTheme(theme){
  const activeTheme = theme === "light" ? "light" : "dark";
  root.dataset.theme = activeTheme;
  try{localStorage.setItem("gerils-theme",activeTheme);}catch(e){}
  themeButton.setAttribute("aria-label",activeTheme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  themeButton.title = activeTheme === "dark" ? "Light theme" : "Dark theme";
  document.querySelector('meta[name="theme-color"]').content = activeTheme === "dark" ? "#111014" : "#f7f6f8";
}
let savedTheme = "dark";
try{savedTheme = localStorage.getItem("gerils-theme") || "dark";}catch(e){}
setTheme(savedTheme);
themeButton.addEventListener("click",()=>setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click",()=>{
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.setAttribute("aria-label",open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
  menuButton.setAttribute("aria-label","Open navigation");
}));
document.getElementById("year").textContent = new Date().getFullYear();