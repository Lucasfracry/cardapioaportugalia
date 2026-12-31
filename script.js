// =========================================
// CONFIGURAÇÕES - ADEGA PORTUGALIA
// =========================================
const STORE_NAME = "Adega Portugalia";
const WHATSAPP_NUMBER = "5511977477557";
const TOUR_STORAGE_KEY = "adega_portugalia_tour_v1";

// =========================================
// ITENS ESGOTADOS (só colocar o nome ou id aqui)
// =========================================
const ESGOTADOS = [
  "gg4",
  "dg2",
  "cg4",
  "gg4",
  "dg2",
  "cg4",
  // Essências Ziggy esgotadas
  "es17", // Red Lemonade
  "es18", // Frutas Amarelas
  "es19", // Caju Tropical
  "es20", // Abacaxi Tropical
  "es21", // Açaí
  "es22", // Coco
  "es23", // Frutas Vermelhas
  "es24", // Happy Berry
  "es25", // Laranja
  "es26", // Limão
  "es27", // Maçã Verde
  "es28", // Manga
  "es29", // Maracujá
  "es30", // Melão
  "es31", // Morango
  "es32", // Pêssego
  "es33", // Tangerina
  "es34" // Tutti-Frutti
  //  // também funciona usando o id
];

// =========================================
// DEFINIÇÃO DAS ABAS (NAVEGAÇÃO)
// =========================================
const TABS = [
  "Todos",
  "Destilados",
  "Doses",
  "Cervejas",
  "Vinhos & Espumantes",
  "Não Alcoólicos",
  "Energéticos",
  "Narguilé",
  "Tabacaria",
  "Outros"
];

// =========================================
// CATÁLOGO COMPLETO ORGANIZADO POR SEÇÕES
// =========================================
const CATALOG = [
  // ---------- DESTILADOS ----------
  {
    tab: "Destilados",
    section: "Whisky",
    items: [
      { id: "gw1", name: "White Horse 1Lt", detail: "Garrafa", price: 110.0 },
      { id: "cw1", name: "White Horse + Vibe 2L", detail: "Acompanha 4 gelos de coco, 4 copos e 1 energético 2 litros", price: 140.0 },
      { id: "cw2", name: "White Horse + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 180.0 },

      { id: "gw2", name: "Red Label 1L", detail: "Garrafa", price: 140.0 },
      { id: "cw3", name: "Red Label + Vibe 2L", detail: "Acompanha 4 gelos de coco, 4 copos e 1 energético 2 litros", price: 179.9 },
      { id: "cw4", name: "Red Label + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 220.0 },

      { id: "gw3", name: "Black Label 1L", detail: "Garrafa", price: 169.9 },
      { id: "cw5", name: "Black Label + Vibe 2L", detail: "Acompanha 4 gelos de coco, 4 copos e 1 energético 2 litros", price: 199.9 },
      { id: "cw6", name: "Black Label + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 279.9 },

      { id: "gw4", name: "Gold Label", detail: "Garrafa", price: 330.0 },
      { id: "cw7", name: "Gold Label + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 425.0 },

      { id: "gw5", name: "Buchanan's 1L", detail: "Garrafa", price: 269.9 },
      { id: "cw8", name: "Buchanan's + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 325.0 },

      { id: "gw6", name: "Jack Daniel's 1L", detail: "Garrafa", price: 189.9 },
      { id: "cw9", name: "Jack Daniel's Tradicional + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 279.9 },

      { id: "gw7", name: "Jack Daniel's Honey", detail: "Garrafa", price: 189.9 },
      { id: "cw10", name: "Jack Daniel's Honey + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 279.9 },

      { id: "gw8", name: "Jack Daniel's Apple", detail: "Garrafa", price: 189.9 },
      { id: "cw11", name: "Jack Daniel's Apple + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 279.9 },

      { id: "gw9", name: "Jack Daniel's Blackberry", detail: "Garrafa", price: 199.9 },
      { id: "cw12", name: "Jack Daniel's Blackberry + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 279.9 }
    ]
  },
  {
    tab: "Destilados",
    section: "Gin",
    items: [
      { id: "gg1", name: "Eternity 900ml", detail: "Garrafa", price: 39.9 },
      { id: "cg1", name: "Eternity + Vibe ou Bally", detail: "Informe o energético nas observações", price: 80.0 },

      { id: "gg2", name: "Rocks 1L", detail: "Garrafa", price: 44.9 },
      { id: "cg2", name: "Rocks + Vibe ou Bally", detail: "Informe o energético nas observações", price: 90.0 },

      { id: "gg3", name: "Tanqueray 750ml", detail: "Garrafa", price: 199.9 },
      { id: "cg3", name: "Tanqueray + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 250.0 },

      { id: "gg4", name: "Tanqueray Bossa Nova 750ml", detail: "Garrafa", price: 225.0 },
      { id: "cg4", name: "Tanqueray Bossa Nova + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 289.9 },

      { id: "gg5", name: "Tanqueray Royale 750ml", detail: "Garrafa", price: 225.0 },
      { id: "cg5", name: "Tanqueray Royale + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 289.9 },

      { id: "gg6", name: "Beefeater 750ml", detail: "Garrafa", price: 139.9 },
      { id: "cg6", name: "Beefeater + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 190.0 }
    ]
  },
  {
    tab: "Destilados",
    section: "Vodka",
    items: [
      { id: "gv1", name: "Smirnoff 1L", detail: "Garrafa", price: 49.9 },
      { id: "cv1", name: "Smirnoff + Vibe 2L", detail: "Acompanha 4 gelos de coco, 4 copos e 1 energético 2 litros", price: 95.0 },
      { id: "cv2", name: "Smirnoff + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 139.9 },

      { id: "gv2", name: "Askov 1L", detail: "Garrafa", price: 40.0 },
      { id: "cv3", name: "Askov + Vibe 2L", detail: "Acompanha 4 gelos de coco, 4 copos e 1 energético 2 litros", price: 75.0 },

      { id: "gv3", name: "Cîroc 750ml", detail: "Garrafa", price: 275.0 },
      { id: "cv4", name: "Cîroc + Red Bull", detail: "Acompanha 4 gelos de coco, 4 copos e 4 Red Bull", price: 330.0 }
    ]
  },

  // ---------- DOSES ----------
  {
    tab: "Doses",
    section: "Doses de Whisky",
    items: [
      { id: "dw1", name: "Cavalo Branco", price: 35.0 },
      { id: "dw2", name: "Red Label", price: 40.0 },
      { id: "dw3", name: "Black Label", price: 60.0 },
      { id: "dw4", name: "Gold Label", price: 80.0 },
      { id: "dw5", name: "Jack Daniel's", price: 45.0 },
      { id: "dw6", name: "Jack Daniel's Maçã ou Mel", detail: "Informe o sabor nas observações", price: 50.0 },
      { id: "dw7", name: "Buchanan's", price: 60.0 },
      { id: "dw8", name: "Old Parr", price: 60.0 },
      { id: "dw9", name: "Chivas", price: 60.0 }
    ]
  },
  {
    tab: "Doses",
    section: "Doses de Vodka",
    items: [
      { id: "dv1", name: "Smirnoff", price: 35.0 },
      { id: "dv2", name: "Absolut", price: 50.0 },
      { id: "dv3", name: "Cîroc", price: 75.0 }
    ]
  },
  {
    tab: "Doses",
    section: "Doses de Gin",
    items: [
      { id: "dg1", name: "Tanqueray", price: 45.0 },
      { id: "dg2", name: "Tanqueray Bossa Nova", price: 50.0 },
      { id: "dg3", name: "Tanqueray Royale", price: 50.0 },
      { id: "dg4", name: "Beefeater", price: 45.0 },
      { id: "dg5", name: "Rocks ou Eternity", detail: "Informe a marca nas observações", price: 35.0 }
    ]
  },

  // ---------- CERVEJAS ----------
  {
    tab: "Cervejas",
    section: "Fardos de Cerveja",
    items: [
      { id: "cf1", name: "Skol 350ml", detail: "Fardo com 12 latas", price: 59.9 },
      { id: "cf2", name: "Skol 269ml", detail: "Fardo com 15 latas", price: 59.9 },
      { id: "cf3", name: "Amstel 269ml", detail: "Fardo com 12 latas", price: 55.0 },
      { id: "cf4", name: "Heineken 350ml", detail: "Fardo com 12 latas", price: 89.9 },
      { id: "cf5", name: "Heineken 269ml", detail: "Fardo com 8 latas", price: 50.0 },
      { id: "cf6", name: "Original 269ml", detail: "Fardo com 8 latas", price: 45.0 },
      { id: "cf7", name: "Budweiser 269ml", detail: "Fardo com 8 latas", price: 45.0 },
      { id: "cf8", name: "Spaten 269ml", detail: "Fardo com 8 latas", price: 45.0 },
      { id: "cf9", name: "Brahma Duplo Malte 350ml", detail: "Fardo com 12 latas", price: 69.9 },
      { id: "cf10", name: "Stella Gold 350ml", detail: "Fardo com 12 latas", price: 89.9 },
      { id: "cf11", name: "Stella Gold 269ml", detail: "Fardo com 8 latas", price: 59.9 }
    ]
  },
  {
    tab: "Cervejas",
    section: "Cervejas Lata (Unidade)",
    items: [
      { id: "cla1", name: "Skol 269ml", price: 5.0 },
      { id: "cla2", name: "Skol 350ml", price: 6.0 },
      { id: "cla3", name: "Heineken 350ml", price: 8.9 },
      { id: "cla4", name: "Heineken 269ml", price: 7.9 },
      { id: "cla5", name: "Amstel 269ml", price: 5.9 },
      { id: "cla6", name: "Budweiser 269ml", price: 5.9 },
      { id: "cla7", name: "Stella 269ml", price: 5.9 },
      { id: "cla8", name: "Original 269ml", price: 5.9 },
      { id: "cla9", name: "Stella Gold 269ml", price: 7.9 },
      { id: "cla10", name: "Stella Gold 350ml", price: 9.9 },
      { id: "cla11", name: "Brahma Duplo Malte 350ml", price: 6.9 },
      { id: "cla12", name: "Spaten 269ml", price: 6.9 },
      { id: "cla13", name: "Spaten 350ml", price: 7.9 }
    ]
  },
  {
    tab: "Cervejas",
    section: "Long Neck",
    items: [
      { id: "cl1", name: "Heineken Ultimate", price: 13.9 },
      { id: "cl2", name: "Corona Zero", price: 13.9 },
      { id: "cl3", name: "Heineken Zero", price: 12.9 },
      { id: "cl4", name: "Stella Gold", price: 12.9 },
      { id: "cl5", name: "Heineken", price: 12.9 },
      { id: "cl6", name: "Budweiser", price: 12.9 },
      { id: "cl7", name: "Corona", price: 13.9 },
      { id: "cl8", name: "Beck's", price: 12.9 },
      { id: "cl9", name: "Skol Beats", price: 14.9 },
      { id: "cl10", name: "Smirnoff Ice", price: 14.9 }
    ]
  },
  {
    tab: "Cervejas",
    section: "Garrafas 600 ml",
    items: [
      { id: "cs1", name: "Original 600 ml", price: 19.9 },
      { id: "cs2", name: "Heineken 600 ml", price: 22.0 },
      { id: "cs3", name: "Stella Gold 600 ml", price: 22.9 },
      { id: "cs4", name: "Spaten 600 ml", price: 18.0 },
      { id: "cs5", name: "Corona 600 ml", price: 22.9 }
    ]
  },

  // ---------- VINHOS & ESPUMANTES ----------
  {
    tab: "Vinhos & Espumantes",
    section: "Vinhos e Espumantes",
    items: [
      { id: "ve1", name: "Concha y Toro", price: 39.9 },
      { id: "ve2", name: "Casillero del Diablo", price: 89.9 },
      { id: "ve3", name: "Chandon", price: 139.9 },
      { id: "ve4", name: "Salton", price: 49.9 },
      { id: "ve5", name: "Chilano", price: 29.9 },
      { id: "ve6", name: "Casal Garcia", price: 89.9 },
      { id: "ve7", name: "Ballon", price: 34.9 }
    ]
  },

  // ---------- NÃO ALCOÓLICOS ----------
  {
    tab: "Não Alcoólicos",
    section: "Não Alcoólicos",
    items: [
      { id: "nl1", name: "Coca-Cola Lata", price: 7.9 },
      { id: "nl2", name: "Guaraná Lata", price: 7.9 },
      { id: "nl3", name: "Coca-Cola 600ml", price: 9.9 },
      { id: "nl4", name: "Coca-Cola 600ml Zero", price: 9.9 },
      { id: "nl5", name: "Coca-Cola 2 Litros", price: 18.9 },
      { id: "nl6", name: "Coca-Cola 2 Litros Zero", price: 18.9 },
      { id: "nl7", name: "Guaraná 2 Litros", price: 18.9 },
      { id: "nl8", name: "H2O 600ml", price: 9.9 },
      { id: "nl9", name: "Gatorade", price: 9.9 },
      { id: "nl10", name: "Schweppes 1,5 Litros", price: 17.9 },
      { id: "nl11", name: "Água 1,5 Litros", price: 9.9 },
      { id: "nl12", name: "Água 500ml", price: 5.0 }
    ]
  },

  // ---------- ENERGÉTICOS ----------
  {
    tab: "Energéticos",
    section: "Energéticos",
    items: [
      { id: "en1", name: "Red Bull Tradicional 250ml", price: 14.9 },
      { id: "en2", name: "Red Bull Tropical 250ml", price: 14.9 },
      { id: "en3", name: "Monster Tradicional 473ml", price: 14.9 },
      { id: "en4", name: "Monster Mango Loko", price: 14.9 },
      { id: "en5", name: "Vibe 2 Litros", price: 16.9 },
      { id: "en6", name: "Bally Morango 2 Litros", price: 16.9 },
      { id: "en7", name: "Bally Maçã Verde 2 Litros", price: 16.9 },
      { id: "en8", name: "Bally Tropical 2 Litros", price: 16.9 },
      { id: "en9", name: "Bally Morango com Pêssego 2 Litros", price: 16.9 }
    ]
  },

  // ---------- NARGUILÉ ----------
  {
    tab: "Narguilé",
    section: "Essências Ziggy",
    items: [
      // Disponíveis (da sua lista)
      { id: "es1", name: "Ziggy Uva", price: 18.9 },
      { id: "es2", name: "Ziggy Chiclete", price: 18.9 },
      { id: "es3", name: "Ziggy 7 Belo", price: 18.9 },
      { id: "es4", name: "Ziggy Brasil", price: 18.9 },
      { id: "es5", name: "Ziggy Yogurt", price: 18.9 },
      { id: "es6", name: "Ziggy Cereja", price: 18.9 },
      { id: "es7", name: "Ziggy Fresh66", price: 18.9 },
      { id: "es8", name: "Ziggy Sorvete de Limão", price: 18.9 },
      { id: "es9", name: "Ziggy Banana", price: 18.9 },
      { id: "es10", name: "Ziggy Frutas Roxas", price: 18.9 },
      { id: "es11", name: "Ziggy Menta", price: 18.9 },
      { id: "es12", name: "Ziggy Fresh Lemon", price: 18.9 },
      { id: "es13", name: "Ziggy Morango e Laranja", price: 18.9 },
      { id: "es14", name: "Ziggy Melancia", price: 18.9 },
      { id: "es15", name: "Ziggy Tropical", price: 18.9 },
      { id: "es16", name: "Ziggy Duas Goiabas", price: 18.9 },

      // Esgotadas (estavam no catálogo antigo)
      { id: "es17", name: "Ziggy Red Lemonade", price: 18.9 },
      { id: "es18", name: "Ziggy Frutas Amarelas", price: 18.9 },
      { id: "es19", name: "Ziggy Caju Tropical", price: 18.9 },

      // Demais sabores da linha (esgotados)
      { id: "es20", name: "Ziggy Abacaxi Tropical", price: 18.9 },
      { id: "es21", name: "Ziggy Açaí", price: 18.9 },
      { id: "es22", name: "Ziggy Coco", price: 18.9 },
      { id: "es23", name: "Ziggy Frutas Vermelhas", price: 18.9 },
      { id: "es24", name: "Ziggy Happy Berry", price: 18.9 },
      { id: "es25", name: "Ziggy Laranja", price: 18.9 },
      { id: "es26", name: "Ziggy Limão", price: 18.9 },
      { id: "es27", name: "Ziggy Maçã Verde", price: 18.9 },
      { id: "es28", name: "Ziggy Manga", price: 18.9 },
      { id: "es29", name: "Ziggy Maracujá", price: 18.9 },
      { id: "es30", name: "Ziggy Melão", price: 18.9 },
      { id: "es31", name: "Ziggy Morango", price: 18.9 },
      { id: "es32", name: "Ziggy Pêssego", price: 18.9 },
      { id: "es33", name: "Ziggy Tangerina", price: 18.9 },
      { id: "es34", name: "Ziggy Tutti-Frutti", price: 18.9 }
    ]
  },

  {
    tab: "Narguilé",
    section: "Carvão e Alumínio (Soltos)",
    items: [
      { id: "na1", name: "Carvão (Unidade solta)", price: 2.0 },
      { id: "na2", name: "Alumínio (Folha solta)", price: 2.0 }
    ]
  },

  // ---------- TABACARIA ----------
  {
    tab: "Tabacaria",
    section: "Cigarros",
    items: [
      { id: "ci1", name: "Marlboro Light", price: 25.0 },
      { id: "ci2", name: "Marlboro Blue Ice", price: 25.0 },
      { id: "ci3", name: "Rothmans Blue Global", price: 18.0 },
      { id: "ci4", name: "Gudang Menta", price: 45.0 },
      { id: "ci5", name: "Gudang Tradicional", price: 45.0 }
    ]
  },
  {
    tab: "Tabacaria",
    section: "Palheiros",
    items: [
      { id: "pa1", name: "Santropez Menta", price: 39.9 },
      { id: "pa2", name: "Santropez Tradicional", price: 39.9 },
      { id: "pa3", name: "Paulistinha Menta ou Tradicional", detail: "Informe o sabor nas observações", price: 45.0 }
    ]
  },
  {
    tab: "Tabacaria",
    section: "Tabacos",
    items: [
      { id: "tb1", name: "Acrema 20g", price: 26.9 },
      { id: "tb2", name: "Sasso 25g", price: 26.9 },
      { id: "tb3", name: "Tab 25g", price: 26.9 },
      { id: "tb4", name: "Amsterdam 25g", price: 28.9 },
      { id: "tb5", name: "Amsterdam 15g", price: 18.9 },
      { id: "tb6", name: "Rainbow 25g", price: 28.9 },
      { id: "tb7", name: "Hi Tobacco 35g", price: 38.9 },
      { id: "tb8", name: "Santorini 25g", price: 34.9 }
    ]
  },
  {
    tab: "Tabacaria",
    section: "Piteiras e Filtros",
    items: [
      { id: "pf1", name: "Piteiras Yellow Finger", price: 15.0 },
      { id: "pf2", name: "Filtros", price: 15.0 }
    ]
  },
  {
    tab: "Tabacaria",
    section: "Sedas",
    items: [
      { id: "sd1", name: "Papelito", price: 6.0 },
      { id: "sd2", name: "Bem Bolado", price: 6.0 },
      { id: "sd3", name: "Smoking", price: 10.0 },
      { id: "sd4", name: "King Pequena", price: 5.0 }
    ]
  },

  // ---------- OUTROS ----------
  {
    tab: "Outros",
    section: "Outros Produtos",
    items: [
      { id: "ot1", name: "Xeque Mate 350ml", price: 20.0 },
      { id: "ot2", name: "Mascate 350ml", price: 22.9 },
      { id: "ot3", name: "Campari 998ml", price: 119.9 },
      { id: "ot4", name: "Carvão para Churrasco 2kg", price: 23.0 },
      { id: "ot5", name: "Saco de Gelo 5Kg", price: 19.9 },
      { id: "ot6", name: "Gelo de coco", price: 5.0 },
      { id: "ot7", name: "Gelo de melancia", price: 5.0 },
      { id: "ot8", name: "Gelo de Maracujá", price: 5.0 },
      { id: "ot9", name: "Gelo de Morango", price: 5.0 }
    ]
  }
];

// =========================================
// PASSOS DO TUTORIAL (TOUR GUIADO)
// =========================================
const TOUR_STEPS = [
  {
    selector: "#searchInput",
    title: "Pesquise seus itens",
    text: "Digite o nome da bebida, marca, cigarro ou essência aqui para achar rapidinho o que procura."
  },
  {
    selector: "#categoryTabs",
    title: "Grupos de bebidas",
    text: "Arraste e toque nas abas para filtrar por Destilados, Doses, Cervejas, Vinhos, Não Alcoólicos e muito mais."
  },
  {
    selector: ".add-btn",
    title: "Adicione ao pedido",
    text: "Toque em “+ Adicionar” para colocar no carrinho. Depois é só abrir “Ver pedido” e enviar no WhatsApp."
  }
];

// =========================================
// ESTADO DA APLICAÇÃO
// =========================================
let activeTab = "Todos";
let searchTerm = "";
let tourIndex = 0;
let isTourActive = false;
const cart = new Map(); // id -> { item, section, qty }

// =========================================
// ELEMENTOS DO DOM
// =========================================
const categoryTabsEl = document.getElementById("categoryTabs");
const menuContainerEl = document.getElementById("menuContainer");
const emptyStateEl = document.getElementById("emptyState");
const searchInputEl = document.getElementById("searchInput");

const cartFloatBtn = document.getElementById("cartFloatBtn");
const cartCountEl = document.getElementById("cartCount");
const cartFloatTotalEl = document.getElementById("cartFloatTotal");

const cartModal = document.getElementById("cartModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const closeModalBackdrop = document.getElementById("closeModalBackdrop");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const deliveryTypeEl = document.getElementById("deliveryType");
const addressGroupEl = document.getElementById("addressGroup");
const paymentMethodEl = document.getElementById("paymentMethod");
const changeGroupEl = document.getElementById("changeGroup");
const changeForEl = document.getElementById("changeFor");
const sendWhatsAppBtn = document.getElementById("sendWhatsAppBtn");

// Elementos do tutorial
const tourLayerEl = document.getElementById("tourLayer");
const tourSpotlightEl = document.getElementById("tourSpotlight");
const tourTooltipEl = document.getElementById("tourTooltip");
const tourArrowEl = document.getElementById("tourArrow");
const tourStepBadgeEl = document.getElementById("tourStepBadge");
const tourTitleEl = document.getElementById("tourTitle");
const tourTextEl = document.getElementById("tourText");
const tourPrevBtn = document.getElementById("tourPrevBtn");
const tourNextBtn = document.getElementById("tourNextBtn");
const tourSkipBtn = document.getElementById("tourSkipBtn");
const restartTourBtn = document.getElementById("restartTourBtn");

// =========================================
// UTILITÁRIOS
// =========================================
function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function findItemById(id) {
  for (const group of CATALOG) {
    const found = group.items.find((item) => item.id === id);
    if (found) return { item: found, section: group.section };
  }
  return null;
}

function isItemSoldOut(item) {
  return ESGOTADOS.some(
    (entry) =>
      entry.trim().toLowerCase() === item.name.toLowerCase() ||
      entry.trim().toLowerCase() === item.id.toLowerCase()
  );
}

// =========================================
// RENDERIZAÇÃO
// =========================================
function renderTabs() {
  categoryTabsEl.innerHTML = "";

  TABS.forEach((tab) => {
    const btn = document.createElement("button");
    btn.className = `tab-btn ${tab === activeTab ? "active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", tab === activeTab ? "true" : "false");
    btn.textContent = tab;

    btn.addEventListener("click", () => {
      activeTab = tab;
      renderTabs();
      renderMenu();
      window.scrollTo({ top: document.querySelector(".sticky-nav").offsetTop, behavior: "smooth" });
    });

    categoryTabsEl.appendChild(btn);
  });
}

function renderMenu() {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  menuContainerEl.innerHTML = "";

  let totalVisibleItems = 0;

  CATALOG.forEach((group) => {
    if (activeTab !== "Todos" && group.tab !== activeTab) return;

    const filteredItems = group.items.filter((item) => {
      if (!normalizedSearch) return true;
      return (
        item.name.toLowerCase().includes(normalizedSearch) ||
        (item.detail && item.detail.toLowerCase().includes(normalizedSearch)) ||
        group.section.toLowerCase().includes(normalizedSearch) ||
        group.tab.toLowerCase().includes(normalizedSearch)
      );
    });

    if (filteredItems.length === 0) return;

    totalVisibleItems += filteredItems.length;

    const sectionEl = document.createElement("section");
    sectionEl.className = "menu-section";
    sectionEl.innerHTML = `
      <div class="section-header">
        <h2>${group.section}</h2>
        <span class="section-count">${filteredItems.length} ${filteredItems.length === 1 ? "item" : "itens"}</span>
      </div>
      <div class="menu-grid"></div>
    `;

    const gridEl = sectionEl.querySelector(".menu-grid");

    filteredItems.forEach((item) => {
      const currentQty = cart.get(item.id)?.qty || 0;
      const isSoldOut = isItemSoldOut(item);

      const card = document.createElement("article");
      card.className = `card ${isSoldOut ? "esgotado" : ""}`;
      card.innerHTML = `
        <div class="card-info">
          <div class="card-name">${item.name}</div>
          ${item.detail ? `<div class="card-detail">${item.detail}</div>` : ""}
          <div class="card-price">${formatCurrency(item.price)}</div>
        </div>
        <div class="card-action">
          ${
            isSoldOut
              ? `<button type="button" class="add-btn" disabled>Indisponível</button>`
              : currentQty > 0
                ? `
                  <div class="inline-qty">
                    <button type="button" data-action="dec" aria-label="Remover uma unidade">-</button>
                    <span>${currentQty}</span>
                    <button type="button" data-action="inc" aria-label="Adicionar uma unidade">+</button>
                  </div>
                `
                : `<button type="button" class="add-btn" data-action="add">+ Adicionar</button>`
          }
        </div>
      `;

      const addBtn = card.querySelector('[data-action="add"]');
      const decBtn = card.querySelector('[data-action="dec"]');
      const incBtn = card.querySelector('[data-action="inc"]');

      if (!isSoldOut && addBtn) addBtn.addEventListener("click", () => addToCart(item.id));
      if (!isSoldOut && decBtn) decBtn.addEventListener("click", () => changeQty(item.id, -1));
      if (!isSoldOut && incBtn) incBtn.addEventListener("click", () => changeQty(item.id, 1));

      gridEl.appendChild(card);
    });

    menuContainerEl.appendChild(sectionEl);
  });

  emptyStateEl.classList.toggle("hidden", totalVisibleItems > 0);
}

function renderCartSummary() {
  let totalQty = 0;
  let totalPrice = 0;

  cart.forEach(({ item, qty }) => {
    totalQty += qty;
    totalPrice += item.price * qty;
  });

  cartCountEl.textContent = totalQty;
  cartFloatTotalEl.textContent = formatCurrency(totalPrice);
  cartTotalEl.textContent = formatCurrency(totalPrice);

  cartFloatBtn.classList.toggle("hidden", totalQty === 0);
  renderCartItems();
}

function renderCartItems() {
  cartItemsEl.innerHTML = "";

  if (cart.size === 0) {
    cartItemsEl.innerHTML = '<p style="color:#5c6660;font-size:0.9rem;">Seu carrinho está vazio.</p>';
    return;
  }

  cart.forEach(({ item, section, qty }) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${section} • ${formatCurrency(item.price * qty)}</span>
      </div>
      <div class="qty-controls">
        <button type="button" class="qty-btn" data-action="dec" aria-label="Remover uma unidade">-</button>
        <span>${qty}</span>
        <button type="button" class="qty-btn" data-action="inc" aria-label="Adicionar uma unidade">+</button>
      </div>
    `;

    row.querySelector('[data-action="dec"]').addEventListener("click", () => changeQty(item.id, -1));
    row.querySelector('[data-action="inc"]').addEventListener("click", () => changeQty(item.id, 1));
    cartItemsEl.appendChild(row);
  });
}

// =========================================
// AÇÕES DO CARRINHO
// =========================================
function addToCart(itemId) {
  const result = findItemById(itemId);
  if (!result || isItemSoldOut(result.item)) return;

  if (cart.has(itemId)) {
    cart.get(itemId).qty += 1;
  } else {
    cart.set(itemId, { item: result.item, section: result.section, qty: 1 });
  }

  renderCartSummary();
  renderMenu();
}

function changeQty(itemId, delta) {
  if (!cart.has(itemId)) return;

  const entry = cart.get(itemId);
  entry.qty += delta;

  if (entry.qty <= 0) {
    cart.delete(itemId);
  }

  renderCartSummary();
  renderMenu();
}

function sendOrderToWhatsApp() {
  if (cart.size === 0) {
    alert("Adicione pelo menos um item ao pedido.");
    return;
  }

  const name = document.getElementById("customerName").value.trim() || "Não informado";
  const deliveryType = deliveryTypeEl.value;
  const address = document.getElementById("customerAddress").value.trim();
  const paymentMethod = paymentMethodEl.value;
  const changeFor = changeForEl.value.trim();
  const notes = document.getElementById("orderNotes").value.trim();

  let message = `🎄 *Pedido - ${STORE_NAME}*\n`;
  message += `*Cliente:* ${name}\n`;
  message += `*Recebimento:* ${deliveryType}\n`;
  if (deliveryType === "Entrega" && address) {
    message += `*Endereço:* ${address}\n`;
  }

  message += `*Pagamento:* ${paymentMethod}\n`;
  if (paymentMethod === "Dinheiro") {
    message += `*Troco:* ${changeFor || "Não precisa / a confirmar"}\n`;
  }

  message += `\n*Itens do pedido:*\n`;

  let total = 0;
  cart.forEach(({ item, qty }) => {
    const subtotal = item.price * qty;
    total += subtotal;
    message += `• ${qty}x ${item.name} — ${formatCurrency(subtotal)}\n`;
  });

  if (notes) {
    message += `\n*Observações:* ${notes}\n`;
  }

  message += `\n*Total estimado:* ${formatCurrency(total)}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// =========================================
// LÓGICA DO TUTORIAL (TOUR GUIADO)
// =========================================
function positionTourStep() {
  if (!isTourActive) return;

  const step = TOUR_STEPS[tourIndex];
  const target = document.querySelector(step.selector);

  if (!target) {
    endTour();
    return;
  }

  const rect = target.getBoundingClientRect();
  const pad = 6;

  // Destaca o elemento alvo
  tourSpotlightEl.style.top = `${Math.max(4, rect.top - pad)}px`;
  tourSpotlightEl.style.left = `${Math.max(4, rect.left - pad)}px`;
  tourSpotlightEl.style.width = `${Math.min(window.innerWidth - 8, rect.width + pad * 2)}px`;
  tourSpotlightEl.style.height = `${rect.height + pad * 2}px`;

  // Atualiza textos e botões
  tourStepBadgeEl.textContent = `${tourIndex + 1} / ${TOUR_STEPS.length}`;
  tourTitleEl.textContent = step.title;
  tourTextEl.textContent = step.text;
  tourPrevBtn.style.visibility = tourIndex === 0 ? "hidden" : "visible";
  tourNextBtn.textContent = tourIndex === TOUR_STEPS.length - 1 ? "Concluir" : "Próximo";

  // Calcula posição do balão (abaixo ou acima do alvo)
  const tooltipRect = tourTooltipEl.getBoundingClientRect();
  const gap = 16;
  const spaceBelow = window.innerHeight - rect.bottom;
  const showBelow = spaceBelow >= tooltipRect.height + gap + 12 || rect.top < tooltipRect.height + gap;

  let top = showBelow ? rect.bottom + gap : rect.top - tooltipRect.height - gap;
  top = Math.max(12, Math.min(top, window.innerHeight - tooltipRect.height - 12));

  let left = rect.left + rect.width / 2 - tooltipRect.width / 2;
  left = Math.max(12, Math.min(left, window.innerWidth - tooltipRect.width - 12));

  tourTooltipEl.style.top = `${top}px`;
  tourTooltipEl.style.left = `${left}px`;

  // Posiciona a setinha apontando para o centro do elemento
  const arrowLeft = Math.max(18, Math.min(rect.left + rect.width / 2 - left - 7, tooltipRect.width - 32));
  tourArrowEl.className = `tour-arrow ${showBelow ? "top" : "bottom"}`;
  tourArrowEl.style.left = `${arrowLeft}px`;
}

function showTourStep(index) {
  tourIndex = index;
  const step = TOUR_STEPS[tourIndex];
  const target = document.querySelector(step.selector);

  if (!target) {
    endTour();
    return;
  }

  target.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(positionTourStep, 280);
}

function startTour() {
  activeTab = "Todos";
  searchTerm = "";
  searchInputEl.value = "";
  renderTabs();
  renderMenu();

  isTourActive = true;
  tourLayerEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  showTourStep(0);
}

function endTour() {
  isTourActive = false;
  tourLayerEl.classList.add("hidden");
  document.body.style.overflow = "";
  try {
    localStorage.setItem(TOUR_STORAGE_KEY, "done");
  } catch (e) {
    // Ignora se o navegador bloquear localStorage
  }
}

// =========================================
// EVENTOS
// =========================================
searchInputEl.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderMenu();
});

cartFloatBtn.addEventListener("click", () => {
  cartModal.classList.remove("hidden");
});

function closeModal() {
  cartModal.classList.add("hidden");
}

closeModalBtn.addEventListener("click", closeModal);
closeModalBackdrop.addEventListener("click", closeModal);

deliveryTypeEl.addEventListener("change", () => {
  addressGroupEl.classList.toggle("hidden", deliveryTypeEl.value !== "Entrega");
});

paymentMethodEl.addEventListener("change", () => {
  const isCash = paymentMethodEl.value === "Dinheiro";
  changeGroupEl.classList.toggle("hidden", !isCash);
  if (!isCash) {
    changeForEl.value = "";
  }
});

sendWhatsAppBtn.addEventListener("click", sendOrderToWhatsApp);

// Eventos do tutorial
tourPrevBtn.addEventListener("click", () => {
  if (tourIndex > 0) showTourStep(tourIndex - 1);
});

tourNextBtn.addEventListener("click", () => {
  if (tourIndex < TOUR_STEPS.length - 1) {
    showTourStep(tourIndex + 1);
  } else {
    endTour();
  }
});

tourSkipBtn.addEventListener("click", endTour);
restartTourBtn.addEventListener("click", startTour);
window.addEventListener("resize", positionTourStep);

// Inicialização
renderTabs();
renderMenu();
renderCartSummary();

// Abre o tutorial automaticamente apenas na primeira visita
try {
  if (!localStorage.getItem(TOUR_STORAGE_KEY)) {
    setTimeout(startTour, 600);
  }
} catch (e) {
  // Ignora se o navegador bloquear localStorage
}