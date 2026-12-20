# Cardápio Digital de Natal — Adega Portugalia

Cardápio web estático, responsivo e focado em dispositivos móveis, desenvolvido em **HTML5**, **CSS3** e **JavaScript (Vanilla)** puro, pronto para hospedagem no **GitHub Pages**. Permite navegar por abas, buscar itens em tempo real, montar o carrinho e enviar o pedido formatado diretamente para o WhatsApp da loja.

---

## Estrutura de Arquivos

```text
cardapio-adega-natal/
├── index.html   # Estrutura semântica da página e do modal de pedido
├── style.css    # Tema claro natalino, variáveis de cor, layout e responsividade
├── script.js    # Catálogo de produtos, filtros, carrinho e envio ao WhatsApp
└── README.md    # Documentação técnica do projeto
```

---

## Paleta de Cores do Site (`:root`)

Todas as cores principais estão centralizadas em variáveis CSS no bloco `:root` do arquivo `style.css`. Para alterar a identidade visual do site inteiro, basta editar esses valores.

| Variável CSS | Valor | Onde é usada |
| :--- | :--- | :--- |
| `--bg` | `#f8f5ef` | Fundo geral da página (creme claro), fundo dos campos do formulário e barra fixa de navegação |
| `--surface` | `#ffffff` | Fundo dos cards de produto, abas inativas, caixa de busca, modal do carrinho e barra de status |
| `--surface-elevated` | `#f1ece2` | Fundo dos itens listados dentro do carrinho e do controle de quantidade inline (`- 1 +`) |
| `--wine` | `#7a1c2e` | Cor de destaque principal: título do topo, aba ativa, botão `+ Adicionar`, bordas de foco e subtítulos |
| `--wine-light` | `#96263b` | Estado de `:hover` do botão `+ Adicionar` |
| `--pine` | `#1e4d3b` | Verde-pinho natalino: títulos das seções (`h2`), botão flutuante do carrinho, total do pedido e barra de status |
| `--gold` | `#b88a1e` | Borda de destaque quando o cursor passa sobre um card |
| `--gold-soft` | `#8f680f` | Dourado escurecido para bom contraste nos preços dos produtos e subtotais no carrinho |
| `--text` | `#1f2924` | Cor principal dos textos (títulos dos cards, inputs e nome dos produtos) |
| `--text-muted` | `#5c6660` | Textos secundários (descrições, labels do formulário, abas inativas, contagem de itens e rodapé) |
| `--border` | `rgba(184, 138, 30, 0.28)` | Bordas suaves douradas em divisórias de seção, barra fixa, busca e modal |
| `--border-subtle` | `rgba(31, 41, 36, 0.09)` | Bordas discretas dos cards, abas e inputs do formulário |
| `--whatsapp` | `#22b859` | Botão final "Enviar pedido no WhatsApp" e indicador luminoso (`.status-dot`) |
| `--whatsapp-dark` | `#199646` | Estado de `:hover` do botão do WhatsApp |

### Cores Fixas Fora do `:root`
* **Degradê do cabeçalho (`.hero`):** `linear-gradient(135deg, #fffdf9 0%, #f6ede4 55%, #f0e3d6 100%)`
* **Padrão pontilhado do cabeçalho (`.hero-overlay`):** `rgba(184, 138, 30, 0.18)`
* **Badge "Especial de Natal" (`.badge-natal`):** fundo `rgba(122, 28, 46, 0.08)` e borda `rgba(122, 28, 46, 0.25)`
* **Placeholder da busca:** `#8b948e`
* **Degradê do botão flutuante (`.cart-float`):** `linear-gradient(135deg, var(--pine), #163b2d)`
* **Fundo escurecido atrás do modal (`.modal-backdrop`):** `rgba(31, 41, 36, 0.45)`

---

## Documentação do `index.html`

O HTML é dividido em blocos semânticos simples, carregando as fontes **Playfair Display** (títulos) e **Inter** (textos e interface) via Google Fonts.

| Elemento / ID | Função |
| :--- | :--- |
| `<header class="hero">` | Cabeçalho principal com o selo natalino, nome **Adega Portugalia**, descrição e aviso do WhatsApp |
| `<nav class="sticky-nav">` | Barra fixa no topo durante a rolagem, contendo a busca e as abas |
| `#searchInput` | Campo de busca por nome, detalhe, seção ou categoria |
| `#categoryTabs` | Container vazio onde o JavaScript cria dinamicamente os botões das abas |
| `#menuContainer` | Container principal onde o JavaScript renderiza as seções e os cards de produto |
| `#emptyState` | Mensagem exibida quando uma busca não retorna nenhum item |
| `#cartFloatBtn` | Botão flutuante fixo na parte inferior (aparece somente quando há pelo menos 1 item no carrinho) |
| `#cartCount` / `#cartFloatTotal` | Exibem quantidade total de itens e valor acumulado no botão flutuante |
| `#cartModal` | Modal do pedido (abre como *bottom sheet* no celular e centralizado no desktop) |
| `#closeModalBackdrop` / `#closeModalBtn` | Fecham o modal ao clicar fora ou no botão `×` |
| `#cartItems` | Lista de itens adicionados ao carrinho com botões `-` e `+` |
| `#customerName` | Campo de nome do cliente |
| `#deliveryType` | Seletor entre `Entrega` e `Retirada na loja` |
| `#addressGroup` / `#customerAddress` | Campo de endereço (exibido apenas quando `Entrega` está selecionado) |
| `#paymentMethod` | Seletor entre `Pix`, `Cartão (Crédito / Débito)` e `Dinheiro` |
| `#changeGroup` / `#changeFor` | Campo de troco (exibido apenas quando `Dinheiro` está selecionado) |
| `#orderNotes` | Campo livre para sabores, trocas (ex.: Vibe ou Bally) e observações |
| `#cartTotal` | Valor total estimado exibido dentro do modal |
| `#sendWhatsAppBtn` | Botão que monta a mensagem e abre o link `wa.me` |
| `<footer class="footer">` | Aviso legal de venda proibida para menores de 18 anos e sujeição a estoque |

---

## Documentação do `style.css`

Cada bloco do CSS e suas propriedades principais:

* **`:root`** — Define todas as variáveis de cor, arredondamento (`--radius: 14px`) e sombras (`--shadow-sm` e `--shadow`).
* **`*` (Reset)** — Aplica `box-sizing: border-box` e zera `margin` e `padding` padrão dos navegadores.
* **`body`** — Define fonte `Inter`, fundo `--bg`, cor de texto `--text`, `line-height: 1.45` e `padding-bottom: 100px` (evita que o botão flutuante do carrinho cubra o último card).
* **`.hero`** — Cabeçalho centralizado com degradê claro, borda inferior dourada e `overflow: hidden`.
* **`.hero-overlay`** — Camada absoluta com padrão de pontos (`radial-gradient`) e `pointer-events: none` para não bloquear cliques.
* **`.hero-content`** — Centraliza o texto do topo com largura máxima de `680px`.
* **`.badge-natal`** — Selo em cápsula (`border-radius: 999px`), caixa alta e espaçamento entre letras.
* **`.hero h1` / `.hero p`** — Título com `Playfair Display` e tamanho responsivo usando `clamp(2rem, 5vw, 3rem)`.
* **`.status-bar` / `.status-dot`** — Cápsula branca com ponto verde luminoso indicando pedidos abertos.
* **`.sticky-nav` / `.nav-inner`** — Fixa busca e abas no topo (`position: sticky; top: 0`) com fundo translúcido e `backdrop-filter: blur(8px)`.
* **`.search-box input`** — Campo de busca com largura total, sombra leve e destaque em vinho no estado `:focus`.
* **`.tabs`** — Lista horizontal rolável no celular (`overflow-x: auto`) com barra de rolagem oculta.
* **`.tab-btn` / `.tab-btn.active`** — Botões em cápsula; a aba selecionada muda para fundo vinho com texto branco.
* **`.container`** — Centraliza o conteúdo principal com largura máxima de `1000px`.
* **`.menu-section` / `.section-header` / `.section-count`** — Agrupa cada subcategoria com título em verde-pinho, borda dourada inferior e contador de itens.
* **`.menu-grid`** — Grade responsiva automática com `grid-template-columns: repeat(auto-fill, minmax(265px, 1fr))`.
* **`.card`** — Flex horizontal alinhando informações à esquerda e botão de ação à direita; ao passar o mouse (`:hover`), sobe levemente (`translateY(-2px)`).
* **`.card-info` / `.card-name` / `.card-detail` / `.card-price`** — Controlam truncamento seguro (`min-width: 0`), hierarquia tipográfica e destaque do preço.
* **`.card-action` / `.add-btn`** — Botão fixo (`flex-shrink: 0`) na cor vinho para adicionar item ao carrinho.
* **`.inline-qty`** — Controle compacto `- qty +` exibido no próprio card quando o item já está no carrinho.
* **`.empty-state`** — Centraliza a mensagem de nenhum resultado na busca.
* **`.cart-float`** — Botão flutuante fixo no rodapé central (`left: 50%; transform: translateX(-50%)`) com `z-index: 40`.
* **`.modal` / `.modal-backdrop` / `.modal-content`** — Overlay fixo (`z-index: 60`) com fundo embaçado. Em telas menores que `640px`, o modal gruda embaixo; em telas `>= 640px`, fica centralizado.
* **`.modal-header` / `.icon-btn`** — Cabeçalho do modal e botão `×` para fechar.
* **`.cart-items` / `.cart-item` / `.cart-item-info`** — Lista vertical dos produtos adicionados com fundo `--surface-elevated`.
* **`.qty-controls` / `.qty-btn`** — Botões quadrados `-` e `+` dentro do modal.
* **`.cart-form` / `#addressGroup` / `#changeGroup`** — Empilha labels, inputs e selects em coluna com bordas suaves e foco em vinho.
* **`.cart-footer` / `.total-row` / `.whatsapp-btn`** — Rodapé do modal com total destacado em verde-pinho e botão verde de envio.
* **`.footer` / `.footer-sub`** — Rodapé institucional centralizado.
* **`.hidden`** — Classe utilitária (`display: none !important`) usada pelo JavaScript para ocultar ou exibir elementos dinamicamente.

---

## Documentação do `script.js`

### 1. Configurações
* `STORE_NAME`: Nome exibido no cabeçalho da mensagem do WhatsApp (`"Adega Portugalia"`).
* `WHATSAPP_NUMBER`: Número de destino no formato internacional sem símbolos (`"5511977477557"`).

### 2. Dados (`TABS` e `CATALOG`)
* `TABS`: Array com a ordem das abas exibidas no topo (`Todos`, `Combos`, `Doses`, `Cervejas`, `Vinhos & Espumantes`, `Narguilé`, `Tabacaria`, `Outros`).
* `CATALOG`: Array de objetos onde cada bloco representa uma seção:
  ```javascript
  {
    tab: "Cervejas",              // Aba à qual a seção pertence
    section: "Garrafas 600 ml",   // Título exibido na página
    items: [
      {
        id: "cs1",                // Identificador único (obrigatório para o carrinho)
        name: "Original 600 ml",  // Nome do produto
        detail: "Opcional",       // Subtítulo exibido abaixo do nome
        price: 18.0               // Valor numérico em reais (usar ponto, não vírgula)
      }
    ]
  }
  ```

### 3. Estado da Aplicação
* `activeTab`: Armazena a aba selecionada atualmente (padrão: `"Todos"`).
* `searchTerm`: Texto digitado na barra de busca.
* `cart`: Instância de `Map` que guarda os itens do pedido no formato `id -> { item, section, qty }`.

### 4. Funções Principais
| Função | Responsabilidade |
| :--- | :--- |
| `formatCurrency(value)` | Converte números para o padrão brasileiro (`R$ 0,00`) via `toLocaleString("pt-BR")` |
| `findItemById(id)` | Percorre o `CATALOG` e retorna o produto e o nome da sua seção pelo `id` |
| `renderTabs()` | Gera os botões de aba, aplica a classe `.active` e rola a tela suavemente para a barra fixa ao trocar de aba |
| `renderMenu()` | Filtra por aba e texto de busca, cria as seções e os cards (alternando entre `+ Adicionar` e `- qty +`) e controla o `#emptyState` |
| `renderCartSummary()` | Soma quantidade e valor total do carrinho, atualiza os totais e exibe ou oculta o botão flutuante |
| `renderCartItems()` | Desenha a lista de produtos dentro do modal com botões `-` e `+` |
| `addToCart(itemId)` | Adiciona um item novo ao carrinho ou incrementa a quantidade existente e atualiza a interface |
| `changeQty(itemId, delta)` | Soma ou subtrai unidades (`+1` / `-1`) e remove o item se a quantidade chegar a `0` |
| `sendOrderToWhatsApp()` | Lê cliente, entrega/retirada, endereço, pagamento, troco e observações; formata o texto com `encodeURIComponent` e abre o WhatsApp |
| `closeModal()` | Adiciona a classe `.hidden` ao `#cartModal` |

### 5. Eventos Monitorados
* `input` em `#searchInput`: filtra o cardápio em tempo real a cada tecla digitada.
* `click` em `#cartFloatBtn`, `#closeModalBtn` e `#closeModalBackdrop`: abre e fecha o modal.
* `change` em `#deliveryType`: exibe `#addressGroup` apenas quando `Entrega` está selecionado.
* `change` em `#paymentMethod`: exibe `#changeGroup` apenas quando `Dinheiro` está selecionado e limpa o campo ao trocar para outra opção.
* `click` em `#sendWhatsAppBtn`: dispara o envio do pedido.

---

## Como Atualizar Preços ou Produtos

1. Abra o arquivo `script.js`.
2. Localize a seção desejada dentro de `CATALOG`.
3. Altere o campo `price` (sempre usando **ponto** para centavos, ex: `19.9`) ou `name`.
4. Para adicionar um novo item, copie uma linha existente e **garanta um `id` único**.
5. Faça o commit no repositório do GitHub — o GitHub Pages atualiza o site automaticamente em poucos instantes.

## Como Publicar no GitHub Pages

1. Suba `index.html`, `style.css`, `script.js` e `README.md` na raiz do repositório.
2. Acesse **Settings → Pages**.
3. Em **Build and deployment**, selecione a branch `main` e a pasta `/ (root)`.
4. Clique em **Save** e aguarde a geração do link público.