const content = {
  en: {
    intro: "I'm a student into programming, social media, ex-esports player, bodybuilder and longtime basketball fan.",
    aboutLink: "More about me",
    aboutHeading: "About Me",
    aboutText: "I'm passionate about creating things. I enjoy coding, posting on social media, and staying active through basketball and fitness.",
    backHome: "← Back to Home"
  },
  ru: {
    intro: "Я ученик, увлекаюсь программированием, соцсетями, бывший киберспортсмен и бодибилдер, давно интересуюсь баскетболом.",
    aboutLink: "Подробнее обо мне",
    aboutHeading: "Обо мне",
    aboutText: "Мне нравится создавать проекты. Я люблю программировать, вести соцсети и оставаться активным через спорт и фитнес.",
    backHome: "← Назад на главную"
  }
};

window.setLang = function(lang) {
  localStorage.setItem('lang', lang);
  applyLang(lang);
}

function applyLang(lang) {
  const text = content[lang];
  if (!text) return;

  const intro = document.getElementById("intro");
  const aboutLink = document.getElementById("about-link");
  const aboutHeading = document.getElementById("about-heading");
  const aboutText = document.getElementById("about-text");
  const backHome = document.getElementById("back-home");

  if (intro) intro.textContent = text.intro;
  if (aboutLink) aboutLink.textContent = text.aboutLink;
  if (aboutHeading) aboutHeading.textContent = text.aboutHeading;
  if (aboutText) aboutText.textContent = text.aboutText;
  if (backHome) backHome.textContent = text.backHome;
}

const savedLang = localStorage.getItem("lang") || "en";
applyLang(savedLang);
