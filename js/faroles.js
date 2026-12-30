import { HTML_VOLVER, cablearVolver, crearPausa, blindarToques, htmlDificultad, cablearDificultad, leerDificultadDe, leerRecordDe, guardarRecordDe, lienzoPixel, imagen, lista } from "./juegoComun.js";

const ORIGINAL = "baozi_record_faroles";
const CLAVE = ORIGINAL + "_lastlight";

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

// Adjacent lights travel in bundles. Every bundle can still be cut.
// Its actual count feeds the notebook, its current value feeds the scoreboard.
const TAIL = 36;
const WINDOW = 3200;
const POWERS = ["magnet", "ice", "double"];
const LABELS = {magnet:"Magnet", ice:"Frozen boats", double:"Double red"};
const TINT = {magnet:"#f69bd8", ice:"#8becff", double:"#9ff1ad"};
export class Festival {
    points = 0;
    lights = 0;
    peak = 0;
    recount(line) {
        this.points = 0;
        this.lights = 0;
        for(const light of line) {
            this.points += light.value;
            this.lights += light.count;
        }
        this.peak=Math.max(this.peak,this.points);
    }
    cut(line,index) {
        const lost=line.splice(index);
        this.recount(line);
        return lost;
    }
    chain = 0;
    combo = 1;
    best = 1;
    rescues = 0;
    fevers = 0;
    until = 0;
    ends = {magnet:0, ice:0, double:0, fever:0};
    tick(now) {
        if(now >= this.until) {
            this.chain = 0;
            this.combo = 1;
        }
    }
    catchLight(f, now) {
        this.tick(now);
        this.until = now + WINDOW;
        this.chain++;
        this.combo = 2 ** Math.min(5, Math.floor(this.chain / 3));
        this.best = Math.max(this.best, this.combo);
        if(f.power) this.ends[f.power] = now + 5000;

        if(f.oro && f.vuelto && now >= this.ends.fever && ++this.rescues === 3) {
            this.rescues = 0;
            this.fevers++;
            this.ends.fever = now + 7000;
        }
        const bonus = (now < this.ends.double ? 2 : 1) * (now < this.ends.fever ? 2 : 1);
        // Streaks and power-ups boost new red lanterns. Repeated rescues
        // only multiply gold, never the combo or a previous power-up.
        const count=f.count ?? 1;
        const value=f.value ?? (f.oro ? 1 : this.combo*bonus);
        return {count,value,oro:f.oro,gain:value*(f.oro?3:1)};
    }
    append(line, bundle, head) {
        const tail=line.at(-1)||head;
        const n=bundle.oro?3:1;
        for(let i=0;i<n;i++) {
            line.push({x:tail.x,y:tail.y,oro:bundle.oro,count:bundle.count,value:bundle.value});
        }
        while(line.length>TAIL) {
            // Merge nearby peers of the same colour without banking any value.
            let a=0,b=1,min=Infinity;
            for(let i=0;i<line.length-1;i++){
                let j=i+1;
                while(j<line.length && line[j].oro!==line[i].oro)j++;
                if(j===line.length)continue;
                const cost=(line[i].count+line[j].count)*(j-i);
                if(cost<min){min=cost;a=i;b=j}
            }
            line[a].count+=line[b].count;
            line[a].value+=line[b].value;
            line.splice(b,1);
        }
        this.recount(line);
    }
}

export function dondeCorta(fila, bote) {
    for (let i = 0; i < fila.length; i++) {
        const f = fila[i];
        if (Math.abs(bote.x - f.x) < bote.w / 2 + 3 && f.y > bote.y - 6 && f.y < bote.y + 9) return i;
    }
    return -1;
}

const HTML_COMO = `
  <div class="far-como">
    <div><b>1</b><span class="far-ico yo">♥</span>Drag to collect. Only the lights you hold at 0 count.</div>
    <div><b>2</b><span class="far-ico oro">★ ×3</span>Boats cut your line. Rescue gold for ×3. The crown marks the biggest prize.</div>
    <div class="far-truco"><b>3</b><span class="far-ico oro">FEVER</span>Rescue 3 gold for fireworks and double red points.</div>
    <div><b>4</b><span class="far-ico bote">U * ×2</span>Powers last 5s. Combos boost new red lights.</div>
  </div>`;

export function iniciarFaroles(contenedor, opts) {
    const {arte: arte, sonar: sonar = () => {}, vibrar: vibrar = () => {}, alTerminar: alTerminar = () => {}, alSalir: alSalir = () => {}} = opts;
    let dif = leerDificultadDe(ORIGINAL);
    const game = new Festival();
    const classic = leerRecordDe(ORIGINAL);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let D = DIFICULTADES_FAROLES[dif];
    contenedor.innerHTML = `\n    <div class="pantalla-juego pantalla-faroles" id="area-faroles">\n      ${HTML_VOLVER}\n      <div class="juego-hud">\n        <span class="juego-chip far-chip-fila" id="far-puntos">0</span>\n        <span class="juego-chip far-chip-oro oculto" id="far-oro">×1</span>\n        <span class="juego-chip" id="far-tiempo">60</span>\n      </div>\n      <div id="far-meter"><i></i><span></span></div>
      <div id="far-power"></div>
      <div class="juego-record" id="far-record"></div>\n      <div class="far-deseo oculto" id="far-deseo"></div>\n      <div class="far-aviso oculto" id="far-aviso"></div>\n      ${htmlDificultad("FESTIVAL FEVER", CLAVE, dif).replace('<div class="juego-dificultad-botones">', HTML_COMO + (classic ? `<small class="far-classic">Original Lanterns · best ${classic}</small>` : "") + '<div class="juego-dificultad-botones">')}\n    </div>`;
    const $ = id => contenedor.querySelector(`#${id}`);
    const area = $("area-faroles");
    blindarToques(area);
    const L = lienzoPixel(area, ALTO, "juego-lienzo faroles-lienzo");
    const ctx = L.ctx;
    const fondo = imagen(arte("pesca/fondo_noche.png"));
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
        nextPower: 4500,
        powerIndex: Math.floor(Math.random()*3),

        lastSound: -1000,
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
    cablearDificultad(contenedor, ORIGINAL, d => {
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
        for (let i = 0; i < 6; i++) soltarUno(true, null, i===2);
        sonar("tocar");
        aviso("Guide gold into a boat, then rescue it!", 2500);
    }
    function soltarUno(alInicio=false, power=null, guaranteed=false) {
        const left = Math.random()<.5;
        const needed = !st.fila.some(f=>f.oro) && !st.sueltos.some(f=>f.oro);
        const oro = !power && (guaranteed || needed || Math.random()<.18);
        st.sueltos.push({
            x: alInicio || power ? 35 + Math.random()*(L.W-70) : left ? 4 : L.W-4,
            y: AGUA_Y+16+Math.random()*(ALTO-AGUA_Y-26),
            vx: (left?1:-1)*(9+Math.random()*11),
            fase:Math.random()*6.28, oro, power, life:power?8:16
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
        const previous=game.points;
        const sueltan = game.cut(st.fila,i);
        const loss=(previous-game.points).toLocaleString("en-US");
        for (const [k, f] of sueltan.entries()) st.sueltos.push({
            x: f.x,
            y: f.y,
            vx: (k % 2 ? -1 : 1) * (14 + Math.random() * 10),
            vy: (Math.random() - .5) * 16,
            fase: Math.random() * 6.28,
            oro: f.oro,
            value:f.value, count:f.count,
            life: 7,
            recien: 1,
            vuelto: f.oro
        });
        // Keep the latest rescues reachable even after repeated collisions.
        while(st.sueltos.length>48) {
            let index=-1;
            for(let j=0;j<st.sueltos.length;j++){
                const q=st.sueltos[j];
                if(!q.power && (index<0 || (q.value||1)<(st.sueltos[index].value||1)))index=j;
            }
            st.sueltos.splice(index,1);
        }
        const oros = sueltan.filter(f => f.oro).length;
        st.yo.escudo = 1.6;
        if (oros) {
            st.fiebres += 1;
            st.fiebre = pausa.ahora();
            sonar("hallazgo");
            vibrar([ 20, 30, 20, 30, 40 ]);
            aviso(`−${loss} · Rescue gold ×3!`, 1100);
            const el = $("far-aviso");
            if (el) el.classList.add("oro");
            return;
        }
        sonar("no");
        vibrar([ 30, 40, 30 ]);
        aviso(`−${loss} · Bring them back!`, 950);
    }
    function farol(x, y, t, {oro: oro = false, apagado: apagado = false, grande: grande = false} = {}) {
        const s = grande ? 1.3 : 1;
        const w = Math.round(9 * s);
        const h = Math.round(11 * s);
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
        ctx.fillStyle = apagado ? "rgb(120,80,70)" : oro ? "rgb(250,200,70)" : "rgb(220,70,60)";
        ctx.fillRect(bx, by, w, h);
        ctx.fillStyle = apagado ? "rgb(150,110,90)" : oro ? "rgb(255,246,200)" : "rgb(255,214,140)";
        ctx.fillRect(bx + 2, by + 2, w - 4, h - 4);
        ctx.fillStyle = apagado ? "rgb(100,70,60)" : oro ? "rgb(220,160,40)" : "rgb(180,50,46)";
        ctx.fillRect(bx + w - 2, by + 1, 1, h - 2);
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
        if(t<game.ends.ice) {
            ctx.fillStyle="#76ccee";ctx.fillRect(x-16,y,32,3);ctx.fillRect(x-8,y-7,16,2);
            ctx.fillStyle="#e0ffff";
            for(let i=-14;i<=14;i+=4)ctx.fillRect(x+i,y,2,3+Math.abs(i)%5);
        }
    }
    const meter=$("far-meter"), bar=meter.querySelector("i");
    function label(el,txt) {
        if(el.textContent!==txt) el.textContent=txt;
    }
    function hud(now) {
        const fever=game.ends.fever>now;
        label($("far-puntos"),game.points.toLocaleString("en-US"));
        $("far-puntos").style.fontSize=game.points>=10000000?"9px":"";
        const chip=$("far-oro");
        chip.classList.remove("oculto");
        label(chip,"×"+game.combo);
        const fraction=Math.max(0,(game.until-now)/WINDOW);
        bar.style.transform=`scaleX(${Math.round(100*fraction)/100})`;
        meter.classList.toggle("hot",fever);
        label(meter.lastElementChild,fever ? "FESTIVAL FEVER · "+Math.ceil((game.ends.fever-now)/1000)+"s" :
            `★ ${game.rescues}/3  ·  ${game.lights} lights`);
        label($("far-power"),POWERS.filter(k=>game.ends[k]>now).map(k=>LABELS[k]+" "+Math.ceil((game.ends[k]-now)/1000)+"s").join(" · "));
    }
    // Draw glyphs on the pixel grid rather than relying on the system emoji font.
    const glyphs={
        ice:["1001001","0101010","0011100","1111111","0011100","0101010","1001001"],
        magnet:["1100011","1100011","0000000","1100011","1100011","0111110","0011100"],
        double:["0000111","0000001","1010111","0100100","1010111"]
    };
    function powerLight(f,t) {
        const x=Math.round(f.x),y=Math.round(f.y-7+Math.sin(t/290));
        ctx.fillStyle=TINT[f.power];
        ctx.globalAlpha=.2;
        ctx.fillRect(x-10,y-10,21,21);
        ctx.globalAlpha=1;
        ctx.fillStyle="#301f3c";ctx.fillRect(x-7,y-7,15,15);
        ctx.fillStyle=TINT[f.power];ctx.fillRect(x-6,y-5,13,11);
        ctx.fillRect(x-5,y-6,11,13);ctx.fillRect(x-1,y+8,3,3);
        ctx.fillStyle="#fffbea";ctx.fillRect(x-4,y-5,6,1);
        ctx.fillStyle="#352542";
        const glyph=glyphs[f.power];
        glyph.forEach((line,j)=>{
            for(let i=0;i<7;i++) if(line[i]==="1")ctx.fillRect(x+i-3,y+j-(glyph.length>>1),1,1);
        });
    }
    function sky(now) {
        const final=st.estado==="subiendo";
        if((!final && now>=game.ends.fever) || !game.points) return;
        const t=final ? now-st.tFin : now-game.ends.fever+7000;
        const scale=final ? 1+[100,1000,10000,70000].filter(n=>game.points>=n).length : 3;
        const glow=ctx.createLinearGradient(0,0,0,86);
        glow.addColorStop(0,"#33224a77");glow.addColorStop(.7,"#f381583e");glow.addColorStop(1,"#f3815800");
        ctx.fillStyle=glow;ctx.fillRect(0,0,L.W,86);
        // Distant festival lights have a fixed drawing cost even at millions of points.
        for(let i=0;i<scale*48;i++){
            const x=(i*89+Math.round(3*Math.sin(i+t/700)))%L.W;
            const y=(69+(i*29%69)-Math.floor(t/(reduce?400:75+i%55))%69)%69;
            ctx.fillStyle=i%3?"#ff9c58":"#ffe598";
            ctx.fillRect(x,y,1,2);
            if(i%7===0){ctx.fillStyle="#dc4936";ctx.fillRect(x-1,y,3,3);ctx.fillStyle="#fff1ab";ctx.fillRect(x,y+1,1,1)}
        }
        if(reduce)return;
        for(let j=0;j<scale;j++){
            const phase=t-j*236;
            if(phase<0)continue;
            const k=phase%1440/1440;
            const x=Math.floor(L.W*(.13+((j*47+Math.floor(phase/1440)*29)%75)/100));
            const y=22+(j*11)%20;
            const c=["#ffc567","#7ae8df","#ff91ae","#c6acff","#f8df8a"][j];
            if(k<.18){
                ctx.fillStyle="#fff5ce";ctx.fillRect(x,Math.round(67-(67-y)*k/.18),1,5);
                continue;
            }
            const u=(k-.18)/.82,r=(1-(1-u)**3)*(17+3*j);
            ctx.globalAlpha=Math.min(1,(1-u)*2);
            for(let i=0;i<24;i++){
                const a=i*Math.PI/12+j;
                for(let m=0;m<3;m++){
                    const rad=r*(1-m*.11)*(i%2?.72:1);
                    ctx.fillStyle=m===0?"#fff8d3":c;
                    ctx.fillRect(x+Math.round(Math.cos(a)*rad),y+Math.round(Math.sin(a)*rad+u*u*11),1,1);
                }
            }
            ctx.fillStyle=c;
            for(let i=0;i<8;i++)ctx.fillRect(x-4+Math.round(3*Math.sin(t/230+i)),70+i*3,8-i,1);
            ctx.globalAlpha=1;
        }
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
            if(resta<=0){ $("far-tiempo").textContent="0"; terminar(); return; }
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
            if(t>=st.nextPower && st.sueltos.length<48) {
                soltarUno(false,POWERS[st.powerIndex++ % 3]);
                st.nextPower=t+8500;
            }
            game.tick(ahora);
            if (t > st.proximo && st.sueltos.length < 48 && st.sueltos.filter(f=>!f.vuelto && !f.power).length < 10) {
                soltarUno();
                st.proximo = t + (ahora<game.ends.fever ? 260 : 540+Math.random()*380);
            }
            for (const f of st.sueltos) {
                f.life-=dt;
                if(!f.recien && ahora<game.ends.magnet && Math.hypot(f.x-yo.x,f.y-yo.y)<68) {
                    f.x+=(yo.x-f.x)*dt*6;
                    f.y+=(yo.y-f.y)*dt*6;
                } else f.x += f.vx * dt * D.vel;
                if(f.recien && (f.x<7 || f.x>L.W-7)) f.vx=f.x<7?Math.abs(f.vx):-Math.abs(f.vx);
                f.fase += dt;
                f.y += Math.sin(f.fase) * 3 * dt;
                f.y = Math.max(AGUA_Y + 10, Math.min(ALTO - 4, f.y));
                if (f.recien) {
                    f.recien = Math.max(0, f.recien - dt);
                    f.y += (f.vy || 0) * dt;
                    if (!f.recien) f.vx = Math.sign(f.vx) * (3 + Math.random() * 5);
                }
            }
            st.sueltos = st.sueltos.filter(f => f.life>0 && f.x > -10 && f.x < L.W + 10);
            for (const f of st.sueltos) {
                if (!f.recien && Math.hypot(f.x - yo.x, f.y - yo.y) < 13) {
                    f.juntado = true;
                    const before = game.fevers;
                    const bundle=game.catchLight(f,ahora);
                    const gain=bundle.gain;
                    game.append(st.fila,bundle,yo);
                    if(game.fevers>before) {
                        aviso("Festival Fever! · Double red",1800);
                        sonar("hallazgo");
                    } else if(f.power) aviso(LABELS[f.power]+" · 5s",1300);
                    if(!reduce && (f.oro || gain>=800) && ahora >= (st.nextPop || 0)) {
                        st.nextPop=ahora+480;
                        area.querySelector(".far-gain")?.remove();
                        const pop=document.createElement("span");
                        pop.className="far-gain";
                        pop.style.left=Math.max(10,Math.min(90,100*f.x/L.W))+"%";
                        pop.style.top=100*f.y/ALTO+"%";
                        pop.textContent="+"+gain.toLocaleString("en-US");
                        area.append(pop);
                        setTimeout(()=>pop.remove(),640);
                    }
                    if (f.oro && !reduce && st.cayendo.length<3) st.cayendo.push({
                        x: f.x,
                        y: f.y - 30,
                        vida: 1,
                        grande: !!f.vuelto
                    });
                    st.juntados += 1;
                    st.mejorFila = Math.max(st.mejorFila, game.lights);
                    for (let k = 0; st.chispas.length<120 && k < (f.vuelto ? 12 : 6); k++) st.chispas.push({
                        x: f.x,
                        y: f.y - 6,
                        vx: (Math.random() - .5) * 30,
                        vy: -20 - Math.random() * 20,
                        vida: .6
                    });
                    if(ahora-st.lastSound>=90) {
                        sonar(f.oro || f.power ? "poder" : "farol");
                        vibrar(f.oro ? [15,30,15] : 10);
                        st.lastSound=ahora;
                    }
                    if(!f.oro && !f.power && st.juntados%12===1) deseo();
                }
            }
            st.sueltos = st.sueltos.filter(f => !f.juntado);
            for (const b of st.botes) {
                if(ahora>=game.ends.ice) b.x += b.v * dt;
                if (b.x < -b.w) b.x = L.W + b.w;
                if (b.x > L.W + b.w) b.x = -b.w;
            }
            // A boat must clear the player before it can cut again.
            for(const b of st.botes) if(Math.abs(b.x-yo.x)>b.w/2+5 || Math.abs(b.y-yo.y)>11) b.contact=false;
            if (yo.escudo <= 0 && ahora>=game.ends.ice) {
                for (const b of st.botes) {
                    if(b.contact)continue;
                    if (Math.abs(b.x - yo.x) < b.w / 2 + 2 && yo.y > b.y - 6 && yo.y < b.y + 9) {
                        b.contact=true;
                        if (st.fila.length) cortar(0); else {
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
            hud(ahora);
            if(resta<=5000){
                el.style.background="#a93542";
                el.style.color="#fff1b4";
                label(meter.lastElementChild,"HOLD YOUR LINE · "+s);
                $("far-deseo").classList.add("oculto");
            }

        } else if (st.estado === "subiendo") {
            const k = (ahora - st.tFin) / 1e3;
            st.yo.y -= dt * 68 * Math.min(1, k);
            st.fila.forEach((f, i) => {
                if (k > i * Math.min(.04, 1 / Math.max(1, st.fila.length))) f.y -= dt * (68 + i % 3 * 8);
                f.x += Math.sin(ahora / 400 + i) * dt * 6;
            });
        }
        sky(ahora);
        const tt = ahora;
        const cosas = [ ...st.botes.map(b => ({
            y: b.y + 4,
            f: () => bote(b, tt)
        })), ...st.sueltos.map(f => ({
            y: f.y,
            f: () => {
                if(f.power)powerLight(f,tt);
                else farol(f.x, f.y, tt, {
                    apagado: !!f.recien,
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
            y: Infinity,
            f: () => {
                if(tt<game.ends.magnet) {
                    ctx.fillStyle="#ffb3d8";
                    for(let i=0;i<32;i++){
                        const angle=i*Math.PI/16+tt/900;
                        ctx.fillRect(Math.round(st.yo.x+67*Math.cos(angle)),Math.round(st.yo.y+67*Math.sin(angle)),2,1);
                    }
                }
                const parpadea = !reduce && st.yo.escudo > 0 && Math.floor(st.yo.escudo * 8) % 2 === 0;
                const px=Math.round(st.yo.x), py=Math.round(st.yo.y);
                ctx.fillStyle="#371a35";
                ctx.fillRect(px-8,py-17,17,20);
                ctx.fillStyle="#ffb1c5";
                ctx.fillRect(px-7,py-16,15,18);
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
        if (st.fila.length && st.estado==="jugando") {
            ctx.strokeStyle = "rgba(255,210,140,0.35)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(Math.round(st.yo.x) + .5, Math.round(st.yo.y) - 5.5);
            for (const f of st.fila) ctx.lineTo(Math.round(f.x) + .5, Math.round(f.y) - 5.5);
            ctx.stroke();
        }
        cosas.sort((a, b) => a.y - b.y).forEach(c => c.f());
        for (const q of st.sueltos) if (q.oro && (reduce || !q.recien || Math.floor(tt / 120) % 2)) {
            if(Math.hypot(q.x-st.yo.x,q.y-st.yo.y)<19)continue;
            const r = 8 + 2 * Math.sin(tt / 160 + q.fase), x = Math.round(q.x), y = Math.round(q.y - 6);
            ctx.fillStyle = `rgba(255,240,170,${(.5 + .4 * Math.sin(tt / 130 + q.fase)).toFixed(2)})`;
            for (const [dx, dy] of [ [ 0, -1 ], [ 0, 1 ], [ -1, 0 ], [ 1, 0 ] ]) ctx.fillRect(Math.round(x + dx * r) - (dx ? 1 : 0), Math.round(y + dy * r) - (dy ? 1 : 0), dx ? 3 : 1, dy ? 3 : 1);
        }
        // Mark the most valuable loose bundle with a small pixel crown.
        const prize=st.sueltos.reduce((a,f)=>f.oro && f.value>(a?.value??8)?f:a,null);
        if(prize){
            const x=Math.round(prize.x),y=Math.round(prize.y)-21;
            ctx.fillStyle="#4e2736";ctx.fillRect(x-5,y-1,11,7);
            ctx.fillStyle="#ffe68c";ctx.fillRect(x-4,y+2,9,3);
            for(const dx of [-4,0,4])ctx.fillRect(x+dx,y,1,3);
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
        const puntos = game.points;
        const faroles = game.lights;
        if(apurado && pausa.ahora()-st.t0<DURACION_MS){alSalir();return}
        hud(pausa.ahora());
        const record = leerRecordFaroles(dif);
        const nuevoRecord = puntos > record;
        if (nuevoRecord) guardarRecordDe(CLAVE, dif, puntos);
        st.estado = "subiendo";
        st.tFin = pausa.ahora();
        st.sueltos=[];
        area.querySelector(".far-gain")?.remove();
        meter.hidden=true;
        $("far-deseo").classList.add("oculto");
        $("far-power").textContent="";
        if (puntos) aviso(`${faroles} lights · best combo ×${game.best}`, 2700);
        setTimeout(() => {
            if (!st.vivo) return;
            st.estado = "fin";
            alTerminar({
                puntos: puntos,
                faroles, pico:game.peak, combo:game.best, festivales:game.fevers,
                mejorFila: st.mejorFila,
                fiebres: st.fiebres,
                record: Math.max(record, puntos),
                nuevoRecord: nuevoRecord,
                dificultad: dif
            });
        }, !puntos ? 300 : 3100);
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
            puntos: game.points, combo:game.combo, festivales:game.fevers, pico:game.peak,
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
                oro: true, count:1, value:1
            });
            game.recount(st.fila);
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