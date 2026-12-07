chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== "DOWNLOAD_MP4") return;
  (async () => {
    try {
      const url = new URL(message.url);
      if (!["http:", "https:"].includes(url.protocol) || !/\.mp4(?:$|[?#])/i.test(url.href)) {
        throw new Error("O endereço não é um arquivo MP4 HTTP/HTTPS válido.");
      }
      const filename = String(message.filename || "video.mp4").replace(/[\\/:*?"<>|]/g, "_").slice(0, 120);
      const downloadId = await chrome.downloads.download({
        url: url.href,
        filename: filename.toLowerCase().endsWith(".mp4") ? filename : filename + ".mp4",
        saveAs: true
      });
      sendResponse({ ok: true, downloadId });
    } catch (error) {
      sendResponse({ ok: false, error: error.message || "Não foi possível iniciar o download." });
    }
  })();
  return true;
});