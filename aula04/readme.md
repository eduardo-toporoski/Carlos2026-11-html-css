# Ficha de atividade: minha página responsiva

---

## 1. O desafio

Agora é a sua vez! Você vai **criar do zero uma página web** sobre um assunto de sua escolha, usando apenas **HTML** (a estrutura e o conteúdo) e **CSS** (a aparência).

A página deve ter:

- um **cabeçalho** com um **menu de links** de navegação;
- algumas **seções de texto**;
- um **container responsivo com cards**, ou seja, cards que se reorganizam sozinhos conforme a largura da tela;
- um **rodapé**.

Use a **Folha de referência** para consultar as tags e propriedades enquanto trabalha. Você pode (e deve!) consultar também os materiais das aulas anteriores.

---

## 2. Escolha o tema

Escolha **um** assunto de que você goste, para que o texto seja seu e não um "lorem ipsum". Se quiser use um chatbot para gerar blocos de texto, mas crie o HTML manualmente

Sugestões:

| Ideia | Seções possíveis | Cards possíveis |
|---|---|---|
| Um jogo ou série favorita | Sobre, História, Personagens | Personagens, fases, episódios |
| Minha cidade | Sobre, Como chegar, Curiosidades | Pontos turísticos, restaurantes |
| Uma banda ou artista | Biografia, Estilo, Influências | Álbuns, integrantes, músicas |
| Um esporte | Regras, História, Dicas | Jogadores, times, equipamentos |
| Uma receita ou culinária | Sobre, Ingredientes, Preparo | Pratos, sobremesas, bebidas |
| Um projeto fictício (loja, clube, banda) | Quem somos, O que fazemos | Produtos, serviços, integrantes |

> **Atenção:** o conteúdo precisa ser **seu e coerente**. Escreva pelo menos uma ou duas frases em cada parágrafo.

---

## 3. O que entregar

Crie uma pasta com o seu nome (por exemplo, `maria-silva`) contendo:

```
maria-silva/
├── index.html      ← a estrutura e o conteúdo
└── estilo.css      ← toda a aparência
```

Se usar imagens, coloque-as em uma subpasta `imagens/` dentro da mesma pasta.

**Regras da entrega:**

1. O HTML deve estar **ligado ao CSS** pela tag `<link rel="stylesheet" href="estilo.css">`.
2. **Todo** o estilo deve estar no arquivo `.css`. Não use a tag `<style>` nem o atributo `style="..."` no HTML.
3. **Não use formulários** (`<form>`, `<input>` etc.): eles serão tema de outra aula.
4. A página deve **abrir corretamente** com o Live Server a partir da pasta entregue.

---

## 4. Requisitos

Use as caixinhas para conferir o seu progresso. Marque com `[x]` conforme for concluindo.

### 4.1. HTML

**Estrutura básica**

- [ ] Começa com `<!DOCTYPE html>`
- [ ] A tag `<html>` tem `lang="pt-BR"`
- [ ] O `<head>` tem `<meta charset="UTF-8">`
- [ ] O `<head>` tem `<meta name="viewport" ...>` (necessário para a página funcionar bem no celular)
- [ ] O `<head>` tem um `<title>` com o nome da sua página
- [ ] O `<head>` tem o `<link>` para o arquivo `estilo.css`

**Cabeçalho**

- [ ] Tem uma tag `<header>`
- [ ] Dentro dela, um título principal `<h1>` (**só um** `<h1>` na página)
- [ ] Dentro dela, uma `<nav>` com uma lista (`<ul>` e `<li>`) de **pelo menos 3 links** (`<a>`)
- [ ] Os links levam para as seções da própria página, usando `href="#id-da-secao"`

**Conteúdo principal**

- [ ] Tem uma tag `<main>`
- [ ] Tem **pelo menos 3 seções** `<section>`, cada uma com um `id` único, um título `<h2>` e pelo menos um parágrafo `<p>`
- [ ] Em algum lugar, usa **pelo menos dois** destes recursos: lista (`<ul>` ou `<ol>`), imagem (`<img>` com `alt`), link externo, `<strong>`/`<em>`, `<blockquote>`, tabela

**Cards**

- [ ] Tem um **container** (`<div>` ou `<section>`) com uma classe, por exemplo `class="cards"`
- [ ] Dentro dele, **pelo menos 4 cards** (`<article>` ou `<div>` com a classe `card`)
- [ ] Cada card tem um título (`<h3>`) e um parágrafo (`<p>`). Imagem ou botão (link) são opcionais

**Rodapé**

- [ ] Tem uma tag `<footer>` com algum texto (autoria, ano, contato fictício etc.)

### 4.2. CSS

**Seletores** (use os três tipos de seletor)

- [ ] **Pelo menos 3 regras com seletor de tag** (por exemplo `body`, `h1`, `h2`, `p`, `a`)
- [ ] **Pelo menos 3 regras com seletor de classe** (por exemplo `.cards`, `.card`, `.botao`)
- [ ] **Pelo menos 1 regra com seletor de id** (por exemplo `#sobre`)

**Aparência**

- [ ] Define uma **fonte** (`font-family`), uma **cor de texto** e uma **cor de fundo** para a página
- [ ] O cabeçalho tem **cor de fundo** própria e espaçamento interno (`padding`)
- [ ] O **menu é horizontal** (links lado a lado, sem marcadores), usando `display: flex`
- [ ] Os links do menu **mudam de aparência** ao passar o mouse (`:hover`)
- [ ] O conteúdo principal tem **largura máxima** e está **centralizado** na tela
- [ ] O rodapé tem estilo próprio (fundo, cor do texto, alinhamento)

**Cards responsivos**

- [ ] Os cards são exibidos **lado a lado** em tela larga, usando `display: grid` ou `display: flex`
- [ ] Os cards têm borda ou sombra, cantos arredondados e espaçamento interno
- [ ] Os cards **se reorganizam sozinhos** quando você estreita a janela: aparecem menos cards por linha até ficar um por linha

**Organização**

- [ ] O arquivo CSS tem **comentários** (`/* ... */`) separando as partes (por exemplo: *geral*, *cabeçalho*, *seções*, *cards*, *rodapé*)
- [ ] O código está **indentado** e legível

---

## 5. Passo a passo sugerido

Não precisa fazer tudo de uma vez. Trabalhe em etapas e **salve e teste a cada etapa** (com o Live Server a página atualiza sozinha).

### Etapa 1: Planejar (5 min)

Em uma folha de papel, desenhe um **esboço** da página: onde ficam o cabeçalho, as seções, os cards e o rodapé. Escolha o nome e o assunto da página e anote os títulos das seções e dos cards.

### Etapa 2: O esqueleto do HTML

1. Crie a pasta e os arquivos `index.html` e `estilo.css`.
2. Escreva a estrutura básica (veja a Folha de referência, seção 1).
3. Ligue o CSS e confira, no navegador, se o título da aba aparece.

### Etapa 3: O conteúdo, ainda sem CSS

1. Monte o `header` com o `h1` e o `nav`.
2. Escreva o `main` com as seções, os parágrafos e o container de cards.
3. Termine com o `footer`.
4. Teste os links do menu: cada um deve levar à seção certa.

> Dica: antes de passar ao CSS, olhe a página. Ela está "crua", mas **toda a informação já deve estar lá**.

### Etapa 4: O CSS geral

1. Defina a fonte, a cor e o fundo no `body`.
2. Estilize os títulos (`h1`, `h2`, `h3`) e os parágrafos.
3. Limite a largura do conteúdo e centralize.

### Etapa 5: Cabeçalho e menu

1. Dê fundo e espaçamento ao `header`.
2. Transforme a lista do menu em uma linha horizontal.
3. Tire o sublinhado dos links e crie o efeito `:hover`.

### Etapa 6: Os cards

1. Transforme o container em uma grade (ou em `flex`) com espaço entre os cards.
2. Estilize cada card: fundo, borda, cantos arredondados, espaçamento.
3. Teste: **estreite a janela do navegador** e veja os cards se reorganizarem.

### Etapa 7: Rodapé e acabamento

1. Estilize o rodapé.
2. Revise as cores e os espaçamentos. Veja se o texto está fácil de ler (contraste!).
3. Acrescente os comentários no CSS.

### Etapa 8: Teste e revisão final

1. **Teste a responsividade:** arraste a borda da janela do navegador. Ou, no navegador, aperte `F12` e clique no ícone de **dispositivos** (celular e tablet) para simular telas pequenas.
2. **Confira o checklist** da seção 4 ponto por ponto.
3. **Valide o HTML:** use o validador em `validator.w3.org` (aba *Validate by Direct Input*) e corrija os erros que aparecerem.
4. **Confira os arquivos:** os nomes estão certos? A pasta abre no Live Server sem erros?

---

## 6. Desafios extras (opcionais)

Concluiu tudo antes do tempo? Escolha um ou mais:

1. **Botões alinhados:** coloque um link com cara de botão em cada card e **alinhe os botões na base** de cada card, mesmo que o texto de cada um tenha tamanhos diferentes.
2. **Efeito nos cards:** faça o card subir um pouco ao passar o mouse (`transform` e `transition`).
3. **Menu para celular:** com `@media`, faça o menu ficar **em coluna** quando a tela tiver menos de 600px.
4. **Variáveis CSS:** guarde as cores da página em variáveis no `:root` e use `var(...)` no resto do arquivo. Para trocar a paleta, você deve mudar só em um lugar.
5. **Segundo tema:** crie `estilo-escuro.css`, uma versão com cores escuras, e mostre como o `<link>` troca o visual sem alterar o HTML.
6. **Imagens:** coloque uma imagem em cada card e faça com que todas tenham o mesmo tamanho (`object-fit: cover`).

---

## 7. Como será avaliado

*(Sugestão de critérios: o professor pode ajustar os pontos.)*

| Critério | O que se observa | Pontos |
|---|---|---|
| **Estrutura do HTML** | Esqueleto correto, `head` completo, `lang`, `meta`, `title`, link para o CSS | 1,5 |
| **Semântica e conteúdo** | Uso adequado de `header`, `nav`, `main`, `section`, `footer`, níveis de título, conteúdo próprio e coerente | 2,0 |
| **Separação HTML e CSS** | Nenhum estilo dentro do HTML; uso de classes e ids | 1,0 |
| **Seletores e formatação** | Seletores de tag, classe e id; cores, fontes, espaçamentos | 2,0 |
| **Layout** | Cabeçalho, menu horizontal, conteúdo centralizado, rodapé | 1,0 |
| **Cards responsivos** | Cards em grid ou flex, estilizados e que se reorganizam ao estreitar a janela | 2,0 |
| **Organização** | Código indentado, comentários no CSS, nomes de arquivos corretos | 0,5 |
| **Total** | | **10,0** |

Os **desafios extras** podem valer pontos adicionais, a critério do professor.

---

## 8. Erros comuns (confira antes de entregar)

| Sintoma | Causa provável |
|---|---|
| A página está sem nenhum estilo | O `href` do `<link>` está errado, o arquivo tem outro nome ou a extensão `.css` foi esquecida |
| Um estilo não aparece | Falta o `;` no fim da linha, uma `}` ficou sem fechar ou faltou o `.` (classe) ou o `#` (id) antes do nome |
| O estilo muda o elemento errado | O nome da classe no HTML não é exatamente igual ao do CSS (maiúsculas e acentos contam!) |
| Os links do menu não levam à seção | O `href` está sem o `#`, ou o `id` da seção é diferente do usado no link |
| A página fica minúscula no celular | Falta a tag `<meta name="viewport" ...>` |
| Os cards não ficam lado a lado | Faltou `display: grid` ou `display: flex` **no container**, e não nos cards |
| Os acentos aparecem quebrados | Falta `<meta charset="UTF-8">` ou o arquivo não foi salvo em UTF-8 |
| A imagem não aparece | O caminho do `src` está errado. Confira a pasta e o nome do arquivo (e se ele está dentro da pasta da entrega) |

---

## 9. Checklist final de entrega

- [ ] A pasta tem o meu nome
- [ ] Contém `index.html` e `estilo.css` (e a pasta `imagens/`, se usei imagens)
- [ ] A página abre no Live Server sem erros
- [ ] Testei estreitando a janela e os cards se reorganizam
- [ ] Todos os itens da seção 4 estão marcados
- [ ] Não usei `<style>`, `style="..."` nem formulários

**Bom trabalho!**
