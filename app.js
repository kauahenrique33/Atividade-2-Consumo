const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const exampleSelect = document.getElementById("exampleSelect");
const resultsEl = document.getElementById("results");

async function fetchEvents(term) {
  const url = `https://www.thesportsdb.com/api/v1/json/3/searchevents.php?e=${encodeURIComponent(term)}`;
  try {
    resultsEl.innerHTML = "<p>Carregando...</p>";
    const res = await fetch(url);
    const data = await res.json();
    return data.event || [];
  } catch (err) {
    console.error(err);
    return null;
  }
}

function renderEventCard(ev) {
  return `
    <div class="card">
      <h3>${ev.strEvent}</h3>
      <p><strong>Data:</strong> ${ev.dateEvent ?? "-"} ${ev.strTime ?? ""}</p>
      <p><strong>Temporada:</strong> ${ev.strSeason ?? "-"}</p>
      <p><strong>Liga:</strong> ${ev.strLeague ?? "-"}</p>
      <p><strong>Casa:</strong> ${ev.strHomeTeam} ${ev.intHomeScore ?? ""}</p>
      <p><strong>Visitante:</strong> ${ev.strAwayTeam} ${ev.intAwayScore ?? ""}</p>
      <p><strong>Estádio:</strong> ${ev.strVenue && ev.strVenue.trim() !== "" ? ev.strVenue : "Não disponível"}</p>
    </div>
  `;
}

async function doSearch(term) {
  if (!term) {
    resultsEl.innerHTML = "<p>Digite ou selecione um evento para buscar.</p>";
    return;
  }
  const events = await fetchEvents(term);
  if (events === null) {
    resultsEl.innerHTML = "<p>Erro ao buscar.</p>";
  } else if (events.length === 0) {
    resultsEl.innerHTML = `<p>Nenhum evento encontrado para “${term}”.</p>`;
  } else {
    resultsEl.innerHTML = events.map(renderEventCard).join("");
  }
}

// botão buscar
searchBtn.addEventListener("click", () => {
  doSearch(searchInput.value.trim());
});

// Enter no input
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") doSearch(searchInput.value.trim());
});

// select de exemplos
exampleSelect.addEventListener("change", () => {
  if (exampleSelect.value) {
    searchInput.value = exampleSelect.value;
    doSearch(exampleSelect.value);
  }
});

// mensagem inicial
resultsEl.innerHTML = "<p>Digite ou selecione um evento para começar.</p>";
