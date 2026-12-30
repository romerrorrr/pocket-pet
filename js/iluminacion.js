// Fuentes en píxeles nativos (no se deducen de nombres ni del color del fondo).
// Los colores y centros de los faroles se comprobaron contra sus sprites prendido/apagado.
// [x, y, RGB] local al farol; segundo valor: color de la lámpara de la ventana, o null.
const cal = [255, 214, 155], fuego = [255, 155, 75], rojo = [255, 131, 88], rosa = [255, 178, 205];
export const LUZ_CUARTOS = {
    depto: [[9,25,[255,229,182]],cal],
    te: [[10,22,rojo],[255,225,162]],
    bote: [[10,24,[255,215,136]],cal],
    cabana: [[10,24,[255,222,151]],cal],
    finca: [[10,22,[255,226,160]],cal],
    guatape: [[10,24,[255,213,153]],[255,229,177]],
    cartagena: [[10,24,[255,213,153]],[255,215,130]],
    chunjie: [[10,22,rojo],[255,146,100]],
    ceramica: [[13,31,[255,226,166]],null],
    expreso: [[10,21,[255,162,105]],null],
    observatorio: [[10,24,[255,222,163]],null],
    libreria: [[10,22,[255,192,130]],[255,226,148]],
    panaderia: [[10,19,[255,185,133]],cal],
    ovni: [[10,20,[255,223,137]],[209,179,255]],
    correo: [[10,21,[238,248,228]],[201,228,187]],
    discos: [[10,19,[255,190,109]],[255,210,116]],
    invernadero: [[9,20,[255,239,185]],[224,246,198]],
    pintura: [[10,19,[231,241,255]],[255,210,178]],
    barichara: [[10,20,[255,198,134]],cal],
    wuzhen: [[10,24,[255,244,208]],[255,236,198]],
    relojeria: [[9,18,[255,208,121]],[211,233,171]],
    arbol: [[10,21,[255,211,120]],cal],
    botica: [[10,20,[219,247,185]],[206,239,182]],
    heladeria: [[10,19,[255,184,213]],rosa],
    tayrona: [[10,21,[255,201,119]],[255,210,145]],
    submarino: [[10,24,[255,199,152]],[255,175,142]],
    faro: [[10,23,[255,228,165]],[239,239,222]],
    costura: [[10,21,[255,212,197]],[255,188,200]],
    suzhou: [[10,21,[255,231,184]],[215,182,252]],
    xian: [[10,21,[255,157,108]],[255,210,151]],
    urumqi: [[11,20,[255,235,174]],[255,203,126]],
    chaoshan: [[10,21,[255,235,183]],[208,239,186]],
    zhuhai: [[10,24,[255,237,191]],[255,236,189]],
    shanghai: [[10,25,[255,244,200]],[255,213,137]],
    chengdu: [[10,20,[255,171,92]],[255,223,150]],
    harbin: [[10,25,[205,236,255]],[255,232,181]]
};
export const luzCuarto = id => LUZ_CUARTOS[id] || LUZ_CUARTOS.depto;

// Foco: [x, y, radio, color RGB, fuerza] en el arte base.
// El rectángulo emite preserva únicamente los píxeles visibles de la fuente.
const foco = (x,y,r,c,f=.65) => [x,y,r,c,f];
const luz = (focos, emite, variacion = null) => ({focos,emite,variacion});
const bombillos = [
    [3,3,[255,214,120]], [9,6,[246,150,170]], [15,7,[150,214,200]], [21,7,[255,190,110]],
    [27,5,[255,214,120]], [33,2,[246,150,170]], [39,4,[150,214,200]], [45,6,[255,190,110]],
    [51,7,[255,214,120]], [57,6,[246,150,170]], [63,5,[150,214,200]], [69,2,[255,190,110]]
];
export const LUCES_DECORACION = {
    ovni: luz([foco(8,3,14,[172,227,240],.38),foco(3,8,12,[255,214,98],.36),foco(7,8,12,[140,239,140],.36),foco(11,8,12,[255,143,190],.36)], [[4,1,11,4,500],[3,8,3,8],[7,8,7,8],[11,8,11,8]],"ovni"),
    luces: luz(bombillos.map(([x,y,c])=>foco(x,y,15,c,.32)), bombillos.map(([x,y])=>[x,y,x,y])),
    farolitos: luz([8,22,36,50].map(x=>foco(x,Math.round(1+3*Math.sin(Math.PI*x/57))+7,23,rojo,.56)), [[4,4,12,13],[18,5,26,16],[32,5,40,16],[46,4,54,13]]),
    estufa: luz([foco(12,19,36,fuego,.76)], [[6,15,19,22,440]], "fuego"),
    lampara_ovni: luz([foco(19,25,39,[146,247,133],.73),foco(19,7,14,[168,249,213],.43)], [[8,17,30,43,440],[12,2,24,12,460]]),
    rana_frasco: luz([foco(9,9,17,[151,241,146],.31)], [[5,5,14,13,460]]),
    farol_conejo: luz([foco(19,27,36,[255,191,137],.74)], [[6,2,14,25,480],[10,21,31,34,480]]),
    faroles_colgantes: luz([foco(5,17,24,[244,158,211],.6),foco(13,27,25,[255,216,119],.65),foco(6,37,23,[255,144,94],.6)], [[1,10,10,23,430],[8,20,18,33,430],[1,31,12,44,430]]),
    farol_loto: luz([foco(16,7,26,[255,181,136],.64),foco(16,13,22,rosa,.42)], [[13,1,19,10,430],[3,8,28,15,480]],"fuego"),
    proyector: luz([foco(2,16,27,[255,230,166],.61)], [[0,12,5,20,380]],"proyector"),
    pecera_medusa: luz([foco(9,9,23,[139,211,255],.44),foco(9,8,12,[255,174,227],.27)], [[2,2,15,15,440]]),
    frasco_estrellas: luz([foco(8,10,19,[180,199,255],.48)], [[3,4,12,16,490]]),
    farito: luz([foco(15,8,34,[255,231,155],.65)], [[12,4,18,14,460]],"faro"),
    fogata: luz([foco(17,9,42,fuego,.86)], [[9,0,25,15,420]],"fuego"),
    linterna_camping: luz([foco(7,9,23,[255,219,131],.68)], [[4,5,10,14,420]]),
    lampara_celosia: luz([foco(9,11,29,[255,200,126],.72)], [[4,4,13,16,470]]),
    lampara_luna: luz([foco(16,13,42,[255,228,155],.73)], [[3,2,28,27,500]]),
    farol_palacio: luz([foco(8,19,34,[255,191,119],.73)], [[3,7,12,29,425]]),
    fuente_fuegos: luz([foco(17,24,35,[255,202,112],.65),foco(17,12,24,[255,226,168],.35)], [[12,19,22,34,430]],"fuego"),
    hotpot_res: luz([foco(20,17,17,[255,159,91],.32)], [[16,15,24,19,420]]),
    concha_lampara: luz([foco(18,18,36,[255,190,219],.76)], [[5,4,30,29,500]],"concha"),
    torre_oriental: luz([foco(14,12,23,[255,172,218],.55),foco(14,28,32,[255,155,201],.68)], [[9,4,19,19,430],[5,22,23,34,430]],"torre"),
    farol_hielo: luz([foco(15,10,25,[188,229,255],.53),foco(15,28,36,[179,216,255],.66)], [[5,2,24,39,475]],"hielo"),
    caldero: luz([foco(17,33,46,fuego,.74),foco(17,10,42,[150,246,130],.6)], [[8,29,25,37,420],[6,7,28,14,430]],"fuego"),
    calabaza_farol: luz([foco(19,12,46,[255,190,96],.8),foco(6,13,24,[255,190,96],.42),foco(32,13,24,[255,190,96],.42)], [[12,7,24,15,560],[2,11,9,15,560],[28,11,34,16,560]],"fuego"),
    setas_luz: luz([foco(13,9,44,[126,238,218],.7),foco(27,16,34,[126,238,218],.55)], [[3,1,23,10,440],[19,10,35,17,440],[0,16,10,21,440]],"seta"),
    casita_seta: luz([foco(23,29,32,[255,221,140],.55)], [[20,26,26,32,560]])
};

// Luz decorativa inherente a muebles/arquitectura. Posición absoluta para el cuarto principal,
// origen del recorte de Our Room si ese mismo objeto es movible allí. El fuego conserva rescoldo al dormir.
const fijo = (mueble,origen,focos,emite,tipo="electrica") => ({mueble,origen,focos,emite,tipo});
const arbol = Array.from({length:9},(_,i)=>166+i*9).map(x=>foco(x,31+Math.round(6*Math.sin((x-160)/80*Math.PI)),17,cal,.37));
const discos = Array.from({length:10},(_,i)=>251+i*8).map(x=>foco(x,15+Math.round(4*Math.sin(Math.PI*((x-247)%39)/39)),17,[[255,213,139],[168,228,213],[248,172,114]][Math.floor(x/8)%3],.34));
const reflectores = [24,72,120,168,216,264,312,359].map(x=>foco(x,7,25,[251,227,164],.37));
const zhuhai = Array.from({length:10},(_,i)=>21+i*36).map(x=>foco(x,2,26,[252,232,168],.34));
export const LUCES_FIJAS = {
    arbol:[fijo("escalera",[150,11],arbol,arbol.map(([x,y])=>[x,y,x+1,y+2]))],
    barichara:[fijo("piedra",[154,11],[foco(223,33,28,cal,.55)],[[222,31,224,34]],"fuego")],
    botica:[fijo("fogon",[313,26],[foco(345,108,35,fuego,.72)],[[337,104,352,112,370]],"fuego")],
    faro:[fijo("lente",[317,38],[foco(345,70,65,[255,237,174],.78)],[[333,48,357,91,520]])],
    harbin:[fijo("estufa",[157,14],[foco(201,101,72,fuego,.9)],[[176,91,225,109,400]],"fuego")],
    shanghai:[fijo("bar",[328,48],[foco(348,54,53,[255,194,149],.75)],[[335,48,359,62,415]])],
    chaoshan:[fijo("fogon",[318,45],[foco(323,114,25,fuego,.48)],[[321,113,324,115]],"fuego"),fijo(null,null,[foco(344,23,28,[255,224,183],.55)],[[337,17,351,29,460]])],
    chengdu:[fijo("butaca",[325,68],[foco(335,114,24,fuego,.42)],[[332,112,337,115,400]],"fuego")],
    ovni:[fijo("tubo",[328,36],[foco(344,78,41,[151,244,193],.51)],[[332,48,358,101,550]])],
    wuzhen:[fijo("ventana",null,[foco(92,37,15,rojo,.38),foco(134,37,15,rojo,.38)],[[90,34,94,39],[132,34,136,39]])],
    discos:[fijo(null,null,[...discos,...reflectores],[...discos.map(([x,y])=>[x-1,y,x+1,y+1]),...reflectores.map(([x,y])=>[x-2,y,Math.min(359,x+1),y])])],
    libreria:[fijo(null,null,[250,263,277,290,305,320,326].map((x,i)=>foco(x,[17,21,19,17,21,19,16][i],16,cal,.33)),[])],
    zhuhai:[fijo(null,null,zhuhai,zhuhai.map(([x,y])=>[x-2,y,x+2,y])),fijo(null,null,[18,54,90,126,162,198,234,270,306,342].map(x=>foco(x,8,32,[255,240,192],.22)),[[0,7,359,8,600]])]
};

export function luzDeMuebleFijo(cuarto, mueble, origenVentana = null) {
    const f = LUCES_FIJAS[cuarto]?.find(x=>x.mueble===mueble);
    if (!f) return null;
    const origen = f.origen || origenVentana;
    if (!origen) return null;
    const [a,b] = origen;
    return luz(f.focos.map(([x,y,...rest])=>[x-a,y-b,...rest]),f.emite.map(([x,y,X,Y,...rest])=>[x-a,y-b,X-a,Y-b,...rest]),f.tipo==="fuego"?"fuego":null);
}
export function colorDeFoco(base, variacion, cuadro=0, indice=0) {
    if (variacion === "ovni" && indice > 0) return [[255,214,98],[140,239,140],[255,143,190]][(cuadro+indice-1)%3];
    if (variacion === "hielo" && indice === 1) return [[172,211,255],[145,241,203],[255,218,126],[255,158,206]][cuadro%4];
    if (variacion === "seta" && cuadro%2) return [168,255,232];
    if (variacion === "concha" && cuadro%2) return [255,220,169];
    if (variacion === "torre" && cuadro%3===1 && indice===1) return [255,205,136];
    return base;
}
export function pulsoDeLuz(variacion, cuadro=0) {
    return variacion === "fuego" ? [.83,1,.9,1.04][cuadro%4] : 1;
}


// La luz que recibe un personaje depende del lugar donde está, no de su identidad.
// Una pequeña muestra del mapa ambiental suaviza el tramado; el mínimo común mantiene
// legibles los detalles oscuros sin dejar la ropa al margen de la iluminación.
export function luzDePersonaje(mapa, ancho, alto, x, y, dormido = false) {
    const suma = [0,0,0];
    if (!mapa) return [255,255,255];
    for (const dy of [-6,0,6]) for (const dx of [-6,0,6]) {
        const X = Math.max(0,Math.min(ancho-1,Math.round(x+dx)));
        const Y = Math.max(0,Math.min(alto-1,Math.round(y+dy)));
        const i = (Y*ancho+X)*4;
        for(let c=0;c<3;c++) suma[c] += mapa[i+c];
    }
    const base = dormido ? .30 : .48;
    return suma.map(v=>Math.round(255*base+(v/9)*(1-base)));
}

// El tinte se aplica a la figura ya compuesta (cuerpo, cara y toda la ropa).
export function tenirPersonaje(dest, aux, rgb) {
    const w=dest.canvas.width,h=dest.canvas.height;
    aux.globalCompositeOperation="source-over";
    aux.clearRect(0,0,w,h);
    aux.fillStyle=`rgb(${rgb.join(",")})`;
    aux.fillRect(0,0,w,h);
    aux.globalCompositeOperation="destination-in";
    aux.drawImage(dest.canvas,0,0);
    aux.globalCompositeOperation="source-over";
    dest.globalCompositeOperation="multiply";
    dest.drawImage(aux.canvas,0,0);
    dest.globalCompositeOperation="source-over";
}
