# Instagram do Rebrotar

Tudo o que é preciso para abrir e lançar o perfil: foto, bio, destaques, os 9 primeiros posts, modelos de story, capas de reel, legendas e um plano para as primeiras semanas.

Veja `previa-do-perfil.png` para ter a ideia de como o perfil fica com tudo publicado.

## O que tem aqui

| Pasta | Conteúdo |
|---|---|
| `perfil/` | `foto-de-perfil.png` (1080 × 1080, já funciona no recorte redondo) e `bio.txt` |
| `feed/` | 9 posts em 3:4 (1080 × 1440), numerados na ordem de publicação. Cada pasta é um post; carrosséis têm várias imagens (`01.png`, `02.png`…). PNG em alta qualidade, renderizado em 2× e reduzido para o tamanho exato do Instagram |
| `stories/` | Modelos 1080 × 1920: convite com link, caixinha de perguntas, quiz, diário do protótipo e uma moldura transparente para fotos de bastidores |
| `reels/` | Duas capas de reel e o vídeo de abertura com o logo animado |
| `fixados/` | Painel de 3 posts para fixar no topo do perfil: `1-esquerda.png`, `2-meio.png`, `3-direita.png` (e `painel.png`, a imagem inteira) |
| `destaques/` | 6 capas de destaque: Ciclo, Protótipo, Oficina, Cultivo, Comunidade, Código aberto |
| `destaques-stories/` | Os stories que preenchem cada destaque (31 no total), numerados na ordem: Ciclo 7, Protótipo 5, Oficina 5, Cultivo 4, Comunidade 6, Código aberto 4 |
| `legendas.md` | Legenda, texto alternativo de cada imagem e hashtags de cada post |
| `src/` | O HTML de cada peça (abra no navegador para ver ou ajustar) |

Todo o texto das peças vem do site, então o Instagram nunca diz algo que o site não diz.

## 1. Montar o perfil

1. **Nome de usuário:** `@rebrotar.eco` (já em todas as peças e no rodapé do site). Se um dia mudar, troque `HANDLE` em `brand/scripts/build-instagram.mjs` e `SITE.social` em `src/config.ts`, e rode `npm run brand:instagram`.
2. **Conta profissional** (Configurações → Tipo de conta). Categoria: **Organização comunitária**.
3. **Nome** (aparece na busca): `Rebrotar · Hidroponia e 3D`
4. **Foto:** `perfil/foto-de-perfil.png`
5. **Bio:** copie `perfil/bio.txt`:
   ```
   Plástico que vira torre. Torre que vira comida. 🌱
   Reciclagem · Impressão 3D · Hidroponia
   Goianésia–GO
   👇 Participe
   ```
6. **Link:** `https://rebrotar-mauve.vercel.app`, com o título "Participe". Troque pelo domínio quando ele existir.
7. **Botões de contato:** só o WhatsApp do projeto (o mesmo do site). E-mail quando a caixa do projeto existir. Nunca números pessoais.
8. O link do perfil já está no rodapé do site e nos dados estruturados (`src/config.ts`).

## 2. Lançamento

Publique os 3 primeiros no mesmo dia, para quem chegar não encontrar o perfil vazio. Depois, um a cada dois dias.

| Quando | O quê |
|---|---|
| Dia 1 | Posts **01**, **02** e **03** (nessa ordem). Story `convite-link` com o sticker de link para o site |
| Dia 2 | Reel de abertura. Story `pergunta` |
| Dia 3 | Post **04** |
| Dia 5 | Post **05**. Story com o post 05 compartilhado |
| Dia 7 | Post **06**. Story `quiz` (resposta: nem todo plástico reciclado pode tocar a água; mostre o post 06 depois) |
| Dia 9 | Post **07** |
| Dia 11 | Post **08** |
| Dia 13 | Post **09**. Story `convite-link` de novo |

A ordem foi pensada para o grid: claro e escuro se alternam em xadrez quando os 9 estiverem no ar.

**Depois do lançamento** (ritmo sustentável): 2 posts por semana, 1 reel por semana (o **Diário do protótipo**, com vídeo real da oficina) e stories sempre que houver bastidores.

## 3. Painel fixado (topo do perfil)

Os 3 posts de `fixados/` formam uma imagem só quando ficam lado a lado no topo do perfil. Publique como **3 posts separados de uma imagem** (não como carrossel).

1. Publique `3-direita.png`, depois `2-meio.png`, depois `1-esquerda.png` (legendas em `legendas.md`).
2. Fixe na mesma ordem: abra o post → **⋯** → **Fixar no perfil**. Primeiro o da direita, por último o da esquerda.
3. Confira o perfil. O Instagram mostra o último post fixado à esquerda. Se o painel aparecer invertido, desafixe os três e fixe de novo na ordem contrária.

O Instagram permite no máximo 3 posts fixados, então o painel ocupa todos. O ícone de alfinete aparece no canto superior direito de cada post, por isso esse canto ficou vazio de propósito.

## 4. Stories e destaques

- **Usar um modelo:** salve a imagem no celular, abra como story e coloque o sticker (link, pergunta, quiz) sobre a área tracejada. A área tracejada some quando o sticker fica em cima.
- **Moldura de bastidores** (`moldura-bastidores.png`, fundo transparente): abra uma foto real como story e adicione a moldura como figurinha de foto, ou monte no Canva/CapCut.
- **Diário:** escreva sobre as linhas com a ferramenta de texto.
- **Destaques:** cada pasta em `destaques-stories/` enche um destaque. Para montar:
  1. Publique os stories da pasta como story, na ordem (`01`, `02`…). Pode ser tudo no mesmo dia.
  2. Nos stories com área tracejada, ponha o sticker de link sobre ela: o site em Oficina e Comunidade, o WhatsApp em Oficina se preferir, e o formulário de famílias (site) em Cultivo.
  3. No perfil, toque em **+ Novo** (destaques), escolha os stories da pasta, dê o nome (Ciclo, Protótipo, Oficina, Cultivo, Comunidade, Código aberto) e, em **Editar capa**, escolha a imagem da mesma série em `destaques/`.
  4. Os stories somem do perfil em 24 h, mas ficam no destaque. Fotos e vídeos reais dos bastidores entram depois, no destaque certo (use a `moldura-bastidores`).

## 5. Regras da marca no Instagram

- **Nada inventado.** Sem números de impacto, depoimentos ou fotos de "comunidade" que não sejam reais. Métricas só a partir do piloto.
- **Fotos de pessoas só com autorização** (LGPD). Crianças e adolescentes: só com autorização de quem é responsável, e de preferência sem o rosto. Pergunte antes de marcar alguém.
- **Sempre protótipo.** Enquanto a torre estiver em desenho, diga isso.
- **Contato:** só o WhatsApp do projeto. A Goianésia 3D não aparece. Nenhum patrocinador é exibido.
- **Acessível:** texto alternativo em toda imagem (`legendas.md`), legenda em todo vídeo com fala, emojis com moderação e no fim das frases.
- **Visual:** use os modelos. Para algo novo, siga as cores do manual da marca (`/marca` no site): verde-floresta como base e uma cor vibrante por peça.

## 6. Criar peças novas

As peças são geradas por `brand/scripts/build-instagram.mjs`. Para mudar um texto, edite o site (`src/i18n/pt.ts`) ou o script e rode:

```bash
npm run brand:instagram            # tudo
node brand/scripts/build-instagram.mjs 07-prototipo   # só um post
```

Para um post novo, copie um bloco do script (cada post é um bloco comentado, como `// 07 · O protótipo`) e troque o texto. O manual da marca completo está em `/marca` no site.
