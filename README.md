# Fresh Canvas

Aplicativo web leve para iniciar downloads de arquivos MP4 a partir de **links diretos**. Interface em português, tema escuro, layout responsivo e validação de endereço no navegador.

## Como executar

Não há dependências de terceiros nem etapa de build. Sirva a pasta com qualquer servidor estático, por exemplo:

```bash
npx serve .
```

Abra o endereço exibido pelo servidor. Também é possível publicar os arquivos em GitHub Pages ou outro serviço de hospedagem estática.

## Como usar

1. Cole um endereço HTTPS ou HTTP que aponte diretamente para um arquivo com extensão `.mp4`.
2. Se o servidor permitir acesso CORS, o aplicativo baixa o arquivo e inicia o salvamento.
3. Se o servidor bloquear CORS, o aplicativo oferece a abertura do link direto como alternativa.

## Testes

Requer Node.js 18 ou superior:

```bash
npm test
npm run check
```

## Limitações e privacidade

- O app valida links diretos terminados em `.mp4`; não extrai mídia de páginas de plataformas.
- Não baixa playlists HLS/DASH, não remove DRM e não contorna autenticação ou controles de acesso.
- O navegador pode impedir o download automático de arquivos hospedados em outros domínios. Isso depende das políticas CORS e do servidor de origem.
- Os endereços são processados no próprio navegador e não são enviados a um backend deste projeto.
- Use somente vídeos que você possui ou tem autorização para baixar.

## Estrutura

- `index.html`: estrutura da interface.
- `src/style.css`: estilos responsivos e tema escuro.
- `src/main.js`: fluxo de validação e download.
- `src/url-utils.js`: validação e geração segura de nome de arquivo.
- `tests/`: testes automatizados das funções de URL.