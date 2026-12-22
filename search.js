// ===== GRAB THE ELEMENTS =====
export const form = document.querySelector(".search-form");
export const input = document.querySelector(".search-form input");
export const searchSection = document.querySelector(".search-section");
export const card = document.querySelector(".earth-card");
export const inputWrapper = document.querySelector(".search-input-wrapper");

// Create the red "No results" text on the right side of the input
const errorText = document.createElement("span");
errorText.className = "search-error";
errorText.textContent = "No results";
inputWrapper.appendChild(errorText);

const url = "https://anurella.github.io/json/planet.json";

const earthCardHTML = card.innerHTML;

const nasaPlanetFacts = {
  Mercury: { mass: "0.330 ×10^24 kg", diameter: "4879" },
  Venus: { mass: "4.87 ×10^24 kg", diameter: "12104" },
  Earth: { mass: "5.97 ×10^24 kg", diameter: "12756" },
  Mars: { mass: "0.642 ×10^24 kg", diameter: "6792" },
  Jupiter: { mass: "1898 ×10^24 kg", diameter: "142984" },
  Saturn: { mass: "568 ×10^24 kg", diameter: "120536" },
  Uranus: { mass: "86.8 ×10^24 kg", diameter: "51118" },
  Neptune: { mass: "102 ×10^24 kg", diameter: "49528" },
  Pluto: { mass: "0.0130 ×10^24 kg", diameter: "2376" },
};

export let planets = [];
export async function getPlanets() {
  try {
    const response = await fetch(url);
    planets = await response.json();
  } catch (error) {
    console.log("Could not load planets:", error);
  }
}

getPlanets();

//  SHOW A PLANET IN THE CARD
export function showPlanet(planet) {
  const nasaFacts = nasaPlanetFacts[planet.name];

  card.innerHTML = `
    <div class="earth-card-top">
      <div class="earth-image">
        <img src="${planet.image}" alt="${planet.name}" />
      </div>

      <div class="earth-info">
        <h2>${planet.name}</h2>
        <h3>${planet.type}</h3>
        <p>${planet.description}</p>

        <div class="earth-stats">
          <div class="stat-box">
            <span>Gravity</span>
            <strong>${planet.gravity}</strong>
          </div>
          <div class="stat-box">
            <span>Mass</span>
            <strong>${nasaFacts ? nasaFacts.mass : planet.mass}</strong>
          </div>
          <div class="stat-box">
            <span>Period</span>
            <strong>${planet.period}</strong>
          </div>
        </div>

        <div class="earth-details">
          <div class="details">
            <span class="icon">
              <i class="fa-solid fa-thermometer-half">&deg;</i>
            </span>
            <span>${planet.temperature}</span>
          </div>
          <div class="details">
            <span class="icon"><i class="fa-solid fa-moon"></i></span>
            <span>${planet.moons}</span>
          </div>
          <div class="details">
            <span class="icon"><i class="fa-solid fa-circle"></i></span>
            <span>${nasaFacts ? nasaFacts.diameter : planet.diameter}</span>
          </div>
          <div class="details">
            <span class="icon"><i class="fa-solid fa-sun"></i></span>
            <span>${planet.distanceFromSun}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

//  THE ERROR CARD
export function showError() {
  searchSection.classList.add("error");
  card.innerHTML = `
    <div class="no-results">
      <h2>No results found!</h2>
      <p>
        We couldn't find any planet matching your search.
        Please double-check the name and try again.
      </p>
    </div>
  `;
}

export function showEarth() {
  searchSection.classList.remove("error");
  card.innerHTML = earthCardHTML;
}

input.addEventListener("input", function () {
  if (input.value.trim() === "") {
    showEarth();
  }
});

//  SEARCH BUTTON
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from refreshing

  const searchValue = input.value.trim().toLowerCase();

  searchSection.classList.remove("error");

  if (searchValue === "") {
    showEarth();
    return;
  }

  const found = planets.find(function (planet) {
    return planet.name.toLowerCase() === searchValue;
  });

  if (found) {
    showPlanet(found);
  } else {
    showError();
  }
});
