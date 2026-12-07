const scanButton = document.getElementById("scan");
const statusEl = document.getElementById("status");
const list = document.getElementById("videos");

function safeName(url, index) {
  try {
    const name = new URL(url).pathname.split("/").pop();
    return decodeURIComponent(name || `video-${index}.mp4`).slice(0, 70);
  } catch { return `video-${index}.mp4`; }
}

scanButton.addEventListener("click", async () => {
  list.replaceChildren();
  scanButton.disabled = true;
  statusEl.textContent = "Analisando a página…";
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) throw new Error("Não foi possível identificar a aba atual.");
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const urls = new Set();
        document.querySelectorAll("video").forEach(video => {
          if (video.currentSrc) urls.add(video.currentSrc);
          if (video.src) urls.add(video.src);
          video.querySelectorAll("source[src]").forEach(source => urls.add(source.src));
        });
        document.querySelectorAll('a[href]').forEach(anchor => {
          if (/\.mp4(?:$|[?#])/i.test(anchor.href)) urls.add(anchor.href);
        });
        return [...urls].filter(url => /^https?:/i.test(url) && /\.mp4(?:$|[?#])/i.test(url));
      }
    });
    const urls = results?.[0]?.result || [];
    if (!urls.length) {
      statusEl.textContent = "Nenhum MP4 direto foi encontrado. Alguns sites usam streaming ou players protegidos.";
      return;
    }
    statusEl.textContent = `${urls.length} arquivo(s) MP4 encontrado(s).`;
    urls.forEach((url, index) => {
      const item = document.createElement("li");
      const name = document.createElement("span");
      name.className = "video-name";
      name.textContent = safeName(url, index + 1);
      const button = document.createElement("button");
      button.className = "download";
      button.textContent = "Baixar";
      button.addEventListener("click", async () => {
        button.disabled = true;
        button.textContent = "Enviando…";
        try {
          const response = await chrome.runtime.sendMessage({ type: "DOWNLOAD_MP4", url, filename: safeName(url, index + 1) });
          if (!response?.ok) throw new Error(response?.error || "Falha no download.");
          button.textContent = "Iniciado";
        } catch (error) {
          button.disabled = false;
          button.textContent = "Tentar";
          statusEl.textContent = error.message;
        }
      });
      item.append(name, button);
      list.append(item);
    });
  } catch (error) {
    statusEl.textContent = error.message || "Não foi possível analisar esta página.";
  } finally {
    scanButton.disabled = false;
  }
});