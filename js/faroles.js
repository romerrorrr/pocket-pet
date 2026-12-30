import { selectorJuego } from "./juegoComun.js";
import { HTML_VOLVER, cablearVolver, crearPausa, blindarToques, htmlDificultad, cablearDificultad, leerDificultadDe, leerRecordDe, guardarRecordDe, lienzoPixel, imagen, lista } from "./juegoComun.js";

// Old scores came from unbounded duplication. Keep them under their original key.
const CLAVE = "baozi_record_faroles_v2";

const ALTO = 160;

const DURACION_MS = 6e4;

const PASO = 10;

export const DIFICULTADES_FAROLES = {
    easy: {
        botes: 1,
        vel: .8
    },
    normal: {
        botes: 2,
        vel: 1
    },
    hard: {
        botes: 3,
        vel: 1.3
    }
};

export const leerRecordFaroles = (dif = null) => leerRecordDe(CLAVE, dif);

export const DESEOS = [ "“More walks by the lake.”", "“Dumplings every Sunday.”", "“A trip to Colombia, together.”", "“That Baozi never stops smiling.”", "“Good tea and slow mornings.”", "“Lots of photos of us.”", "“A little garden on our balcony.”", "“To dance in the kitchen.”", "“That Grandma is proud of us.”", "“Rain on the window and a movie.”", "“To always find our way home.”", "“A cat. Or two.”" ];

const AGUA_Y = 64;

// A new gold is worth three links. Only its central link can start one rush.
export function eslabones(f) {
    return f.oro && !f.vuelto ? [false,true,false] : [false];
}

export function dondeCorta(fila, bote) {
    for (let i = 0; i < fila.length; i++) {
        const f = fila[i];
        if (Math.abs(bote.x - f.x) < bote.w / 2 + 3 && f.y > bote.y - 6 && f.y < bote.y + 9) return i;
    }
    return -1;
}

const HTML_COMO = `\n  <div class="far-como">\n    <div><b>1</b><span class="far-ico yo">♥</span>Drag your finger: your lantern follows it</div>\n    <div><b>2</b><span class="far-ico fila">● ● ●</span>Touch loose lanterns: they join your line</div>\n    <div><b>3</b><span class="far-ico bote">▬</span>Boats cut your line and set lanterns loose</div>\n    <div class="far-truco"><b>4</b><span class="far-ico oro">★ ×3</span><span>Gold gives <u>three</u>. A cut gold starts a rush. Recover each loose light once.</span></div>\n  </div>`;

export function iniciarFaroles(contenedor, opts) {
    const {arte: arte, sonar: sonar = () => {}, vibrar: vibrar = () => {}, alTerminar: alTerminar = () => {}, alSalir: alSalir = () => {}} = opts;
    let dif = leerDificultadDe(CLAVE);
    let D = DIFICULTADES_FAROLES[dif];
    contenedor.innerHTML = `\n    <div class="pantalla-juego pantalla-faroles" id="area-faroles">\n      ${HTML_VOLVER}\n      <div class="juego-hud">\n        <span class="juego-chip far-chip-fila" id="far-puntos">♥ 0</span>\n        <span class="juego-chip far-chip-oro oculto" id="far-oro">★ 0</span>\n        <span class="juego-chip" id="far-tiempo">60</span>\n      </div>\n      <div class="juego-record" id="far-record">LANTERNS ON THE LAKE</div>\n      <div class="far-deseo oculto" id="far-deseo"></div>\n      <div class="far-aviso oculto" id="far-aviso"></div>\n      ${htmlDificultad("LANTERNS ON THE LAKE", CLAVE, dif).replace('<div class="juego-dificultad-botones">', HTML_COMO + '<div class="juego-dificultad-botones">')}\n    </div>`;
    const $ = id => contenedor.querySelector(`#${id}`);
    const area = $("area-faroles");
    blindarToques(area);
    const L = lienzoPixel(area, ALTO, "juego-lienzo faroles-lienzo");
    const ctx = L.ctx;
    let fondo, hue=0;
    const styles=["Vermilion","Lotus","Jade","Moon"];
    selectorJuego(area,"Lantern",styles.slice(0,1+[10,25,45].filter(n=>opts.best?.faroles>=n).length),i=>hue=i);
    selectorJuego(area,"Shore",["West Lake","Magdalena","Sunset"],i=>{
        fondo=imagen(arte("pesca/fondo_"+["noche","rio_noche","atardecer"][i]+".png"));
    },new Date().getDate()%3);
    const st = {
        estado: "eligiendo",
        yo: {
            x: 60,
            y: 120,
            tx: 60,
            ty: 120,
            escudo: 0
        },
        camino: [],
        fila: [],
        sueltos: [],
        botes: [],
        chispas: [],
        juntados: 0,
        fiebres: 0,
        cayendo: [],
        mejorFila: 0,
        t0: 0,
        tFin: 0,
        proximo: 0,
        vivo: true,
        raf: 0,
        deseos: [ ...DESEOS ].sort(() => Math.random() - .5)
    };
    const pausa = crearPausa(area, {
        activa: () => st.vivo && st.estado === "jugando"
    });
    cablearVolver(contenedor, () => {
        if (!st.vivo) return;
        if (st.estado === "eligiendo") alSalir(); else terminar(true);
    });
    cablearDificultad(contenedor, CLAVE, d => {
        dif = d;
        D = DIFICULTADES_FAROLES[dif];
        $("far-record").textContent = `${dif.toUpperCase()} · BEST ${leerRecordFaroles(dif)}`;
        empezar();
    });
    function empezar() {
        L.medir();
        st.estado = "jugando";
        st.t0 = pausa.ahora();
        st.yo = {
            x: L.W * .2,
            y: 120,
            tx: L.W * .2,
            ty: 120,
            escudo: 0
        };
        st.camino = [ {
            x: st.yo.x,
            y: st.yo.y
        } ];
        st.fila = [];
        st.botes = Array.from({
            length: D.botes
        }, (_, i) => ({
            x: L.W / D.botes * i + Math.random() * 40,
            y: 82 + i * (64 / D.botes) + Math.random() * 6,
            v: (i % 2 ? -1 : 1) * (14 + Math.random() * 8) * D.vel,
            w: 30
        }));
        for (let i = 0; i < 6; i++) soltarUno(true);
        sonar("tocar");
        aviso("Gather the loose lanterns ♥", 2600);
    }
    function soltarUno(alInicio = false) {
        const hay = st.fila.some(q => q.oro) || st.sueltos.some(q => q.oro);
        const oro = Math.random() < .17 || !alInicio && !hay && pausa.ahora() - st.t0 > 7000;
        const left = Math.random() < .5;
        st.sueltos.push({
            x: alInicio ? 40 + Math.random() * (L.W - 70) : left ? -5 : L.W + 5,
            y: AGUA_Y + 14 + Math.random() * (ALTO - AGUA_Y - 24),
            vx: (left ? 1 : -1) * (8 + Math.random() * 9),
            fase: Math.random() * 6.28,
            oro: oro
        });
    }
    function aMundo(e) {
        const r = L.lienzo.getBoundingClientRect();
        return [ (e.clientX - r.left) / r.width * L.W, (e.clientY - r.top) / r.height * ALTO ];
    }
    const mover = e => {
        if (st.estado !== "jugando") return;
        const [x, y] = aMundo(e);
        st.yo.tx = Math.max(6, Math.min(L.W - 6, x));
        st.yo.ty = Math.max(AGUA_Y + 8, Math.min(ALTO - 4, y));
    };
    area.addEventListener("pointerdown", mover);
    area.addEventListener("pointermove", e => {
        if (e.buttons || e.pointerType === "touch") mover(e);
    });
    function cartelito(id, texto, ms) {
        const el = $(id);
        if (!el) return;
        el.textContent = texto;
        el.classList.remove("oculto", "oro");
        clearTimeout(el._t);
        el._t = setTimeout(() => el && el.classList.add("oculto"), ms);
    }
    const aviso = (t, ms = 1600) => cartelito("far-aviso", t, ms);
    const deseo = () => cartelito("far-deseo", st.deseos[st.juntados % st.deseos.length], 1800);
    function acomodarFila() {
        const c = st.camino;
        let seg = 0;
        let recorrido = 0;
        for (let n = 0; n < st.fila.length; n++) {
            const meta = (n + 1) * PASO;
            while (seg < c.length - 1) {
                const l = Math.hypot(c[seg + 1].x - c[seg].x, c[seg + 1].y - c[seg].y);
                if (recorrido + l >= meta) break;
                recorrido += l;
                seg++;
            }
            if (seg >= c.length - 1) break;
            const a = c[seg];
            const b = c[seg + 1];
            const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
            const k = (meta - recorrido) / l;
            const f = st.fila[n];
            f.x += (a.x + (b.x - a.x) * k - f.x) * .5;
            f.y += (a.y + (b.y - a.y) * k - f.y) * .5;
        }
        const largo = (st.fila.length + 3) * PASO;
        let d = 0;
        for (let k = 1; k < c.length; k++) {
            d += Math.hypot(c[k].x - c[k - 1].x, c[k].y - c[k - 1].y);
            if (d > largo) {
                c.length = k + 1;
                break;
            }
        }
    }
    function cortar(i) {
        const sueltan = st.fila.splice(i);
        for (const [k, f] of sueltan.entries()) st.sueltos.push({
            x: f.x,
            y: f.y,
            vx: (k % 2 ? -1 : 1) * (14 + Math.random() * 10),
            vy: (Math.random() - .5) * 16,
            fase: Math.random() * 6.28,
            oro: f.oro,
            suelto: true,
            recien: .75,
            vuelto: f.oro
        });
        const oros = sueltan.filter(f => f.oro).length;
        st.yo.escudo = 1.2;
        if (oros) {
            st.fiebres += 1;
            st.fiebre = pausa.ahora();
            sonar("hallazgo");
            vibrar([ 20, 30, 20, 30, 40 ]);
            aviso(`GOLDEN RUSH! More lights for a moment`, 2200);
            const el = $("far-aviso");
            if (el) el.classList.add("oro");
            return;
        }
        sonar("no");
        vibrar([ 30, 40, 30 ]);
        aviso(sueltan.length === 1 ? "A boat! One lantern floated away" : `A boat! ${sueltan.length} lanterns floated away`);
    }
    function farol(x, y, t, {oro: oro = false, apagado: apagado = false, grande: grande = false} = {}) {
        const s = grande ? 1.3 : 1;
        const w = Math.round((grande && hue===1?12:9) * s);
        const h = Math.round((grande && hue===2?14:11) * s);
        const bx = Math.round(x - w / 2);
        const by = Math.round(y - h + Math.sin(t / 500 + x) * 1);
        const luz = apagado ? .15 : .9 + .1 * Math.sin(t / 180 + x);
        ctx.globalAlpha = .25 * luz;
        ctx.fillStyle = oro ? "rgb(255,220,120)" : "rgb(255,170,100)";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 1 - k % 2, by + h + 2 + k * 2, w - 2 + k % 2 * 2, 1);
        ctx.globalAlpha = .18 * luz;
        ctx.beginPath();
        ctx.arc(x, by + h / 2, 14 * s, 0, 6.29);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = "rgb(70,30,30)";
        ctx.fillRect(bx, by - 1, w, 1);
        ctx.fillRect(bx, by + h, w, 1);
        ctx.fillStyle = apagado ? "#785046" : oro ? "#fac846" : ["#dc463c","#d75b88","#319b92","#7774bc"][hue];
        ctx.fillRect(bx, by, w, h);
        ctx.fillStyle = apagado ? "rgb(150,110,90)" : oro ? "rgb(255,246,200)" : "rgb(255,214,140)";
        ctx.fillRect(bx + 2, by + 2, w - 4, h - 4);
        ctx.fillStyle = apagado ? "rgb(100,70,60)" : oro ? "rgb(220,160,40)" : "rgb(180,50,46)";
        ctx.fillRect(bx + w - 2, by + 1, 1, h - 2);
        if(grande && !apagado) {
            ctx.fillStyle="#ffeabc";
            for (let i=-1;i<=1;i++) ctx.fillRect(bx+Math.floor(w/2)+i*3,by+h+2,1,3-Math.abs(i));
            ctx.fillStyle=["#a42c37","#a53261","#285757","#53438c"][hue];
            ctx.fillRect(bx+Math.floor(w/2),by+3,1,h-6);
            ctx.fillRect(bx+3,by+Math.floor(h/2),w-6,1);
        }
        ctx.fillStyle = "rgb(110,72,50)";
        ctx.fillRect(bx - 1, by + h + 1, w + 2, 1);
    }
    function bote(b, t) {
        const x = Math.round(b.x);
        const y = Math.round(b.y + Math.sin(t / 600 + b.x / 30));
        const izq = b.v < 0;
        ctx.fillStyle = "rgb(40,30,34)";
        ctx.fillRect(x - b.w / 2, y, b.w, 4);
        ctx.fillRect(x - b.w / 2 + 2, y + 4, b.w - 4, 2);
        ctx.fillStyle = "rgb(90,60,44)";
        ctx.fillRect(x - b.w / 2 + 1, y + 1, b.w - 2, 2);
        ctx.fillStyle = "rgb(30,26,36)";
        ctx.fillRect(x - 7, y - 6, 14, 6);
        ctx.fillStyle = "rgb(60,56,80)";
        ctx.fillRect(x - 6, y - 5, 12, 4);
        ctx.fillStyle = "rgb(255,220,140)";
        ctx.fillRect(x + (izq ? -b.w / 2 + 2 : b.w / 2 - 3), y - 3, 1, 2);
        ctx.fillStyle = "rgba(180,200,240,0.4)";
        ctx.fillRect(izq ? x + b.w / 2 : x - b.w / 2 - 6, y + 5, 6, 1);
    }
    function cuadro() {
        if (!st.vivo) return;
        st.raf = requestAnimationFrame(cuadro);
        if (pausa.pausado()) return;
        const ahora = pausa.ahora();
        const dt = Math.min(.05, (ahora - (cuadro.prev || ahora)) / 1e3);
        cuadro.prev = ahora;
        L.medir();
        ctx.fillStyle = "rgb(16,18,40)";
        ctx.fillRect(0, 0, L.W, ALTO);
        if (lista(fondo)) {
            const k = Math.max(L.W / fondo.naturalWidth, ALTO / fondo.naturalHeight);
            const w = fondo.naturalWidth * k;
            ctx.drawImage(fondo, (L.W - w) / 2, ALTO - fondo.naturalHeight * k, w, fondo.naturalHeight * k);
        }
        ctx.fillStyle = "rgba(10,10,30,0.25)";
        ctx.fillRect(0, 0, L.W, ALTO);
        if (st.estado === "jugando") {
            const t = ahora - st.t0;
            const resta = Math.max(0, DURACION_MS - t);
            const s = Math.ceil(resta / 1e3);
            const el = $("far-tiempo");
            if (el && el.textContent !== String(s)) el.textContent = String(s);
            const yo = st.yo;
            yo.x += (yo.tx - yo.x) * Math.min(1, dt * 5);
            yo.y += (yo.ty - yo.y) * Math.min(1, dt * 5);
            if (yo.escudo > 0) yo.escudo -= dt;
            const ult = st.camino[0];
            if (!ult || Math.hypot(ult.x - yo.x, ult.y - yo.y) > .8) st.camino.unshift({
                x: yo.x,
                y: yo.y
            });
            acomodarFila();
            if (t > st.proximo && st.sueltos.filter(f=>!f.suelto).length < 10) {
                soltarUno();
                st.proximo = t + (ahora - st.fiebre < 3600 ? 360 : 580 + Math.random() * 400);
            }
            for (const f of st.sueltos) {
                f.x += f.vx * dt * D.vel;
                f.fase += dt;
                f.y += Math.sin(f.fase) * 3 * dt;
                f.y = Math.max(AGUA_Y + 10, Math.min(ALTO - 4, f.y));
                if (f.recien) {
                    f.recien = Math.max(0, f.recien - dt);
                    f.y += (f.vy || 0) * dt;
                    if (!f.recien) f.vx = Math.sign(f.vx) * (3 + Math.random() * 5);
                }
            }
            st.sueltos = st.sueltos.filter(f => f.x > -20 && f.x < L.W + 20);
            for (const f of st.sueltos) {
                if (!f.recien && Math.hypot(f.x - yo.x, f.y - yo.y) < 13) {
                    f.juntado = true;
                    const cola = st.fila[st.fila.length - 1] || yo;
                    for (const oro of eslabones(f)) st.fila.push({
                        x: cola.x,
                        y: cola.y,
                        oro
                    });
                    if (f.oro && !f.vuelto) st.cayendo.push({
                        x: f.x,
                        y: f.y - 14,
                        vida: 1,
                        grande: !!f.vuelto
                    });
                    st.juntados += 1;
                    st.mejorFila = Math.max(st.mejorFila, st.fila.length);
                    for (let k = 0; k < (f.vuelto ? 12 : 6); k++) st.chispas.push({
                        x: f.x,
                        y: f.y - 6,
                        vx: (Math.random() - .5) * 30,
                        vy: -20 - Math.random() * 20,
                        vida: .6
                    });
                    sonar(f.oro ? "poder" : "farol");
                    vibrar(f.oro ? [ 15, 30, 15 ] : 10);
                    if (f.oro) {
                        if (!f.vuelto) aviso("Golden lantern: +3!", 1300);
                    } else if (st.juntados % 4 === 1) deseo();
                }
            }
            st.sueltos = st.sueltos.filter(f => !f.juntado);
            for (const b of st.botes) {
                b.x += b.v * dt;
                if (b.x < -b.w) b.x = L.W + b.w;
                if (b.x > L.W + b.w) b.x = -b.w;
            }
            if (yo.escudo <= 0) {
                for (const b of st.botes) {
                    if (Math.abs(b.x - yo.x) < b.w / 2 + 2 && yo.y > b.y - 6 && yo.y < b.y + 9) {
                        if (st.fila.length) cortar(Math.max(0, st.fila.length - 2)); else {
                            yo.escudo = 1.2;
                            sonar("no");
                            vibrar(30);
                        }
                        break;
                    }
                    const i = dondeCorta(st.fila, b);
                    if (i >= 0) {
                        cortar(i);
                        break;
                    }
                }
            }
            $("far-puntos").textContent = `♥ ${st.fila.length}`;
            const oros = st.fila.filter(q=>q.oro).length, libres = st.sueltos.reduce((n,q)=>n+(q.oro ? eslabones(q).length : 0),0), chip = $("far-oro");
            chip.classList.toggle("oculto", !oros && !libres);
            chip.textContent = libres ? `★ ${oros}  +${libres}!` : `★ ${oros}`;
            chip.classList.toggle("fiebre", libres > 1);
            if (resta <= 0) terminar();
        } else if (st.estado === "subiendo") {
            const k = (ahora - st.tFin) / 1e3;
            st.yo.y -= dt * 40 * Math.min(1, k);
            st.fila.forEach((f, i) => {
                if (k > i * Math.min(.05, .95 / Math.max(1, st.fila.length))) f.y -= dt * (64 + i % 3 * 6);
                f.x += Math.sin(ahora / 400 + i) * dt * 6;
            });
        }
        const tt = ahora;
        const cosas = [ ...st.botes.map(b => ({
            y: b.y + 4,
            f: () => bote(b, tt)
        })), ...st.sueltos.map(f => ({
            y: f.y,
            f: () => {
                if (!f.recien || Math.floor(tt / 120) % 2) farol(f.x, f.y, tt, {
                    oro: f.oro
                });
            }
        })), ...st.fila.map(f => ({
            y: f.y,
            f: () => farol(f.x, f.y, tt, {
                oro: f.oro
            })
        })) ];
        if (st.estado !== "eligiendo") cosas.push({
            y: st.yo.y,
            f: () => {
                const parpadea = st.yo.escudo > 0 && Math.floor(st.yo.escudo * 8) % 2 === 0;
                farol(st.yo.x, st.yo.y, tt, {
                    grande: true,
                    apagado: parpadea
                });
                const hx = Math.round(st.yo.x) - 2;
                const hy = Math.round(st.yo.y) - 24 + Math.floor(tt / 400) % 2;
                ctx.fillStyle = "rgb(246,150,180)";
                [ [ 0, 0 ], [ 1, 0 ], [ 3, 0 ], [ 4, 0 ], [ 0, 1 ], [ 1, 1 ], [ 2, 1 ], [ 3, 1 ], [ 4, 1 ], [ 1, 2 ], [ 2, 2 ], [ 3, 2 ], [ 2, 3 ] ].forEach(([dx, dy]) => ctx.fillRect(hx + dx, hy + dy, 1, 1));
            }
        });
        if (st.fila.length) {
            ctx.strokeStyle = "rgba(255,210,140,0.35)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(Math.round(st.yo.x) + .5, Math.round(st.yo.y) - 5.5);
            for (const f of st.fila) ctx.lineTo(Math.round(f.x) + .5, Math.round(f.y) - 5.5);
            ctx.stroke();
        }
        cosas.sort((a, b) => a.y - b.y).forEach(c => c.f());
        for (const q of st.sueltos) if (q.oro && (!q.recien || Math.floor(tt / 120) % 2)) {
            const r = 8 + 2 * Math.sin(tt / 160 + q.fase), x = Math.round(q.x), y = Math.round(q.y - 6);
            ctx.fillStyle = `rgba(255,240,170,${(.5 + .4 * Math.sin(tt / 130 + q.fase)).toFixed(2)})`;
            for (const [dx, dy] of [ [ 0, -1 ], [ 0, 1 ], [ -1, 0 ], [ 1, 0 ] ]) ctx.fillRect(Math.round(x + dx * r) - (dx ? 1 : 0), Math.round(y + dy * r) - (dy ? 1 : 0), dx ? 3 : 1, dy ? 3 : 1);
        }
        for (const c of st.cayendo) {
            c.y -= dt * 16;
            c.vida -= dt * 1.1;
            ctx.globalAlpha = Math.max(0, Math.min(1, c.vida * 2));
            const X = Math.round(c.x) - 5, Y = Math.round(c.y), P = [ [ 0, 2 ], [ 2, 2 ], [ 1, 3 ], [ 0, 4 ], [ 2, 4 ], [ 5, 0 ], [ 6, 0 ], [ 7, 0 ], [ 8, 1 ], [ 6, 2 ], [ 7, 2 ], [ 8, 3 ], [ 5, 4 ], [ 6, 4 ], [ 7, 4 ] ];
            ctx.fillStyle = "rgb(90,40,10)";
            for (const [a, b] of P) ctx.fillRect(X + a + 1, Y + b + 1, 1, 1);
            ctx.fillStyle = c.grande ? "rgb(255,240,140)" : "rgb(255,220,110)";
            for (const [a, b] of P) ctx.fillRect(X + a, Y + b, 1, 1);
            ctx.globalAlpha = 1;
        }
        st.cayendo = st.cayendo.filter(c => c.vida > 0).slice(-30);
        for (const c of st.chispas) {
            c.x += c.vx * dt;
            c.y += c.vy * dt;
            c.vida -= dt;
            ctx.fillStyle = `rgba(255,220,140,${Math.max(0, c.vida * 1.6)})`;
            ctx.fillRect(Math.round(c.x), Math.round(c.y), 1, 1);
        }
        st.chispas = st.chispas.filter(c => c.vida > 0);
    }
    st.raf = requestAnimationFrame(cuadro);
    function terminar(apurado = false) {
        if (!st.vivo || st.estado === "fin" || st.estado === "subiendo") return;
        const puntos = st.fila.length;
        const record = leerRecordFaroles(dif);
        const nuevoRecord = puntos > record;
        if (nuevoRecord) guardarRecordDe(CLAVE, dif, puntos);
        st.estado = "subiendo";
        st.tFin = pausa.ahora();
        if (puntos && !apurado) aviso(`${puntos} lantern${puntos === 1 ? "" : "s"} rise to the sky ♥`, 2400);
        setTimeout(() => {
            if (!st.vivo) return;
            st.estado = "fin";
            alTerminar({
                puntos: puntos,
                faroles: puntos,
                mejorFila: st.mejorFila,
                fiebres: st.fiebres,
                record: Math.max(record, puntos),
                nuevoRecord: nuevoRecord,
                dificultad: dif
            });
        }, apurado || !puntos ? 300 : 2600);
    }
    return {
        destruir() {
            st.vivo = false;
            cancelAnimationFrame(st.raf);
            pausa.destruir();
        },
        terminar: terminar,
        _estado: () => ({
            estado: st.estado,
            puntos: st.fila.length,
            fila: st.fila.length,
            juntados: st.juntados,
            oros: st.fila.filter(q => q.oro).length,
            fiebres: st.fiebres,
            sueltos: st.sueltos.length
        }),
        _oro() {
            st.fila.push({
                x: st.yo.x,
                y: st.yo.y,
                oro: true
            });
        },
        _irAlMasCercano() {
            const f = st.sueltos.find(x => !x.recien);
            if (!f) return false;
            st.yo.x = st.yo.tx = f.x;
            st.yo.y = st.yo.ty = f.y;
            st.botes.forEach(b => b.y = -50);
            return true;
        },
        _boteEnLaFila() {
            if (st.fila.length < 2) return false;
            const f = st.fila[Math.floor(st.fila.length / 2)];
            const b = st.botes[0];
            if (!b) return false;
            b.x = f.x;
            b.y = f.y - 2;
            b.v = 0;
            st.yo.escudo = 0;
            return true;
        }
    };
}