# Fresh Canvas — extensão Chrome

## Instalar
1. Baixe este repositório como ZIP e extraia a pasta.
2. No Google Chrome, abra `chrome://extensions`.
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação** e selecione a pasta que contém `manifest.json`.
5. Abra uma página que ofereça um arquivo MP4 direto, clique no ícone da extensão e em **Detectar vídeos**.
6. Clique em **Baixar** ao lado do arquivo desejado.

## Recursos
- Detecta fontes MP4 diretas em elementos HTML5 `video` e `source`.
- Detecta links que apontam diretamente para arquivos `.mp4`.
- Usa o gerenciador de downloads do Chrome e permite escolher onde salvar.

## Limitações
Não converte playlists HLS/DASH, não contorna DRM, paywalls, autenticação ou controles de acesso. Endereços temporários, `blob:` e players que escondem a URL podem não funcionar. Use apenas conteúdo próprio ou autorizado.

## Arquivos da extensão
`manifest.json`, `popup.html`, `popup.css`, `popup.js` e `service-worker.js`.
