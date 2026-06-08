const fields = {
  activityType: document.querySelector("#activityType"),
  title: document.querySelector("#title"),
  details: document.querySelector("#details"),
  state: document.querySelector("#state"),
  platform: document.querySelector("#platform"),
  elapsed: document.querySelector("#elapsed"),
  imageTheme: document.querySelector("#imageTheme"),
  buttonOne: document.querySelector("#buttonOne"),
  buttonTwo: document.querySelector("#buttonTwo"),
  showButtons: document.querySelector("#showButtons"),
};

const preview = {
  activity: document.querySelector("#previewActivity"),
  title: document.querySelector("#previewTitle"),
  details: document.querySelector("#previewDetails"),
  state: document.querySelector("#previewState"),
  elapsed: document.querySelector("#previewElapsed"),
  cover: document.querySelector("#previewCover"),
  platformIcon: document.querySelector("#platformIcon"),
  buttons: document.querySelector("#previewButtons"),
  buttonOne: document.querySelector("#previewButtonOne"),
  buttonTwo: document.querySelector("#previewButtonTwo"),
};

const platformIcons = {
  controller: "PAD",
  phone: "TEL",
  desktop: "PC",
};

function updatePreview() {
  preview.activity.textContent = fields.activityType.value;
  preview.title.textContent = fields.title.value.trim() || "Nom de l'activite";
  preview.details.textContent = fields.details.value.trim() || "Details";
  preview.state.textContent = fields.state.value.trim() || "Etat";
  preview.elapsed.textContent = fields.elapsed.value.trim() || "00:00";
  preview.platformIcon.textContent = platformIcons[fields.platform.value] || platformIcons.controller;
  preview.buttonOne.textContent = fields.buttonOne.value.trim() || "Bouton 1";
  preview.buttonTwo.textContent = fields.buttonTwo.value.trim() || "Bouton 2";
  preview.buttons.hidden = !fields.showButtons.checked;
  preview.cover.className = `cover cover-${fields.imageTheme.value}`;
}

Object.values(fields).forEach((field) => {
  field.addEventListener("input", updatePreview);
  field.addEventListener("change", updatePreview);
});

let deferredInstallPrompt = null;
const installButton = document.querySelector("#installButton");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js");
  });
}

updatePreview();
