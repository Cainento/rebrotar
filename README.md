<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/logo/rebrotar-horizontal-dark.svg">
    <img src="brand/logo/rebrotar-horizontal.svg" alt="Rebrotar" width="320">
  </picture>
</p>

<p align="center">
  <b>Plástico que vira torre. Torre que vira comida. Conhecimento que vira rede.</b><br>
  Reciclagem, impressão 3D e hidroponia para comunidades, em Goianésia–GO.
</p>

<p align="center">
  <a href="https://rebrotar-mauve.vercel.app"><b>rebrotar-mauve.vercel.app</b></a> ·
  <a href="https://rebrotar-mauve.vercel.app/marca">Manual da marca</a> ·
  <a href="#english">English</a>
</p>

<p align="center">
  <img src="public/og.png" alt="Rebrotar: o futuro não precisa ser comprado, ele pode ser construído." width="760">
</p>

---

## O projeto

O **Rebrotar** transforma plástico descartado em sistemas de cultivo hidropônico impressos em 3D, para famílias e hortas comunitárias. O ciclo:

1. **Coleta e triagem.** Catadores e vizinhos separam o plástico. São parceiros, não fornecedores.
2. **Preparação.** Cada material é identificado, limpo e preparado. Plástico desconhecido não entra.
3. **Fabricação.** O material vira filamento e peça, camada por camada.
4. **Cultivo.** As torres são montadas com as famílias e acompanhadas de perto.
5. **Aprendizado e retorno.** Resultados, falhas e melhorias são publicados, e o ciclo recomeça.

**Status:** a Torre Rebrotar está **em desenho**. Quando cada versão for testada, os arquivos (STL/STEP, lista de materiais e guia de montagem) serão publicados aqui, abertos.

Este repositório contém o **site** e o **sistema de marca** do projeto.

## Stack

| | |
|---|---|
| Site | [Astro](https://astro.build) (estático), TypeScript |
| Movimento | [GSAP](https://gsap.com) (ScrollTrigger, SplitText) + [Lenis](https://lenis.darkroom.engineering) |
| 3D | [Three.js](https://threejs.org): a torre do hero é procedural, carregada sob demanda |
| Mapa | [MapLibre GL](https://maplibre.org) + OpenStreetMap, carregado só quando a pessoa pede |
| Formulários | [Web3Forms](https://web3forms.com), com honeypot e consentimento (LGPD) |
| Marca | Scripts Node que geram logo, ícones, kit social e vídeos a partir de uma única fonte |
| Hospedagem | [Vercel](https://vercel.com): cada push na `main` publica o site |

## Rodando localmente

Requer **Node 22+**.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/ (roda antes o kit de marca, ver abaixo)
npm run preview   # serve dist/
```

## Estrutura

```
src/
  pages/            index (landing), marca (manual da marca), privacidade (LGPD)
  components/       Header, Footer, Preloader, brand/Logo, sections/* (uma por seção)
  i18n/pt.ts        TODO o texto do site (pronto para outros idiomas)
  config.ts         contato, endereço, redes, chave do formulário, URL
  styles/           tokens.css (paleta, tipo, espaçamento, easing) e global.css
  scripts/          motion.ts (sistema de animação) e three/tower.ts (torre 3D)
  generated/        brand.json, gerado pelos scripts de marca (não editar à mão)
brand/
  scripts/          logo-core.mjs é a fonte única da geometria do logo
  logo/ export/     SVGs e PNGs gerados
  social/ motion/   kit para redes (posts, stories, capas) e vídeos da animação
public/             ícones, imagem de compartilhamento, fotos das pessoas fundadoras
scripts/            ferramentas de QA: acessibilidade, overflow, capturas de tela
content/            textos de apoio (bios)
```

## Sistema de marca

O símbolo **Broto em Camadas** é um broto cortado por linhas horizontais, como as camadas de uma impressão 3D. A cor vai do laranja (plástico) ao verde (planta). Tudo nasce de `brand/scripts/logo-core.mjs`:

```bash
npm run brand          # logo (SVG/PNG), ícones do site e brand.json
npm run brand:social   # posts, stories, destaques, capas e imagem de compartilhamento
npm run brand:motion   # animação do logo em MP4, WebM (com transparência) e GIF
npm run brand:instagram  # kit do Instagram: perfil, 9 posts de lançamento, stories, capas (ver brand/instagram/LEIA-ME.md)
npm run brand:all      # tudo acima
```

`brand:social` e `brand:motion` usam o Google Chrome instalado (via `puppeteer-core`). Fora do Windows, defina o caminho:

```bash
CHROME_PATH="/usr/bin/google-chrome" npm run brand:social
```

O kit para download em `/marca` (pasta `public/marca/` + `.zip`) é montado automaticamente antes de cada build (`brand/scripts/kit.mjs`) e não fica no Git.

## Configuração

Tudo o que muda por ambiente ou ainda está pendente fica em **`src/config.ts`**: WhatsApp do projeto, e-mail, endereço e coordenadas, redes sociais e a chave do Web3Forms. Links de e-mail e redes **só aparecem quando preenchidos**.

A URL pública vem de `SITE_URL` (variável de ambiente no build) ou do valor padrão em `astro.config.mjs`.

## Princípios

- **Honestidade.** Nada de números de impacto inventados, depoimentos ou fotos de "comunidade" geradas. Métricas mostram `—` até existir dado real.
- **Acessível.** Meta WCAG 2.2 AA. Toda animação tem versão estática (`prefers-reduced-motion`), e o 3D tem imagem de reserva.
- **Privacidade.** Sem cookies de rastreamento. O mapa e serviços de terceiros só carregam quando a pessoa pede.
- **Leve.** JS da primeira tela abaixo de 120 KB (gzip). O 3D e o mapa carregam sob demanda.

Para checar antes de publicar (com `npm run preview` rodando):

```bash
node scripts/a11y.mjs http://localhost:4321/        # axe-core, WCAG 2.2 AA
node scripts/overflow.mjs http://localhost:4321/    # rolagem lateral de 320 a 1180 px
node scripts/tour.mjs http://localhost:4321/ ./shots 1440 900 12   # capturas ao rolar
```

## Contribuindo

Sugestões, correções e ideias são bem-vindas. Abra uma *issue* ou um *pull request*. Para participar do projeto em Goianésia (voluntariado, parcerias, famílias e catadores), use o formulário em [rebrotar-mauve.vercel.app/#participe](https://rebrotar-mauve.vercel.app/#participe).

## Licenças

- **Código** (site e scripts): [MIT](LICENSE).
- **Marca** (nome, símbolo, logotipo e kit em `brand/`): pode ser usada para divulgar o Rebrotar, seguindo o [manual da marca](https://rebrotar-mauve.vercel.app/marca). Outros usos, inclusive em produtos ou para representar outro projeto, precisam de autorização.
- **Fotos das pessoas fundadoras** (`public/fundadores/`): todos os direitos reservados.
- **Projeto da torre** (arquivos das peças, STL e STEP): [CERN-OHL-S v2](https://ohwr.org/cern_ohl_s_v2.txt), quando for publicado.
- **Documentação** (guia de montagem, lista de materiais, diário de testes): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br).

---

## English

**Rebrotar** turns discarded plastic into 3D-printed hydroponic towers for families and community gardens in Goianésia, Brazil. Collection, preparation, fabrication, growing and shared learning all run as one cycle. This repo holds the website (Astro, GSAP, Three.js, MapLibre) and the brand system that generates the logo, social kit and motion assets. Run it with `npm install && npm run dev` (Node 22+). The code is MIT-licensed. The brand and the photos are not. The tower design is in progress and will be published under CERN-OHL-S v2, with its documentation under CC BY-SA 4.0.
