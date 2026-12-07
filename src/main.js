import { isDirectMp4Url, getSafeFilename } from "./url-utils.js";

const form = document.querySelector("#download-form");
const input = document.querySelector("#video-url");
const field = document.querySelector("#url-field");
const error = document.querySelector("#form-error");
const clearButton = document.querySelector("#clear-url");
const downloadButton = document.querySelector("#download-button");
const result = document.querySelector("#result");
const resultTitle = document.querySelector("#result-title");
const resultMessage = document.querySelector("#result-message");
const resultAction = document.querySelector("#result-action");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

function setError(message) {
  error.textContent = message;
  error.hidden = !message;
  field.classList.toggle("has-error", Boolean(message));
  input.setAttribute("aria-invalid", String(Boolean(message)));
}

function setBusy(busy) {
  downloadButton.disabled = busy;
  downloadButton.classList.toggle("is-loading", busy);
  downloadButton.querySelector("span").textContent = busy ? "Preparando..." : "Baixar vídeo";
}

function showResult(title, message, url) {
  result.hidden = false;
  resultTitle.textContent = title;
  resultMessage.textContent = message;
  resultAction.href = url;
}

input.addEventListener("input", () => {
  clearButton.hidden = input.value.length === 0;
  if (error.hidden === false) setError("");
  result.hidden = true;
});

clearButton.addEventListener("click", () => {
  input.value = "";
  clearButton.hidden = true;
  setError("");
  result.hidden = true;
  input.focus();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  result.hidden = true;
  setError("");

  const rawUrl = input.value.trim();
  if (!rawUrl) {
    setError("Cole o link direto do vídeo para continuar.");
    input.focus();
    return;
  }

  const validation = isDirectMp4Url(rawUrl);
  if (!validation.valid) {
    setError(validation.message);
    input.focus();
    return;
  }

  const url = validation.url;
  setBusy(true);

  try {
    const response = await fetch(url.href, { mode: "cors", credentials: "omit" });
    if (!response.ok) throw new Error("Não foi possível acessar o arquivo.");
    const contentType = response.headers.get("content-type") || "";
    if (contentType && !contentType.toLowerCase().includes("video/") && !contentType.toLowerCase().includes("application/octet-stream")) {
      throw new Error("O endereço não parece apontar para um arquivo de vídeo.");
    }

    const blob = await response.blob();
    if (!blob.size) throw new Error("O arquivo recebido está vazio.");
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = getSafeFilename(url);
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    showResult("Download iniciado", "Se o navegador pedir, escolha onde salvar o arquivo.", url.href);
  } catch {
    // Many video hosts block cross-origin fetch. Opening the direct URL is the safe fallback.
    showResult("Link validado", "O servidor não permitiu download direto pelo navegador. Abra o vídeo e use a opção de salvar, se disponível.", url.href);
  } finally {
    setBusy(false);
  }
});