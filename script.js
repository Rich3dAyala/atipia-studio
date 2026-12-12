
const translations = {
  es: {
    navWork: "PROYECTOS",
    navServices: "SERVICIOS",
    navAbout: "ESTUDIO",
    navContact: "CONTACTO",
    eyebrow: "ESTUDIO CREATIVO INDEPENDIENTE · DISEÑO / 3D / MOTION",
    heroTitle: 'Ideas fuera<br>de lo <span>ordinario.</span>',
    heroText: "Convertimos ideas en imágenes, espacios y experiencias que capturan miradas. Diseño con intención. Imaginación sin molde.",
    explore: "↓ EXPLORAR PROYECTOS",
    workTitle: "Hecho para<br>dejar huella.",
    workText: "Una selección de proyectos creativos, mundos visuales y experiencias.",
    projectNote: "LAS IMÁGENES SON REFERENCIAS TEMPORALES — AQUÍ INTEGRAREMOS TUS PROYECTOS.",
    servicesTitle: "De la idea<br>a la realidad.",
    servicesText: "Pensamiento creativo conectado con diseño, tecnología y producción.",
    service1: "Dirección de arte",
    service1Text: "Conceptualización, lenguaje visual y dirección creativa.",
    service2Text: "Modelado, look development, iluminación y visualización fotorrealista.",
    service3: "Diseño espacial",
    service3Text: "Stands, espacios efímeros, activaciones y experiencias de marca.",
    service4Text: "Animación 3D, contenido audiovisual y narrativa digital.",
    aboutTitle: "Diferentes<br>por naturaleza.",
    aboutText: "Atipia nace de una idea simple: lo diferente no necesita permiso. Somos un estudio creativo independiente que combina diseño, tecnología y pensamiento visual para crear propuestas con carácter.",
    aboutSecondary: "Desde el primer concepto hasta la producción final, construimos soluciones visuales que conectan con las personas.",
    contactEyebrow: "04 / ¿TIENES UN PROYECTO?",
    contactTitle: "Hagamos que<br>pase algo.",
    contactText: "PROYECTOS · COLABORACIONES · IDEAS"
  },

  en: {
    navWork: "WORK",
    navServices: "SERVICES",
    navAbout: "STUDIO",
    navContact: "CONTACT",
    eyebrow: "INDEPENDENT CREATIVE STUDIO · DESIGN / 3D / MOTION",
    heroTitle: "Ideas beyond<br>the <span>ordinary.</span>",
    heroText: "We turn ideas into images, spaces and experiences that capture attention. Design with intention. Imagination without a mold.",
    explore: "↓ EXPLORE SELECTED WORK",
    workTitle: "Made to<br>make a mark.",
    workText: "A selection of creative projects, visual worlds and experiences.",
    projectNote: "PROJECT VISUALS ARE PLACEHOLDERS — YOUR WORK WILL GO HERE.",
    servicesTitle: "From idea<br>to reality.",
    servicesText: "Creative thinking connected to design, technology and production.",
    service1: "Art Direction",
    service1Text: "Concept development, visual language and creative direction.",
    service2Text: "Modeling, look development, lighting and photorealistic visualization.",
    service3: "Spatial Design",
    service3Text: "Exhibition stands, temporary spaces, activations and brand experiences.",
    service4Text: "3D animation, audiovisual content and digital storytelling.",
    aboutTitle: "Different<br>by nature.",
    aboutText: "Atipia starts with a simple idea: different doesn't need permission. We are an independent creative studio combining design, technology and visual thinking to create work with character.",
    aboutSecondary: "From the first concept to final production, we build visual solutions that connect with people.",
    contactEyebrow: "04 / HAVE A PROJECT?",
    contactTitle: "Let's make<br>something happen.",
    contactText: "PROJECTS · COLLABORATIONS · IDEAS"
  }
};

let currentLanguage = "en";

const languageButton = document.getElementById("languageToggle");

function changeLanguage() {
  currentLanguage = currentLanguage === "en" ? "es" : "en";

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (translations[currentLanguage][key]) {
      element.innerHTML = translations[currentLanguage][key];
    }
  });

  languageButton.textContent =
    currentLanguage === "en" ? "EN / ES" : "ES / EN";
}

languageButton.addEventListener("click", changeLanguage);

// Mobile navigation

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

// Automatic copyright year

document.getElementById("year").textContent =
  new Date().getFullYear();
