const audio = document.getElementById("audioPlayer");
const playlistEl = document.getElementById("playlist");
const statusMessage = document.getElementById("statusMessage");
const audioFiles = document.getElementById("audioFiles");

let tracks = [];
let currentIndex = -1;
let localUrl;

function setStatus(message) {
  statusMessage.textContent = message;
}

function resolveAssetUrl(path) {
  return new URL(path, window.location.href).href;
}

function renderPlaylist() {
  playlistEl.replaceChildren();

  tracks.forEach((track, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");

    button.className = "song-btn";
    button.type = "button";
    button.textContent = track.title;
    const meta = document.createElement("span");
    meta.className = "song-meta";
    meta.textContent = track.ministry || "Alabanza";
    button.append(meta);

    if (index === currentIndex) {
      button.classList.add("is-active");
      button.setAttribute("aria-current", "true");
    }

    button.addEventListener("click", () => playTrack(index));

    item.appendChild(button);
    playlistEl.appendChild(item);
  });
}

function selectTrack(index) {
  const track = tracks[index];
  if (localUrl) URL.revokeObjectURL(localUrl);
  localUrl = track.file instanceof File ? URL.createObjectURL(track.file) : null;
  currentIndex = index;
  audio.src = localUrl || resolveAssetUrl(track.file);
  setStatus("Lista cargada. Pulsa reproducir o elige una canción.");
  renderPlaylist();
}

function playTrack(index) {
  selectTrack(index);
  audio.play().catch((error) => {
    if (error.name === "NotAllowedError") setStatus("Pulsa reproducir para comenzar.");
  });
}

audioFiles.addEventListener("change", () => {
  if (!audioFiles.files.length) return;
  tracks = Array.from(audioFiles.files, file => ({
    title: file.name,
    ministry: "Audio local",
    file,
  }));
  selectTrack(0);
  audioFiles.value = "";
});

audio.addEventListener("playing", () => {
  setStatus(`Reproduciendo «${tracks[currentIndex].title}»`);
});

audio.addEventListener("pause", () => {
  if (audio.paused && !audio.ended && !audio.error && audio.currentTime > 0) {
    setStatus(`En pausa · ${tracks[currentIndex].title}`);
  }
});

audio.addEventListener("error", () => {
  const track = tracks[currentIndex];
  const title = track?.title || "la canción seleccionada";
  setStatus(`No se pudo abrir «${title}». Prueba con otro audio de tu dispositivo.`);
});

audio.addEventListener("ended", () => {
  const nextIndex = currentIndex + 1;
  if (nextIndex < tracks.length) {
    playTrack(nextIndex);
  } else {
    setStatus("Fin de la lista. Elige una canción para volver a escucharla.");
  }
});

async function loadPlaylist() {
  if (window.location.protocol === "file:") {
    setStatus("Elige uno o varios audios para escucharlos sin subirlos a internet.");
    return;
  }

  try {
    const playlistUrl = resolveAssetUrl("media/playlist.json");
    const response = await fetch(playlistUrl, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`No se pudo cargar playlist.json (${response.status})`);
    }

    const data = await response.json();
    if (localUrl) return;
    tracks = Array.isArray(data.tracks) ? data.tracks : [];

    if (!tracks.length) {
      setStatus("Elige uno o varios audios de tu dispositivo para comenzar.");
      return;
    }

    selectTrack(0);
  } catch (error) {
    if (!localUrl) setStatus("La lista no está disponible. Puedes elegir audios de tu dispositivo.");
  }
}

loadPlaylist();
