# Site — Pedro Rodrigues Pereira, Engenheiro Civil

Site institucional simples, em HTML/CSS/JS puro (sem frameworks), pronto para publicar
gratuitamente no GitHub Pages.

## Estrutura

```
engenharia-site/
├── index.html        → conteúdo do site
├── style.css          → visual (cores, tipografia, layout)
├── script.js          → pequenos comportamentos (ano do rodapé, animação suave)
├── manifest.json       → metadados do site
├── robots.txt          → indicação para o Google indexar o site
├── sitemap.xml          → mapa do site para buscadores
└── assets/
    ├── favicon.svg / favicon.png   → ícone da aba do navegador
    └── og-cover.svg / og-cover.png → imagem exibida ao compartilhar o link (WhatsApp etc.)
```

## Como publicar no GitHub Pages (gratuito)

1. Crie uma conta no [github.com](https://github.com), se ainda não tiver.
2. Clique em **New repository** (novo repositório).
   - Nome sugerido: `engenharia-site`
   - Deixe como **Public**
   - Não marque nenhuma opção adicional (README, .gitignore etc.)
3. Depois de criado, clique em **uploading an existing file** (ou "Add file → Upload files").
4. Arraste **todos os arquivos e pastas desta pasta** (`index.html`, `style.css`, `script.js`,
   a pasta `assets/` etc.) para dentro da página do GitHub e clique em **Commit changes**.
5. Vá em **Settings → Pages** (no menu lateral do repositório).
6. Em "Build and deployment", selecione:
   - Source: **Deploy from a branch**
   - Branch: **main** / pasta **/(root)**
   - Clique em **Save**.
7. Aguarde 1–2 minutos. O GitHub vai mostrar o link do site, algo como:
   ```
   https://pedrorpp.github.io/engenharia-site/
   ```

Pronto — o site estará no ar, com HTTPS automático e sem custo.

## Domínio próprio (opcional, no futuro)

Quando quiser usar um domínio como `pedrorodrigues.eng.br` em vez do endereço do GitHub:

1. Compre o domínio (Registro.br, por exemplo).
2. No repositório, vá em **Settings → Pages → Custom domain** e digite o domínio.
3. No painel do seu domínio, aponte o DNS conforme a
   [documentação oficial do GitHub Pages](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).

Não é necessário refazer nada do site — apenas o endereço muda.

## Editar textos ou informações depois

Todo o conteúdo (textos, telefone, endereço, e-mail) está no arquivo `index.html`,
em português, fácil de localizar e editar — não é necessário mexer no `style.css`
a menos que queira mudar cores ou espaçamentos.

## Sobre o visual

A paleta (preto `#1C1A17` e amarelo `#F5C400`) foi extraída diretamente da sua placa de
obra do CREA, para manter a mesma identidade que já é usada em campo — em vez do azul
genérico comum em sites de engenharia. O motivo de treliça no topo da página faz
referência direta ao trabalho com lajes treliçadas pré-moldadas.

## Observação sobre o logo

Este site usa um símbolo simples (monograma "P") nas cores da sua placa, já que o
arquivo da placa enviado é uma peça de sinalização de obra (texto + cores), sem um
ícone/logotipo vetorial isolado. Se você tiver ou quiser criar uma marca gráfica
própria (um ícone além do texto), é só enviar o arquivo vetorial (.svg, .ai ou .cdr)
que dá para substituir facilmente no `index.html` e no favicon.
