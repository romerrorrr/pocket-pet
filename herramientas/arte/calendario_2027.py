"""El calendario de 2027: 48 sets de tres peces, tres accesorios y tres decoraciones, y 24 cuartos.

Sale un set cada lunes, menos siete de los chinos, que ya están disponibles (ver FECHAS).

Uso: python3 herramientas/arte/calendario_2027.py     escribe js/calendario2027.js
Después: node herramientas/cuartos/choques.cjs --escribir (decoraciones que se turnan) y
         python3 herramientas/cuartos/actualizar_sw.py

Aquí se cambian fechas, nombres, precios y textos. El orden de las piezas es el de peces_2027.py, accesorios_2027.py y
decoraciones_2027.py: la semana 1 toma las tres primeras de cada archivo, y así hasta la 34. De la 35 a la 44 siguen
los de peces_china.py, accesorios_china.py y decoraciones_china.py, en su orden, y de la 45 a la 48 los de
peces_ciudades.py, accesorios_ciudades.py y decoraciones_ciudades.py. De la 49 a la 52, los de los *_otono.py.

Cada pez: id | nombre | rareza | lugar (l lago, r río) | cm | fuerza | estilo | cuándo | nota
Los peces de los sets chinos van siempre en el lago (West Lake); el río es el Magdalena.
Cada accesorio y decoración: id | nombre | texto
"""

import json
from datetime import date, timedelta

import accesorios_2027
import accesorios_china  # noqa: F401  (estos suman lo suyo a P, A y D)
import accesorios_ciudades  # noqa: F401
import accesorios_otono  # noqa: F401
import decoraciones_2027
import decoraciones_china  # noqa: F401
import decoraciones_ciudades  # noqa: F401
import decoraciones_otono  # noqa: F401
import peces_china  # noqa: F401
import peces_ciudades  # noqa: F401
import peces_magdalena  # noqa: F401
import peces_otono  # noqa: F401
from accesorios_2027 import A
from lib import ASSETS, RAIZ
from mueble import D, lugar
from peces_2027 import P
from PIL import Image

INICIO = date(2027, 1, 4)
# Las semanas chinas que no van en su turno. Suzhou, Xi'an y sus sets salieron de una vez, el día que se publicaron;
# las otras cinco siguen después de la semana 34, con Medio Otoño junto a su fecha de verdad (15 de septiembre).
YA = "2026-12-28"
FECHAS = {
    "Qipao atelier": YA,
    "Suzhou gardens": YA,
    "Xi'an and the clay army": YA,
    "A night in Tang Chang'an": YA,
    "Luoyang peonies": YA,
    "Liuyang fireworks": "2027-08-30",
    "Urumqi bazaar": "2027-09-06",
    "Mid-Autumn moon": "2027-09-13",
    "Snow on the Tianshan": "2027-09-20",
    "Chaoshan kungfu tea": "2027-09-27",
    "Zhuhai seaside": YA,
    "Shanghai jazz": YA,
    "Chengdu teahouse": "2027-10-04",
    "Harbin ice festival": "2027-10-11",
    "Pumpkin patch": "2027-10-18",
    "Halloween night": "2027-10-25",
    "Mushroom forest": "2027-11-01",
    "Cat café": "2027-11-08",
}
CUARTOS = {
    1: ("panaderia", "Corner bakery", "Warm bread behind the glass and flour on everything."),
    3: ("ovni", "Visiting UFO", "A round little ship, and someone green left the lights on."),
    6: ("correo", "Little post office", "A hundred pigeonholes, and one letter is for you."),
    8: ("discos", "Record shop", "Crates of vinyl and a corner for listening."),
    9: ("invernadero", "Glass greenhouse", "Rain on the glass, and leaves in every direction."),
    12: ("pintura", "Painter's studio", "North light, big canvases and paint on the floor."),
    15: ("barichara", "Barichara patio", "Golden stone, clay tiles and geraniums in the sun."),
    17: ("wuzhen", "Wuzhen canal house", "Dark wood, indigo cloth and boats under the window."),
    19: ("relojeria", "Old clock shop", "Every clock here tells a slightly different time."),
    21: ("arbol", "Treehouse", "Up a ladder, with the branches coming inside."),
    23: ("botica", "Herb apothecary", "A wall of tiny drawers that smells like tea and roots."),
    24: ("heladeria", "Ice cream parlor", "Mint walls, checkered floor and twelve flavors."),
    27: ("tayrona", "Tayrona beach cabin", "Palm roof, salty air and the jungle right behind."),
    29: ("submarino", "Deep-sea submarine", "Brass, rivets and something glowing outside."),
    32: ("faro", "Lighthouse home", "Round white walls and the whole sea below."),
    34: ("costura", "Sewing workshop", "Bolts of fabric, warm light and a thousand buttons."),
    36: ("suzhou", "Suzhou garden house", "A moon gate, wisteria and a pavilion over the lotus pond."),
    38: ("xian", "Xi'an courtyard inn", "Red paper-cuts, persimmons and the old Bell Tower outside."),
    42: ("urumqi", "Urumqi bazaar house", "Blue arches, a hand-knotted carpet and snow on the mountains."),
    44: ("chaoshan", "Chaoshan tea courtyard", "Porcelain flowers on the wall and kungfu tea, always hot."),
    45: ("zhuhai", "Zhuhai seaside apartment", "Oak, linen and a big window over the bay."),
    46: ("shanghai", "Shanghai jazz apartment", "Walnut, emerald and gold, with the river lights below."),
    47: ("chengdu", "Chengdu bamboo teahouse", "Tea in lidded cups, and a panda having lunch outside."),
    48: ("harbin", "Harbin winter house", "A warm tiled stove, and castles of ice glowing outside."),
}

SEMANAS = """
# Corner bakery
croissant | Croissant fish | 3 | l | 12 28 | .4 | saltarin | | Flaky scales, buttery fins.
espiga | Wheat minnow | 1 | r | 4 9 | .15 | nervioso | | It sways like a field of wheat.
pan_miel | Honey-bun puffer | 2 | l | 8 16 | .3 | tranquilo | | Puffs up when it is warm.
gorro_panadero | Baker's hat | Puffy like the first bread of the day.
delantal_pan | Baker's apron | There is always flour in the pocket.
collar_pretzel | Pretzel necklace | Please do not eat it before lunch.
canasta_panes | Bread basket | Still warm. Take one.
estante_panes | Bakery shelf | Loaves, croissants, baguettes and three little cakes.
pastel_fresas | Strawberry cake | Three strawberries, so nobody fights.
# Snow day
escarcha | Frost betta | 4 | l | 6 12 | .55 | tirones | noche | Every fin is a frozen window.
nevadito | Snowy minnow | 1 | l | 3 6 | .13 | nervioso | | White as the first snow.
carambano | Icicle needlefish | 2 | r | 18 40 | .35 | tirones | | Long, thin and very cold.
orejeras_pompon | Snowball earmuffs | Two snowballs that never melt.
gorro_copo | Snowflake beanie | Knitted for the first snow.
bufanda_nieve | Icy blue scarf | Soft, long and a little frosty.
muneco_nieve | Snowman | He does not mind staying inside.
trineo | Little sled | Loaded with a blanket and a present.
copos_papel | Paper snowflakes | Cut by hand. No two are the same.
# Visiting UFO
platillo | Flying saucer fish | 5 | r | 30 60 | .85 | tirones | noche | It asked us to take it to the lake.
rana_marciana | Martian frog | 3 | l | 5 11 | .4 | saltarin | noche | Ribbit, in a language nobody knows.
tres_ojos | Three-eyed tetra | 2 | r | 3 7 | .25 | nervioso | | One eye is always on you.
gorro_ovni | UFO hat | The pilot waves back.
ojos_marcianos | Martian eyes | Three extra eyes. All of them curious.
sudadera_marciana | Martian hoodie | Green, soft and from very far away.
lampara_ovni | Abduction lamp | The cow is having a great time.
rana_frasco | Martian frog jar | It likes bubbles and slow music.
planta_ojos | Eyeball plant | Water it once a week. It will be watching.
# Barranquilla Carnival
garabato | Garabato fish | 3 | r | 10 22 | .42 | saltarin | | Dressed in yellow, green and red.
tamborcito | Little drum fish | 2 | r | 8 15 | .3 | pesado | | You can hear it before you see it.
torito | Torito fish | 4 | r | 20 45 | .55 | pesado | | Horns, flowers and carnival all night.
corona_carnaval | Carnival crown | Flowers for the queen of the carnival.
antifaz_carnaval | Carnival mask | Feathers on both sides. Who could it be?
capa_garabato | Garabato cape | Red, gold and ready to dance.
tambor_alegre | Alegre drum | Cumbia starts with this one.
marimonda | Marimonda doll | The naughtiest face of the carnival.
confeti | Confetti popper | Quien lo vive es quien lo goza.
# Lunar New Year
koi_fortuna | Fortune koi | 5 | l | 60 100 | .88 | tirones | | A gold coin on each side. Lucky!
koi_durazno | Peach-blossom koi | 2 | l | 20 45 | .32 | tranquilo | | It smells like early spring.
cabrita_nube | Cloud goat fish | 3 | l | 10 20 | .38 | saltarin | | Made for the Year of the Goat.
gorro_leon | Lion dance hat | It blinks if you shake your head.
collar_moneda | Lucky coin necklace | A gold coin on a red thread.
pinza_durazno | Peach-blossom clip | A tiny branch of spring.
ramas_durazno | Peach-blossom branches | Flowers at home, good luck all year.
sobres_rojos | Red envelopes | One for you, one for me, one for luck.
leon_bailarin | Lion dance toy | It opens its mouth when it hears drums.
# Letters & post
sobre | Envelope fish | 2 | l | 9 18 | .25 | tranquilo | | Sealed with a kiss.
estampilla | Stamp fish | 1 | r | 3 7 | .15 | nervioso | | Tiny, square and very traveled.
koi_carta | Love-letter koi | 4 | l | 30 70 | .55 | tirones | | Little hearts, written by hand.
gorra_cartero | Mail carrier cap | Rain or snow, the letter arrives.
bolso_cartero | Mail bag | Full of letters for you.
clip_carta | Love-letter clip | You have mail ♥
buzon_rojo | Red mailbox | Drop your letter here.
maquina_escribir | Typewriter | It has started a letter: "Dear you…"
paloma_mensajera | Carrier pigeon | It always knows the way home.
# Paper lanterns
betta_farol | Lantern betta | 5 | l | 6 10 | .82 | tirones | noche | It lights the whole pond.
farol_conejo | Rabbit-lantern fish | 3 | l | 10 20 | .4 | saltarin | noche | Paper ears, warm belly.
acertijo | Riddle fish | 1 | l | 4 9 | .18 | nervioso | | It carries a riddle and no answer.
diadema_faroles | Lantern headband | Four little lanterns that swing.
collar_borla | Jade tassel necklace | Jade, gold and a long red tassel.
sombrero_farol | Palace lantern hat | Round, red and glowing.
farol_conejo | Rabbit lantern | It rolls along behind you on tiny wheels.
faroles_colgantes | Hanging lanterns | Three colors, one warm light.
farol_loto | Lotus lantern | Make a wish and let it float.
# Record shop
vinilo | Vinyl ray | 4 | r | 25 50 | .6 | pesado | | It turns at 33 rpm.
casete | Cassette tetra | 2 | r | 5 10 | .28 | nervioso | | Side A swims, side B sleeps.
corchea | Eighth-note fish | 1 | l | 3 7 | .15 | nervioso | | A whole school makes a song.
audifonos | Big headphones | One more song and we go.
gafas_disco | Disco glasses | Saturday night, every night.
chaqueta_vinilo | Vinyl jacket | A record on the heart.
gramofono | Gramophone | It only plays love songs.
caja_discos | Crate of records | The best one is always at the back.
guitarra | Guitar | Out of tune, but charming.
# Greenhouse
helecho | Fern fish | 2 | r | 8 18 | .3 | tranquilo | | It hides among the ferns.
monstera | Monstera angelfish | 3 | r | 10 20 | .4 | pesado | | Look at the holes in its fins.
cactus_globo | Cactus puffer | 1 | r | 4 9 | .2 | tranquilo | | Hugs are not recommended.
sombrero_jardinera | Gardener hat | With today's flowers on the ribbon.
guirnalda_hiedra | Ivy garland | It keeps growing. Slowly.
brote | Little sprout | Someone has been thinking of spring.
terrario | Terrarium | A whole forest in a jar.
carretilla_flores | Flower wheelbarrow | Straight from the garden.
helecho_colgante | Hanging fern | It likes a little shower.
# Cherry blossoms
ranchu_sakura | Sakura ranchu | 4 | l | 10 20 | .5 | tranquilo | | Petals fell on it and stayed.
petalo | Petal minnow | 1 | l | 2 5 | .12 | nervioso | | One pink petal, swimming.
dango | Dango fish | 2 | l | 6 14 | .28 | saltarin | | Pink, white and green, in that order.
corona_petalos | Petal crown | Made under the cherry tree.
kimono_sakura | Sakura kimono | Pink silk with falling petals.
horquilla_abanico | Fan hairpin | A tiny fan for warm days.
bonsai_cerezo | Cherry bonsai | In bloom every day of the year.
sombrilla_papel | Paper parasol | For walking slowly under the trees.
plato_dango | Dango plate | Two sticks. One is yours.
# Rainy day
charquito | Puddle fish | 1 | l | 2 5 | .12 | nervioso | lluvia | It lives in the smallest puddle.
rana_impermeable | Raincoat frog | 3 | r | 5 10 | .38 | saltarin | lluvia | Ready for anything.
tras_la_lluvia | After-the-rain fish | 4 | l | 14 30 | .5 | tirones | lluvia | It wears the whole rainbow.
gorro_ranita | Froggy hat | Ribbit. That is all.
sombrero_paraguas | Umbrella hat | Two free hands, zero wet ears.
collar_gotas | Raindrop necklace | A cloud and two drops.
paraguero | Umbrella stand | One for each kind of rain.
botas_lluvia | Rain boots | Puddles, we are coming.
nube_lluvia | Rain cloud mobile | A cloud in a good mood.
# Painter's studio
betta_acuarela | Watercolor betta | 5 | l | 6 11 | .84 | tirones | dia | Every color is still wet.
paleta | Palette fish | 3 | r | 12 24 | .4 | pesado | | Do not mix the green.
crayon | Crayon fish | 1 | r | 4 9 | .16 | nervioso | | It leaves a line wherever it goes.
boina_pincel | Painter's beret | With a brush, just in case.
collar_crayones | Crayon necklace | All the important colors.
gafas_pintor | Painter's glasses | One red lens frame, one blue. Balance.
caballete | Easel | West Lake, almost finished.
frasco_pinceles | Jar of brushes | The water used to be clear.
paleta_pinturas | Paint palette | Six colors are plenty.
# Longjing harvest
carpa_jade | Jade tea carp | 3 | l | 25 55 | .42 | tranquilo | amanecer | It drinks the first tea of the year.
tetera | Teapot fish | 2 | l | 10 18 | .32 | pesado | | Short and stout.
rocio | Dew fish | 1 | l | 2 5 | .12 | nervioso | amanecer | Gone before breakfast.
sombrero_bambu | Tea picker hat | Woven bamboo for sunny hills.
panuelo_te | Tea-green neckerchief | The color of fresh Longjing.
ramita_te | Tea sprig | Two leaves and a white flower.
canasta_te | Tea leaf basket | Picked before the rains.
tetera_barro | Clay teapot | The more you use it, the better the tea.
bandejas_te | Drying trays | The whole house smells green.
# Picnic
sandia_pez | Watermelon fish | 2 | l | 12 24 | .3 | tranquilo | | Seeds included.
mantel | Picnic-cloth fish | 3 | r | 14 26 | .38 | tranquilo | dia | Red squares, perfectly ironed.
limonada | Lemonade fish | 1 | r | 3 8 | .15 | saltarin | | Sweet, sour and quick.
panuelo_cuadros | Gingham bandana | Matches the tablecloth.
canotier | Straw boater | For boats, bikes and long lunches.
lazo_sandia | Watermelon bow | Two slices, no seeds.
canasta_picnic | Picnic basket | Bread, juice and nowhere to be.
sandia_tajadas | Watermelon slices | The big one is for sharing.
cometa | Kite | It is waiting for the wind.
# Barichara
adobe | Adobe fish | 1 | r | 5 12 | .2 | pesado | | The color of old walls.
teja | Roof-tile fish | 2 | r | 10 20 | .3 | pesado | | Each scale is a clay tile.
culona | Culona ant fish | 3 | r | 6 12 | .4 | nervioso | | Santander's most famous snack.
sombrero_paja | Straw hat | For the noon sun in the plaza.
mochila_fique | Fique bag | Woven by hand in Santander.
collar_barro | Clay bead necklace | Every bead was baked in the sun.
fuente_piedra | Stone fountain | The sound of a quiet patio.
maceta_geranios | Pot of geraniums | They love the balcony.
casita_barro | Little clay house | White walls, green door.
# Bees & honey
gurami_miel | Honey gourami | 2 | l | 4 8 | .26 | tranquilo | | Golden and very sweet.
abejorro | Bumblebee fish | 3 | r | 4 9 | .38 | nervioso | dia | Bzzz, but underwater.
abeja_reina | Queen bee fish | 4 | l | 12 24 | .55 | pesado | dia | Please bow.
antenas_abeja | Bee antennae | They wiggle when you are happy.
sueter_abeja | Bee sweater | Stripes for a busy day.
collar_panal | Honeycomb necklace | One drop is about to fall.
colmena | Beehive | Everyone here has a job.
tarro_miel | Honey jar | For tea, bread and bad days.
cajon_lavanda | Lavender box | The bees recommend it.
# Wuzhen canals
koi_tinta | Ink-wash koi | 4 | l | 35 75 | .58 | tirones | | Painted with one brush.
seda | Silk eel | 3 | l | 30 65 | .42 | tirones | | Smooth as a ribbon.
gobio_canal | Canal goby | 1 | l | 4 9 | .22 | pesado | | It knows every bridge.
horquilla_seda | Silk flower hairpin | Blue flowers that never fade.
chal_seda | Silk shawl | Light as the morning fog.
gorro_barquero | Boatman's cap | Black felt, like the old boatmen wear.
barquita_madera | Little wooden boat | It has a red lantern inside.
tela_anil | Indigo cloth | Dyed blue and hung out to dry.
tinajas_huangjiu | Rice wine jars | Older than you think.
# Vegetable garden
rabano | Radish fish | 1 | r | 4 9 | .18 | nervioso | | Pink outside, crunchy inside.
zanahoria | Carrot fish | 2 | l | 10 20 | .3 | tirones | | Very good for the eyes.
berenjena | Eggplant fish | 3 | l | 12 26 | .4 | pesado | | So shiny you can see yourself.
gorro_fresa | Strawberry hat | Picked at the perfect moment.
overol_huerta | Garden overalls | With a carrot in the pocket.
collar_guisantes | Pea pod necklace | Five peas, very close friends.
espantapajaros | Scarecrow | The birds are not impressed.
caja_verduras | Veggie crate | Carrots, cabbage, tomato and an eggplant.
calabaza | Pumpkin | Too pretty for soup.
# Old clock shop
engranaje | Clockwork fish | 4 | r | 14 28 | .55 | tirones | | Tick, tock, splash.
reloj_bolsillo | Pocket-watch fish | 3 | l | 10 18 | .4 | tranquilo | | It is always on time.
cuerdita | Wind-up minnow | 1 | r | 4 8 | .18 | nervioso | | Three turns and off it goes.
monoculo | Monocle | For looking at very small things.
sombrero_copa | Gear top hat | It ticks softly.
reloj_cadena | Pocket watch | So we are never late for us.
reloj_cucu | Cuckoo clock | The bird has opinions about the hour.
reloj_arena | Hourglass | Three minutes: one perfect tea.
pajaro_cuerda | Wind-up bird | Turn the key and it hops.
# Amazon jungle
delfin_rosado | Pink river dolphin | 5 | r | 150 240 | .92 | tirones | | A bufeo! It smiled at you.
jaguar | Jaguar catfish | 3 | r | 40 80 | .45 | pesado | noche | Spots for hiding in the shade.
rana_dardo | Blue dart frog | 2 | r | 3 5 | .28 | saltarin | | Look, but do not touch.
corona_hojas | Leaf crown | From the tallest tree.
collar_plumas | Feather necklace | Feathers the macaws left behind.
gorro_tucan | Toucan hat | A big beak and big ideas.
tucan_percha | Toucan on a perch | It looks at you, then thinks about it.
tronco_orquideas | Orchid log | They grow wherever they like.
jaguar_peluche | Jaguar plushie | Fierce. Also, very soft.
# Treehouse
bellota | Acorn fish | 1 | l | 3 7 | .16 | nervioso | | A squirrel is looking for it.
buho | Owl fish | 3 | l | 14 28 | .42 | tranquilo | noche | Wide awake at midnight.
ajolote_musgo | Mossy axolotl | 4 | l | 15 28 | .5 | tranquilo | | It smiles and does not explain why.
gorro_buho | Owl hat | Who? You.
collar_bellotas | Acorn necklace | A squirrel gave its approval.
capa_musgo | Moss cape | With tiny mushrooms on the hem.
columpio | Little swing | Higher!
ardilla | Squirrel | It is only sharing the acorn for the photo.
casita_pajaros | Birdhouse | Someone just moved in.
# Dragon boats
carpa_dragon | Dragon-boat carp | 5 | l | 50 95 | .9 | tirones | | It rows faster than the boats.
junco | Reed fish | 1 | l | 6 14 | .2 | tranquilo | | It stands very still.
cinco_hilos | Five-thread fish | 2 | l | 8 16 | .3 | nervioso | | Five colors to keep you safe.
collar_zongzi | Zongzi charm | Wrapped with five lucky threads.
cinta_remero | Rower's headband | Row, row, row!
gorro_dragon | Dragon hat | Horns, whiskers and good intentions.
bote_dragon | Dragon boat | Three rowers and one very proud head.
plato_zongzi | Zongzi plate | Careful, they are hot.
remos_cruzados | Crossed paddles | First place, more or less.
# Herb apothecary
ginseng | Ginseng fish | 3 | l | 14 30 | .4 | tranquilo | | A hundred years old, it says.
goji | Goji minnow | 1 | l | 2 5 | .14 | nervioso | | Small, red and good for you.
crisantemo | Chrysanthemum fish | 2 | l | 10 20 | .28 | tranquilo | | Best served with hot water.
delantal_boticaria | Apothecary apron | It smells like mint and dried orange.
gafas_boticaria | Half-moon glasses | For reading very small labels.
corona_hierbas | Herb crown | Lavender, rosemary and one daisy.
frascos_hierbas | Herb jars | One for sleep, one for colds, one for love.
mortero | Mortar and pestle | Grind slowly. That is the secret.
cajonera_botica | Medicine drawers | Twenty drawers and a system nobody understands.
# Ice cream parlor
paleta_fresa | Strawberry pop fish | 2 | r | 8 16 | .28 | saltarin | | It melts if you hold it too long.
napolitano | Neapolitan fish | 1 | l | 5 11 | .18 | tranquilo | | Three flavors, no arguing.
copa_cereza | Sundae fish | 4 | r | 12 22 | .5 | tranquilo | dia | With a cherry on top.
gorro_cono | Ice cream cone hat | It fell upside down. Perfect.
pajarita_menta | Mint-chip bow tie | Fresh, with chocolate dots.
clip_cereza | Cherry clip | Two cherries, always together.
carrito_helados | Ice cream cart | Listen for the little bell.
copa_helado | Sundae | One glass, two spoons.
cono_gigante | Giant cone | The one from outside every ice cream shop.
# Open-air cinema
palomita | Popcorn fish | 1 | r | 2 5 | .16 | saltarin | | It popped up out of nowhere.
tres_d | 3-D fish | 3 | l | 12 24 | .42 | tirones | noche | Put your glasses on.
celuloide | Film-reel eel | 4 | r | 40 90 | .58 | tirones | noche | Every scale is a scene.
gafas_tresd | 3-D glasses | Everything is coming at you!
gorro_palomitas | Popcorn hat | A snack for the person behind you.
collar_boleto | Ticket necklace | Admit two.
proyector | Movie projector | The film starts when it gets dark.
silla_director | Director's chair | Quiet, please. Action!
palomitas | Popcorn bucket | Gone before the movie starts.
# Summer lotus
koi_loto | Lotus koi | 5 | l | 45 90 | .88 | tirones | amanecer | It only opens at dawn.
rana_loto | Lotus-leaf frog | 2 | l | 4 9 | .3 | saltarin | | It never forgets its hat.
libelula | Dragonfly fish | 1 | l | 3 7 | .16 | nervioso | | It flies more than it swims.
sombrero_loto | Lotus-leaf hat | The best shade on West Lake.
collar_perlas | Pearl and lotus necklace | River pearls and one pink flower.
corona_loto | Lotus crown | It opens a little every morning.
estanque_lotos | Little lotus pond | One fish lives here. He is very busy.
jarron_loto | Lotus vase | Broken Bridge, in one flower.
movil_libelulas | Dragonfly mobile | They hover over the bed.
# Tayrona beach
angel_reina | Queen angelfish | 4 | r | 20 40 | .55 | tirones | dia | The Caribbean in one fish.
tortuga_carey | Hawksbill turtle | 3 | r | 60 90 | .45 | tranquilo | | We say hello and let it go.
caracol_rosa | Queen conch | 2 | r | 12 25 | .3 | pesado | | You can hear the sea in it.
collar_conchas | Seashell necklace | Found on the last beach.
gafas_sol | Sunset sunglasses | They keep a bit of the sunset.
pamela_playa | Beach sun hat | With a very small starfish.
hamaca | Hammock | Siesta until further notice.
cocos | Fresh coconuts | One to drink and one to eat.
tabla_surf | Surfboard | It still has sand on it.
# Tropical fruit
guanabana | Soursop puffer | 2 | r | 10 20 | .3 | pesado | | Spiky outside, sweet inside.
carambola | Star-fruit fish | 1 | r | 4 9 | .18 | nervioso | | Cut it and you get a star.
uchuva | Goldenberry fish | 3 | r | 6 12 | .38 | saltarin | | Wrapped in its own paper.
gorro_pina | Pineapple hat | Sweet, golden and a little spiky.
collar_frutas | Fruit necklace | Smells like a morning at the market.
turbante_frutas | Fruit basket hat | Bananas, grapes and good balance.
puesto_frutas | Fruit stand | Today: mango, lulo and pitaya.
pina_dorada | Golden pineapple | The sweetest one of the stand.
racimo_bananos | Banana bunch | Take one from the bottom.
# Deep sea
linterna | Lantern anglerfish | 5 | r | 25 55 | .9 | pesado | noche | Do not follow the light.
submarino | Submarine fish | 3 | l | 18 34 | .42 | pesado | | Someone is looking through the window.
escotilla | Porthole fish | 2 | l | 10 20 | .32 | tranquilo | | It opens from the inside.
casco_buzo | Diving helmet | It sounds like the sea in here.
mascara_snorkel | Snorkel mask | For very deep bathtubs.
collar_ancla | Anchor necklace | For days when you want to stay.
periscopio | Periscope | Something is out there. It waved.
ancla_vieja | Old anchor | A starfish has claimed it.
pecera_medusa | Jellyfish tank | Up, down, up, down.
# Flower Fair
disco_girasol | Sunflower discus | 4 | r | 12 22 | .52 | tranquilo | dia | It always turns to the sun.
clavel | Carnation betta | 2 | r | 5 9 | .28 | tranquilo | | Red ruffles all the way down.
hortensia | Hydrangea fish | 1 | r | 4 9 | .16 | nervioso | | Blue or pink, depending on the river.
corona_orquideas | Orchid crown | The national flower, eight times.
ramillete | Silletero corsage | Fresh from Santa Elena.
clip_girasol | Sunflower clip | It follows the sun. And you.
silleta_florida | Flower silleta | Seventy kilos of flowers and pride.
balde_girasoles | Bucket of sunflowers | Three suns for a gray day.
mariposas_papel | Paper butterflies | They came for the flowers.
# Qixi
koi_amantes | Lovers' koi | 5 | l | 40 80 | .86 | tirones | noche | They meet once a year. Today counts.
koi_urraca | Magpie koi | 3 | l | 25 55 | .42 | tirones | | It is building a bridge.
hilo_estrella | Star-thread minnow | 1 | l | 2 5 | .14 | nervioso | noche | A stitch from the sky.
capa_lactea | Milky Way cape | The Weaver Girl made it in one night.
diadema_urraca | Magpie tiara | Two birds holding one heart.
nudo_rojo | Red love knot | Tied so it never comes loose.
puente_urracas | Magpie bridge | Seven magpies so two people can meet.
telar | Little loom | It weaves clouds at sunset.
frasco_estrellas | Jar of stars | Open it only in the dark.
# Lighthouse
brujula | Compass fish | 3 | l | 12 24 | .42 | tranquilo | | It always swims north.
franjas_faro | Lighthouse loach | 2 | r | 10 22 | .3 | nervioso | | Red, white, red, white.
gaviota | Seagull ray | 4 | r | 50 95 | .58 | tirones | dia | It will steal your sandwich.
gorro_capitan | Captain's hat | You have the helm.
sueter_marinero | Sailor sweater | Stripes and a small red bow.
bufanda_faro | Lighthouse scarf | So we can see you from far away.
farito | Little lighthouse | It turns all night. Someone is coming home.
barco_botella | Ship in a bottle | Nobody knows how it got in.
salvavidas | Life ring | Just in case the rug floods.
# Camping
fogata | Campfire fish | 4 | r | 10 20 | .55 | tirones | noche | Warm to the touch.
malvavisco | Marshmallow puffer | 1 | l | 4 9 | .16 | tranquilo | | A little toasted on one side.
cielo_nocturno | Night-sky fish | 2 | l | 10 22 | .3 | tranquilo | noche | Count its stars.
gorro_lana | Camp beanie | Knitted for cold nights.
linterna_frontal | Headlamp | Do not look at me when you talk!
camisa_cuadros | Flannel shirt | It smells like the campfire.
carpa | Little tent | Room for two and a blanket.
fogata | Campfire | Marshmallows not included.
linterna_camping | Camp lantern | For stories after dark.
# Sewing workshop
retazo | Patchwork fish | 3 | l | 14 28 | .4 | tranquilo | | Not one scrap was wasted.
boton | Button fish | 1 | r | 2 5 | .14 | nervioso | | It is always getting lost.
cinta_metrica | Tape-measure eel | 2 | r | 30 100 | .32 | tirones | | Exactly one meter. It checked.
collar_botones | Button necklace | One from every old shirt.
alfiletero | Pincushion hat | Careful with hugs.
chaleco_retazos | Patchwork vest | Five fabrics, one good idea.
maquina_coser | Sewing machine | It hums while it works.
maniqui | Dress form | The skirt is almost done.
hilos_colores | Thread spools | Pink runs out first.
# Qipao atelier
betta_qipao | Qipao betta | 4 | l | 6 12 | .55 | tirones | noche | Red silk, gold flowers and a side slit.
boton_nudo | Knot-button cory | 2 | l | 4 8 | .22 | tranquilo | | Three little knots keep it closed.
guppy_seda | Silk-swatch guppy | 1 | l | 3 6 | .14 | nervioso | | Smooth as a brand-new qipao.
qipao_rojo | Red silk qipao | Made to measure, with gold trim.
diadema_perlas | Pearl hairband | Shanghai, 1930. The band is about to play.
cuello_pankou | Knot-button collar | Tied by hand, one loop at a time.
maniqui_qipao | Qipao dress form | One more fitting and it is done.
rollos_seda | Silk rolls | Six colors. Choosing is the hard part.
abanico_pie | Peony fan | Painted silk on a rosewood stand.
# Suzhou gardens
koi_jardin | Lattice koi | 4 | l | 25 55 | .6 | pesado | | A garden window swam away.
disco_luna | Moon-gate discus | 3 | l | 10 20 | .42 | tranquilo | | Look through it. There is a garden inside.
taihu | Taihu silverfish | 1 | l | 5 11 | .13 | nervioso | | Clear as water, from the great lake.
horquilla_glicinia | Wisteria hairpin | It sways when you turn your head.
qipao_glicinia | Wisteria qipao | Pale silk with lilac flowers.
cuello_nube | Cloud collar | Embroidered on both sides, Suzhou style.
roca_taihu | Taihu scholar's rock | Water needed a thousand years to carve it.
lampara_celosia | Lattice lamp | Garden shadows on the wall.
bordado_gato | Silk embroidered cat | Double-sided. It has a cat on the back too.
# Mid-Autumn moon
dorado_change | Moon lady goldfish | 5 | l | 14 28 | .8 | tranquilo | noche | It floated down from the moon with its ribbons.
conejo_jade | Jade rabbit fish | 3 | l | 9 18 | .4 | saltarin | noche | It hears you before you cast.
pomelo | Pomelo puffer | 1 | l | 6 13 | .2 | tranquilo | | Round, green and sweet inside.
orejas_conejo | Jade rabbit ears | Soft, white and straight from the moon.
tiara_luna | Moon tiara | A full moon for your forehead.
traje_change | Moon lady robe | Light enough to float away.
caja_mooncakes | Mooncake box | Lotus, red bean and one with egg yolk.
conejo_mortero | Moon rabbit | It has been pounding since last autumn.
lampara_luna | Full moon lamp | With a branch of sweet osmanthus.
# Xi'an and the clay army
guerrero | Terracotta fish | 4 | l | 25 50 | .62 | pesado | | Two thousand years on guard.
biangbiang | Biangbiang noodle eel | 2 | l | 40 90 | .38 | saltarin | | One noodle, as wide as a belt.
granada | Pomegranate fish | 1 | l | 5 11 | .17 | tranquilo | | Red seeds, a little crown.
mono_guerrero | Warrior topknot | Tied to the side, as in the army.
armadura_qin | Clay army armor | Every plate is sewn on by hand.
clip_granada | Pomegranate clip | From the trees outside the city wall.
guerrero_terracota | Terracotta warrior | He blinks when nobody is looking.
pagoda_ganso | Big Wild Goose Pagoda | Little, but with all of its floors.
biangbiang_mian | Biangbiang noodles | Hot chili oil on top. Listen to it sizzle.
# A night in Tang Chang'an
koi_sancai | Sancai-glaze koi | 5 | l | 35 75 | .85 | pesado | | Amber, green and cream, still dripping.
pipa | Pipa fish | 3 | l | 20 42 | .45 | tirones | noche | Four strings and one sad song.
dama_tang | Court lady goldfish | 2 | l | 8 16 | .28 | tranquilo | | Rosy cheeks and a very tall bun.
vestido_tang | Tang court dress | High waist, long ribbons.
peinado_tang | Tang updo | It took three friends and forty pins.
flor_frente | Forehead flower | A red petal, painted before the party.
caballo_sancai | Sancai horse | Glazed in three colors, ready to trot.
pipa_laud | Pipa | Big pearls, small pearls, falling on jade.
farol_palacio | Palace lantern | Silk panels and long red tassels.
# Luoyang peonies
diosa_luo | Luo River spirit fish | 5 | l | 30 65 | .82 | tirones | | A poet saw it once and never forgot.
oranda_tinta | Ink peony oranda | 3 | l | 10 20 | .4 | tranquilo | | The dark peony is the rarest one.
camaron_banquete | Water banquet shrimp | 1 | l | 4 9 | .16 | nervioso | | Course number nine of twenty-four.
corona_peonias | Peony crown | In April the whole city is in bloom.
bata_peonia | Peony robe | One peony on every fold.
collar_peonias | Peony garland | Fresh from the garden.
peonia_maceta | Potted peonies | Three flowers, all of them showing off.
biombo_peonia | Peony screen | Painted on gold paper, in three panels.
pasteles_peonia | Peony pastries | Flaky petals. Almost too pretty to eat.
# Liuyang fireworks
guppy_fuego | Night-sky guppy | 4 | l | 4 8 | .5 | tirones | noche | Its tail goes off in every color.
tetra_chispa | Sparkler tetra | 1 | l | 2 5 | .15 | nervioso | noche | Hold it by the other end.
cohete | Rocket loach | 2 | l | 10 22 | .35 | saltarin | | Light the fuse and step back.
diadema_fuegos | Fireworks headband | Two bursts that never fade.
gafas_chispas | Sparkle glasses | Everything looks like New Year.
collar_petardos | Firecracker necklace | Do not wear it near candles.
fuente_fuegos | Fireworks fountain | Safe indoors. We checked twice.
sarta_petardos | Firecracker string | Loud, red and good luck.
caja_fuegos | Box of fireworks | Straight from Liuyang, where they are made.
# Urumqi bazaar
pez_atlas | Atlas silk fish | 4 | l | 18 36 | .58 | tirones | | Every scale is a different dye.
raya_nan | Naan ray | 2 | l | 20 40 | .36 | pesado | | Golden, crispy and stamped by hand.
pasa | Raisin minnow | 1 | l | 3 7 | .14 | nervioso | | Dried in the Turpan sun.
doppa | Doppa cap | Four corners, all of them embroidered.
vestido_atlas | Atlas silk dress | Made for spinning.
clip_uvas | Grape clip | Picked from the vine over the patio.
torre_nan | Stack of naan | Four, because three is never enough.
puesto_frutos | Dried fruit stall | Raisins, apricots, walnuts. Try one.
dutar | Dutar | Two strings are plenty.
# Snow on the Tianshan
betta_loto_nieve | Snow lotus betta | 5 | l | 7 13 | .78 | tirones | | It only opens above the clouds.
pez_camello | Camel fish | 3 | l | 22 44 | .46 | pesado | | Two humps. It never gets thirsty.
trucha_tianchi | Heavenly Lake trout | 2 | l | 20 45 | .38 | saltarin | | Cold, clean and very fast.
loto_nieve | Snow lotus | It grows where nobody else dares.
gorro_piel | Mountain fur hat | Warm at forty below.
bufanda_ruta | Silk Road scarf | It has seen every market on the way.
camellito | Little camel | Resting. It is a long road.
melones_hami | Hami melons | So sweet they need no dessert.
te_leche | Milk tea kettle | Salty, hot and good after the snow.
# Chaoshan kungfu tea
mosaico | Porcelain mosaic fish | 4 | l | 20 42 | .6 | tranquilo | | Made from a hundred broken bowls.
bailarin_yingge | Yingge dancer fish | 3 | l | 16 34 | .48 | saltarin | | Two sticks, one drum and no fear.
bola_res | Beef ball puffer | 1 | l | 5 11 | .22 | saltarin | | It really bounces.
sombrero_yingge | Yingge hat | A hero of the marsh, on parade day.
traje_yingge | Yingge costume | Stamp, turn and hit the sticks.
pintura_yingge | Yingge face paint | Brave face, on purpose.
te_gongfu | Kungfu tea set | Three cups, however many you are.
gallo_mosaico | Porcelain rooster | Cut from bowls, piece by piece.
hotpot_res | Beef hotpot | Eight seconds for the beef. No more.
# Zhuhai seaside
doncella_perla | Pearl maiden fish | 5 | l | 44 72 | .76 | tranquilo | | Carries one pearl and will not say who it is for.
pez_puente | Long bridge fish | 3 | l | 50 88 | .68 | pesado | | Goes from one side to the other. That is the whole plan.
ostra_globo | Garlic oyster puffer | 1 | l | 9 17 | .24 | tranquilo | | Straight off the grill, with extra garlic.
corona_perla | Seashell crown | Five shells and the best pearl of the bay.
vestido_olas | Wave dress | The tide comes in around your knees.
cuello_marinero | Pearl sailor collar | A big blue collar, a pink bow and one pearl.
estatua_perla | Fisher maiden statue | She lifts her pearl over the water, rain or shine.
concha_lampara | Clam pearl lamp | The pearl glows slowly, like it is breathing.
cesta_playa | Beach tote | Towel, sandals, and still a little sand inside.
# Shanghai jazz
torre_perla | Pearl tower fish | 4 | l | 48 80 | .74 | nervioso | noche | Lights up at seven, exactly.
trompeta_jazz | Trumpet fish | 3 | l | 30 52 | .58 | saltarin | | Hums an old Shanghai tune, a little off key.
xiaolongbao | Soup dumpling puffer | 2 | l | 10 18 | .34 | tranquilo | | Careful. The soup is inside.
sombrero_fedora | Feathered fedora | For walking slowly along the Bund.
boa_plumas | Feather boa | One turn around the neck and the band starts.
vestido_deco | Deco dress | Gold fans, and a fringe that dances by itself.
torre_oriental | Pearl tower lamp | The lights go up, one ball at a time.
vaporera | Dumpling steamer | Two for you, one for later.
microfono_jazz | Jazz microphone | Tap it twice before you sing.
# Chengdu teahouse
pez_panda | Panda fish | 5 | l | 38 64 | .8 | pesado | | Eats bamboo for twelve hours, then takes a nap.
cambia_caras | Face-changing fish | 4 | l | 32 54 | .72 | nervioso | | Blink and it has another face.
mapo | Mapo tofu fish | 2 | l | 9 16 | .32 | saltarin | | Soft, square and a little spicy.
gorro_panda | Panda hat | Two ears and a sprout of bamboo on top.
mascara_sichuan | Opera half mask | Red for the brave ones. There are more underneath.
chaqueta_bambu | Bamboo jacket | A little forest with two gold buttons.
panda_bambu | Bamboo-munching panda | Lunch started this morning and it is not over.
gaiwan | Lidded tea bowl | Tilt the lid and the leaves stay in.
silla_bambu | Bamboo armchair | It creaks a bit. That is how you know it is good.
# Harbin ice festival
pez_hielo_luz | Ice palace fish | 5 | l | 52 86 | .8 | tirones | noche | Built in December and gone by March.
tanghulu | Tanghulu fish | 2 | l | 24 40 | .38 | saltarin | | Five hawthorns in sugar, still crunchy.
salchicha | Smoked sausage loach | 1 | l | 18 32 | .26 | tranquilo | | Smells of fruitwood smoke from far away.
orejeras_tanghulu | Tanghulu earmuffs | Sweet on top, fluffy on the sides.
abrigo_dongbei | Flowered padded coat | Grandma's cotton, and the biggest flowers she had.
cuello_pompones | Snowball collar | White fluff, a red bow and two pompoms.
farol_hielo | Ice lantern tower | It changes color and never melts in here.
palo_tanghulu | Tanghulu stand | Hawthorn, orange and grape. Take a stick.
pinguino_mochila | Backpack penguin | Out for the daily walk, with everything it needs.
# Pumpkin patch
calabaza | Pumpkin puffer | 3 | l | 12 26 | .44 | pesado | | Picked this morning. It still has a leaf on.
mazorca | Corn cob loach | 1 | r | 14 28 | .2 | tranquilo | | Every scale is a kernel.
tarta_raya | Pumpkin pie ray | 2 | l | 20 38 | .34 | pesado | | Smells of cinnamon when it swims by.
gorro_calabaza | Pumpkin hat | A perfect fit, once you scoop out the seeds.
sueter_hojas | Falling leaves sweater | For the first cold morning of the year.
guirnalda_hojas | Autumn leaf garland | We picked the prettiest ones off the ground.
escalera_cosecha | Harvest ladder | Pumpkins, apples and three sunflowers on top.
cajon_calabazas | Pumpkin crate | Five colors, and no two the same shape.
pastel_calabaza | Pumpkin pie | Still warm, with a cloud of cream.
# Halloween night
fantasmita | Bedsheet ghost fish | 4 | l | 24 44 | .6 | nervioso | noche | It says boo, very quietly.
pez_murcielago | Vampire bat fish | 3 | r | 16 32 | .5 | tirones | noche | Two tiny fangs. It only bites mangoes.
caramelo | Candy swirl fish | 1 | l | 5 11 | .18 | saltarin | | Trick or treat? Treat, please.
sombrero_bruja | Witch hat | It bends at the tip, like the good ones do.
capa_vampiro | Vampire cape | Very elegant. Home before sunrise.
gafas_murcielago | Bat-wing glasses | They flap a little when you laugh.
caldero | Bubbling cauldron | It is only soup. We think.
calabaza_farol | Jack-o'-lanterns | Three smiles, and a candle in each one.
murcielagos_papel | Paper bats | They flap, but they never leave.
# Mushroom forest
amanita | Toadstool puffer | 3 | l | 9 18 | .42 | tranquilo | | Pretty to look at. Not for the soup.
medusa_seta | Glowcap jellyfish | 4 | l | 14 30 | .56 | tranquilo | noche | It lights the path back home.
erizo | Hedgehog loach | 2 | r | 10 20 | .3 | nervioso | | Rolls into a ball if you look too long.
gorro_seta | Toadstool cap | Someone small could live under it.
vestido_setas | Mushroom dress | Moss green, with a few toadstools growing on it.
bufanda_helecho | Fern scarf | One end is still uncurling.
setas_luz | Glowing mushrooms | They breathe a little light, in and out.
casita_seta | Mushroom cottage | Round door, tiny window, and somebody is home.
zorro_dormido | Sleeping fox | It followed us home and fell asleep.
# Cat café
pez_calico | Calico cat koi | 5 | l | 30 56 | .74 | nervioso | | Comes when you call. Only if it wants to.
ovillo | Yarn ball puffer | 2 | r | 8 16 | .3 | saltarin | | Do not pull the end.
galleta_pez | Fish cookie | 1 | l | 5 10 | .16 | tranquilo | | Baked for the cats. They shared one.
diadema_gato | Ginger cat ears | They match, which is the point.
sueter_huellas | Paw print sweater | Somebody walked all over it.
collar_espina | Fishbone necklace | A present from a very proud cat.
arbol_gato | Cat tower | One on top, one inside. It is always full.
gato_cojin | Napping ginger cat | Your lap was taken, so it chose the cushion.
latte_gato | Cat latte | Drink slowly. It is looking at you.
"""

# Peces que no son de ningún set: llenan el Magdalena desde que los chinos se fueron al lago. Van al final de
# PECES_2027, en el orden de peces_magdalena.py, para no correr los de los sets. El primer dato es su fecha.
EXTRAS = """
ya | mochila_arhuaca | Arhuaca-bag fish | 2 | r | 9 16 | .32 | tranquilo | | Woven one thought at a time, high in the Sierra.
ya | jeep_yipao | Yipao jeep fish | 4 | r | 28 50 | .68 | nervioso | dia | Coffee, plantains, a sofa. There is always room.
ya | hamaca_pez | Hammock fish | 2 | r | 14 26 | .28 | tranquilo | | It only swims after its nap.
ya | manati_rio | Magdalena manatee | 5 | r | 180 300 | .72 | tranquilo | amanecer | It carries its own garden. Say hello and let it pass.
ya | gaita | Gaita-flute fish | 3 | r | 20 38 | .46 | saltarin | | Five holes and a feather. The whole river dances.
ya | poporo | Golden poporo fish | 5 | r | 24 40 | .76 | tirones | | Shaped by Quimbaya hands. Still shining.
ya | bocadillo | Bocadillo fish | 1 | r | 6 12 | .18 | nervioso | | Guava paste in a leaf. Better with cheese.
ya | filigrana | Filigree fish | 3 | r | 12 22 | .44 | nervioso | | Silver thread from Mompox, curl by curl.
ya | guardian_piedra | Stone guardian | 4 | r | 30 52 | .66 | tranquilo | | It has kept the valley for two thousand years. Nice teeth.
ya | sal_zipaquira | Salt-cathedral fish | 3 | r | 18 34 | .48 | tranquilo | noche | Cut from salt, lit from inside.
ya | ajiaco | Ajiaco puffer | 2 | r | 10 18 | .34 | saltarin | | Three kinds of potato and a corncob. Cream on top.
2027-08-30 | cometa_pez | Plaza-kite fish | 2 | r | 14 28 | .36 | saltarin | dia | August wind in the plaza. Hold the string.
2027-09-06 | oso_anteojos | Spectacled-bear puffer | 4 | r | 26 46 | .7 | tirones | | The only bear in the Andes. It dresses up for it.
2027-09-06 | almojabana | Almojábana fish | 1 | r | 5 10 | .16 | tranquilo | | Warm cheese bread. Gone by breakfast.
2027-09-13 | guadua | Guadua fish | 1 | r | 10 20 | .2 | tranquilo | | It grows a little while you look at it.
2027-09-20 | palenquera | Fruit-basket fish | 3 | r | 16 30 | .46 | saltarin | dia | Everything balanced, and she is still dancing.
2027-09-27 | pico_sonoro | Picó sound-system fish | 4 | r | 28 50 | .72 | nervioso | noche | You hear it three towns before you see it.
2027-09-27 | titi_cabeciblanco | Cotton-top tamarin fish | 3 | r | 12 22 | .5 | saltarin | | It lives only in Colombia. That hair is natural.
2027-10-04 | nevado_cocuy | Snow-peak fish | 5 | r | 34 60 | .76 | tirones | amanecer | A piece of the Cocuy, with its own small lagoon.
2027-10-11 | tatacoa | Starry-desert fish | 5 | r | 32 56 | .78 | tirones | noche | Red earth below, the Milky Way above.
2027-10-11 | raspao | Raspao fish | 1 | r | 5 11 | .18 | nervioso | | Shaved ice, three syrups, condensed milk. Eat fast.
"""

PUNTOS = {1: 2, 2: 3, 3: 6, 4: 12, 5: 25}
PESO = {1: 5, 2: 3, 3: 1.5, 4: 1.2, 5: 0.3}
PRECIO_ZONA = {"cuerpo": 170, "cabeza": 130, "cuello": 100, "cara": 90}
PRECIO_ESPACIO = {"izquierda": 170, "derecha": 160, "rincon": 150, "frente": 130, "colgante": 130, "techo": 130, "estante": 120, "repisa": 120, "mesa": 110}
DONDE = {"techo": "techo", "colgante": "techo"}
VISTA = {"cuerpo": -60, "cuello": -51, "cabeza": 1, "cara": -29}
# Milisegundos por cuadro. Lo que no está aquí cambia cada 500.
RITMO = {"nube_lluvia": 420, "copos_papel": 900, "planta_ojos": 1100, "columpio": 650, "fogata": 170, "gramofono": 160, "proyector": 130, "maquina_coser": 180, "farito": 700, "hamaca": 1100, "tela_anil": 700, "helecho_colgante": 900, "carretilla_flores": 1100, "balde_girasoles": 1300, "botas_lluvia": 900, "paloma_mensajera": 900, "reloj_cucu": 500, "reloj_arena": 900, "frasco_estrellas": 700, "colmena": 260, "cajon_lavanda": 600, "fuente_piedra": 200, "bote_dragon": 620, "mariposas_papel": 480, "movil_libelulas": 380, "estanque_lotos": 600, "farol_loto": 420, "farol_conejo": 600, "bonsai_cerezo": 800, "leon_bailarin": 420, "confeti": 380, "terrario": 1400, "tetera_barro": 420, "plato_zongzi": 420, "lampara_celosia": 1300, "conejo_mortero": 320, "lampara_luna": 1500, "biangbiang_mian": 420, "farol_palacio": 700, "fuente_fuegos": 170, "camellito": 700, "te_leche": 420, "te_gongfu": 420, "hotpot_res": 380, "concha_lampara": 1500, "torre_oriental": 420, "vaporera": 420, "panda_bambu": 420, "gaiwan": 520, "farol_hielo": 1100, "pinguino_mochila": 380, "pastel_calabaza": 420, "caldero": 260, "calabaza_farol": 320, "murcielagos_papel": 420, "setas_luz": 1500, "zorro_dormido": 1300, "arbol_gato": 480, "gato_cojin": 1300, "latte_gato": 520}
# Casi siempre quietas: hacen su gesto y vuelven al primer cuadro.
GESTO = {"tucan_percha": 6100, "ardilla": 5300, "jaguar_peluche": 7300, "casita_pajaros": 6700, "marimonda": 4300, "pajaro_cuerda": 5900, "leon_bailarin": 6500, "paloma_mensajera": 4700, "conejo_mortero": 3700, "camellito": 5700, "pinguino_mochila": 4900}


def leer():
    semanas = []
    for l in SEMANAS.strip().splitlines():
        if l.startswith("# "):
            semanas.append({"tema": l[2:], "filas": []})
        else:
            semanas[-1]["filas"].append([c.strip() for c in l.split("|")])
    return semanas


def pez(f, dia):
    id, nombre, rareza, lugar_, cm, fuerza, estilo, cuando, nota = f
    p = {"id": id, "nombre": nombre, "lugar": {"l": "lago", "r": "rio"}[lugar_], "puntos": PUNTOS[int(rareza)], "peso": PESO[int(rareza)], "rareza": int(rareza), "cm": [int(c) for c in cm.split()], "fuerza": float(fuerza), "estilo": estilo, "fecha": dia}
    if cuando:
        p["cuando"] = {"lluvia": True} if cuando == "lluvia" else {"hora": {"noche": ["atardecer", "noche"], "dia": ["dia", "atardecer"], "amanecer": ["amanecer", "dia"]}[cuando]}
    return p, nota


def main():
    semanas = leer()
    ids = [list(P), list(A), list(D)]
    assert len(semanas) == 52, len(semanas)
    peces, notas, catalogo, lista, colecciones = [], {}, [], [], []
    for i, s in enumerate(semanas):
        dia = FECHAS.get(s["tema"]) or str(INICIO + timedelta(weeks=i))
        f = s["filas"]
        for k in range(3):
            assert [x[0] for x in f[k * 3 : k * 3 + 3]] == ids[k][i * 3 : i * 3 + 3], (s["tema"], k)
        for x in f[:3]:
            p, nota = pez(x, dia)
            peces.append(p)
            notas[p["id"]] = nota
        grupo = []
        if i + 1 in CUARTOS and (ASSETS / f"tienda/cuarto_{CUARTOS[i + 1][0]}.png").exists():
            id, nombre, texto = CUARTOS[i + 1]
            catalogo.append({"id": id, "tipo": "cuarto", "nombre": nombre, "precio": 900, "fecha": dia, "semana": 99, "arte": f"tienda/cuarto_{id}.png", "texto": texto})
            grupo.append(id)
        for tipo, filas in (("decoracion", f[6:]), ("accesorio", f[3:6])):
            for id, nombre, texto in filas:
                precio = PRECIO_ESPACIO[D[id][0]] if tipo == "decoracion" else PRECIO_ZONA[A[id][0]]
                pre = "deco" if tipo == "decoracion" else "acc"
                catalogo.append({"id": id, "tipo": tipo, "nombre": nombre, "precio": precio, "fecha": dia, "semana": 99, "arte": f"tienda/{pre}_{id}.png", "texto": texto})
                grupo.append(id)
        lista.append({"fecha": dia, "tema": s["tema"]})
        colecciones.append([s["tema"], grupo])
    extras = [[c.strip() for c in l.split("|")] for l in EXTRAS.strip().splitlines()]
    assert [e[1] for e in extras] == peces_magdalena.NUEVOS
    lunes = {s["fecha"] for s in lista}
    for dia, *f in extras:
        p, notas[f[0]] = pez(f, YA if dia == "ya" else dia)
        assert p["fecha"] in lunes and p["lugar"] == "rio", p
        peces.append(p)
    todos = [c["id"] for c in catalogo]
    assert len(todos) == len(set(todos)), [t for t in todos if todos.count(t) > 1]
    nombres = [p["nombre"] for p in peces]
    assert len(nombres) == len(set(nombres))

    def tabla(nombre, d, nota=""):
        filas = ",\n".join(f"    {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}" for k, v in d.items())
        return f"{nota}export const {nombre} = {{\n{filas}\n}};\n"

    def arreglo(nombre, l, nota=""):
        return f"{nota}export const {nombre} = [\n" + ",\n".join("    " + json.dumps(x, ensure_ascii=False) for x in l) + "\n];\n"

    anim = {}
    for id, (e, w, h, n, _) in D.items():
        if n > 1:
            anim[id] = [n, RITMO.get(id, 500), GESTO.get(id, 0)]
    con_pie = [id for id, (z, _) in A.items() if z == "cuello" and (ASSETS / f"tienda/acc_{id}_sentado.png").exists()]
    texto = "\n".join(
        [
            "// Generated by herramientas/arte/calendario_2027.py. Change that file, not this one.\n// 52 sets of 3 fish, 3 accessories and 3 decorations, and 24 rooms: seven sets on December 28, 2026, then one every Monday from January 4 to November 8, 2027.\n",
            arreglo("SEMANAS_2027", lista),
            arreglo("PECES_2027", peces, "// They start biting on `fecha` (pesca.js). Three per set, in order; the Magdalena extras come last.\n"),
            tabla("NOTAS_PECES_2027", notas),
            arreglo("CATALOGO_2027", catalogo),
            arreglo("COLECCIONES_2027", colecciones),
            tabla("DECOS_2027", {id: lugar(id) for id in D}, "// Top-left corner in the 360×160 room.\n"),
            tabla("ESPACIO_2027", {id: D[id][0] for id in D}, "// Decorations with the same spot take turns.\n"),
            tabla("ANIM_2027", anim, "// [frames, ms per frame, pause]. With a pause it stays still and plays once every `pause` ms.\n"),
            tabla("TAM_2027", {id: list(Image.open(ASSETS / f"tienda/deco_{id}.png").size) for id in D}),
            tabla("ZONA_2027", {id: z for id, (z, _) in A.items()}),
            f"// Neck items drawn behind Baozi's stretched foot.\nexport const TRAS_EL_PIE_2027 = {json.dumps(con_pie)};\n",
            f"export const DONDE_2027 = {json.dumps({id: DONDE.get(D[id][0], 'piso') for id in D})};\n",
            f"export const VISTA_2027 = {json.dumps({id: VISTA[z] for id, (z, _) in A.items()})};\n",
        ]
    )
    (RAIZ / "js/calendario2027.js").write_text(texto)
    print(len(peces), "peces,", len(catalogo), "cosas de tienda")


if __name__ == "__main__":
    main()
