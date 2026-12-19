
document.documentElement.classList.add("js-enabled");

const translations = {
  en: {
    navHome: "Home",
    navAbout: "About",
    navEducation: "Education",
    navSkills: "Skills",
    navProjects: "Projects",
    navExperience: "Experience",
    navContact: "Contact",
    navResume: "Resume ↗︎",

    heroEyebrow: "PORTFOLIO / 2026",
    heroName: "Ghala Alharbi",
    
   heroRole: "Data Science & AI",  
   heroDescription:
  "Turning data into decisions.",
    viewProjects: "Explore My Work",
    viewResume: "View Resume",
    heroFooterLeft: "DATA SCIENCE · AI · DEVELOPMENT",
    scrollExplore: "SCROLL TO EXPLORE",

    aboutTitle: "About Me",
    
aboutLead: "From ideas to real-world solutions.",
aboutP1:
  "Combining data, technology, and creative thinking to build practical applications, explore new possibilities, and solve real-world problems.",
aboutP2: "",
educationTitle: "Education",
educationDegree: "Bachelor of Science in Computer Science & Engineering",
educationSpecialization: "Specialization in Data Science",
educationUniversity: "University of Hafr Al Batin · 2026",

    skillsTitle: "Skills & Expertise",
    skillsAside: "Technologies and disciplines I work with.",
    skillProgrammingTitle: "Programming & Databases",
    skillAITitle: "AI & Machine Learning",
    skillAnalyticsTitle: "Data Analytics & BI",
    skillEngineeringTitle: "Data Engineering",
    skillSoftwareTitle: "Software Development",

    projectsTitle: "Selected Work",
    linkdropCategory: "01 / SOFTWARE DEVELOPMENT",
    linkdropDescription:
  "Built a cross-device file-sharing application with web and Windows desktop versions, enabling simple file transfers through a clean, user-friendly interface.",
    liveDemo: "Live Demo",
    windowsApp: "Windows App",

    clinicalCategory: "02 / AI & DATA SCIENCE",
    clinicalDescription:
  "Developed a clinical decision support system using machine learning to classify patient risk, Prophet to forecast patient trends, and interactive Streamlit dashboards to visualize key indicators.",
    meetingsCategory: "03 / WEB DEVELOPMENT",
    meetingsDescription:
  "Developed a web-based meeting management system using ASP.NET MVC and SQL Server to organize meetings, manage participants, and streamline scheduling.",
    taskCategory: "04 / WEB DEVELOPMENT",
    taskDescription:
  "Developed a task management web application using ASP.NET Core MVC and Entity Framework Core to create and organize tasks, track priorities and statuses, and manage deadlines.",
    comingTitle: "New Projects in Progress",
    comingDescription: "Always learning. Always building.",

    experienceTitle: "Experience",
    experiencePeriod: "JUN — DEC 2025",
    experienceType: "COOPERATIVE TRAINING",
    experienceRole:
      "Information Systems & Database Development Trainee",
    experienceCompany: "King Fahad Medical City · Riyadh",
    experienceDescription:
      "Worked on SQL Server database development and built web applications using ASP.NET MVC and ASP.NET Core. Gained hands-on experience in CRUD operations, application testing and debugging.",
    experienceRecommendation:
      "Received a professional letter of recommendation upon completing the cooperative training program.",

    contactTitle: "Let's Connect.",
    contactDescription:
     "Open to professional opportunities, collaborations, and new ideas.",

    
  },

  ar: {
    navHome: "الرئيسية",
    navAbout: "نبذة عني",
    navEducation: "التعليم",
    navSkills: "المهارات",
    navProjects: "المشاريع",
    navExperience: "الخبرة",
    navContact: "التواصل",
    navResume: "السيرة الذاتية ↗︎",

    heroEyebrow: "معرض الأعمال / ٢٠٢٦",
    heroName: "غلا الحربي",
    heroRole: "علم البيانات والذكاء الاصطناعي",
    heroDescription: "تحويل البيانات إلى قرارات.",

    viewProjects: "استعرض أعمالي",
    viewResume: "السيرة الذاتية",
    heroFooterLeft: "علم البيانات · الذكاء الاصطناعي · التطوير",
    scrollExplore: "اكتشف المزيد",

    aboutTitle: "نبذة عني",
    
aboutLead: "من الأفكار إلى حلول واقعية.",
aboutP1:
  "الجمع بين البيانات والتقنية والتفكير الإبداعي لتطوير تطبيقات عملية، واستكشاف إمكانيات جديدة، ومعالجة مشكلات من الواقع.",
aboutP2: "",
educationTitle: "التعليم",
educationDegree: "بكالوريوس العلوم في علوم وهندسة الحاسب",
educationSpecialization: "تخصص علم البيانات",
educationUniversity: "جامعة حفر الباطن · 2026",

    skillsTitle: "المهارات والخبرات التقنية",
    skillsAside: "التقنيات والمجالات التي أعمل بها.",
    skillProgrammingTitle: "البرمجة وقواعد البيانات",
    skillAITitle: "الذكاء الاصطناعي وتعلم الآلة",
    skillAnalyticsTitle: "تحليل البيانات وذكاء الأعمال",
    skillEngineeringTitle: "هندسة البيانات",
    skillSoftwareTitle: "تطوير البرمجيات",

    projectsTitle: "أعمال مختارة",
    linkdropCategory: "02 / تطوير البرمجيات",
    linkdropDescription:
  "طوّرت تطبيقًا لمشاركة الملفات بين الأجهزة، يتوفر بنسخة ويب ونسخة سطح مكتب لنظام Windows، ويتيح نقل الملفات بسهولة من خلال واجهة بسيطة وسهلة الاستخدام.",
    liveDemo: "تجربة الموقع",
    windowsApp: "تطبيق ويندوز",

    clinicalCategory: "01 / الذكاء الاصطناعي وعلم البيانات",
  clinicalDescription:
  "طوّرت نظامًا لدعم القرار السريري يستخدم تعلّم الآلة لتصنيف مخاطر المرضى، ونموذج Prophet للتنبؤ بالاتجاهات المستقبلية، ولوحات Streamlit التفاعلية لعرض المؤشرات الرئيسية.",
    meetingsCategory: "03 / تطوير الويب",
    meetingsDescription:
  "طوّرت نظام ويب لإدارة الاجتماعات باستخدام ASP.NET MVC وSQL Server لتنظيم الاجتماعات وإدارة المشاركين وتسهيل جدولة المواعيد.",
    taskCategory: "04 / تطوير الويب",
   taskDescription:
  "طوّرت تطبيق ويب لإدارة المهام باستخدام ASP.NET Core MVC وEntity Framework Core، يتيح إنشاء المهام وتنظيمها وتتبع أولوياتها وحالاتها وإدارة مواعيدها النهائية.",
    comingTitle: "مشاريع جديدة قيد التطوير",
    comingDescription: "أتعلم باستمرار، وأواصل البناء.",

    experienceTitle: "الخبرة العملية",
    experiencePeriod: "يونيو — ديسمبر ٢٠٢٥",
    experienceType: "تدريب تعاوني",
    experienceRole: "متدربة في نظم المعلومات وتطوير قواعد البيانات",
    experienceCompany: "مدينة الملك فهد الطبية · الرياض",
    experienceDescription:
      "عملت على تطوير قواعد البيانات باستخدام SQL Server وبناء تطبيقات ويب باستخدام ASP.NET MVC وASP.NET Core، واكتسبت خبرة في عمليات الإضافة والعرض والتعديل والحذف، واختبار التطبيقات وتصحيح الأخطاء.",
    experienceRecommendation:
      "حصلت على خطاب توصية مهني بعد إتمام فترة التدريب التعاوني.",

    
    contactTitle: "لنتواصل",
    contactDescription:
    "يسعدني التواصل بشأن الفرص المهنية والأفكار والمشاريع الجديدة.",


  }
};

/* LANGUAGE */

const languageButton = document.getElementById("language-toggle");

function applyLanguage(language) {
  const lang = language === "ar" ? "ar" : "en";
  const dictionary = translations[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      element.textContent = dictionary[key];
    }
  });

  if (languageButton) {
    languageButton.textContent =
      lang === "ar" ? "English" : "العربية";

    languageButton.setAttribute(
      "aria-label",
      lang === "ar" ? "Switch to English" : "التبديل إلى العربية"
    );
  }

  try {
    localStorage.setItem("ghala-portfolio-language", lang);
  } catch (error) {
    // Continue without saved preference.
  }
}

let savedLanguage = "en";

try {
  savedLanguage =
    localStorage.getItem("ghala-portfolio-language") || "en";
} catch (error) {
  savedLanguage = "en";
}

applyLanguage(savedLanguage);

if (languageButton) {
  languageButton.addEventListener("click", () => {
    applyLanguage(
      document.documentElement.lang === "en" ? "ar" : "en"
    );
  });
}

/* MOBILE MENU */

const menuToggle = document.querySelector(".menu-toggle");
const navRight = document.querySelector(".nav-right");

function closeMenu() {
  if (!menuToggle || !navRight) return;

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  navRight.classList.remove("is-open");
}

if (menuToggle && navRight) {
  menuToggle.addEventListener("click", () => {
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Open menu" : "Close menu"
    );

    navRight.classList.toggle("is-open", !isOpen);
  });

  navRight.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", event => {
    if (
      navRight.classList.contains("is-open") &&
      !navRight.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 780) closeMenu();
  });
}

/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => {
    element.classList.add("is-visible");
  });
}

/* ACTIVE NAV LINKS */

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(
  '.nav-links a[href^="#"]'
);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const currentId = entry.target.id;

        navigationLinks.forEach(link => {
          const isActive =
            link.getAttribute("href") === `#${currentId}`;

          link.classList.toggle("active", isActive);

          if (isActive) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    {
      rootMargin: "-25% 0px -60% 0px",
      threshold: 0
    }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}

/* FOOTER YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* PROJECT IMAGE LIGHTBOX */

const projectImages = document.querySelectorAll(
  ".project-card .image-visual img"
);

const lightbox = document.createElement("div");
lightbox.className = "image-lightbox";

lightbox.innerHTML = `
  <button class="lightbox-close"
          aria-label="Close image">&times;</button>
  <img src="" alt="">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");

function closeLightbox() {
  lightbox.classList.remove("active");
  lightboxImage.removeAttribute("src");
  document.body.style.overflow = "";
}

projectImages.forEach((img) => {
  img.setAttribute("tabindex", "0");
  img.setAttribute("role", "button");
  img.setAttribute("aria-label", "Enlarge project image");

  function openImage() {
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  img.addEventListener("click", openImage);

  img.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openImage();
    }
  });
});

closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" &&
      lightbox.classList.contains("active")) {
    closeLightbox();
  }
});

