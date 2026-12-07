const INVALID_MESSAGE = "Informe um endereço válido começando com http:// ou https://.";
const FORMAT_MESSAGE = "O endereço precisa apontar diretamente para um arquivo .mp4.";

export function isDirectMp4Url(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return { valid: false, message: INVALID_MESSAGE };
  }

  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
    return { valid: false, message: INVALID_MESSAGE };
  }

  if (!url.pathname.toLowerCase().endsWith(".mp4")) {
    return { valid: false, message: FORMAT_MESSAGE };
  }

  return { valid: true, url };
}

export function getSafeFilename(url) {
  const lastSegment = url.pathname.split("/").filter(Boolean).at(-1) || "video.mp4";
  let filename;
  try {
    filename = decodeURIComponent(lastSegment);
  } catch {
    filename = lastSegment;
  }
  filename = filename.replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").trim();
  if (!filename.toLowerCase().endsWith(".mp4")) filename += ".mp4";
  return filename || "video.mp4";
}