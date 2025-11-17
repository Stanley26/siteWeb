const scheduleData = {
  lundi: {
    Jonquière: { style: "Salsa 1", duree: "6 semaines" },
    Alma: { style: "Bachata 2", duree: "6 semaines" },
    "Rivière-du-Loup": { style: "Salsa Sensation", duree: "6 semaines" },
    "Saint-Jean-Eudes": { style: "Cha-cha débutant", duree: "5 semaines" }
  },
  mardi: {
    Jonquière: { style: "Merengue festif", duree: "6 semaines" },
    Alma: { style: "Cumbia 1", duree: "6 semaines" },
    "Rivière-du-Loup": { style: "Bachata fusion", duree: "6 semaines" },
    "Saint-Jean-Eudes": { style: "Rueda social", duree: "6 semaines" }
  },
  mercredi: {
    Jonquière: { style: "Salsa 2", duree: "6 semaines" },
    Alma: { style: "Bachata sensual", duree: "6 semaines" },
    "Rivière-du-Loup": { style: "Cumbia avancée", duree: "6 semaines" },
    "Saint-Jean-Eudes": { style: "Cha-cha stylé", duree: "6 semaines" }
  },
  jeudi: {
    Jonquière: { style: "Salsa shines", duree: "6 semaines" },
    Alma: { style: "Merengue cardio", duree: "5 semaines" },
    "Rivière-du-Loup": { style: "Rueda performance", duree: "6 semaines" },
    "Saint-Jean-Eudes": { style: "Bébé-Maman-Salsa", duree: "4 semaines" }
  }
};

const scheduleWrapper = document.getElementById("schedule");

if (scheduleWrapper) {
  Object.entries(scheduleData).forEach(([day, cities]) => {
    const dayBlock = document.createElement("div");
    dayBlock.className = "schedule-day reveal";
    dayBlock.innerHTML = `<h3>Horaire du ${day.charAt(0).toUpperCase() + day.slice(1)}</h3>`;

    const cityGrid = document.createElement("div");
    cityGrid.className = "schedule-cities";

    Object.entries(cities).forEach(([city, info]) => {
      const cityCard = document.createElement("div");
      cityCard.className = "city-card";
      cityCard.innerHTML = `<h4>${city}</h4><p>${info.style} – ${info.duree}</p>`;
      cityGrid.appendChild(cityCard);
    });

    dayBlock.appendChild(cityGrid);
    scheduleWrapper.appendChild(dayBlock);
  });
}

const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach(el => observer.observe(el));

const hero = document.querySelector("#intro");
const parallaxLayers = document.querySelectorAll(".parallax-layer");
const parallaxState = { mouseX: 0, mouseY: 0, scrollY: 0 };

const updateParallax = () => {
  parallaxLayers.forEach((layer, index) => {
    const depth = index === 0 ? 12 : 6;
    const scrollInfluence = index === 0 ? 0.2 : 0.35;
    const x = parallaxState.mouseX / depth;
    const y = parallaxState.mouseY / depth + parallaxState.scrollY * scrollInfluence;
    layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
};

document.addEventListener("mousemove", event => {
  if (!hero) return;
  const { innerWidth, innerHeight } = window;
  parallaxState.mouseX = (event.clientX / innerWidth - 0.5) * 20;
  parallaxState.mouseY = (event.clientY / innerHeight - 0.5) * 20;
  updateParallax();
});

document.addEventListener("scroll", () => {
  parallaxState.scrollY = window.scrollY * 0.03;
  updateParallax();
});

const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
