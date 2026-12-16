# Daniel Doria — Portfólio / Portfolio

Site pessoal bilíngue (PT/EN) em HTML, CSS e JavaScript puros, sem build.
Bilingual personal site (PT/EN) in plain HTML, CSS and JavaScript, no build step.

**Online:** https://danielcdoria.github.io

## Estrutura / Structure
- `index.html` — conteúdo em português (idioma padrão) / content in Portuguese (default)
- `script.js` — traduções para inglês, troca de idioma, animações / English strings, language switch, animations
- `style.css` — tokens de cor, tipografia e espaçamento / color, type and spacing tokens
- `assets/` — imagens / images

## Editar / Editing
Cada texto tem um `data-i18n="chave"`. O PT fica no HTML e o EN no objeto `EN` em `script.js`.
Every text has a `data-i18n="key"`. PT lives in the HTML, EN in the `EN` object in `script.js`.

## Deploy
GitHub Pages, branch `main`. A versão anterior está na branch `legacy-site`.
