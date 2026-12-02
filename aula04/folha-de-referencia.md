# Folha de referência: HTML e CSS

Consulte esta folha enquanto faz a atividade. Os exemplos são **modelos**: adapte nomes, cores e medidas para a sua página, em vez de copiar sem entender.

---

# PARTE 1 — HTML

## 1.1. Esqueleto de uma página

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Título da aba do navegador</title>
  <link rel="stylesheet" href="estilo.css">
</head>
<body>

  <header>...</header>
  <main>...</main>
  <footer>...</footer>

</body>
</html>
```

| Linha | Para que serve |
|---|---|
| `<!DOCTYPE html>` | Avisa que é HTML moderno |
| `lang="pt-BR"` | Idioma da página |
| `charset="UTF-8"` | Faz os acentos aparecerem certos |
| `viewport` | Faz a página se ajustar ao celular |
| `<title>` | Texto da aba do navegador |
| `<link rel="stylesheet">` | Liga o arquivo CSS ao HTML |

## 1.2. Anatomia de uma tag

```html
<a href="#sobre" class="botao">Texto do link</a>
```

- `<a ...>` é a **tag de abertura** e `</a>` é a de **fechamento**.
- `href="#sobre"` e `class="botao"` são **atributos** (`nome="valor"`).
- Tudo junto é um **elemento**.
- Tags **vazias** não fecham: `<br>`, `<hr>`, `<img>`, `<meta>`, `<link>`.

## 1.3. Estrutura da página (tags semânticas)

| Tag | Uso |
|---|---|
| `<header>` | Cabeçalho da página ou de uma seção |
| `<nav>` | Grupo de links de navegação |
| `<main>` | Conteúdo principal (só um por página) |
| `<section>` | Seção temática, normalmente com título |
| `<article>` | Conteúdo independente (ex.: um card) |
| `<aside>` | Conteúdo complementar |
| `<footer>` | Rodapé |
| `<div>` | Agrupador **sem significado** |
| `<span>` | Trecho de texto **sem significado** (dentro de um parágrafo) |

## 1.4. Texto

| Tag | Resultado |
|---|---|
| `<h1>` a `<h6>` | Títulos (`h1` é o mais importante; **use só um `h1`** por página) |
| `<p>` | Parágrafo |
| `<br>` | Quebra de linha |
| `<hr>` | Linha horizontal |
| `<strong>` | **Importância forte** (negrito) |
| `<em>` | *Ênfase* (itálico) |
| `<mark>` | Texto destacado |
| `<small>` | Letras miúdas |
| `<blockquote>` | Citação em bloco |
| `<q>` | Citação curta (em linha) |
| `<code>` | Trecho de código |

## 1.5. Listas

```html
<ul>                 <!-- lista com marcadores -->
  <li>Item um</li>
  <li>Item dois</li>
</ul>

<ol>                 <!-- lista numerada -->
  <li>Primeiro</li>
  <li>Segundo</li>
</ol>
```

## 1.6. Links

```html
<a href="#contato">Link interno (vai para o id="contato")</a>
<a href="https://exemplo.com" target="_blank" rel="noopener noreferrer">Link externo em nova aba</a>
<a href="outra-pagina.html">Link para outra página do seu site</a>
```

## 1.7. Imagens

```html
<img src="imagens/foto.jpg" alt="Descrição da foto" width="300">
```

- `src`: caminho do arquivo (a partir da pasta do HTML).
- `alt`: **obrigatório**; descreve a imagem para quem não pode vê-la.

## 1.8. Tabela (se quiser usar)

```html
<table>
  <caption>Título da tabela</caption>
  <thead>
    <tr><th>Coluna 1</th><th>Coluna 2</th></tr>
  </thead>
  <tbody>
    <tr><td>Dado A</td><td>Dado B</td></tr>
  </tbody>
</table>
```

## 1.9. `id` e `class`: os "nomes" que o CSS usa

```html
<section id="sobre">...</section>        <!-- id: UM único elemento -->
<article class="card">...</article>      <!-- class: vários elementos -->
<article class="card destaque">...</article>   <!-- mais de uma classe -->
```

| | `id` | `class` |
|---|---|---|
| Quantos elementos? | **Um** (não repita!) | Quantos quiser |
| No HTML | `id="sobre"` | `class="card"` |
| No CSS | `#sobre { }` | `.card { }` |
| Serve também para... | link interno `href="#sobre"` | — |

## 1.10. Caracteres especiais

| Escreva | Aparece |
|---|---|
| `&lt;` | `<` |
| `&gt;` | `>` |
| `&amp;` | `&` |
| `&copy;` | © |

## 1.11. Menu de navegação: o modelo

```html
<header>
  <h1>Nome da página</h1>
  <nav>
    <ul>
      <li><a href="#sobre">Sobre</a></li>
      <li><a href="#fotos">Fotos</a></li>
      <li><a href="#contato">Contato</a></li>
    </ul>
  </nav>
</header>
```

## 1.12. Container de cards: o modelo

```html
<section id="destaques">
  <h2>Destaques</h2>

  <div class="cards">
    <article class="card">
      <h3>Título do card</h3>
      <p>Texto do card.</p>
    </article>

    <article class="card">
      <h3>Outro card</h3>
      <p>Outro texto.</p>
    </article>
  </div>
</section>
```

---

# PARTE 2 — CSS

## 2.1. Anatomia de uma regra

```css
seletor {
  propriedade: valor;
  outra-propriedade: valor;
}
```

- Cada declaração termina com **`;`**.
- Comentário: `/* texto */`.
- O CSS vai **sempre** em arquivo separado (`estilo.css`), e não no HTML.

## 2.2. Seletores

| Quero formatar... | Seletor | Exemplo |
|---|---|---|
| Todas as tags de um tipo | `tag` | `p { color: #333; }` |
| Vários tipos de uma vez | `a, b` | `h1, h2, h3 { color: navy; }` |
| Os elementos de uma classe | `.classe` | `.card { padding: 1rem; }` |
| Um elemento com id | `#id` | `#sobre { background: #eee; }` |
| Só o que está **dentro** de algo | `pai filho` | `nav a { color: white; }` |
| Quando o mouse passa por cima | `:hover` | `nav a:hover { color: gold; }` |
| Elementos que têm classe **e** tag | `tag.classe` | `article.card { ... }` |

## 2.3. Cascata, herança e especificidade

- **Herança:** `color`, `font-family`, `font-size`, `line-height` e `text-align` **descem** do pai para os filhos. `background`, `border`, `margin` e `padding` **não**.
- **Ordem:** se duas regras têm a mesma força, **vence a que está mais abaixo** no arquivo.
- **Especificidade:** quanto mais específico o seletor, mais forte:

> **id  >  classe  >  tag**

- Para descobrir quem venceu, use o botão direito → **Inspecionar** (ou `F12`) e olhe o painel **Styles**. As declarações **riscadas** perderam.

## 2.4. Cores

| Forma | Exemplo |
|---|---|
| Nome | `color: tomato;` |
| Hexadecimal | `color: #1d3557;` |
| RGB | `color: rgb(29, 53, 87);` |
| RGB com transparência | `background: rgba(0, 0, 0, 0.5);` |

Propriedades de cor: `color` (texto) e `background-color` (fundo).

> **Atenção ao contraste:** texto claro sobre fundo claro (ou escuro sobre escuro) é ilegível.

## 2.5. Unidades de medida

| Unidade | Significa | Quando usar |
|---|---|---|
| `px` | pixels (fixo) | bordas finas, sombras |
| `rem` | múltiplo do tamanho de fonte base (1rem ≈ 16px) | tamanhos de fonte, espaçamentos |
| `em` | múltiplo da fonte do próprio elemento | espaçamentos que acompanham o texto |
| `%` | porcentagem do elemento pai | larguras |
| `vw` | 1% da largura da tela | tamanhos que acompanham a janela |
| `ch` | largura aproximada de um caractere | largura de linhas de texto |

## 2.6. Texto

| Propriedade | Exemplo | Efeito |
|---|---|---|
| `font-family` | `font-family: Arial, sans-serif;` | Fonte (liste alternativas) |
| `font-size` | `font-size: 1.2rem;` | Tamanho |
| `font-weight` | `font-weight: bold;` | Negrito (`normal`, `bold`, `700`) |
| `font-style` | `font-style: italic;` | Itálico |
| `line-height` | `line-height: 1.6;` | Espaço entre linhas |
| `text-align` | `text-align: center;` | `left`, `center`, `right`, `justify` |
| `text-decoration` | `text-decoration: none;` | Tira o sublinhado dos links |
| `text-transform` | `text-transform: uppercase;` | MAIÚSCULAS |
| `letter-spacing` | `letter-spacing: 0.05em;` | Espaço entre as letras |

## 2.7. Caixa: o modelo de caixa (*box model*)

Todo elemento é uma caixa com quatro camadas, de dentro para fora:

```
┌─────────── margin (fora) ───────────┐
│  ┌──────── border (borda) ───────┐  │
│  │  ┌──── padding (dentro) ───┐  │  │
│  │  │        CONTEÚDO         │  │  │
│  │  └─────────────────────────┘  │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

| Propriedade | Exemplo | Efeito |
|---|---|---|
| `padding` | `padding: 1rem;` | Espaço **interno** (entre o conteúdo e a borda) |
| `margin` | `margin: 1rem;` | Espaço **externo** (entre esta caixa e as outras) |
| `border` | `border: 2px solid #ccc;` | Borda: espessura, estilo, cor |
| `border-radius` | `border-radius: 12px;` | Cantos arredondados |
| `box-shadow` | `box-shadow: 0 2px 6px rgba(0,0,0,0.2);` | Sombra (x, y, desfoque, cor) |
| `width` / `height` | `width: 50%;` | Largura / altura |
| `max-width` | `max-width: 900px;` | Largura **máxima** |

**Atalhos de `padding` e `margin`:**

| Escrita | Significado |
|---|---|
| `padding: 10px;` | 10px nos quatro lados |
| `padding: 10px 20px;` | 10px em cima e embaixo, 20px nas laterais |
| `padding: 10px 20px 5px 0;` | cima, direita, baixo, esquerda (sentido horário) |
| `padding-top: 10px;` | só em cima (também `-right`, `-bottom`, `-left`) |

**Truque que sempre se usa:**

```css
* { box-sizing: border-box; }   /* a largura passa a incluir padding e borda */
```

## 2.8. Fundo

```css
background-color: #f1faee;
background-color: rgba(0, 0, 0, 0.6);
```

## 2.9. Centralizar

| O que centralizar | Como |
|---|---|
| **Texto** dentro de uma caixa | `text-align: center;` |
| **Uma caixa** com largura definida | `max-width: 900px; margin: 0 auto;` |
| Itens de um `flex` | `justify-content: center;` |

## 2.10. `display`: como o elemento se comporta

| Valor | Efeito |
|---|---|
| `block` | Ocupa a linha inteira (`div`, `p`, `h1`...) |
| `inline` | Fica na linha, junto do texto (`a`, `span`, `strong`...) |
| `inline-block` | Fica na linha, mas aceita `width`, `padding` e `margin` completos |
| `flex` | Organiza os filhos em linha ou coluna (veja 2.11) |
| `grid` | Organiza os filhos em uma grade (veja 2.12) |
| `none` | Esconde o elemento |

## 2.11. Flexbox: organizar em linha

Aplique `display: flex` no **pai**. Os **filhos** diretos passam a ficar lado a lado.

| Propriedade (no pai) | Exemplo | Efeito |
|---|---|---|
| `display` | `display: flex;` | Liga o flexbox |
| `flex-direction` | `flex-direction: column;` | `row` (padrão, em linha) ou `column` |
| `gap` | `gap: 1rem;` | Espaço entre os filhos |
| `justify-content` | `justify-content: center;` | Alinha **na direção principal** (`flex-start`, `center`, `flex-end`, `space-between`, `space-around`) |
| `align-items` | `align-items: center;` | Alinha **no eixo cruzado** |
| `flex-wrap` | `flex-wrap: wrap;` | Deixa quebrar para a linha de baixo |

Propriedade nos **filhos**:

| Propriedade | Exemplo | Efeito |
|---|---|---|
| `flex` | `flex: 1 1 240px;` | "Cresça, encolha, comece com 240px" |

## 2.12. Grid: organizar em grade

```css
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);   /* 3 colunas iguais */
  gap: 1.5rem;
}
```

`1fr` = "uma fração do espaço disponível".

## 2.13. Imagens responsivas

```css
img {
  max-width: 100%;   /* nunca ultrapassa a largura do contêiner */
  height: auto;      /* mantém a proporção */
}
```

## 2.14. Media query: regras só para certas telas

```css
@media (max-width: 600px) {
  /* tudo aqui dentro só vale em telas de até 600px de largura */
  nav ul {
    flex-direction: column;
  }
}
```

## 2.15. Transições (opcional)

```css
.card {
  transition: transform 0.2s;
}
.card:hover {
  transform: translateY(-4px);   /* sobe 4px */
}
```

## 2.16. Variáveis CSS (opcional)

```css
:root {
  --cor-principal: #1d3557;
}

header {
  background-color: var(--cor-principal);
}
```

Mudando a variável em um lugar, a cor muda em todos os que a usam.

---

# PARTE 3 — RECEITAS PRONTAS

Modelos de CSS para as partes da atividade. **Adapte** as cores e as medidas e use os **nomes de classe do seu HTML**.

## 3.1. Base da página

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f5f5f5;
}
```

## 3.2. Cabeçalho com menu horizontal

```css
header {
  background-color: #1d3557;
  color: white;
  padding: 1rem 2rem;
}

nav ul {
  list-style: none;     /* tira os marcadores */
  margin: 0;
  padding: 0;
  display: flex;        /* itens lado a lado */
  gap: 1.5rem;          /* espaço entre os links */
}

nav a {
  color: white;
  text-decoration: none;
}

nav a:hover {
  color: #ffd166;
}
```

## 3.3. Conteúdo centralizado

```css
main {
  max-width: 960px;
  margin: 0 auto;       /* centraliza */
  padding: 1rem;
}
```

## 3.4. Cards responsivos com **grid** (recomendado)

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.card {
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 1.25rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}
```

**Como funciona:** cada card tem **no mínimo 220px**. O navegador coloca quantos couberem em cada linha e distribui o espaço restante. Estreite a janela e veja os cards passarem para a linha de baixo, sem nenhuma `@media`.

## 3.5. Cards responsivos com **flex**

```css
.cards {
  display: flex;
  flex-wrap: wrap;       /* permite quebrar de linha */
  gap: 1.5rem;
}

.card {
  flex: 1 1 220px;       /* cresce, encolhe, base de 220px */
  /* ... mesmos estilos de caixa da receita anterior ... */
}
```

## 3.6. Link com cara de botão

```css
.botao {
  display: inline-block;
  background-color: #e63946;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  text-decoration: none;
}

.botao:hover {
  background-color: #b92c37;
}
```

## 3.7. Botão na base de cada card

```css
.card {
  display: flex;
  flex-direction: column;
}

.botao {
  margin-top: auto;      /* empurra o botão para o fim do card */
  align-self: flex-start; /* à esquerda (use flex-end para a direita) */
}
```

## 3.8. Rodapé

```css
footer {
  background-color: #14213d;
  color: #e5e5e5;
  text-align: center;
  padding: 1.5rem;
}
```

## 3.9. Menu em coluna no celular

```css
@media (max-width: 600px) {
  nav ul {
    flex-direction: column;
    gap: 0.5rem;
  }
}
```

---

# PARTE 4 — FERRAMENTAS

## 4.1. Atalhos do VS Code

| Atalho | O que faz |
|---|---|
| `Ctrl + S` | Salvar (o Live Server atualiza a página) |
| `Alt + Shift + F` | Formatar (indentar) o código |
| `Ctrl + /` | Comentar ou descomentar a linha |
| `Ctrl + Z` | Desfazer |
| `Ctrl + F` | Localizar |
| `Ctrl + H` | Localizar e substituir |
| `Alt + ↑` / `Alt + ↓` | Mover a linha para cima ou para baixo |
| `Ctrl + D` | Selecionar a próxima ocorrência da palavra |

## 4.2. Emmet: escreva HTML mais rápido

Digite o código abreviado e aperte `Tab`:

| Digite | Vira |
|---|---|
| `!` | Esqueleto completo de uma página HTML |
| `ul>li*3` | Uma lista com 3 itens |
| `nav>ul>li*3>a` | Um menu com 3 links |
| `.card` | `<div class="card"></div>` |
| `#sobre` | `<div id="sobre"></div>` |
| `section#sobre>h2+p` | Uma seção com `id` contendo título e parágrafo |
| `article.card*4` | Quatro `<article class="card">` |
| `lorem` | Texto de exemplo (substitua depois pelo seu!) |

## 4.3. Ferramentas do navegador (`F12`)

| Quero... | Faço |
|---|---|
| Ver os estilos de um elemento | Botão direito no elemento → **Inspecionar** → painel **Styles** |
| Saber qual regra venceu | Procure as declarações **riscadas**: elas perderam |
| Simular celular e tablet | Em `F12`, clique no ícone de **dispositivos** |
| Testar uma cor ou medida sem salvar | Edite o valor direto no painel **Styles** (some ao recarregar) |

## 4.4. Validação

- **HTML:** `validator.w3.org` (aba *Validate by Direct Input*).
- **CSS:** `jigsaw.w3.org/css-validator`.

---

# PARTE 5 — ERROS COMUNS

| Erro | Exemplo | Correção |
|---|---|---|
| Esquecer o `;` | `color: red` | `color: red;` |
| Esquecer fechar a chave | `.card { padding: 1rem;` | acrescentar `}` |
| Esquecer o `.` ou o `#` | `card { ... }` | `.card { ... }` ou `#sobre { ... }` |
| Nome diferente no HTML e no CSS | `class="Card"` e `.card` | usar exatamente o mesmo nome |
| Usar vírgula em vez de ponto e vírgula | `color: red,` | `color: red;` |
| Esquecer a tag de fechamento | `<p>Texto` | `<p>Texto</p>` |
| Abrir e fechar tags fora de ordem | `<strong><em>x</strong></em>` | `<strong><em>x</em></strong>` |
| Mais de um `id` igual | dois `id="sobre"` | cada `id` é único: use `class` para repetir |
| `display: flex` no lugar errado | em cada `.card` | no **pai** (`.cards`) |
| Esquecer o `alt` na imagem | `<img src="a.jpg">` | `<img src="a.jpg" alt="Descrição">` |
| Título só para "ficar grande" | `<h2>` em texto comum | use `<p>` e mude o tamanho com CSS |
