const pianoKeys = document.querySelectorAll(".piano-keys .key");
const volumeSlider = document.querySelector(".volume-slider input");
const keysCheck = document.querySelector(".keys-check input");
const currentNote = document.querySelector("[data-current-note]");
const statusMessage = document.querySelector("[data-status-message]");

let mapedKeys = [];
const pressedKeys = new Set();
const STORAGE_VOLUME_KEY = "virtual-piano-volume";
let audio = new Audio("src/tunes/a.wav");

const updateStatus = (note, message) => {
  if (currentNote) {
    currentNote.textContent = note;
  }

  if (statusMessage) {
    statusMessage.textContent = message;
  }
};

const playTune = (key) => {
  if (!mapedKeys.includes(key)) {
    return;
  }

  audio.src = `src/tunes/${key}.wav`;
  audio.currentTime = 0;
  audio.play();

  const clickedKey = document.querySelector(`[data-key="${key}"]`);
  if (!clickedKey) {
    return;
  }

  updateStatus(key.toUpperCase(), "Tocando nota.");
  clickedKey.classList.add("active");
  setTimeout(() => {
    clickedKey.classList.remove("active");
  }, 150);
};

pianoKeys.forEach((key) => {
  key.addEventListener("click", () => playTune(key.dataset.key));
  mapedKeys.push(key.dataset.key);
});

document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();

  if (mapedKeys.includes(key) && !pressedKeys.has(key)) {
    pressedKeys.add(key);
    playTune(key);
  }
});

document.addEventListener("keyup", (e) => {
  pressedKeys.delete(e.key.toLowerCase());
});

const handleVolume = (e) => {
  audio.volume = e.target.value;
  localStorage.setItem(STORAGE_VOLUME_KEY, e.target.value);
  updateStatus(currentNote?.textContent || "-", `Volume: ${Math.round(e.target.value * 100)}%`);
};

const showHideKeys = () => {
  pianoKeys.forEach((key) => key.classList.toggle("hide"));
  updateStatus(
    currentNote?.textContent || "-",
    keysCheck.checked ? "Nomes das teclas visiveis." : "Nomes das teclas ocultos."
  );
};

const setupInitialVolume = () => {
  const savedVolume = localStorage.getItem(STORAGE_VOLUME_KEY);
  const initialVolume = Number(savedVolume);

  if (!Number.isNaN(initialVolume) && initialVolume >= 0 && initialVolume <= 1) {
    audio.volume = initialVolume;
    volumeSlider.value = String(initialVolume);
    return;
  }

  audio.volume = Number(volumeSlider.value);
};

setupInitialVolume();
updateStatus("-", "Use o mouse ou o teclado para tocar.");

volumeSlider.addEventListener("input", handleVolume);

keysCheck.addEventListener("change", showHideKeys);
