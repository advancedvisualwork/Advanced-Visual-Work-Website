# Projeto "Loja virtual" — 2026-12-02

## Resumo
Novo card na seção Projetos para a demonstração de loja virtual/marketplace (Cestra): https://loja-virtual-avw.advancedvisualwork.workers.dev/

O site envia `X-Frame-Options: DENY` e `frame-ancestors 'none'`, por isso não pode ser exibido em iframe como os outros projetos. A prévia usa uma captura de tela (1280×800) dentro do mesmo frame de navegador, com o mesmo efeito de entrada.

## Arquivos
- `index.html`: card de largura total (`s12`) depois da Barbearia; "Loja virtual" incluída na faixa de segmentos; removido `/>` duplicado na meta `google-site-verification`, que aparecia como texto no topo da página.
- `style.css`: classe `.s12` (proporção 21/9 no desktop, 4/3 no celular); estilo da prévia `img` igual ao do iframe.
- `script.js`: a prévia marca `.loaded` também para `img` (antes só para iframe).
- `images/preview-loja.webp` (43 KB): captura da página inicial da loja.

## Testes
- Captura de tela da página local no Edge headless (desktop 1280 px e celular 390 px).

## Riscos
- A captura não se atualiza sozinha: se o visual da loja mudar, gerar de novo `images/preview-loja.webp`.
- Para ter prévia ao vivo, o worker teria de liberar `frame-ancestors https://advancedvisualwork.vercel.app` e remover `X-Frame-Options: DENY`.
