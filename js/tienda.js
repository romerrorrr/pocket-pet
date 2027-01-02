import { Mascotas, MASCOTAS, PRECIO_PIEL } from "./mascotas.js";

import { NC_ITEMS, NC_ESTILOS } from "./nuestroCatalogo.js";

import { CATALOGO_SEMANAL } from "./semanal.js";
import { CUARTOS_DECO, compartenEspacio, hayRecuerdos, sinChoques } from "./decoEspacios.js";

export const SEMANA_MS = 7 * 864e5;

export const CATALOGO = [ {
    id: "osmanto",
    tipo: "comida",
    nombre: "Osmanthus cake",
    precio: 15,
    semana: 0,
    arte: "tienda/comida_osmanto.png",
    accion: "feed",
    efecto: {
        felicidad: 15
    },
    texto: "Sweet osmanthus jelly. Hangzhou's flower!"
}, {
    id: "longjing",
    tipo: "comida",
    nombre: "Longjing tea",
    precio: 12,
    semana: 0,
    arte: "tienda/comida_longjing.png",
    accion: "water",
    efecto: {
        energia: 10,
        felicidad: 5
    },
    texto: "Dragon Well green tea. A little boost."
}, {
    id: "loto",
    tipo: "sticker",
    nombre: "Lotus stickers",
    precio: 30,
    semana: 0,
    arte: "tienda/sticker_loto.png",
    stickers: [ "loto", "hoja_loto" ],
    texto: "Lotus flowers from West Lake, for your photos."
}, {
    id: "mono",
    tipo: "accesorio",
    nombre: "Red bow",
    precio: 80,
    semana: 0,
    arte: "tienda/acc_mono.png",
    texto: "A red bow to wear."
}, {
    id: "sueter",
    tipo: "accesorio",
    nombre: "Cozy sweater",
    precio: 160,
    semana: 0,
    arte: "tienda/acc_sueter.png",
    texto: "Warm, striped and very huggable."
}, {
    id: "camiseta",
    tipo: "accesorio",
    nombre: "Yellow jersey",
    precio: 150,
    semana: 0,
    arte: "tienda/acc_camiseta.png",
    texto: "For game days. Number 10, of course!"
}, {
    id: "overol",
    tipo: "accesorio",
    nombre: "Denim overalls",
    precio: 170,
    semana: 0,
    arte: "tienda/acc_overol.png",
    texto: "With a pocket for secret snacks."
}, {
    id: "chaleco",
    tipo: "accesorio",
    nombre: "Bartender vest",
    precio: 180,
    semana: 0,
    arte: "tienda/acc_chaleco.png",
    texto: "Shirt, vest and a little red bow. Perfect for the Cocktail Bar."
}, {
    id: "hanfu",
    tipo: "accesorio",
    nombre: "Hanfu",
    precio: 220,
    semana: 0,
    arte: "tienda/acc_hanfu.png",
    texto: "汉服 · Crossed collar and a flowing skirt, for a walk by West Lake."
}, {
    id: "tangzhuang",
    tipo: "accesorio",
    nombre: "Tang jacket",
    precio: 200,
    semana: 0,
    arte: "tienda/acc_tangzhuang.png",
    texto: "唐装 · Red silk with golden knots, for the new year."
}, {
    id: "impermeable",
    tipo: "accesorio",
    nombre: "Yellow raincoat",
    precio: 160,
    semana: 0,
    arte: "tienda/acc_impermeable.png",
    texto: "So the Hangzhou rain can pour all it wants."
}, {
    id: "pijama",
    tipo: "accesorio",
    nombre: "Starry pajamas",
    precio: 140,
    semana: 0,
    arte: "tienda/acc_pijama.png",
    texto: "Soft and full of stars. Also good for naps."
}, {
    id: "pollera",
    tipo: "accesorio",
    nombre: "Cumbia skirt",
    precio: 200,
    semana: 0,
    arte: "tienda/acc_pollera.png",
    texto: "A big pollera that asks for a cumbia."
}, {
    id: "farolitos",
    tipo: "decoracion",
    nombre: "Paper lanterns",
    precio: 140,
    semana: 0,
    arte: "tienda/deco_farolitos.png",
    texto: "Red lanterns for the window. They glow at night."
}, {
    id: "pecera",
    tipo: "decoracion",
    nombre: "Goldfish bowl",
    precio: 180,
    semana: 0,
    arte: "tienda/deco_pecera.png",
    texto: "Two little goldfish, like the ones at Flower Harbour."
}, {
    id: "lentes",
    tipo: "accesorio",
    nombre: "Round glasses",
    precio: 90,
    semana: 1,
    arte: "tienda/acc_lentes.png",
    texto: "Round golden glasses. Very smart."
}, {
    id: "bonsai",
    tipo: "decoracion",
    nombre: "Bonsai pine",
    precio: 120,
    semana: 1,
    arte: "tienda/deco_bonsai.png",
    texto: "A tiny pine tree for the top of the TV."
}, {
    id: "corazones",
    tipo: "sticker",
    nombre: "Heart stickers",
    precio: 30,
    semana: 1,
    arte: "tienda/sticker_corazones.png",
    stickers: [ "corazones", "brillos" ],
    texto: "Hearts and sparkles for your photos."
}, {
    id: "sombrero",
    tipo: "accesorio",
    nombre: "Rice hat",
    precio: 110,
    semana: 2,
    arte: "tienda/acc_sombrero.png",
    texto: "A straw rice hat (dǒulì)."
}, {
    id: "poster",
    tipo: "decoracion",
    nombre: "Leifeng poster",
    precio: 150,
    semana: 2,
    arte: "tienda/deco_poster.png",
    texto: "Leifeng Pagoda at sunset, for the wall."
}, {
    id: "luna",
    tipo: "comida",
    nombre: "Mooncake",
    precio: 20,
    semana: 2,
    arte: "tienda/comida_luna.png",
    accion: "feed",
    efecto: {
        hambre: 20,
        felicidad: 10
    },
    texto: "A golden mooncake. Very filling."
}, {
    id: "osmanto_corona",
    tipo: "accesorio",
    acc: "osmanto",
    nombre: "Osmanthus crown",
    precio: 130,
    semana: 3,
    arte: "tienda/acc_osmanto.png",
    texto: "A crown of tiny osmanthus flowers."
}, {
    id: "luces",
    tipo: "decoracion",
    nombre: "Fairy lights",
    precio: 160,
    semana: 3,
    arte: "tienda/deco_luces.png",
    texto: "Little lights over the map. They twinkle at night."
}, {
    id: "peluche",
    tipo: "decoracion",
    nombre: "Plushie",
    precio: 250,
    semana: 3,
    arte: "tienda/deco_peluche_baozi.png",
    texto: "A soft plushie to keep you company."
}, {
    id: "gato",
    tipo: "mascota",
    nombre: "Black cat",
    precio: 300,
    semana: 2,
    arte: "mascotas/gato_sentado.png",
    texto: "A little black cat. Naps a lot."
}, {
    id: "panda",
    tipo: "mascota",
    nombre: "Panda",
    precio: 300,
    fecha: "2026-12-22",
    semana: 99,
    arte: "mascotas/panda_sentado.png",
    texto: "A round little panda from the bamboo hills. Eats, rolls, naps, repeats."
}, {
    id: "dragon",
    tipo: "mascota",
    nombre: "Baby dragon",
    precio: 300,
    fecha: "2026-12-22",
    semana: 99,
    arte: "mascotas/dragon_sentado.png",
    texto: "A tiny dragon with big antlers. Flies after pearls and loves dragon fruit."
}, {
    id: "alien",
    tipo: "mascota",
    nombre: "Little Alien",
    precio: 300,
    fecha: "2026-12-29",
    semana: 99,
    arte: "mascotas/alien_sentado.png",
    texto: "A little visitor from the stars with round antennae."
}, {
    id: "nutria",
    tipo: "mascota",
    nombre: "Otter",
    precio: 300,
    fecha: "2026-12-29",
    semana: 99,
    arte: "mascotas/nutria_sentado.png",
    texto: "A river otter that loves playing with pebbles."
}, {
    id: "conejo",
    tipo: "mascota",
    nombre: "Lop Bunny",
    precio: 300,
    fecha: "2026-12-29",
    semana: 99,
    arte: "mascotas/conejo_sentado.png",
    texto: "A soft lop-eared bunny with tiny happy hops."
}, {
    id: "buho",
    tipo: "mascota",
    nombre: "Little Owl",
    precio: 300,
    fecha: "2026-12-29",
    semana: 99,
    arte: "mascotas/buho_sentado.png",
    texto: "A round little owl with a curious face."
}, {
    id: "tortuguita",
    tipo: "mascota",
    nombre: "Turtle",
    precio: 300,
    fecha: "2026-12-31",
    semana: 99,
    arte: "mascotas/tortuguita_sentado.png",
    texto: "A shy little turtle growing a garden on its back."
}, {
    id: "armadillo",
    tipo: "mascota",
    nombre: "Armadillo",
    precio: 300,
    fecha: "2026-12-29",
    semana: 99,
    arte: "mascotas/armadillo_sentado.png",
    texto: "A tiny armadillo that curls into its shell."
}, {
    id: "nuestro_cuarto",
    tipo: "estudio",
    nombre: "Our Room",
    precio: 2500,
    semana: 0,
    arte: "tienda/cuarto_nuestro.png",
    texto: "An empty room that's all yours. Decorate it with everything you've collected ♥"
}, {
    id: "mueble_sofa",
    tipo: "mueble",
    nombre: "Velvet sofa",
    precio: 500,
    semana: 0,
    arte: "cuarto2/mueble_sofa.png",
    texto: "A soft pink sofa for two. For Our Room ♥"
}, {
    id: "mueble_librero",
    tipo: "mueble",
    nombre: "Bookshelf",
    precio: 450,
    semana: 0,
    arte: "cuarto2/mueble_librero.png",
    texto: "Books, a little plant and room for more. For Our Room."
}, {
    id: "mueble_lampara",
    tipo: "mueble",
    nombre: "Floor lamp",
    precio: 300,
    semana: 0,
    arte: "cuarto2/mueble_lampara.png",
    texto: "A warm lamp for cozy nights. For Our Room."
}, {
    id: "mueble_alfombra",
    tipo: "mueble",
    nombre: "Round rug",
    precio: 250,
    semana: 0,
    arte: "cuarto2/mueble_alfombra.png",
    texto: "A round woven rug. For Our Room."
}, {
    id: "mueble_mesa_te",
    tipo: "mueble",
    nombre: "Tea table",
    precio: 350,
    semana: 0,
    arte: "cuarto2/mueble_mesa_te.png",
    texto: "A low tea table with a celadon teapot, two cups and mooncakes. Longjing time ♥ For Our Room."
}, {
    id: "mueble_farol_pie",
    tipo: "mueble",
    nombre: "Paper lantern",
    precio: 300,
    semana: 0,
    arte: "cuarto2/mueble_farol_pie.png",
    texto: "A red paper lantern on a bamboo pole. It glows at night. For Our Room."
}, {
    id: "mueble_biombo_lago",
    tipo: "mueble",
    nombre: "West Lake screen",
    precio: 550,
    semana: 0,
    arte: "cuarto2/mueble_biombo_lago.png",
    texto: "A folding screen painted with the lake, the hills and Leifeng Pagoda. For Our Room."
}, {
    id: "mueble_hamaca",
    tipo: "mueble",
    nombre: "Hammock",
    precio: 600,
    semana: 0,
    arte: "cuarto2/mueble_hamaca.png",
    texto: "A colorful Colombian hammock. For lazy Sundays together ♥ For Our Room."
}, {
    id: "mueble_mochila",
    tipo: "mueble",
    nombre: "Wayuu mochila",
    precio: 200,
    semana: 0,
    arte: "cuarto2/mueble_mochila.png",
    texto: "A handwoven Wayuu bag from La Guajira, hanging on the wall. For Our Room."
}, {
    id: "mueble_cafeto",
    tipo: "mueble",
    nombre: "Coffee plant",
    precio: 250,
    semana: 0,
    arte: "cuarto2/mueble_cafeto.png",
    texto: "A little coffee plant with red cherries, straight from the Eje Cafetero. For Our Room."
}, {
    id: "mueble_cuadro_leifeng",
    tipo: "mueble",
    nombre: "Leifeng at sunset",
    precio: 300,
    semana: 0,
    arte: "cuarto2/mueble_cuadro_leifeng.png",
    texto: "A painting of Leifeng Pagoda glowing over the lake at sunset. For Our Room."
}, {
    id: "te",
    tipo: "cuarto",
    nombre: "Tea house",
    precio: 600,
    semana: 3,
    arte: "tienda/cuarto_te.png",
    texto: "A Hangzhou tea house with a moon window over the lake."
}, {
    id: "perro",
    tipo: "mascota",
    nombre: "Shiba",
    precio: 300,
    semana: 4,
    arte: "mascotas/perro_sentado.png",
    texto: "A happy shiba. Follows you around the room."
}, {
    id: "bote",
    tipo: "cuarto",
    nombre: "Houseboat",
    precio: 800,
    semana: 4,
    arte: "tienda/cuarto_bote.png",
    texto: "A little houseboat floating on West Lake."
}, {
    id: "serpiente",
    tipo: "mascota",
    nombre: "White snake",
    precio: 300,
    semana: 5,
    arte: "mascotas/serpiente_enroscada.png",
    texto: "A white snake, like the one in the West Lake legend."
}, {
    id: "cabana",
    tipo: "cuarto",
    nombre: "Winter cabin",
    precio: 1e3,
    semana: 5,
    arte: "tienda/cuarto_cabana.png",
    texto: "A log cabin with a crackling fireplace and snow outside."
}, {
    id: "arepa",
    tipo: "comida",
    nombre: "Arepa",
    precio: 15,
    semana: 0,
    arte: "tienda/comida_arepa.png",
    accion: "feed",
    efecto: {
        hambre: 20,
        felicidad: 5
    },
    texto: "A warm arepa with butter and melted cheese."
}, {
    id: "empanada",
    tipo: "comida",
    nombre: "Empanadas",
    precio: 15,
    semana: 1,
    arte: "tienda/comida_empanada.png",
    accion: "feed",
    efecto: {
        hambre: 15,
        felicidad: 10
    },
    texto: "Crispy empanadas with a squeeze of lime."
}, {
    id: "tinto",
    tipo: "comida",
    nombre: "Tinto",
    precio: 10,
    semana: 0,
    arte: "tienda/comida_tinto.png",
    accion: "water",
    efecto: {
        energia: 12
    },
    texto: "A little cup of Colombian coffee. Wakes you right up."
}, {
    id: "vueltiao",
    tipo: "accesorio",
    nombre: "Sombrero vueltiao",
    precio: 120,
    semana: 1,
    arte: "tienda/acc_vueltiao.png",
    texto: "The famous woven hat from the Caribbean coast."
}, {
    id: "banderin",
    tipo: "decoracion",
    nombre: "Colombian bunting",
    precio: 120,
    semana: 0,
    arte: "tienda/deco_banderin.png",
    texto: "Yellow, blue and red flags over the door and the window."
}, {
    id: "chiva",
    tipo: "decoracion",
    nombre: "Toy chiva",
    precio: 150,
    semana: 1,
    arte: "tienda/deco_chiva.png",
    texto: "A tiny chiva bus, painted in every color."
}, {
    id: "finca",
    tipo: "cuarto",
    nombre: "Coffee farm",
    precio: 900,
    semana: 1,
    arte: "tienda/cuarto_finca.png",
    texto: "A coffee farmhouse looking out at the wax palms of the Cocora Valley."
}, {
    id: "bunuelos",
    tipo: "comida",
    nombre: "Buñuelos",
    precio: 18,
    semana: 2,
    arte: "tienda/comida_bunuelos.png",
    accion: "feed",
    efecto: {
        hambre: 15,
        felicidad: 12
    },
    texto: "Golden cheese buñuelos, like at Christmas."
}, {
    id: "silletera",
    tipo: "accesorio",
    nombre: "Flower crown",
    precio: 130,
    semana: 2,
    arte: "tienda/acc_silletera.png",
    texto: "Flowers from the silleteros of Medellín's flower fair."
}, {
    id: "ruana",
    tipo: "accesorio",
    nombre: "Ruana",
    precio: 110,
    semana: 2,
    arte: "tienda/acc_ruana.png",
    texto: "A warm wool ruana for chilly mountain nights."
}, {
    id: "mochila",
    tipo: "accesorio",
    nombre: "Wayuu bag",
    precio: 100,
    semana: 2,
    arte: "tienda/acc_mochila.png",
    texto: "A hand-woven Wayuu mochila, full of colors."
}, {
    id: "orquidea",
    tipo: "decoracion",
    nombre: "Orchid",
    precio: 130,
    semana: 2,
    arte: "tienda/deco_orquidea.png",
    texto: "A Cattleya orchid, Colombia's national flower."
}, {
    id: "saco",
    tipo: "decoracion",
    nombre: "Coffee sack",
    precio: 100,
    semana: 2,
    arte: "tienda/deco_saco.png",
    texto: "A sack of coffee beans straight from the farm."
}, {
    id: "guatape",
    tipo: "cuarto",
    nombre: "Guatapé house",
    precio: 1100,
    semana: 2,
    arte: "tienda/cuarto_guatape.png",
    texto: "A house with colorful zócalos, looking out at the lake and El Peñol."
}, {
    id: "semilla_girasol",
    tipo: "semilla",
    planta: "girasol",
    nombre: "Sunflower seeds",
    precio: 10,
    semana: 0,
    arte: "jardin/semilla_girasol.png",
    texto: "Ready in 3 days. Sell the flower for 25 coins."
}, {
    id: "semilla_longjing",
    tipo: "semilla",
    planta: "longjing",
    nombre: "Longjing tea seeds",
    precio: 15,
    semana: 0,
    arte: "jardin/semilla_longjing.png",
    texto: "Ready in 3 days. Two Longjing teas for the fridge."
}, {
    id: "semilla_cafe",
    tipo: "semilla",
    planta: "cafe",
    nombre: "Coffee seeds",
    precio: 20,
    semana: 0,
    arte: "jardin/semilla_cafe.png",
    texto: "Ready in 5 days. Three cups of tinto for the fridge."
}, {
    id: "semilla_loto",
    tipo: "semilla",
    planta: "loto",
    nombre: "Lotus seeds",
    precio: 25,
    semana: 0,
    arte: "jardin/semilla_loto.png",
    texto: "Ready in 4 days. Sell the flower for 45 coins."
}, {
    id: "semilla_bambu",
    tipo: "semilla",
    planta: "bambu",
    nombre: "Bamboo shoots",
    precio: 15,
    semana: 1,
    arte: "jardin/semilla_bambu.png",
    texto: "Ready in 3 days. Sell it for 35 coins."
}, {
    id: "semilla_maracuya",
    tipo: "semilla",
    planta: "maracuya",
    nombre: "Passion fruit seeds",
    precio: 20,
    semana: 1,
    arte: "jardin/semilla_maracuya.png",
    texto: "Ready in 5 days. Two passion fruits for the fridge."
}, {
    id: "semilla_osmanto",
    tipo: "semilla",
    planta: "osmanto",
    nombre: "Osmanthus seeds",
    precio: 25,
    semana: 1,
    arte: "jardin/semilla_osmanto.png",
    texto: "Ready in 4 days. Two osmanthus cakes for the fridge."
}, {
    id: "semilla_orquidea",
    tipo: "semilla",
    planta: "orquidea",
    nombre: "Orchid seeds",
    precio: 30,
    semana: 1,
    arte: "jardin/semilla_orquidea.png",
    texto: "Ready in 5 days. Sell the flower for 60 coins."
}, {
    id: "energia",
    tipo: "comida",
    nombre: "Energy juice",
    precio: 25,
    semana: 0,
    arte: "tienda/comida_energia.png",
    accion: "water",
    efecto: {
        energia: 100
    },
    unoPorDia: true,
    texto: "Fills Baozi's energy all the way up. Only one a day!"
}, {
    id: "maracuya",
    tipo: "comida",
    nombre: "Passion fruit",
    precio: 0,
    semana: 0,
    noSeVende: true,
    arte: "tienda/comida_maracuya.png",
    accion: "feed",
    efecto: {
        felicidad: 10,
        energia: 5
    },
    texto: "Fresh from the balcony garden."
}, {
    id: "natilla",
    tipo: "comida",
    nombre: "Natilla",
    precio: 18,
    fecha: "2026-12-05",
    semana: 99,
    arte: "tienda/comida_natilla.png",
    accion: "feed",
    efecto: {
        hambre: 15,
        felicidad: 12
    },
    texto: "Cinnamon custard squares, like at the December novenas."
}, {
    id: "bufanda",
    tipo: "accesorio",
    nombre: "Red scarf",
    precio: 100,
    fecha: "2026-12-05",
    semana: 99,
    arte: "tienda/acc_bufanda.png",
    texto: "A warm knitted scarf for the first cold days."
}, {
    id: "velitas",
    tipo: "sticker",
    nombre: "Candle stickers",
    precio: 30,
    fecha: "2026-12-05",
    semana: 99,
    arte: "tienda/sticker_velita.png",
    stickers: [ "velita", "farolito" ],
    texto: "Little candles and paper lanterns, for December photos."
}, {
    id: "estufa",
    tipo: "decoracion",
    nombre: "Wood stove",
    precio: 170,
    fecha: "2026-12-05",
    semana: 99,
    arte: "tienda/deco_estufa.png",
    texto: "A little iron stove with a kettle on top. Glows warm at night."
}, {
    id: "castanas",
    tipo: "comida",
    nombre: "Roasted chestnuts",
    precio: 15,
    fecha: "2026-12-12",
    semana: 99,
    arte: "tienda/comida_castanas.png",
    accion: "feed",
    efecto: {
        hambre: 15,
        felicidad: 8
    },
    texto: "糖炒栗子 · Sweet roasted chestnuts from a street cart."
}, {
    id: "orejeras",
    tipo: "accesorio",
    nombre: "Earmuffs",
    precio: 90,
    fecha: "2026-12-12",
    semana: 99,
    arte: "tienda/acc_orejeras.png",
    texto: "Fluffy pink earmuffs. No more cold ears!"
}, {
    id: "bola_nieve",
    tipo: "decoracion",
    nombre: "Snow globe",
    precio: 160,
    fecha: "2026-12-12",
    semana: 99,
    arte: "tienda/deco_bola_nieve.png",
    texto: "The Broken Bridge in the snow (断桥残雪), inside a glass ball."
}, {
    id: "nieve",
    tipo: "sticker",
    nombre: "Snow stickers",
    precio: 30,
    fecha: "2026-12-12",
    semana: 99,
    arte: "tienda/sticker_copo.png",
    stickers: [ "copo", "muneco" ],
    texto: "Snowflakes and a little snowman."
}, {
    id: "manzana_paz",
    tipo: "comida",
    nombre: "Peace apple",
    precio: 12,
    fecha: "2026-12-19",
    semana: 99,
    arte: "tienda/comida_manzana_paz.png",
    accion: "feed",
    efecto: {
        felicidad: 15,
        energia: 5
    },
    texto: "平安果 · In China, an apple on Christmas Eve wishes you a peaceful year."
}, {
    id: "gorronoel",
    tipo: "accesorio",
    nombre: "Santa hat",
    precio: 110,
    fecha: "2026-12-19",
    semana: 99,
    arte: "tienda/acc_gorronoel.png",
    texto: "Ho ho ho! A floppy red Santa hat."
}, {
    id: "astas",
    tipo: "accesorio",
    nombre: "Reindeer antlers",
    precio: 100,
    fecha: "2026-12-19",
    semana: 99,
    arte: "tienda/acc_astas.png",
    texto: "Antlers with two little bells. Jingle jingle."
}, {
    id: "navidad",
    tipo: "sticker",
    nombre: "Christmas stickers",
    precio: 30,
    fecha: "2026-12-19",
    semana: 99,
    arte: "tienda/sticker_arbolito.png",
    stickers: [ "arbolito", "regalo" ],
    texto: "A Christmas tree and a present, for your photos."
}, {
    id: "uvas",
    tipo: "comida",
    nombre: "12 grapes",
    precio: 15,
    fecha: "2026-12-26",
    semana: 99,
    arte: "tienda/comida_uvas.png",
    accion: "feed",
    efecto: {
        felicidad: 12,
        hambre: 8
    },
    texto: "One grape for every stroke of midnight, one wish for each."
}, {
    id: "gafasfiesta",
    tipo: "accesorio",
    nombre: "Star glasses",
    precio: 90,
    fecha: "2026-12-26",
    semana: 99,
    arte: "tienda/acc_gafasfiesta.png",
    texto: "Golden star glasses to welcome the new year."
}, {
    id: "gorrofiesta",
    tipo: "accesorio",
    nombre: "Party hat",
    precio: 80,
    fecha: "2026-12-26",
    semana: 99,
    arte: "tienda/acc_gorrofiesta.png",
    texto: "A striped party hat with a pompom."
}, {
    id: "fuegos",
    tipo: "sticker",
    nombre: "New Year stickers",
    precio: 30,
    fecha: "2026-12-26",
    semana: 99,
    arte: "tienda/sticker_fuego.png",
    stickers: [ "fuego", "brindis" ],
    texto: "Fireworks and a toast. Cheers!"
}, {
    id: "nudo_destino",
    tipo: "decoracion",
    nombre: "Red Thread Charm",
    texto: "Two pearls, one thread. A keepsake from the Río Magdalena.",
    semana: 0,
    precio: 0,
    noSeVende: true,
    arte: "tienda/deco_nudo_destino.png"
}, {
    id: "anioviejo",
    tipo: "decoracion",
    nombre: "Año Viejo",
    precio: 1,
    fecha: "2026-12-26",
    temporada: [ 1226, 1231 ],
    semana: 99,
    arte: "tienda/deco_anioviejo.png",
    texto: "The Old Year doll. Fill him with what you want to leave behind, write your wishes, and burn him together at midnight on the 31st."
}, {
    id: "cana_fibra",
    tipo: "cana",
    nombre: "Fiberglass rod",
    precio: 250,
    fecha: "2026-12-12",
    semana: 99,
    arte: "tienda/cana_fibra.png",
    texto: "Stronger line and a faster reel. Rare fish bite a little more."
}, {
    id: "cana_carbono",
    tipo: "cana",
    nombre: "Carbon rod",
    precio: 600,
    fecha: "2026-12-12",
    semana: 99,
    arte: "tienda/cana_carbono.png",
    texto: "Light and tough: big fish won't snap the line so easily."
}, {
    id: "cana_oro",
    tipo: "cana",
    nombre: "Golden rod",
    precio: 1200,
    fecha: "2026-12-12",
    semana: 99,
    arte: "tienda/cana_oro.png",
    texto: "The legend's rod. The strongest line, and legendary fish come closer."
}, {
    id: "cana_jade",
    tipo: "cana",
    nombre: "Jade rod",
    precio: 1800,
    fecha: "2026-12-29",
    semana: 99,
    arte: "tienda/cana_jade.png",
    texto: "As strong as gold, with a 15% better chance of a mythic or celestial bite."
}, {
    id: "cartagena",
    tipo: "cuarto",
    nombre: "Cartagena house",
    precio: 1e3,
    fecha: "2027-01-02",
    semana: 99,
    arte: "tienda/cuarto_cartagena.png",
    texto: "A colonial house with a bougainvillea balcony, looking out at the walled city and the sea."
}, {
    id: "cocadas",
    tipo: "comida",
    nombre: "Cocadas",
    precio: 15,
    fecha: "2027-01-02",
    semana: 99,
    arte: "tienda/comida_cocadas.png",
    accion: "feed",
    efecto: {
        felicidad: 14,
        energia: 4
    },
    texto: "Coconut sweets from the Portal de los Dulces in Cartagena."
}, {
    id: "buganvilla",
    tipo: "accesorio",
    nombre: "Bougainvillea",
    precio: 100,
    fecha: "2027-01-02",
    semana: 99,
    arte: "tienda/acc_buganvilla.png",
    texto: "A little sprig of magenta bougainvillea for your hair."
}, {
    id: "postal",
    tipo: "decoracion",
    nombre: "Postcard",
    precio: 120,
    fecha: "2027-01-02",
    semana: 99,
    arte: "tienda/deco_postal.png",
    texto: "A postcard of Cartagena's colorful balconies, pinned to the map."
}, {
    id: "caribe",
    tipo: "sticker",
    nombre: "Caribbean stickers",
    precio: 30,
    fecha: "2027-01-02",
    semana: 99,
    arte: "tienda/sticker_palmera.png",
    stickers: [ "palmera", "sol" ],
    texto: "A palm tree and the Caribbean sun."
}, {
    id: "capibara",
    tipo: "mascota",
    noSeVende: true,
    nombre: "Capybara",
    precio: 300,
    fecha: "2027-01-09",
    semana: 99,
    arte: "mascotas/capibara_sentado.png",
    texto: "A chigüiro from the Colombian plains. The calmest friend in the world."
}, {
    id: "batata",
    tipo: "comida",
    nombre: "Roasted sweet potato",
    precio: 15,
    fecha: "2027-01-09",
    semana: 99,
    arte: "tienda/comida_batata.png",
    accion: "feed",
    efecto: {
        hambre: 20,
        felicidad: 6
    },
    texto: "烤红薯 · Hot and sweet, to warm your hands in winter."
}, {
    id: "gorrolana",
    tipo: "accesorio",
    nombre: "Wool beanie",
    precio: 100,
    fecha: "2027-01-09",
    semana: 99,
    arte: "tienda/acc_gorrolana.png",
    texto: "A mustard beanie with a pompom."
}, {
    id: "capibaras",
    tipo: "sticker",
    nombre: "Capybara stickers",
    precio: 35,
    fecha: "2027-01-09",
    semana: 99,
    arte: "tienda/sticker_capi.png",
    stickers: [ "capi", "capi_naranja" ],
    texto: "A capybara, and a capybara with a mandarin on its head."
}, {
    id: "laba",
    tipo: "comida",
    nombre: "Laba porridge",
    precio: 18,
    fecha: "2027-01-16",
    semana: 99,
    arte: "tienda/comida_laba.png",
    accion: "feed",
    efecto: {
        hambre: 20,
        felicidad: 8
    },
    texto: "腊八粥 · Sweet porridge with beans, dates and nuts, for the Laba festival."
}, {
    id: "jade",
    tipo: "accesorio",
    nombre: "Jade hairpin",
    precio: 120,
    fecha: "2027-01-16",
    semana: 99,
    arte: "tienda/acc_jade.png",
    texto: "A silver hairpin with a jade bead and a red tassel."
}, {
    id: "gato_suerte",
    tipo: "decoracion",
    nombre: "Lucky cat",
    precio: 150,
    fecha: "2027-01-16",
    semana: 99,
    arte: "tienda/deco_gato_suerte.png",
    texto: "招财猫 · A lucky cat for the top of the TV. Waves hello!"
}, {
    id: "tinta",
    tipo: "sticker",
    nombre: "Tea stickers",
    precio: 30,
    fecha: "2027-01-16",
    semana: 99,
    arte: "tienda/sticker_tetera.png",
    stickers: [ "tetera", "sello" ],
    texto: "A clay teapot and a red seal."
}, {
    id: "chunjie",
    tipo: "cuarto",
    nombre: "Spring Festival house",
    precio: 1100,
    fecha: "2027-01-23",
    semana: 99,
    arte: "tienda/cuarto_chunjie.png",
    texto: "An old Hangzhou house dressed for Chinese New Year: red lanterns, couplets and a lantern street outside."
}, {
    id: "niangao",
    tipo: "comida",
    nombre: "Nian gao",
    precio: 18,
    fecha: "2027-01-23",
    semana: 99,
    arte: "tienda/comida_niangao.png",
    accion: "feed",
    efecto: {
        hambre: 18,
        felicidad: 10
    },
    texto: "年糕 · Rice cakes: each year a little higher."
}, {
    id: "fu",
    tipo: "decoracion",
    nombre: "Fu paper",
    precio: 130,
    fecha: "2027-01-23",
    semana: 99,
    arte: "tienda/deco_fu.png",
    texto: '福 · Good fortune, pasted upside down so it "arrives".'
}, {
    id: "suerte",
    tipo: "sticker",
    nombre: "Lucky stickers",
    precio: 30,
    fecha: "2027-01-23",
    semana: 99,
    arte: "tienda/sticker_farol_rojo.png",
    stickers: [ "farol_rojo", "fu" ],
    texto: "A red lantern and a Fu for the new year."
}, {
    id: "cabra",
    tipo: "mascota",
    noSeVende: true,
    nombre: "Little goat",
    precio: 300,
    fecha: "2027-01-30",
    semana: 99,
    arte: "mascotas/cabra_sentado.png",
    texto: "2027 is the Year of the Goat! A fluffy little goat for the room."
}, {
    id: "mandarinas",
    tipo: "comida",
    nombre: "Lucky mandarins",
    precio: 12,
    fecha: "2027-01-30",
    semana: 99,
    arte: "tienda/comida_mandarinas.png",
    accion: "feed",
    efecto: {
        felicidad: 12,
        energia: 6
    },
    texto: "橘子 · Mandarins bring luck (jí) for the new year."
}, {
    id: "cuernitos",
    tipo: "accesorio",
    nombre: "Goat horns",
    precio: 110,
    fecha: "2027-01-30",
    semana: 99,
    arte: "tienda/acc_cuernitos.png",
    texto: "Little goat horns for the Year of the Goat."
}, {
    id: "cabra_st",
    tipo: "sticker",
    nombre: "Goat stickers",
    precio: 35,
    fecha: "2027-01-30",
    semana: 99,
    arte: "tienda/sticker_cabrita.png",
    stickers: [ "cabrita", "hongbao" ],
    texto: "A little goat and a red envelope (红包)."
} ];

CATALOGO.push(...CATALOGO_SEMANAL);

export const TEMAS_NUESTRO = {
    china: "West Lake",
    colombia: "Colombia",
    cozy: "Cozy",
    ventana: "Window",
    estilo: "Style"
};

const TEXTO_TEMA = {
    china: "West Lake style, for Our Room.",
    colombia: "Colombian style, for Our Room.",
    cozy: "Cozy and modern, for Our Room.",
    ventana: "A window with a view, for Our Room's wall."
};

const MUEBLES_V122 = {
    mueble_sofa: [ "Seating", "cozy" ],
    mueble_librero: [ "Furniture", "cozy" ],
    mueble_lampara: [ "Lights", "cozy" ],
    mueble_alfombra: [ "Rugs", "cozy" ],
    mueble_mesa_te: [ "Furniture", "china" ],
    mueble_farol_pie: [ "Lights", "china" ],
    mueble_biombo_lago: [ "Furniture", "china" ],
    mueble_hamaca: [ "Seating", "colombia" ],
    mueble_mochila: [ "Wall", "colombia" ],
    mueble_cafeto: [ "Plants", "colombia" ],
    mueble_cuadro_leifeng: [ "Wall", "china" ]
};

const TAM_V122 = {
    mueble_sofa: [ 68, 38 ],
    mueble_librero: [ 44, 72 ],
    mueble_lampara: [ 22, 72 ],
    mueble_alfombra: [ 96, 24 ],
    mueble_mesa_te: [ 50, 28 ],
    mueble_farol_pie: [ 20, 52 ],
    mueble_biombo_lago: [ 48, 62 ],
    mueble_hamaca: [ 78, 42 ],
    mueble_mochila: [ 20, 30 ],
    mueble_cafeto: [ 30, 48 ],
    mueble_cuadro_leifeng: [ 36, 28 ]
};

for (const c of CATALOGO) if (MUEBLES_V122[c.id]) {
    [c.seccion, c.tema] = MUEBLES_V122[c.id];
    c.tam = TAM_V122[c.id];
}

for (const [id, nombre, seccion, , precio, tema, , tam] of NC_ITEMS) CATALOGO.push({
    id: id,
    tipo: "mueble",
    nombre: nombre,
    precio: precio,
    semana: 0,
    arte: `cuarto2/${id}.png`,
    tam: tam,
    seccion: seccion,
    tema: tema,
    texto: TEXTO_TEMA[tema] || "For Our Room."
});

for (const [parte, id, nombre, precio] of NC_ESTILOS) CATALOGO.push({
    id: `estilo_${parte}_${id}`,
    tipo: "estilo",
    parte: parte,
    estilo: id,
    nombre: nombre,
    precio: precio,
    semana: 0,
    arte: `cuarto2/${parte}_${id}.png`,
    seccion: "Styles",
    tema: "estilo",
    texto: parte === "pared" ? "A new wall for Our Room." : parte === "piso" ? "A new floor for Our Room." : "A new trim for Our Room."
});

export const ULTIMA_SEMANA = Math.max(...CATALOGO.filter(c => !c.noSeVende && !c.fecha).map(c => c.semana));

export const ACCESORIOS_TIENDA = Object.fromEntries(CATALOGO.filter(c => c.tipo === "accesorio").map(c => [ c.acc || c.id, c.arte ]));

export const porId = id => CATALOGO.find(c => c.id === id) || null;

export const TOPES = {
    pasos: 10,
    diario: 5,
    cuidar: 5,
    juego: 10,
    foto: 6,
    saludo: 4,
    propio: 20,
    record: 15,
    pregunta: 5
};

export const JUEGO_PRIMERA_MAX = 15;

export const JUEGO_EXTRAS_POR_DIA = 5;

export const JUEGO_EXTRA = {
    medio: 5,
    bueno: 10
};

const DIF_JUEGO = {
    easy: .8,
    normal: 1,
    hard: 1.25
};

export function valorJuego(juego, r = {}) {
    const p = Math.max(0, Number(juego === "faroles" ? r.faroles ?? r.puntos : r.puntos) || 0);
    let v;
    if (juego === "snack") v = p / 10; else if (juego === "pesca") v = p * 2 / 3; else if (juego === "torre") v = p / 2.6; else if (juego === "tejo") v = p / 2 + (r.gano ? 4 : 0); else if (juego === "rana") v = p / 14; else if (juego === "faroles") v = Math.min(p, 20) / 2 + Math.max(0, p - 20) / 12; else if (juego === "bar") v = p; else v = 0;
    return v * (DIF_JUEGO[r.dificultad] || 1);
}

export const PREMIOS = {
    diario: 5,
    cuidar: 1,
    foto: 2,
    saludo: 2,
    sello: 20,
    mision: 30,
    racha: 25,
    record: 5,
    propio: 20,
    pregunta: 5
};

const medianoche = fecha => {
    const [y, m, d] = String(fecha).split("-").map(Number);
    return new Date(y, m - 1, d).getTime();
};

const claveDia = t => {
    const d = new Date(t);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export class Tienda {
    constructor(ahora = Date.now()) {
        this.monedas = 0;
        this.meta = null;
        this.rebajas = {
            dia: "",
            ids: []
        };
        this.ganadas = 0;
        this.inicio = ahora;
        this.compradas = new Set;
        this.comida = {};
        this.vistas = new Set;
        this.hoy = {
            dia: claveDia(ahora),
            por: {}
        };
        this.pasosPagados = {};
        this.rachaPremiada = 0;
        this.avisoSemana = -1;
        this.avisoEntrega = -1;
        this.todoDesbloqueado = false;
        this.cuarto = "depto";
        this.mascota = null;
        this.mascotitas = new Mascotas;
        this.semillas = {};
        this.usadoHoy = {};
        this.guardadas = new Set;
        this.decosPorCuarto = {};
    }
    cuartos() {
        return CATALOGO.filter(c => c.tipo === "cuarto" && this.tiene(c.id)).map(c => c.id);
    }
    mascotas() {
        return CATALOGO.filter(c => c.tipo === "mascota" && MASCOTAS[c.id] && this.tiene(c.id)).map(c => c.id);
    }
    ponerCuarto(id) {
        if (id !== "depto" && !(porId(id) && porId(id).tipo === "cuarto" && this.tiene(id))) return false;
        if (this.cuarto === id) return false;
        this.cuarto = id;
        return true;
    }
    ponerMascota(id) {
        if (id !== null && !(porId(id) && porId(id).tipo === "mascota" && MASCOTAS[id] && this.tiene(id))) return false;
        if (this.mascota === id) return false;
        this.mascota = id;
        return true;
    }
    comprarPiel(id, piel) {
        if (!this.tiene(id) || !MASCOTAS[id] || !MASCOTAS[id].pieles.some(p => p.id === piel)) return false;
        const m = this.mascotitas;
        if (m.tienePiel(id, piel) || m.esRegalo(id, piel) || this.monedas < PRECIO_PIEL) return false;
        this.monedas -= PRECIO_PIEL;
        m.ficha(id).pieles.push(piel);
        return m.ponerPiel(id, piel);
    }
    semanaActual(ahora = Date.now()) {
        if (this.todoDesbloqueado) return 99;
        return Math.max(0, Math.floor((ahora - this.inicio) / SEMANA_MS));
    }
    llegada(c, ahora = Date.now()) {
        if (c.temporada) {
            const d = new Date(ahora);
            const k = (d.getMonth() + 1) * 100 + d.getDate();
            const anio = k < c.temporada[0] ? d.getFullYear() - 1 : d.getFullYear();
            return new Date(anio, Math.floor(c.temporada[0] / 100) - 1, c.temporada[0] % 100).getTime();
        }
        return c.fecha ? medianoche(c.fecha) : this.inicio + c.semana * SEMANA_MS;
    }
    enTemporada(c, ahora = Date.now()) {
        if (!c.temporada) return true;
        const d = new Date(ahora);
        const k = (d.getMonth() + 1) * 100 + d.getDate();
        return k >= c.temporada[0] && k <= c.temporada[1];
    }
    disponibles(ahora = Date.now()) {
        return CATALOGO.filter(c => !c.noSeVende && (c.temporada ? this.enTemporada(c, ahora) : this.todoDesbloqueado || this.llegada(c) <= ahora));
    }
    consumir(id) {
        this.compradas.delete(id);
        this.guardadas.delete(id);
        for (const d of Object.values(this.decosPorCuarto)) delete d[id];
    }
    ultimaEntrega(ahora = Date.now()) {
        const t = this.disponibles(ahora).map(c => this.llegada(c));
        return t.length ? Math.max(...t) : -1;
    }
    recomendados(ahora = Date.now()) {
        const ofertas = new Set(this.ofertas(ahora).map(c => c.id));
        const nuevos = new Set(this.deEstaSemana(ahora).map(c => c.id));
        const d = new Date(ahora);
        const semana = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) + 3 * 864e5) / SEMANA_MS);
        const opciones = this.disponibles(ahora).filter(c => !this.tiene(c.id) && !ofertas.has(c.id) && !nuevos.has(c.id));
        return ["accesorio", "decoracion", "cuarto"].map(tipo => {
            const grupo = opciones.filter(c => c.tipo === tipo);
            return grupo.length ? grupo[semana % grupo.length] : null;
        }).filter(Boolean);
    }
    deEstaSemana(ahora = Date.now()) {
        const ultima = this.ultimaEntrega(ahora);
        if (ultima < 0 || ahora - ultima >= SEMANA_MS) return [];
        // Lo de los últimos siete días: una fecha especial a mitad de semana no tapa lo que llegó el lunes.
        return this.disponibles(ahora).filter(c => ahora - this.llegada(c, ahora) < SEMANA_MS);
    }
    quedanPorLlegar(ahora = Date.now()) {
        return !this.todoDesbloqueado && CATALOGO.some(c => !c.noSeVende && this.llegada(c) > ahora);
    }
    nuevas(ahora = Date.now()) {
        return this.disponibles(ahora).filter(c => !this.vistas.has(c.id));
    }
    marcarVistas(ahora = Date.now()) {
        for (const c of this.disponibles(ahora)) this.vistas.add(c.id);
    }
    tiene(id) {
        return this.compradas.has(id);
    }
    cantidadComida(id) {
        return this.comida[id] || 0;
    }
    ofertas(ahora = Date.now()) {
        const dia = claveDia(ahora);
        if (this.rebajas.dia !== dia) {
            let h = 2166136261;
            for (const c of `oferta ${dia}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
            const azar = () => (h = Math.imul(h ^ h >>> 15, 2246822507) + 1831565813 >>> 0) / 4294967296;
            const cuarto = this.tiene("nuestro_cuarto");
            const l = this.disponibles(ahora).filter(c => !this.tiene(c.id) && c.precio >= 60 && ([ "accesorio", "decoracion" ].includes(c.tipo) || cuarto && [ "mueble", "estilo" ].includes(c.tipo))).map(c => [ azar(), c ]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
            const ids = [];
            for (const c of l) if (ids.length < 3 && !ids.some(id => porId(id).tipo === c.tipo && l.some(x => x.tipo !== c.tipo && !ids.includes(x.id)))) ids.push(c.id);
            for (const c of l) if (ids.length < 3 && !ids.includes(c.id)) ids.push(c.id);
            this.rebajas = {
                dia: dia,
                ids: ids
            };
        }
        return this.rebajas.ids.map(porId).filter(Boolean);
    }
    precioDe(c, ahora = Date.now()) {
        return this.rebajas.dia === claveDia(ahora) && this.rebajas.ids.includes(c.id) ? Math.round(c.precio * .7 / 5) * 5 : c.precio;
    }
    ponerMeta(id) {
        this.meta = this.meta === id ? null : id;
    }
    comprar(id, ahora = Date.now()) {
        const c = porId(id);
        if (!c || !this.disponibles(ahora).includes(c)) return "no-esta";
        if (c.tipo !== "comida" && c.tipo !== "semilla" && this.tiene(id)) return "ya-lo-tiene";
        const precio = this.precioDe(c, ahora);
        if (this.monedas < precio) return "no-alcanza";
        this.monedas -= precio;
        if (this.meta === id) this.meta = null;
        if (c.tipo === "comida") this.comida[id] = this.cantidadComida(id) + 1; else if (c.tipo === "semilla") this.semillas[c.planta] = this.cantidadSemillas(c.planta) + 1; else this.compradas.add(id);
        this.vistas.add(id);
        return "ok";
    }
    cantidadSemillas(planta) {
        return this.semillas[planta] || 0;
    }
    darSemillas(planta, n = 1) {
        this.semillas[planta] = this.cantidadSemillas(planta) + Math.max(0, Math.floor(n));
    }
    usarSemilla(planta) {
        if (!this.cantidadSemillas(planta)) return false;
        this.semillas[planta] -= 1;
        if (!this.semillas[planta]) delete this.semillas[planta];
        return true;
    }
    darComida(id, n = 1) {
        const c = porId(id);
        if (!c || c.tipo !== "comida") return false;
        this.comida[id] = this.cantidadComida(id) + Math.max(0, Math.floor(n));
        return true;
    }
    puedeUsarHoy(id, ahora = Date.now()) {
        const c = porId(id);
        return !(c && c.unoPorDia && this.usadoHoy[id] === claveDia(ahora));
    }
    marcarUsadoHoy(id, ahora = Date.now()) {
        const c = porId(id);
        if (c && c.unoPorDia) this.usadoHoy[id] = claveDia(ahora);
    }
    usarComida(id) {
        if (!this.cantidadComida(id)) return false;
        this.comida[id] -= 1;
        if (!this.comida[id]) delete this.comida[id];
        return true;
    }
    _hoy(ahora) {
        const d = claveDia(ahora);
        if (this.hoy.dia !== d) this.hoy = {
            dia: d,
            por: {}
        };
        return this.hoy.por;
    }
    ganar(fuente, cantidad = PREMIOS[fuente] || 0, ahora = Date.now()) {
        const n = Math.max(0, Math.floor(cantidad));
        if (!n) return 0;
        const por = this._hoy(ahora);
        const tope = TOPES[fuente];
        const dar = tope == null ? n : Math.max(0, Math.min(n, tope - (por[fuente] || 0)));
        if (!dar) return 0;
        por[fuente] = (por[fuente] || 0) + dar;
        this.monedas += dar;
        this.ganadas += dar;
        return dar;
    }
    ganarPorJuego(juego, r = {}, ahora = Date.now()) {
        const v = valorJuego(juego, r);
        const por = this._hoy(ahora);
        const clavePrimera = `jugo_${juego}`;
        let monedas = 0;
        let como = null;
        // Older saves know only that the day's base reward was claimed.
        const best = "mejor_" + juego;
        const previo = por[best] ?? (por[clavePrimera] ? JUEGO_PRIMERA_MAX : 0);
        const valor = Math.min(JUEGO_PRIMERA_MAX, Math.floor(v));
        if (valor > previo) {
            monedas = valor - previo;
            por[best] = valor;
            por[clavePrimera] = 1;
            como = previo ? "mejora" : "primera";
        } else if ((por.juego_extras || 0) < JUEGO_EXTRAS_POR_DIA && v >= 5) {
            monedas = v >= 10 ? JUEGO_EXTRA.bueno : JUEGO_EXTRA.medio;
            como = v >= 10 ? "bueno" : "medio";
            por.juego_extras = (por.juego_extras || 0) + 1;
        }
        if (monedas > 0) {
            this.monedas += monedas;
            this.ganadas += monedas;
        }
        return {
            monedas: monedas,
            como: como
        };
    }
    primeraDelDia(juego, ahora = Date.now()) {
        const hoy = this._hoy(ahora);
        return !hoy[`jugo_${juego}`] || hoy[`mejor_${juego}`] < JUEGO_PRIMERA_MAX;
    }
    ganarPorPasos(dia, pasosDelDia) {
        const corresponde = Math.min(TOPES.pasos, Math.floor(Math.max(0, pasosDelDia) / 1e3));
        const dar = Math.max(0, corresponde - (this.pasosPagados[dia] || 0));
        if (!dar) return 0;
        this.pasosPagados[dia] = corresponde;
        const dias = Object.keys(this.pasosPagados).sort();
        for (const d of dias.slice(0, Math.max(0, dias.length - 7))) delete this.pasosPagados[d];
        this.monedas += dar;
        this.ganadas += dar;
        return dar;
    }
    ganarPorRacha(racha) {
        if (racha < 7 || racha % 7 !== 0 || racha <= this.rachaPremiada) return 0;
        this.rachaPremiada = racha;
        this.monedas += PREMIOS.racha;
        this.ganadas += PREMIOS.racha;
        return PREMIOS.racha;
    }
    // Reconcile old catches and new ones without re-awarding coins or changing placements.
    recuerdoDelHilo(libro, regalos = []) {
        const id = "nudo_destino";
        if (!(libro?.hilo_rojo > 0) || this.tiene(id)) return;
        this.compradas.add(id);
        this.vistas.add(id);
        this.recibirDeco(id, [...regalos, ...this.decoraciones()]);
    }
    decoraciones() {
        return CATALOGO.filter(c => c.tipo === "decoracion" && this.tiene(c.id)).map(c => c.id);
    }
    estaPuesta(id, cuarto = this.cuarto) {
        return this.decosPorCuarto[cuarto]?.[id] ?? !this.guardadas.has(id);
    }
    reemplazaDeco(id, ids = [], cuarto = this.cuarto) {
        return [...new Set(ids)].filter(d => d !== id && this.estaPuesta(d,cuarto) && compartenEspacio(cuarto,id,d));
    }
    guardarDeco(id, puesta, cuarto = this.cuarto) {
        if (!CUARTOS_DECO.includes(cuarto) || !/^[a-z_]{1,30}$/.test(id)) return;
        (this.decosPorCuarto[cuarto] ??= Object.create(null))[id] = !!puesta;
    }
    // Decorations placed together before they were known to overlap: the older one goes to storage.
    decosVisibles(ids, cuarto = this.cuarto) {
        const puestas = [...new Set(ids)].filter(id => this.estaPuesta(id,cuarto));
        const clave = [cuarto,hayRecuerdos(),...puestas].join();
        if (this.ultimasDecos?.clave !== clave) {
            const quedan = sinChoques(cuarto,puestas);
            for (const id of puestas) if (!quedan.includes(id)) this.guardarDeco(id,false,cuarto);
            this.ultimasDecos = { clave: [cuarto,hayRecuerdos(),...quedan].join(), quedan };
        }
        return this.ultimasDecos.quedan;
    }
    alternarDeco(id, ids = this.decoraciones()) {
        if (typeof id !== "string" || !/^[a-z_]{1,30}$/.test(id)) return false;
        const puesta = !this.estaPuesta(id);
        if (puesta) for (const d of this.reemplazaDeco(id,ids)) this.guardarDeco(d,false);
        this.guardarDeco(id,puesta);
        return puesta;
    }
    // Buying/receiving an item never removes an existing decoration.
    recibirDeco(id, ids = this.decoraciones()) {
        this.guardadas.delete(id);
        for (const cuarto of CUARTOS_DECO) {
            this.guardarDeco(id, this.reemplazaDeco(id,ids,cuarto).length === 0,cuarto);
        }
    }
    accesorios() {
        return CATALOGO.filter(c => c.tipo === "accesorio" && this.tiene(c.id)).map(c => c.acc || c.id);
    }
    stickers() {
        return CATALOGO.filter(c => c.tipo === "sticker" && this.tiene(c.id)).flatMap(c => c.stickers);
    }
    aObjeto() {
        return {
            monedas: this.monedas,
            ganadas: this.ganadas,
            inicio: this.inicio,
            compradas: [ ...this.compradas ],
            comida: this.comida,
            vistas: [ ...this.vistas ],
            hoy: this.hoy,
            pasosPagados: this.pasosPagados,
            rachaPremiada: this.rachaPremiada,
            avisoSemana: this.avisoSemana,
            avisoEntrega: this.avisoEntrega,
            todoDesbloqueado: this.todoDesbloqueado,
            cuarto: this.cuarto,
            mascota: this.mascota,
            mascotitas: this.mascotitas.aObjeto(),
            semillas: this.semillas,
            usadoHoy: this.usadoHoy,
            meta: this.meta,
            rebajas: this.rebajas,
            guardadas: [ ...this.guardadas ],
            decosPorCuarto: this.decosPorCuarto
        };
    }
    static desdeObjeto(datos, ahora = Date.now()) {
        const t = new Tienda(ahora);
        if (!datos || typeof datos !== "object") return t;
        const entero = (v, def = 0) => Number.isFinite(v) ? Math.max(0, Math.floor(v)) : def;
        t.monedas = entero(datos.monedas);
        t.ganadas = entero(datos.ganadas);
        t.inicio = Number.isFinite(datos.inicio) && datos.inicio <= ahora ? datos.inicio : ahora;
        t.compradas = new Set((datos.compradas || []).filter(id => porId(id) && porId(id).tipo !== "comida"));
        // Retirar la caña eterna sin destruir la compra. Las monedas se restituyen,
        // no cuentan como ganadas; al guardar ya no queda la ID antigua.
        if (Array.isArray(datos.compradas) && datos.compradas.includes("cana_eterna")) {
            if (t.compradas.has("cana_jade")) t.monedas += 3000;
            else {
                t.compradas.add("cana_jade");
                t.monedas += 3000 - porId("cana_jade").precio;
            }
        }
        for (const [id, n] of Object.entries(datos.comida || {})) {
            if (porId(id) && porId(id).tipo === "comida" && entero(n) > 0) t.comida[id] = entero(n);
        }
        t.vistas = new Set((datos.vistas || []).filter(id => porId(id)));
        t.guardadas = new Set((Array.isArray(datos.guardadas) ? datos.guardadas : []).filter(id => typeof id === "string" && /^[a-z_]{1,24}$/.test(id)));
        for (const cuarto of CUARTOS_DECO) {
            const d = datos.decosPorCuarto?.[cuarto];
            if (!d || typeof d !== "object") continue;
            for (const [id,puesta] of Object.entries(d)) if (typeof puesta === "boolean") t.guardarDeco(id,puesta,cuarto);
        }
        for (const [planta, n] of Object.entries(datos.semillas || {})) {
            if (CATALOGO.some(c => c.tipo === "semilla" && c.planta === planta) && entero(n) > 0) t.semillas[planta] = entero(n);
        }
        if (datos.hoy && typeof datos.hoy.dia === "string" && datos.hoy.por && typeof datos.hoy.por === "object") {
            t.hoy = {
                dia: datos.hoy.dia,
                por: {}
            };
            for (const [k, v] of Object.entries(datos.hoy.por)) t.hoy.por[k] = entero(v);
        }
        for (const [d, v] of Object.entries(datos.pasosPagados || {})) if (/^\d{4}-\d\d-\d\d$/.test(d)) t.pasosPagados[d] = entero(v);
        for (const [id, d] of Object.entries(datos.usadoHoy || {})) if (porId(id) && typeof d === "string" && /^\d{4}-\d\d-\d\d$/.test(d)) t.usadoHoy[id] = d;
        if (typeof datos.meta === "string" && porId(datos.meta) && !t.compradas.has(datos.meta)) t.meta = datos.meta;
        if (datos.rebajas && typeof datos.rebajas.dia === "string" && Array.isArray(datos.rebajas.ids)) t.rebajas = {
            dia: datos.rebajas.dia,
            ids: datos.rebajas.ids.filter(id => porId(id)).slice(0, 3)
        };
        t.rachaPremiada = entero(datos.rachaPremiada);
        t.avisoSemana = Number.isInteger(datos.avisoSemana) ? datos.avisoSemana : -1;
        t.avisoEntrega = Number.isFinite(datos.avisoEntrega) ? datos.avisoEntrega : t.avisoSemana >= 0 ? t.inicio + t.avisoSemana * SEMANA_MS : -1;
        t.todoDesbloqueado = datos.todoDesbloqueado === true;
        if (typeof datos.cuarto === "string") t.ponerCuarto(datos.cuarto);
        if (typeof datos.mascota === "string") t.ponerMascota(datos.mascota);
        t.mascotitas = Mascotas.desdeObjeto(datos.mascotitas);
        return t;
    }
}