// creating the dom references
const output = document.getElementById("output");
const peopleBtn = document.getElementById("peopleBtn");
const planetsBtn = document.getElementById("planetsBtn");

// creating the Endpoint 1: Characters (People)
// here fetches the characters and displays them as cards
async function getPeople() {
  output.innerHTML = "";
  try {
    const res = await fetch("https://swapi.dev/api/people/");
    if (!res.ok) throw new Error(`HTTP error! ${res.status}`);
    const data = await res.json();
    const people = data.results;

    people.forEach((person) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
                <h3>${person.name}</h3>
                <p>Height: ${person.height} cm</p>
                <p>Mass: ${person.mass} kg</p>
                <p>Hair Color: ${person.hair_color}</p>
                <p>Eye Color: ${person.eye_color}</p>
                <p>Birth Year: ${person.birth_year}</p>
            `;
      output.appendChild(card);
    });
  } catch (error) {
    output.innerHTML = `<p class="error">Error loading characters: ${error.message}</p>`;
  }
}

// The Endpoint 2: Planets
async function getPlanets() {
  output.innerHTML = "";
  try {
    const res = await fetch("https://swapi.dev/api/planets/");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const planets = data.results;

    planets.forEach((planet) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
                <h3>${planet.name}</h3>
                <p>Population: ${planet.population}</p>
                <p>Diameter: ${planet.diameter} km</p>
                <p>Climate: ${planet.climate}</p>
                <p>Terrain: ${planet.terrain}</p>
                <p>Gravity: ${planet.gravity}</p>
            `;
      output.appendChild(card);
    });
  } catch (error) {
    output.innerHTML = `<p class="error">Error loading planets: ${error.message}</p>`;
  }
}

// connect button to the fetch functions
peopleBtn.addEventListener("click", getPeople);
planetsBtn.addEventListener("click", getPlanets);

// load characters on page open
getPeople();
