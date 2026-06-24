const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultsGrid = document.getElementById("resultsGrid");
const statusMessage = document.getElementById("statusMessage");
const resultCount = document.getElementById("resultCount");
const themeToggle = document.getElementById("themeToggle");

let currentAudio = null;
let currentButton = null;

const savedTheme = localStorage.getItem("deezer-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Mode clair";
}

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
}

function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function sanitizeText(value) {
  return String(value || "").replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}

function deezerJsonp(url) {
  return new Promise((resolve, reject) => {
    const callbackName = `deezerCallback_${Date.now()}_${Math.round(Math.random() * 100000)}`;
    const script = document.createElement("script");
    const separator = url.includes("?") ? "&" : "?";

    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("La requête Deezer a expiré."));
    }, 10000);

    function cleanup() {
      clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
    }

    window[callbackName] = data => {
      cleanup();
      resolve(data);
    };

    script.src = `${url}${separator}output=jsonp&callback=${callbackName}`;
    script.onerror = () => {
      cleanup();
      reject(new Error("Impossible de contacter l’API Deezer."));
    };

    document.body.appendChild(script);
  });
}

async function searchTracks() {
  const query = searchInput.value.trim();

  if (query.length < 2) {
    setStatus("Veuillez entrer au moins 2 caractères.", true);
    return;
  }

  setStatus("Recherche en cours...");
  resultsGrid.innerHTML = "";
  resultCount.textContent = "0 titre trouvé";

  try {
    const encodedQuery = encodeURIComponent(query);
    const response = await deezerJsonp(`https://api.deezer.com/search?q=${encodedQuery}&limit=12`);
    const tracks = response.data || [];

    renderTracks(tracks);

    if (tracks.length === 0) {
      setStatus("Aucun résultat trouvé. Essayez une autre recherche.");
    } else {
      setStatus(`Résultats pour : ${query}`);
    }
  } catch (error) {
    setStatus(error.message, true);
    renderEmptyState("Erreur pendant la recherche. Vérifiez votre connexion puis réessayez.");
  }
}

function renderEmptyState(message) {
  resultsGrid.innerHTML = `
    <div class="empty-state">
      ${sanitizeText(message)}
    </div>
  `;
}

function renderTracks(tracks) {
  resultCount.textContent = `${tracks.length} titre${tracks.length > 1 ? "s" : ""} trouvé${tracks.length > 1 ? "s" : ""}`;
  resultsGrid.innerHTML = "";

  if (tracks.length === 0) {
    renderEmptyState("Aucun titre à afficher.");
    return;
  }

  tracks.forEach(track => {
    const card = document.createElement("article");
    card.className = "track-card";

    const title = sanitizeText(track.title);
    const artist = sanitizeText(track.artist?.name);
    const album = sanitizeText(track.album?.title);
    const cover = track.album?.cover_medium || track.album?.cover || "";
    const preview = track.preview || "";
    const deezerLink = track.link || "#";
    const duration = formatDuration(track.duration || 0);

    card.innerHTML = `
      <div class="cover">
        <img src="${cover}" alt="Pochette de l’album ${album}" loading="lazy" />
      </div>

      <div class="track-content">
        <h3 class="track-title">${title}</h3>
        <p class="artist-name">${artist}</p>
        <p class="album-name">Album : ${album}</p>
        <p class="duration">Durée : ${duration}</p>

        <div class="actions">
          <button class="preview-button" type="button" ${preview ? "" : "disabled"}>
            ▶ Écouter l’extrait
          </button>
          <a class="deezer-link" href="${deezerLink}" target="_blank" rel="noopener noreferrer">
            Ouvrir sur Deezer
          </a>
        </div>
      </div>
    `;

    const previewButton = card.querySelector(".preview-button");

    previewButton.addEventListener("click", () => {
      playPreview(preview, previewButton);
    });

    resultsGrid.appendChild(card);
  });
}

function playPreview(previewUrl, button) {
  if (!previewUrl) {
    setStatus("Aucun extrait disponible pour ce titre.", true);
    return;
  }

  if (currentAudio && currentButton === button && !currentAudio.paused) {
    currentAudio.pause();
    button.textContent = "▶ Écouter l’extrait";
    return;
  }

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  if (currentButton) {
    currentButton.textContent = "▶ Écouter l’extrait";
  }

  currentAudio = new Audio(previewUrl);
  currentButton = button;
  button.textContent = "⏸ Pause";

  currentAudio.play();

  currentAudio.addEventListener("ended", () => {
    button.textContent = "▶ Écouter l’extrait";
  });
}

searchButton.addEventListener("click", searchTracks);

searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    searchTracks();
  }
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️ Mode clair";
    localStorage.setItem("deezer-theme", "dark");
  } else {
    themeToggle.textContent = "🌙 Mode sombre";
    localStorage.setItem("deezer-theme", "light");
  }
});

searchInput.value = "Daft Punk";
searchTracks();
