# Manoella Melim — Design System

Sistema de design minimalista para o estúdio **Manoella Melim — Arquitetura de Interiores**.
Linguagem inspirada no Norm Architects (normcph.com): muito espaço em branco, fotografia como
protagonista, tipografia em caixa alta com tracking largo, paleta neutra quente e geometria de
cantos vivos. Sóbrio, atemporal e feminino sem excesso.

O sistema **preserva** a identidade existente (logo e paleta) e **moderniza** o restante na direção
do minimalismo escandinavo.

---

## Decisões travadas (lei do sistema)

1. **Fonte display = Cormorant, canônica.** Não é substituta de nada. Todo título, headline e lead
   serifado usa Cormorant.
2. **Corpo e UI = Hanken Grotesk.**
3. **Duas famílias apenas:** Cormorant (display) e Hanken Grotesk (corpo). Nenhuma terceira família.
4. **Logo sempre via asset intacto** de `assets/logos/`. Proibido reconstruir a marca (recortar
   floreio + nome e redigitar o subtítulo). O lockup oficial — floreio + nome + subtítulo
   *Arquitetura de Interiores* — já vem completo no arquivo; acessibilidade via `alt`/`aria-label`,
   nunca recompondo a marca visível.

## Pendências

1. **Logo Manoella Melim** — ✅ **recebido e em uso.** Lockups horizontal e estendido, e selo
   circular, nos dois tratamentos de cor, em `assets/logos/`. Usados **intactos** (floreio + nome +
   subtítulo num único arquivo) — ver `assets/logo.card.html`.
2. **Fotos do portfólio** (Casa SB, Apto PN, Apto AA, Apto AE2, Sala DA) — ⏳ **pendentes.** Os
   cards de projeto e a futura UI kit do site usarão essas imagens em full-bleed. Por ora os cards
   usam placeholders neutros. **É a peça que falta para fechar o sistema.**
3. **Arquivos de fonte locais** — ⏳ as duas famílias (Cormorant + Hanken Grotesk) carregam **via
   Google Fonts CDN** em `tokens/fonts.css`. Não há `@font-face` self-hosted nem binários no repo.
   Para produção offline / e-mail / PPTX, envie os `.woff2` oficiais e trocamos o `@import` por
   `@font-face`.

> **Fontes citadas no briefing** (registradas para quem tiver acesso, não estão extraídas no repo):
> `uploads/PNG-20260607T214446Z-3-001.zip` (logos, **em uso**), `uploads/norm-reference-slim.zip`
> (referência visual do normcph.com), e o portfólio: Casa SB · 2021, Apto PN · 2021, Apto AA · 2023,
> Apto AE2 · 2024, Sala DA · 2024.
>
> **Repositório de origem (GitHub):** `otavio-gif/manoella-melim-design-system`
> (<https://github.com/otavio-gif/manoella-melim-design-system>) — snapshot deste mesmo sistema;
> explore-o para construir designs com mais fidelidade a esta marca.

---

## Artefatos gerados (não editar à mão)

`_ds_bundle.js`, `_ds_manifest.json` e `_adherence.oxlintrc.json` são **gerados automaticamente** pelo
compilador a cada turno, a partir dos arquivos-fonte (`tokens/`, `components/**`, `styles.css`). Não
os edite à mão — qualquer alteração é sobrescrita no próximo build. Para mudar o runtime, edite o
**source** (`.jsx` / `.d.ts` / CSS) e deixe o compilador regenerar.

- Os `components/**/*.card.html` consomem `_ds_bundle.js` e leem os componentes de
  `window.DesignSystem_48b378` (namespace fixo deste projeto).

---

## Tom da marca

Sofisticado, preciso, atemporal e sereno. **Menos é mais. Sem hype.**

---

## CONTENT FUNDAMENTALS — como escrever

A voz é **editorial e contida**, mais legenda de revista de arquitetura do que copy de marketing.

- **Idioma:** Português (Brasil).
- **Pessoa:** impessoal ou em terceira pessoa sobre o estúdio ("O estúdio privilegia…", "Cada
  ambiente nasce de…"). Evita-se o "nós" caloroso e o "você" vendedor. Quando há chamada à ação,
  ela é discreta e direta ("Ver projeto", "Contato").
- **Casing:** títulos display e rótulos de navegação em **CAIXA ALTA** com tracking largo. Corpo em
  caixa normal. Nada de Title Case em inglês.
- **Comprimento:** frases curtas, muito ar. Uma ideia por linha. Prefira o substantivo concreto
  (luz, matéria, proporção, silêncio, gesto) ao adjetivo grandioso.
- **Sem hype:** nada de "incrível", "revolucionário", "transforme sua vida". Nada de exclamações.
- **Metadados de projeto** seguem um padrão de legenda: `Nome do projeto · Local · Ano` e
  `Categoria · Área (m²)`. Ex.: *"Casa SB · João Paulo · 2021"*, *"Residencial · 320 m²"*.
- **Emoji:** nunca. **Unicode decorativo:** evitar; o flourish do logo é o único gesto ornamental.
- **Exemplos de copy:**
  - Lead: *"Cada ambiente nasce do equilíbrio entre luz, matéria e silêncio."*
  - Eyebrow/label: `PROJETOS` · `ESTÚDIO` · `PROCESSO` · `CONTATO`
  - Botão: `VER PROJETO` · `SAIBA MAIS` · `CONTATO`

---

## VISUAL FOUNDATIONS

### Cor
Paleta neutra quente de **cinco tons oficiais** — sem preto ou branco puro. (`tokens/colors.css`)

| Token | Hex | Papel |
|---|---|---|
| Soft Violet | `#E7E3DF` | Fundo base, superfícies claras |
| Westar | `#CEC8BF` | Superfície alternada, seções |
| Mud Puddle | `#B5B1AA` | Hairlines, bordas, legendas |
| Goat | `#968377` | Acento quente, hover, blocos de destaque |
| Pine Cone Brown | `#313436` | Texto principal, seções escuras invertidas |

Aliases semânticos: `--surface-base/-alt/-inverse/-accent`, `--text-primary/-secondary/-caption/
-on-dark/-on-accent`, `--border-hairline/-strong`, `--accent/-text/-fill/-hover`. Estados de status
são mutíssimo dessaturados e quentes (sem cores "doces").

**Contraste / acessibilidade (auditado com `ui-ux-pro-max`, WCAG AA).** Goat (`#968377`) é um
meio-tom: como *texto* sobre o creme rende só 2.83:1. Por isso o Goat puro fica reservado a
**acentos decorativos** (bordas, sublinhados, hairlines — isentos da WCAG) e foi derivado um
**Goat profundo** `--mm-goat-deeper` (`#6E5D50`, 4.9:1) para os papéis que **carregam texto**:
- `--text-secondary` e `--surface-accent` apontam para o Goat profundo (texto de apoio e blocos de
  acento passam AA).
- `--accent-text` (acento como texto/ícone em fundo claro) e `--accent-fill` (preenchimento de
  acento que recebe texto claro — hover de botão, Tag selecionada, Switch ligado) garantem 4.9:1.
- `--focus-ring` = Pine Cone (9.8:1) para um anel de foco visível e quadrado.
- **Regra de uso:** texto fino secundário/legenda vive sobre o **creme base** — sobre o Westar
  (meio-tom) use texto primário ou deixe a fotografia conduzir (igual ao Norm, em que o texto
  assenta sobre o creme, não sobre fills médios).

### Tipografia
Duas famílias apenas — espelhando o par Euclid + Caslon do Norm.
- **Display (H1–H3):** **Cormorant**, canônica. Caixa alta, peso leve (300–400), tracking generoso
  (0.045em–0.06em), muito respiro. Fallback: Cormorant Garamond → Georgia → serif.
- **Corpo / UI / nav:** **Hanken Grotesk** — grotesca geométrico-humanista de baixo contraste,
  próxima do Euclid Circular B do Norm. Pesos 300–600.
- **Subtítulo do logo** (*Arquitetura de Interiores*): faz parte do **asset intacto** do logo, na
  tipografia oficial da marca — não é texto vivo nem fonte do sistema.
- **Rótulos e nav:** caixa alta, tracking 0.20em–0.28em.
- **Escala display fluida:** `--fs-display/-h1/-h2/-h3` usam `clamp()` — reduzem em telas pequenas e
  travam no tamanho de projeto (88/56/40/28px) no desktop.
- Escala em `tokens/typography.css`; classes utilitárias `.mm-display/.mm-h1…/.mm-body/.mm-label`.

### Espaço, layout e forma
- **Espaçamento generoso**, base 8px, com degraus largos até 192px (`--space-5xl`) para "ar total".
- Grid amplo, margens de página largas (`--gutter-page: 4rem`), medida de leitura ~680px.
- **Cantos vivos: `border-radius: 0` em tudo** — botões, cards, inputs, imagens. Nunca pílulas.
- **Sem sombras, sem gradientes, sem brilhos.** Profundidade vem do espaço e da fotografia.
- **Hairlines de 1px** em Mud Puddle quando precisar separar; `--border-strong` (Goat) para ênfase.

### Fotografia
Protagonista. Recortes **retangulares** full-bleed, tom quente e natural. A imagem domina; o texto
acompanha em legendas discretas. Cards de projeto têm proporção vertical (`4 / 5`) por padrão.

### Movimento
Calmo e sutil. Transições de **180–420ms** com easing suave (`--ease`, `--ease-out`). Fades e
deslizes curtos; zoom de imagem leve no hover (`scale(1.03)`). **Sem bounce, sem loops decorativos.**
- **Só transform/opacity** nas animações: o sublinhado da nav usa `scaleX`, o knob do Switch usa
  `translateX` (nada de animar `width`/`left` → sem reflow).
- **`prefers-reduced-motion`**: respeitado globalmente (`tokens/spacing.css`) — com a preferência
  ligada, as transições viram instantâneas (o estado muda, sem movimento).

### Estados de interação
- **Hover:** texto/links ganham sublinhado fino em Goat; botões primários e outline preenchem com
  `--accent-fill` (Goat profundo, texto claro ≥4.5:1); botão ghost passa o texto a `--accent-text`;
  imagens dão um leve zoom.
- **Foco (teclado):** anel quadrado de 1px em `--focus-ring` (Pine Cone) com `outline-offset` em
  Button, IconButton e links da NavBar; inputs/selects engrossam a base para 1.5px em
  `--accent-text` (≥3:1). Nunca removemos o foco sem substituto.
- **Pressionado:** Goat mais escuro (`--accent-pressed`), sem encolher.
- **Desabilitado:** opacidade ~0.4, cursor not-allowed.

### Cards
Planos. Sem sombra, sem arredondamento. Por padrão sem borda (a imagem e o espaço definem o
recorte); opção `bordered` adiciona um hairline. Profundidade nunca vem de elevação.

### Navegação
Fixa no topo, discreta, em caixa alta, com base hairline. Sublinhado Goat fino no item ativo/hover.
Dois modos: claro (sobre superfícies claras) e escuro (sobre fotografia/seções invertidas).

---

## ICONOGRAPHY

A linguagem de referência (Norm) é **quase sem ícones** — a tipografia e o espaço carregam a
navegação. Quando um ícone for necessário (setas de galeria, menu, fechar, chevron de select), use
**traço fino e geométrico (~1.3px), sem preenchimento, cantos sem arredondar**, na cor de texto
corrente (`currentColor`).

- **Não havia set de ícones nos materiais recebidos.** Como substituição, recomenda-se
  **[Lucide](https://lucide.dev)** (traço 1.5px, ajustável para 1.3px) via CDN — o estilo mais
  próximo do desejado. **Sinalizar a substituição** quando os ativos oficiais chegarem.
- Os cards de componentes desenham os poucos ícones necessários como **SVG inline de traço fino**
  (seta, menu, +, ×, chevron) — copie esses do código dos componentes em vez de redesenhar.
- **Emoji:** nunca. **Unicode como ícone:** evitar.
- O único gesto ornamental da marca é o **flourish do logo** (linha fluida) — preservado intacto no
  asset oficial; nunca redesenhar.

---

## ÍNDICE — manifesto da raiz

| Caminho | Conteúdo |
|---|---|
| `styles.css` | Entry-point global (somente `@import`s). Consumidores linkam só este arquivo. |
| `tokens/fonts.css` | `@import` Google Fonts — Cormorant + Hanken Grotesk (duas famílias). |
| `tokens/colors.css` | Paleta oficial + aliases semânticos. |
| `tokens/typography.css` | Famílias, escala, tracking, classes utilitárias. |
| `tokens/spacing.css` | Espaçamento, layout, forma (radius 0), motion. |
| `guidelines/*.card.html` | Specimen cards (cor, tipo, espaço, forma) — Design System tab. |
| `assets/logo.card.html` | Logo oficial intacto (lockup completo) — dois tratamentos de cor. |
| `components/actions/` | **Button**, **IconButton** |
| `components/forms/` | **Input**, **Select**, **Checkbox**, **Radio**, **Switch** |
| `components/display/` | **Card**, **Badge**, **Tag**, **Divider** |
| `components/navigation/` | **NavBar** |
| `SKILL.md` | Manifesto compatível com Agent Skills. |

### Componentes (12)
Actions: `Button`, `IconButton` · Forms: `Input`, `Select`, `Checkbox`, `Radio`, `Switch` ·
Display: `Card`, `Badge`, `Tag`, `Divider` · Navigation: `NavBar`.
Cada diretório traz `<Name>.jsx`, `<Name>.d.ts`, `<Name>.prompt.md` e um `*.card.html`.

Starting points: **Button**, **Card**, **NavBar**.

### Pendente (quando os ativos chegarem)
- Fotos do portfólio para substituir os placeholders dos cards.
- UI kit do site (home, índice de projetos, detalhe de projeto, sobre, contato) usando as fotos do
  portfólio em full-bleed.
