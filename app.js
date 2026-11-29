// 1.Grab references to HTML elements
const searchInput = document.getElementById("searchInput");
const regionFilter = document.getElementById("regionFilter");
const sortSelect = document.getElementById("sortSelect");
const countryGrid= document.getElementById("countryGrid");
const statusMessage = document.getElementById("statusMessage");

//Store fetched countries in memory for instant searching/filtering
let allCountries = [];

//2. Fetch country data from the REST Countries API
async function fetchCountries(query="New") {
    statusMessage.style.color = "#1e3a8a";
    statusMessage.textContent = "Loading destinations...";

    try {
        //Request only the specific fields needed for fast performance
        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=100&language=en&format=json`
        );

        //Handle HTTP errors (e.g., API downtime)
        if (!response.ok) {
            throw new Error (`API returned status ${response.status}`);
        }
        const result = await response.json();
        allCountries = result.results || [];
        statusMessage.textContent = "";
        updateDisplay();
    } catch (error) {
        statusMessage.style.color = "#dc2626";
        statusMessage.textContent = 
        "Unable to load destination data right now. Please check your internet connection or try again later.";
        console.error("Fetch error:",error);
    }
}
//3.Filter, sort, adn render countries whenever user interacts
function updateDisplay() {
    const selectedRegion = regionFilter.value;
    const sortOrder = sortSelect.value;
    
    //Filter by search term (countyry name or capital) AND region
    let filtered = allCountries.filter((place) => {
        const tz = place.timezone || "";
        if (selectedRegion ==="all")  return true;
        if (selectedRegion ==="Americas") return tz.startsWith("America");
        if (selectedRegion === "Oceania") {
          return tz.startsWith("Australia") || tz.startsWith("Pacific");
        }
        return tz.startsWith(selectedRegion);
    });
    // Sort the filtered results
    filtered.sort((a, b) => {
      if (sortOrder === "name-asc") {  
        return a.name.localeCompare(b.name);
      }
      if (sortOrder === "pop-desc") {
        return (b.population || 0) - (a.population || 0);
      }
      if (sortOrder === "pop-asc") {
        return (a.population || 0) - (b.population || 0);
      }
      return 0;
    });

    renderCountries(filtered);
}
//4.Build and display country cards in the DOM
function renderCountries(countries) {
    countryGrid.innerHTML = "";

    //Show helpful feedback if no countries match the user's search
    if (countries.length === 0){
        statusMessage.style.color = "#dc2626";
        statusMessage.textContent = "No countries matched your search criteria.";
        return;
    }

    statusMessage.textContent = "";

    countries.forEach((place) => {
        const code = (place.country_code || "un").toLowerCase();
        const population = place.population
            ? place.population.toLocaleString()
            : "N/A"
        const elevation =
            place.elevation !== undefined ? `${place.elevation} m` : "N/A";   
        
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
          <img src="https://flagcdn.com/w320/${code}.png" alt="Flag of ${place.country}" loading="lazy" />
          <div class="card-body">
            <h2>${place.name}</h2>
            <p><strong>Country:</strong> ${place.country}</p>
            <p><strong>Timezone:</strong> ${place.timezone}</p>
            <p><strong>Population:</strong> ${population}</p>
            <p><strong>Elevation:</strong> ${elevation}</p>
          </div>
        `;

        countryGrid.appendChild(card);
    });
}
//5.Listen for user input events
searchInput.addEventListener("input", () => {
  const term = searchInput.value.trim();
  if (term.length>= 2) {
    fetchCountries(term);
  } else if (term.length === 0){
    fetchCountries("New");
  }
});
regionFilter.addEventListener("change", updateDisplay);
sortSelect.addEventListener("change", updateDisplay);

//Initialize app on page load
fetchCountries("New");