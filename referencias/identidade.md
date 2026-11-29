# Identidade visual dos Reels

Manual da marca. Usar estas definições em todos os textos, legendas e cartões dos Reels.

## 1. Paleta (aprovada)

| Papel | Cor | Uso |
|---|---|---|
| Principal 1 | Verde sálvia `#7D8B72` | Fundos de cartões e telas de respiro |
| Principal 2 | Creme `#F2F1EA` | Fundos claros, texto sobre o verde |
| Contraste | Quase preto `#1E1E1A` | Texto sobre o creme |
| Apoio | Sálvia clara `#DCDED0` | Etiquetas, caixas, detalhes |
| Destaque | Dourado queimado `#B8925A` | Palavra-chave, estrelinha, check. Usar pouco. |

## 2. Fontes (aprovadas, Google Fonts)

| Uso | Fonte |
|---|---|
| Títulos, gancho, palavras gigantes | Cormorant Garamond Itálico |
| Legendas | Montserrat (normal) |
| Etiquetas | Montserrat em maiúsculas, com espaçamento largo entre letras |

## 3. Legenda (aprovada)

- **Estilo:** palavra por palavra, 1 a 3 palavras de cada vez, entrando no ritmo exato da fala.
- **Hierarquia:** a palavra-chave fica grande, em Cormorant Garamond Itálico dourado
  `#B8925A`. Os conectivos ficam pequenos, em Montserrat creme `#F2F1EA`, ou quase
  preto `#1E1E1A` quando o fundo for claro.
- **Posição:** terço de baixo da tela, abaixo do queixo e acima da margem de 126 px da
  base. Nunca tapar o rosto.

### Estilo escolhido nas prévias: **A, "Pílula editorial"**

Código de referência: `src/previas/EstiloA.tsx` (prévia em `entregas/previas/EstiloA-Pilula.mp4`).
- **Legenda:** pílula creme `#F2F1EA` com cantos totalmente arredondados e sombra suave.
  Conectivos em Montserrat 500 (46 px) quase preto; palavra-chave em Cormorant Itálico
  600 (76 px) dourado.
- **Transição da legenda (sem piscar):** a pílula entra com um fade suave (~0,18 s) só no
  início de cada trecho de fala e sai com fade (~0,15 s) no fim. Entre grupos de palavras
  ela **não volta a entrar**: a pílula nova aparece por cima da anterior (~0,13 s) e o
  texto troca com fade cruzado. Nada de "pop" de escala a cada grupo.
- **Gancho:** etiqueta em caixa sálvia clara `#DCDED0` (Montserrat 600, maiúsculas,
  espaçamento largo) com uma segunda linha em Cormorant Itálico dourado sobre creme.
  Fica no topo, dentro da área segura, nos primeiros ~2 s.

## 4. Ritmo (aprovado: misto)

- **Gancho (0 a 2 s):** 2 ou 3 cortes curtos para segurar quem está passando o feed.
- **Corpo:** cenas de 2 a 4 segundos, cortes secos ou suaves, sempre alinhados à fala.
- **Respiros:** tela lisa verde sálvia (ou creme) só com a frase, em Cormorant Itálico,
  quando a frase for mais forte que qualquer imagem.

## 5. Som (aprovado)

- **Música:** acústica e leve (violão, piano suave ou lo-fi calmo), **sem letra**,
  bem baixinha debaixo da voz. A voz sempre em primeiro plano.
- **Efeitos discretos:** um "pop" suave quando entra um item de lista com check ou um
  print, e um "whoosh" leve na tela de respiro. Nada além disso.
- Músicas e efeitos ficam em `assets/` (usar só arquivos com licença livre).

## 6. Tom de voz (aprovado)

- **Próxima + direta, com um toque de humor:** como uma amiga nutricionista, com frases
  curtas e afirmativas e uma ironia leve do dia a dia. Realista, sem perfeição, sem
  extremos, sem culpa e sem terrorismo nutricional.
- **Idioma: português de Portugal** em todo o texto na tela (legendas, títulos,
  etiquetas): grafia, vocabulário e tratamento por "tu" ("encheres", "lê isto",
  "estares", "pequeno-almoço"). Na legenda, manter as palavras exatas da narração.
- Exemplos do tom: "Sem perfeição. Sem extremos." · "A fruta não apodrece na gaveta
  por falta de vontade." · "Antes de encheres o carrinho, lê isto."
