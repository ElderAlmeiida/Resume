const translations = window.portfolioTranslations;

let roleTimer = null;
let roleIndex = 0;
let roleToken = 0;

function startRoleRotation(lang) {
  const roleText = document.getElementById("role-text");
  if (!roleText) return;

  if (roleTimer) clearTimeout(roleTimer);
  roleToken++;
  const token = roleToken;
  const roles =
    lang === "en"
      ? ["Software Engineer", "Full Stack Developer"]
      : ["Engenheiro de Software", "Desenvolvedor Full Stack"];

  roleIndex = 0;
  roleText.textContent = "";

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  async function typeRole(text) {
    for (let i = 1; i <= text.length; i++) {
      if (token !== roleToken) return;
      roleText.textContent = text.slice(0, i);
      await wait(55);
    }
  }

  async function eraseRole(text) {
    for (let i = text.length; i >= 0; i--) {
      if (token !== roleToken) return;
      roleText.textContent = text.slice(0, i);
      await wait(32);
    }
  }

  async function runLoop() {
    while (token === roleToken) {
      const currentRole = roles[roleIndex];
      await typeRole(currentRole);
      await wait(1800);
      await eraseRole(currentRole);
      await wait(300);
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  runLoop();
}

function setLanguage(lang) {
  const dict = translations[lang] || translations.pt;
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  const resumeDownload = document.getElementById("resume-download-float");
  if (resumeDownload) {
    resumeDownload.href = dict.resume_file;
    resumeDownload.setAttribute("aria-label", dict.resume_aria);
  }
  try {
    localStorage.setItem("elder-profile-language", lang);
  } catch (_) {}
  document.title =
    lang === "en"
      ? "Elder Almeida | Full Stack Developer"
      : "Elder Almeida | Desenvolvedor Full Stack";
  startRoleRotation(lang);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});
let initialLanguage = "pt";
try {
  const saved = localStorage.getItem("elder-profile-language");
  if (saved === "pt" || saved === "en") initialLanguage = saved;
} catch (_) {}
setLanguage(initialLanguage);
document.getElementById("year").textContent = new Date().getFullYear();

const devicon = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const techSlides = {
  language: [
    ["ruby/ruby-original.svg", "Ruby"],
    ["javascript/javascript-original.svg", "JavaScript"],
    ["typescript/typescript-original.svg", "TypeScript"],
    ["python/python-original.svg", "Python"],
    ["java/java-original.svg", "Java"],
    ["csharp/csharp-original.svg", "C#"],
  ],
  framework: [
    ["rails/rails-plain.svg", "Ruby on Rails"],
    ["react/react-original.svg", "React"],
    ["nestjs/nestjs-original.svg", "NestJS"],
    ["nodejs/nodejs-original.svg", "Node.js"],
    ["spring/spring-original.svg", "Spring Boot"],
    ["dot-net/dot-net-original.svg", ".NET"],
    ["prisma/prisma-original.svg", "Prisma"],
  ],
  database: [
    ["postgresql/postgresql-original.svg", "PostgreSQL"],
    ["mysql/mysql-original.svg", "MySQL"],
    ["prisma/prisma-original.svg", "Prisma"],
  ],
  infra: [
    ["docker/docker-original.svg", "Docker"],
    ["linux/linux-original.svg", "Linux"],
    ["nginx/nginx-original.svg", "Nginx"],
    ["git/git-original.svg", "Git"],
    ["github/github-original.svg", "GitHub"],
  ],
};

const synchronizedTechPairs = [
  [
    ["ruby/ruby-original.svg", "Ruby"],
    ["rails/rails-plain.svg", "Ruby on Rails"],
  ],
  [
    ["javascript/javascript-original.svg", "JavaScript"],
    ["react/react-original.svg", "React"],
  ],
  [
    ["typescript/typescript-original.svg", "TypeScript"],
    ["nestjs/nestjs-original.svg", "NestJS"],
  ],
  [
    ["javascript/javascript-original.svg", "JavaScript"],
    ["nodejs/nodejs-original.svg", "Node.js"],
  ],
  [
    ["typescript/typescript-original.svg", "TypeScript"],
    ["prisma/prisma-original.svg", "Prisma"],
  ],
  [
    ["java/java-original.svg", "Java"],
    ["spring/spring-original.svg", "Spring Boot"],
  ],
  [
    ["csharp/csharp-original.svg", "C#"],
    ["dot-net/dot-net-original.svg", ".NET"],
  ],
];

const techIndexes = { language: 0, framework: 0, database: 0, infra: 0 };

function techIconUrl(path) {
  return path.startsWith("https://") ? path : `${devicon}/${path}`;
}

function techImage(path, alt) {
  return `<img src="${techIconUrl(path)}" alt="${alt}" title="${alt}">`;
}

function rotateTech(category) {
  const slide = document.getElementById(`${category}-slide`);
  if (!slide) return;
  slide.classList.add("changing");

  setTimeout(() => {
    const items = techSlides[category];
    techIndexes[category] = (techIndexes[category] + 1) % items.length;
    const item = items[techIndexes[category]];

    slide.title = item[1];
    slide.innerHTML = techImage(item[0], item[1]);
    slide.classList.remove("changing");
  }, 180);
}

function rotateSynchronizedPair() {
  const languageSlide = document.getElementById("language-slide");
  const frameworkSlide = document.getElementById("framework-slide");
  if (!languageSlide || !frameworkSlide) return;

  languageSlide.classList.add("changing");
  frameworkSlide.classList.add("changing");

  setTimeout(() => {
    techIndexes.language =
      (techIndexes.language + 1) % synchronizedTechPairs.length;
    const pair = synchronizedTechPairs[techIndexes.language];

    languageSlide.title = pair[0][1];
    languageSlide.innerHTML = techImage(pair[0][0], pair[0][1]);
    frameworkSlide.title = pair[1][1];
    frameworkSlide.innerHTML = techImage(pair[1][0], pair[1][1]);

    languageSlide.classList.remove("changing");
    frameworkSlide.classList.remove("changing");
  }, 180);
}

setInterval(rotateSynchronizedPair, 2200);
setInterval(() => rotateTech("database"), 2800);
setInterval(() => rotateTech("infra"), 3100);

const techCarouselItems = {
  languages: [
    ["ruby/ruby-original.svg", "Ruby"],
    ["java/java-original.svg", "Java"],
    ["python/python-original.svg", "Python"],
    ["javascript/javascript-original.svg", "JavaScript"],
    ["typescript/typescript-original.svg", "TypeScript"],
    ["html5/html5-original.svg", "HTML"],
    ["css3/css3-original.svg", "CSS"],
  ],
  frameworks: [
    ["rails/rails-plain.svg", "Ruby on Rails"],
    ["spring/spring-original.svg", "Spring Boot"],
    ["nodejs/nodejs-original.svg", "Node.js"],
    ["nestjs/nestjs-original.svg", "NestJS"],
    ["react/react-original.svg", "React"],
    ["nextjs/nextjs-original.svg", "Next.js"],
    ["tailwindcss/tailwindcss-original.svg", "Tailwind CSS"],
    ["dot-net/dot-net-original.svg", ".NET"],
  ],
  database: [
    ["postgresql/postgresql-original.svg", "PostgreSQL"],
    ["mysql/mysql-original.svg", "MySQL"],
    ["redis/redis-original.svg", "Redis"],
    ["docker/docker-original.svg", "Docker"],
    ["linux/linux-original.svg", "Linux"],
    ["nginx/nginx-original.svg", "Nginx"],
  ],
  tools: [
    ["git/git-original.svg", "Git"],
    ["github/github-original.svg", "GitHub"],
    ["vscode/vscode-original.svg", "VS Code"],
    ["intellij/intellij-original.svg", "IntelliJ IDEA"],
    ["https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/openai.svg", "Codex"],
    ["insomnia/insomnia-original.svg", "Insomnia"],
    ["bash/bash-original.svg", "Bash"],
  ],
};

function renderTechCarousel(category, items) {
  const track = document.querySelector(
    `[data-tech-carousel="${category}"] .tech-carousel-track`,
  );
  if (!track) return;

  const itemMarkup = items
    .map(([path, name]) => {
      const codexClass = name === "Codex" ? " tech-item-codex" : "";
      return `<span class="tech-item${codexClass}"><img src="${techIconUrl(path)}" alt=""><span>${name}</span></span>`;
    })
    .join("");

  track.innerHTML = `<div class="tech-carousel-group">${itemMarkup}</div><div class="tech-carousel-group" aria-hidden="true">${itemMarkup}</div>`;
}

Object.entries(techCarouselItems).forEach(([category, items]) => {
  renderTechCarousel(category, items);
});

const experienceRoleSlides = Array.from(
  document.querySelectorAll(".experience-role-slide"),
);
let activeExperienceRoleIndex = 0;
let experienceRoleTimer = null;

function showExperienceRole(index) {
  if (!experienceRoleSlides.length) return;
  activeExperienceRoleIndex =
    (index + experienceRoleSlides.length) % experienceRoleSlides.length;
  experienceRoleSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === activeExperienceRoleIndex);
  });
  const period = document.querySelector(".techmobil-period");
  if (period) {
    period.textContent =
      activeExperienceRoleIndex === 1
        ? document.documentElement.lang === "en"
          ? "Jun. 2025 – Jul. 2026"
          : "Jun. 2025 – Jul. 2026"
        : document.documentElement.lang === "en"
          ? "Apr. 2025 – Jun. 2025"
          : "Abr. 2025 – Jun. 2025";
  }
  document.querySelectorAll(".timeline-item").forEach((item) => {
    item.classList.toggle(
      "active",
      Number(item.dataset.role) === activeExperienceRoleIndex,
    );
  });
}

function startExperienceRoleSlider() {
  if (experienceRoleTimer) clearInterval(experienceRoleTimer);
  experienceRoleTimer = setInterval(
    () => showExperienceRole(activeExperienceRoleIndex + 1),
    4200,
  );
}

document.querySelectorAll(".timeline-item").forEach((item) => {
  item.addEventListener("click", () => {
    showExperienceRole(Number(item.dataset.role));
    startExperienceRoleSlider();
  });
});

if (experienceRoleSlides.length) {
  showExperienceRole(1);
  startExperienceRoleSlider();
}

const revealTargets = document.querySelectorAll(
  [
    ".hero-copy",
    ".hero-visual",
    ".section-heading",
    ".about-grid > *",
    ".experience-card",
    ".project-card",
    ".tech-stack-card",
    ".education-grid > *",
    ".stat-panel",
    ".snake-panel",
    ".contact > *",
  ].join(","),
);

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
  );

  revealTargets.forEach((target) => {
    const siblingIndex = Array.from(target.parentElement.children).indexOf(
      target,
    );
    target.classList.add("scroll-reveal");
    target.style.setProperty(
      "--reveal-delay",
      `${Math.min(siblingIndex, 3) * 90}ms`,
    );
    revealObserver.observe(target);
  });
}
