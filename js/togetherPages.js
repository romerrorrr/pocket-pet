// The pages that came after the first mailbox. Each one is a method of Together (see together.js).
import { el, field, art, nice, choices, veil, ART } from "./togetherUi.js";
import * as L from "./togetherLogic.js";
import { claveDelDiaLogico } from "./diario.js";

const DRAFT = "together_dibujo";
const treats = { arepa: "an arepa", osmanto: "an osmanthus cake", longjing: "Longjing tea" };
const coins = n => n.toLocaleString("en-US") + (n === 1 ? " coin" : " coins");
const later = (root, fn, ms) => setTimeout(() => root.isConnected && fn(), ms);
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const heading = (root, text) => el(root, "b", text);
const canvas = (root, w, h, cls) => { const c = el(root, "canvas", null, cls); c.width = w; c.height = h; return c };
const picture = (root, d, cls) => { const c = canvas(root, L.DW, L.DH, "tg-drawing " + (cls || "")); L.paint(c.getContext("2d"), d); return c };
const dayMs = day => new Date(day + "T08:00:00").getTime();
const dateField = (root, value) => {
    const n = el(root, "input"), t = new Date(), iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    n.type = "date"; n.setAttribute("aria-label", "Date"); n.min = iso(new Date(+t + 864e5)); n.max = iso(new Date(+t + 365 * 864e5)); n.value = value || "";
    return n;
};

export const pages = {
    // ------------------------------------------------------------ red envelopes
    envelopes(body, day, rows) {
        const form = this.envelope ||= { design: "fu", n: 52, text: "" };
        const left = el(body, "div", null, "tg-desk"), card = el(left, "article", null, "tg-paper tg-fill");
        const show = el(card, "div", null, "tg-show"), pic = art(show, "sobre_" + form.design, "tg-envelope");
        const side = el(card, "div", null, "tg-side");
        heading(side, "Fill an envelope");
        choices(side, "tg-dots", L.DESIGNS, form.design, (b, id) => { b.classList.add(id) }, id => { form.design = id; pic.src = ART + "sobre_" + id + ".png"; this.api.sound("hoja") });
        const have = this.api.coins(), row = el(side, "div", null, "tg-amount");
        const less = el(row, "button", "−", "tg-b"), sum = el(row, "input"), more = el(row, "button", "+", "tg-b");
        less.type = more.type = "button"; less.setAttribute("aria-label", "Fewer coins"); more.setAttribute("aria-label", "More coins");
        sum.inputMode = "numeric"; sum.maxLength = 4; sum.setAttribute("aria-label", "Coins");
        const meaning = el(side, "small");
        const set = n => {
            form.n = Math.max(1, Math.min(L.MAX_COINS, n || 1)); sum.value = form.n;
            const lucky = L.LUCKY.find(x => x[0] === form.n);
            meaning.textContent = form.n > have ? "You have " + coins(have) + "." : (lucky ? lucky[1] + " · " : "") + "you keep " + (have - form.n).toLocaleString("en-US");
            meaning.classList.toggle("bad", form.n > have);
            for (const b of side.querySelectorAll("[data-n]")) b.setAttribute("aria-pressed", Number(b.dataset.n) === form.n);
        };
        less.onclick = () => set(form.n - (form.n > 100 ? 10 : 1)); more.onclick = () => set(form.n + (form.n >= 100 ? 10 : 1));
        sum.oninput = () => set(parseInt(sum.value.replace(/\D/g, ""), 10));
        const luck = el(side, "div", null, "tg-chips");
        for (const [n, what] of L.LUCKY) { const b = el(luck, "button", n); b.type = "button"; b.dataset.n = n; b.title = what; b.onclick = () => { set(n); this.api.sound("tecla") } }
        const text = field(card, "A few words inside…", true, 160); text.value = form.text; text.oninput = () => form.text = text.value;
        this.button(card, "Send envelope", async () => {
            if (form.n > this.api.coins()) throw Error("coins");
            await this.pay("envelope", { n: form.n, text: form.text.trim(), design: form.design }, form.n);
            form.text = ""; this.api.sound("moneda"); this.status = "Sealed and sent ♥";
        }, "tg-b main");
        el(card, "small", "If it isn’t opened in 7 days, the coins come back to you.");
        set(form.n);
        const right = el(body, "div", null, "tg-desk"), all = rows.filter(x => x.data.type === "envelope").reverse();
        const closed = all.filter(x => !x.mine && !this.worth(x).opened && !this.worth(x).returned);
        if (closed.length) {
            const wait = el(right, "article", null, "tg-paper tg-altar"); heading(wait, closed.length === 1 ? "One for you" : closed.length + " for you");
            const line = el(wait, "div", null, "tg-hang");
            for (const x of closed.slice(0, 3)) {
                const b = el(line, "button"); b.type = "button"; b.setAttribute("aria-label", "Open the envelope");
                art(b, "sobre_" + L.pick(L.DESIGNS, x.data.design), "tg-envelope"); el(b, "span", "Open", "tg-tag");
                b.onclick = () => this.openEnvelope(x);
            }
        }
        const list = el(right, "article", null, "tg-paper tg-log"); heading(list, "Sent & received");
        const old = all.filter(x => !closed.includes(x));
        if (!old.length) el(list, "p", closed.length ? "The ones you open stay here." : "No envelopes yet. 52 sounds like “I love you” in Chinese ♥");
        for (const x of old.slice(0, 30)) {
            const w = this.worth(x), n = L.whole(x.data.n, L.MAX_COINS);
            this.line(list, x, "moneda", (x.mine ? "You sent " : "You got ") + coins(n), typeof x.data.text === "string" && x.data.text ? "“" + x.data.text.slice(0, 160) + "”" : "",
                w.returned ? x.mine ? "Came back to you" : "Went back after 7 days" : w.opened ? "Opened ♥" : "Closed · " + w.days + (w.days === 1 ? " day left" : " days left"));
        }
    },
    worth(x) { return L.worth(x, this.link) },
    line(root, x, icon, title, text, state) {
        const r = el(root, "div", null, "tg-logline" + (x.mine ? " mine" : ""));
        if (typeof icon === "string") art(r, icon); else icon(el(r, "span", null, "tg-thing"));
        const t = el(r, "div"); el(t, "strong", title); if (text) el(t, "span", text); el(t, "small", nice(x.data.day) + " · " + state);
        return t;
    },
    // Coins leave the game in the same step that the post is saved. See togetherLink.js.
    async pay(type, data, price, opens = 0, what = {}) {
        if (this.link.state.v !== 2) { await this.link.sync().catch(() => {}); if (this.link.state?.v !== 2) throw Error("update") }
        await this.link.enqueue({ type, day: claveDelDiaLogico(), at: Date.now(), ...data }, opens, { coins: -price, what: { type, day: claveDelDiaLogico(), ...what } });
        this.api.book(this.link.book);
        void this.sync();
    },
    async claim(x, entry) {
        if (this.link.book["r" + x.id]) return "opened";
        const states = await this.link.settle([{ id: x.id, sender: this.link.state.role === "a" ? "b" : "a" }], state => state === "opened" ? { ["r" + x.id]: { ...entry, at: Date.now() } } : null);
        if (states[x.id] === "opened") {
            this.api.book(this.link.book);
            this.post("opened", { ref: x.id }).catch(() => {});
        }
        return states[x.id];
    },
    // The three special moments share one stage: closed, a tap, and what was inside.
    stage(label, build) {
        const { root, end } = veil(label, () => { if (this.visible) this.render() });
        el(root, "i", null, "tg-rays").setAttribute("aria-hidden", "true");
        const box = el(root, "div", null, "tg-stage"), foot = el(root, "div", null, "tg-stagefoot");
        const note = el(foot, "p", "", "tg-stagenote"); note.setAttribute("role", "status");
        const close = el(root, "button", "✕", "tg-b tg-x"); close.type = "button"; close.setAttribute("aria-label", "Close"); close.onclick = () => { this.api.sound("tocar"); end() };
        build({ root, box, foot, note, end });
        return root;
    },
    sparks(root, img, n) {
        if (calm()) return;
        for (let i = 0; i < n; i++) {
            const c = art(root, img, "tg-spark"), a = -Math.PI * (.12 + .76 * (i + .5) / n), r = 120 + (i * 53) % 110;
            c.style.setProperty("--x", Math.round(Math.cos(a) * r / 2) * 2 + "px"); c.style.setProperty("--y", Math.round(Math.sin(a) * r / 2) * 2 + "px");
            c.style.animationDelay = (i * 37) % 260 + "ms";
            setTimeout(() => c.remove(), 2200);
        }
    },
    openEnvelope(x) {
        const n = L.whole(x.data.n, L.MAX_COINS), design = L.pick(L.DESIGNS, x.data.design);
        this.stage("Red envelope", ({ root, box, foot, note, end }) => {
            const b = el(box, "button", null, "tg-giftbox"); b.type = "button"; b.setAttribute("aria-label", "Open the envelope");
            const im = art(b, "sobre_" + design, "tg-envelope");
            note.textContent = "Tap to open";
            b.onclick = async () => {
                if (b.disabled) return;
                b.disabled = true; root.classList.add("busy", "shake"); note.textContent = "Opening…";
                let state; try { state = await this.claim(x, { coins: n }) } catch (e) { state = e.message }
                root.classList.remove("busy", "shake");
                if (state !== "opened") { b.disabled = false; note.textContent = this.why(state); this.api.sound("no"); return }
                im.src = ART + "sobre_" + design + "_abierto.png"; root.classList.add("open"); this.api.sound("mecha"); this.api.buzz([15, 30, 15]);
                this.sparks(b, "moneda", 14);
                const big = el(foot, "div", "0", "tg-sum"); foot.prepend(big); note.textContent = "";
                const t0 = performance.now(), step = t => { const k = calm() ? 1 : Math.min(1, (t - t0) / 1100); big.textContent = "+" + Math.round(n * k).toLocaleString("en-US"); if (k < 1 && big.isConnected) requestAnimationFrame(step) };
                requestAnimationFrame(step); for (let i = 0; i < 5; i++) later(root, () => this.api.sound("moneda"), 120 + i * 190);
                later(root, () => {
                    const lucky = L.LUCKY.find(q => q[0] === n);
                    el(foot, "p", typeof x.data.text === "string" && x.data.text ? x.data.text.slice(0, 160) : lucky ? lucky[1] + " ♥" : "For you ♥", "tg-paper tg-inside");
                    this.thanks(foot, end);
                }, calm() ? 0 : 1000);
            };
        });
    },
    why(state) { return state === "returned" || state === "gone" ? "It went back home after 7 days." : state === "wait" ? "It isn’t time yet." : this.errors[state] || "No connection. It is safe: try again in a moment." },
    thanks(foot, end) {
        const row = el(foot, "div", null, "tg-row");
        const a = el(row, "button", "Send a heart back", "tg-b main"), b = el(row, "button", "Done", "tg-b"); a.type = b.type = "button";
        a.onclick = () => { this.post("heart").catch(() => {}); this.api.sound("mimo"); end() }; b.onclick = () => { this.api.sound("tocar"); end() };
        b.focus({ preventScroll: true });
    },

    // ------------------------------------------------------------ presents and wishlist
    gifts(body, day, rows) {
        const all = rows.filter(x => x.data.type === "present").reverse(), left = el(body, "div", null, "tg-desk"), right = el(body, "div", null, "tg-desk");
        const closed = all.filter(x => !x.mine && !this.worth(x).opened && !this.worth(x).returned);
        if (closed.length) {
            const wait = el(left, "article", null, "tg-paper tg-altar"); heading(wait, closed.length === 1 ? "A present for you" : closed.length + " presents for you");
            const line = el(wait, "div", null, "tg-hang");
            for (const x of closed.slice(0, 2)) {
                const b = el(line, "button"); b.type = "button"; b.setAttribute("aria-label", "Open the present");
                this.box(b, x.data.wrap); el(b, "span", "Open", "tg-tag"); b.onclick = () => this.openPresent(x);
            }
        }
        const shop = el(left, "article", null, "tg-paper tg-shopping");
        art(shop, "gifts", "tg-art"); const t = el(shop, "div"); heading(t, "Choose a present");
        el(t, "p", "Tap “Buy as gift” on anything in the shop. You pick the paper, the note and the day it arrives.");
        const go = el(t, "button", "Go to the shop", "tg-b main"); go.type = "button"; go.onclick = () => this.api.shop();
        const wish = (mine, title, empty) => {
            const c = el(right, "article", null, "tg-paper tg-wants"); heading(c, title);
            const ids = L.wants(rows, mine), shown = ids.map(id => [id, this.api.thing(id)]).filter(q => q[1]);
            if (!shown.length) { el(c, "p", empty); return }
            const grid = el(c, "div", null, "tg-shelf");
            for (const [id, thing] of shown.slice(0, 12)) {
                const b = el(grid, "button", null, "tg-product"); b.type = "button"; el(b, "span", null, "tg-thing").innerHTML = thing.html;
                el(b, "strong", thing.name); const p = el(b, "small"); art(p, "moneda"); p.append(thing.price.toLocaleString("en-US"));
                b.onclick = () => this.api.preview(id, !mine);
            }
        };
        wish(false, "Their wishlist", "When they tap ♡ on something in the shop, it shows up here.");
        wish(true, "My wishlist", "Tap “Add to wishlist” on anything in the shop.");
        const soon = this.link.waiting.filter(e => e.what?.type === "present" && e.opens > Date.now());
        if (soon.length || all.length > closed.length) {
            const log = el(left, "article", null, "tg-paper tg-log"); heading(log, "Given & received");
            for (const e of soon) this.line(log, { mine: true, data: { day: e.what.day } }, r => { r.innerHTML = this.api.thing(e.what.item, e.what.piel)?.html || "" }, this.api.thing(e.what.item)?.name || "Present", "", "arrives " + nice(e.what.on));
            for (const x of all.filter(q => !closed.includes(q)).slice(0, 30)) {
                const thing = this.api.thing(x.data.item, x.data.piel), w = this.worth(x);
                this.line(log, x, r => { r.innerHTML = thing?.html || "" }, (x.mine ? "For you: " : "For me: ") + (thing?.name || "a present"), typeof x.data.text === "string" && x.data.text ? "“" + x.data.text.slice(0, 160) + "”" : "",
                    w.returned ? x.mine ? "Coins came back to you" : "Went back after 7 days" : w.opened ? "Opened ♥" : "Still wrapped");
            }
        }
    },
    box(root, wrap, big) {
        const p = L.pick(L.WRAPS, wrap), b = el(root, "span", null, "tg-box" + (big ? " big" : ""));
        art(b, "regalo_" + p + "_caja", "caja"); art(b, "regalo_" + p + "_tapa", "tapa");
        return b;
    },
    openPresent(x) {
        const thing = this.api.thing(x.data.item, x.data.piel);
        this.stage("Present", ({ root, box, foot, note, end }) => {
            const b = el(box, "button", null, "tg-giftbox"); b.type = "button"; b.setAttribute("aria-label", "Open the present");
            this.box(b, x.data.wrap, true); note.textContent = "Tap to unwrap";
            b.onclick = async () => {
                if (b.disabled) return;
                b.disabled = true; root.classList.add("busy", "shake"); note.textContent = "Untying the ribbon…";
                const had = this.api.owns(x.data.item, x.data.piel);
                let state; try { state = thing ? await this.claim(x, { item: x.data.item, piel: x.data.piel || null, price: L.whole(x.data.price, 20000) }) : "update" } catch (e) { state = e.message }
                root.classList.remove("busy", "shake");
                if (state !== "opened") { b.disabled = false; note.textContent = this.why(state); this.api.sound("no"); return }
                root.classList.add("open"); this.api.sound("descubrimiento"); this.api.buzz([15, 40, 15]); this.sparks(b, "corazon", 10); note.textContent = "";
                const out = el(b, "span", null, "tg-thing tg-pop"); out.innerHTML = thing.html;
                later(root, () => {
                    el(foot, "b", thing.name, "tg-got");
                    if (typeof x.data.text === "string" && x.data.text) el(foot, "p", x.data.text.slice(0, 160), "tg-paper tg-inside");
                    el(foot, "small", had ? "You already had this one, so you get its coins." : thing.where, "tg-foot");
                    this.thanks(foot, end);
                }, calm() ? 0 : 900);
            };
        });
    },
    // Opened from the preview in the shop. `product` is { id, piel, name, html, price }.
    async wrap(product, done = () => {}) {
        if (!this.link?.linked) return this.api.tell("Together first", "Link your two phones in the Together tab to send presents.");
        const form = { wrap: "rose", when: "now", date: "" };
        this.stage("Wrap a present", ({ root, box, foot, note, end }) => {
            root.classList.add("wrapping"); foot.remove();
            const show = el(box, "div", null, "tg-wrapshow"), pack = el(show, "div", null, "tg-giftbox"); let b = this.box(pack, form.wrap, true);
            const card = el(box, "article", null, "tg-paper"); heading(card, "Wrap it for them");
            const row = el(card, "div", null, "tg-wrapitem"); el(row, "span", null, "tg-thing").innerHTML = product.html; el(row, "strong", product.name);
            const price = el(row, "span", null, "tg-price"); art(price, "moneda"); price.append(product.price.toLocaleString("en-US"));
            choices(card, "tg-papers", L.WRAPS, form.wrap, (q, id) => q.classList.add(id), id => { form.wrap = id; b.remove(); b = this.box(pack, id, true); this.api.sound("hoja") });
            const text = field(card, "A note on the ribbon…", false, 160);
            const dates = this.api.dates().filter(f => f.days > 0 && f.days <= 365).slice(0, 2);
            const when = el(card, "div", null, "tg-when"), date = dateField(when), chips = choices(when, "tg-chips", [["now", "Now"], ...dates.map(f => [f.day, f.name[0].toUpperCase() + f.name.slice(1) + " · " + nice(f.day)]), ["date", "Another day"]], "now", (q, id, label) => q.textContent = label, id => {
                form.when = id; date.hidden = id !== "date"; tell();
            });
            when.append(date); date.hidden = true; date.onchange = tell;
            const status = el(card, "small"); status.setAttribute("role", "status");
            const last = el(card, "div", null, "tg-row"), send = el(last, "button", "Wrap & send", "tg-b main"); send.type = "button";
            const day = () => form.when === "date" ? date.value : form.when;
            function tell() { const d = day(); status.textContent = d === "now" ? "It arrives today. If nobody opens it in 7 days, your coins come back." : d ? "It arrives on " + nice(d) + " in the morning, and not a minute before." : "Pick the day." }
            tell();
            send.onclick = async () => {
                const d = day();
                if (!d) return tell();
                if (product.price > this.api.coins()) { status.textContent = "Not enough coins yet."; return }
                send.disabled = true;
                try {
                    const opens = d === "now" ? 0 : dayMs(d);
                    if (opens && (opens <= Date.now() || opens > Date.now() + 366 * 864e5)) throw Error("date");
                    await this.pay("present", { item: product.id, ...(product.piel ? { piel: product.piel } : {}), wrap: form.wrap, text: text.value.trim(), price: product.price }, product.price, opens, { item: product.id, piel: product.piel, on: opens ? d : "" });
                    this.api.sound("compra"); root.classList.add("sent"); card.remove();
                    el(box, "p", opens ? "It will be there on " + nice(d) + " ♥" : "On its way ♥", "tg-paper tg-inside");
                    setTimeout(() => { end(); done() }, 1900);
                } catch (e) { send.disabled = false; status.textContent = this.errors[e.message] || "Could not send it. Your coins are safe." }
            };
        });
    },
    // The heart in the shop: a wish both can see.
    wished(id) { return !!this.link?.linked && L.wants([...this.rows, ...(this.wantQueue || [])], true).includes(id) },
    async wish(id) {
        const on = !this.wished(id);
        await this.post("want", { id, on });
        (this.wantQueue ||= []).push({ mine: true, data: { type: "want", id, on } });
        return on;
    },

    // ------------------------------------------------------------ little drawings
    drawings(body, day, rows) {
        const s = this.pad ||= this.loadPad(), desk = el(body, "article", null, "tg-paper tg-pad"), undo = this.undo ||= [];
        const sheet = el(desk, "div", null, "tg-sheet"), c = canvas(sheet, L.DW, L.DH), g = c.getContext("2d"), draw = () => L.paint(g, L.pack(s.px));
        c.setAttribute("aria-label", "Drawing paper"); c.setAttribute("role", "img"); draw();
        const tools = el(desk, "div", null, "tg-tools2");
        const kinds = choices(tools, "tg-kinds", [["fino", "Pencil"], ["gordo", "Thick pencil"], ["balde", "Fill"], ["goma", "Eraser"]], s.tool, (b, id) => art(b, "dibujo_" + id), id => { s.tool = id; this.api.sound("tecla") });
        const back = el(kinds.box, "button"); back.type = "button"; back.setAttribute("aria-label", "Undo"); art(back, "dibujo_volver"); back.disabled = !undo.length;
        const keep = () => { try { localStorage.setItem(DRAFT, JSON.stringify(L.pack(s.px))) } catch {} back.disabled = !undo.length };
        back.onclick = () => { if (undo.length) { s.px = undo.pop(); draw(); keep(); this.api.sound("tocar") } };
        const colors = el(tools, "div");
        const swatches = () => {
            colors.replaceChildren();
            const name = el(colors, "button", L.PALETTES[s.pal][0] + " ›", "tg-b tg-pal"); name.type = "button"; name.setAttribute("aria-label", "Next palette, now " + L.PALETTES[s.pal][0]);
            name.onclick = () => { s.pal = (s.pal + 1) % L.PALETTES.length; if (!L.PALETTES[s.pal][1].includes(s.color)) s.color = L.PALETTES[s.pal][1][0]; swatches(); this.api.sound("hoja") };
            choices(colors, "tg-colors", L.PALETTES[s.pal][1].map((q, i) => [q, "Colour " + (i + 1)]), s.color, (b, id) => b.style.setProperty("--c", "#" + id), id => { s.color = id; if (s.tool === "goma") { s.tool = "fino"; kinds.set("fino") } this.api.sound("tecla") });
        };
        swatches();
        const at = e => { const r = c.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * L.DW), Math.floor((e.clientY - r.top) / r.height * L.DH)] };
        const dot = (x, y) => { const k = s.tool === "gordo" || s.tool === "goma" ? 2 : 1; for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) if (x + i >= 0 && x + i < L.DW && y + j >= 0 && y + j < L.DH) s.px[(y + j) * L.DW + x + i] = s.tool === "goma" ? L.PAPER : s.color };
        let from = null;
        c.onpointerdown = e => {
            e.preventDefault(); undo.push(s.px.slice()); if (undo.length > 40) undo.shift();
            const [x, y] = at(e);
            if (s.tool === "balde") { s.px = L.fill(s.px, Math.max(0, Math.min(L.DH - 1, y)) * L.DW + Math.max(0, Math.min(L.DW - 1, x)), s.color); draw(); return keep() }
            c.setPointerCapture(e.pointerId); from = [x, y]; dot(x, y); draw();
        };
        c.onpointermove = e => {
            if (!from) return;
            const [x, y] = at(e), n = Math.max(Math.abs(x - from[0]), Math.abs(y - from[1]));
            for (let i = 1; i <= n; i++) dot(Math.round(from[0] + (x - from[0]) * i / n), Math.round(from[1] + (y - from[1]) * i / n));
            if (n) { from = [x, y]; draw() }
        };
        c.onpointerup = c.onpointercancel = () => { if (from) { from = null; keep() } };
        const text = field(tools, "Write on the back…", false, 80); text.value = s.text; text.oninput = () => s.text = text.value;
        const row = el(tools, "div", null, "tg-row");
        this.button(row, "Send postcard", async () => {
            const d = L.pack(s.px); if (d.c.length < 2) throw Error("blank");
            await this.post("drawing", { ...d, text: s.text.trim() });
            undo.length = 0; s.px = L.unpack(L.blank()); s.text = ""; keep(); this.api.sound("obturador"); this.status = "Postcard sent ♥";
        }, "tg-b main");
        this.button(row, "Start over", () => { undo.push(s.px.slice()); s.px = L.unpack(L.blank()); keep() }, "tg-b quiet");
        const wall = el(body, "div", null, "tg-wall"), mine = rows.filter(x => x.data.type === "drawing").reverse();
        if (!mine.length) el(wall, "p", "The drawings you send each other hang here. Yours or theirs can be framed for your room ♥", "tg-paper tg-empty");
        for (const x of mine.slice(0, 40)) this.postcard(wall, x);
    },
    loadPad() {
        let d = null; try { d = L.drawing(JSON.parse(localStorage.getItem(DRAFT))) } catch {}
        return { px: L.unpack(d || L.blank()), tool: "fino", pal: 0, color: "1c1824", text: "" };
    },
    postcard(root, x, frame = true) {
        const d = L.drawing(x.data); if (!d) return;
        const card = el(root, "article", null, "tg-item tg-postcard" + (x.mine ? " mine" : ""));
        picture(card, d); if (typeof x.data.text === "string" && x.data.text) el(card, "p", x.data.text.slice(0, 80));
        el(card, "small", (x.mine ? "By me" : "By you") + " · " + nice(x.data.day));
        if (!frame) return;
        const on = this.api.framed() === d.c.join() + d.p;
        this.button(card, on ? "Take it down" : "Frame it in my room", () => this.api.frame(on ? null : d), "tg-b" + (on ? " quiet" : ""));
    },

    // ------------------------------------------------------------ open when…
    openwhen(body, day, rows) {
        const form = this.sealed ||= { when: "miss", text: "" }, left = el(body, "article", null, "tg-paper tg-write tg-seal");
        heading(left, "Open it when…");
        const hint = () => { about.textContent = L.WHEN.find(w => w[0] === form.when)[2]; date.hidden = form.when !== "date" };
        choices(left, "tg-chips", L.WHEN.map(w => [w[0], w[1]]), form.when, (b, id, label) => b.textContent = label, id => { form.when = id; hint(); this.api.sound("tecla") });
        const date = dateField(left, form.date), about = el(left, "small"), text = field(left, "What should they read then?", true);
        date.onchange = () => form.date = date.value; text.value = form.text; text.oninput = () => form.text = text.value; hint();
        this.button(left, "Seal the letter", async () => {
            const t = form.text.trim(); if (!t) throw Error("empty");
            const opens = form.when === "date" ? date.value ? dayMs(date.value) : NaN : 0;
            if (Number.isNaN(opens)) throw Error("date");
            await this.link.enqueue({ type: "openwhen", day: claveDelDiaLogico(), when: form.when, text: t }, opens, opens ? { coins: 0, what: { type: "openwhen", on: date.value, day: claveDelDiaLogico() } } : null);
            form.text = ""; this.status = "Sealed ♥"; this.api.sound("guardado"); void this.sync();
        }, "tg-b main");
        const right = el(body, "div", null, "tg-desk"), all = rows.filter(x => x.data.type === "openwhen").reverse(), label = x => L.WHEN.find(w => w[0] === x.data.when) || L.WHEN[0];
        const closed = all.filter(x => !x.mine && !this.link.book["r" + x.id]);
        const box = el(right, "article", null, "tg-paper tg-drawer"); heading(box, "Letters for me");
        if (!closed.length) el(box, "p", "No sealed letters waiting. When there is one, it keeps its secret until you need it.");
        for (const x of closed) {
            const b = el(box, "button", null, "tg-sealed"); b.type = "button"; art(b, "sobre"); el(b, "span", "Open when " + label(x)[1]); art(b, "candado");
            b.onclick = () => {
                if (!L.canOpen(x.data.when, { hour: new Date().getHours(), rain: this.api.rain() })) { this.note.textContent = "Not yet. " + label(x)[2]; this.api.sound("no"); b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); return }
                this.openLetter(x, label(x)[1]);
            };
        }
        const mine = all.filter(x => x.mine), soon = this.link.waiting.filter(e => e.what?.type === "openwhen" && e.opens > Date.now());
        if (mine.length || soon.length) {
            const c = el(right, "article", null, "tg-paper tg-log"); heading(c, "Letters I sealed");
            for (const e of soon) this.line(c, { mine: true, data: { day: e.what.day } }, "sobre", "For " + nice(e.what.on), "", "locked until that day");
            for (const x of mine) this.line(c, x, "sobre", "When " + label(x)[1], "", this.link.opened(x.id) ? "They opened it ♥" : "Still sealed");
        }
        const read = all.filter(x => !x.mine && this.link.book["r" + x.id]);
        if (read.length) { const w = el(body, "div", null, "tg-wall"); for (const x of read) this.letter(w, x, "When " + label(x)[1]) }
    },
    letter(root, x, title) { const c = el(root, "article", null, "tg-item letter" + (x.mine ? " mine" : "")); el(c, "small", title + " · " + nice(x.data.day)); el(c, "p", typeof x.data.text === "string" ? x.data.text.slice(0, 1200) : "") },
    openLetter(x, label) {
        this.stage("Sealed letter", ({ root, box, foot, note, end }) => {
            const b = el(box, "button", null, "tg-giftbox tg-bigletter"); b.type = "button"; b.setAttribute("aria-label", "Break the seal"); art(b, "openwhen"); el(b, "strong", "Open when " + label);
            note.textContent = "It opens only once. Is it time?";
            b.onclick = async () => {
                if (b.disabled) return; b.disabled = true;
                try { await this.link.enqueue({ type: "opened", day: claveDelDiaLogico(), ref: x.id }, 0, null, { ["r" + x.id]: { coins: 0 } }) } catch { b.disabled = false; note.textContent = "Could not open it yet. Try again."; return }
                void this.sync(); this.api.book(this.link.book); this.api.sound("carta"); this.sparks(b, "corazon", 7); note.textContent = ""; root.classList.add("open", "reading");
                later(root, () => { b.remove(); const p = el(box, "article", null, "tg-item letter"); el(p, "p", typeof x.data.text === "string" ? x.data.text.slice(0, 1200) : ""); this.thanks(foot, end) }, calm() ? 0 : 700);
            };
        });
    },

    // ------------------------------------------------------------ our tree
    tree(body, day, rows) {
        const t = L.tree(rows, day), bloom = this.api.bloom(), scene = el(body, "article", null, "tg-scene tg-garden");
        const name = t.stage > 1 && bloom ? `arbol_${t.stage}_flor` : `arbol_${t.stage}`;
        el(scene, "i", null, "tg-grass"); const im = art(scene, name, "tg-tree"); im.alt = "Our tree";
        if (bloom && t.stage > 1) for (let i = 0; i < 9; i++) { const p = art(scene, "petalo", "tg-petal"); p.style.left = 28 + i * 47 % 46 + "%"; p.style.animationDelay = -i * .9 + "s" }
        const can = art(scene, "regadera", "tg-can"), card = el(body, "article", null, "tg-paper tg-care");
        heading(card, bloom ? bloom[0].toUpperCase() + bloom.slice(1) + (t.stage > 1 ? " · it’s in bloom ♥" : " ♥") : ["A seed for two", "It sprouted!", "A little tree", "It’s growing", "First fruits", "Shade for two", "Our big tree"][t.stage]);
        el(card, "p", t.next ? `It grows when you both water it on the same day. ${t.next - t.both} more ${t.next - t.both === 1 ? "day" : "days"} to its next size.` : "It’s fully grown. It still loves a little water from both of you.");
        if (t.next) { const line = el(card, "div", null, "tg-line tg-grow"); art(line, "gota"); el(line, "i", null, "you").style.setProperty("--n", Math.round(t.both / t.next * 100) + "%"); el(line, "span", t.both + "/" + t.next) }
        const who = el(card, "div", null, "tg-both");
        for (const [n, ok] of [["Me", t.me], ["You", t.you]]) { const s = el(who, "span", null, ok ? "ok" : ""); art(s, ok ? "corazon" : "corazon_gris"); el(s, "b", n); el(s, "small", ok ? "watered it" : "not yet") }
        if (!t.me) this.button(card, "Water our tree", async () => {
            await this.post("water"); scene.classList.add("wet"); this.api.sound("verter");
            for (let i = 0; i < 8; i++) { const d = art(scene, "gota", "tg-drop"); d.style.animationDelay = 350 + i * 130 + "ms"; d.style.setProperty("--x", i * 7 % 26 + "px") }
            await new Promise(ok => setTimeout(ok, calm() ? 0 : 1700));
        }, "tg-b main");
        else el(card, "small", t.you ? "Both watered it today ♥ Come back tomorrow." : "Your water is in. It counts when they water it today too.");
        el(card, "small", "Once it’s a little tree, it blooms for three days on your anniversary.");
        can.setAttribute("aria-hidden", "true");
    },

    // ------------------------------------------------------------ our trip
    trip(body, day, rows) {
        const [a, b] = this.stepsOf(rows), t = L.trip(a + b), here = L.TRIP[t.at], land = here.land, K = { cn: [95, 42, 5.6, 5], co: [-80, 12.8, 12.4, 12] }[land];
        const place = q => [Math.round((q.lon - K[0]) * K[2]), Math.round((K[1] - q.lat) * K[3])], map = el(body, "article", null, "tg-paper tg-map"), box = el(el(map, "div"), "div");
        art(box, "mapa_" + land); const c = canvas(box, 170, 120), g = c.getContext("2d");
        const px = (x, y, w, h, q) => { g.fillStyle = q; g.fillRect(Math.round(x), Math.round(y), w, h) };
        // The country's stretch of the route: walked in red, the rest in dots.
        let i0 = t.at, i1 = t.at; while (i0 > 0 && L.TRIP[i0 - 1].land === land) i0--; while (i1 < L.TRIP.length - 1 && L.TRIP[i1 + 1].land === land) i1++;
        for (let i = i0; i < i1; i++) {
            const [x0, y0] = place(L.TRIP[i]), [x1, y1] = place(L.TRIP[i + 1]), n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1), k = i < t.at ? 1 : i === t.at && t.leg ? t.done / t.leg : 0;
            for (let j = 0; j <= n; j++) { const f = j / n, on = f <= k; if (on || j % 3 === 0) px(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 1, on ? 2 : 1, on ? "#c8303c" : "#6a4a3c") }
        }
        for (let i = i0; i <= i1; i++) { const [x, y] = place(L.TRIP[i]); px(x - 2, y - 2, 5, 5, "#2a1418"); px(x - 1, y - 1, 3, 3, i <= t.at ? "#ffd45c" : "#fff6e2") }
        const next = t.next && t.next.land === land ? place(t.next) : place(here), at = place(here), k = t.leg ? t.done / t.leg : 0;
        const pin = el(box, "span", null, "tg-pin2"); art(pin, "corazon"); const X = (at[0] + (next[0] - at[0]) * k) * 2, Y = (at[1] + (next[1] - at[1]) * k) * 2; pin.style.left = X + "px"; pin.style.top = Y + "px";
        // Always at twice its size, with the heart in sight: the map moves instead of shrinking.
        box.style.left = `clamp(100% - 340px, 50% - ${X}px, 0px)`; box.style.top = `clamp(100% - 240px, 50% - ${Y - 16}px, 0px)`;
        const card = el(body, "article", null, "tg-paper tg-road"); heading(card, t.next ? here.name + " → " + t.next.name : "We made it to " + here.name + " ♥");
        el(card, "div", Math.floor(t.km).toLocaleString("en-US") + " km", "tg-big"); el(card, "small", "walked together, with every step you shared");
        if (t.next) {
            const line = el(card, "div", null, "tg-line tg-grow"); art(line, "corazon"); el(line, "i", null, "me").style.setProperty("--n", Math.round(k * 100) + "%"); el(line, "span", Math.ceil(t.left) + " km left");
        }
        const n = this.api.steps(day), sent = rows.findLast(x => x.mine && x.data.type === "steps" && x.data.day === day)?.data.n;
        if (n && n !== sent) this.button(card, "Add my " + n.toLocaleString("en-US") + " steps", () => this.post("steps", { day, n }), "tg-b main");
        else el(card, "small", n ? "Today’s steps are already in ♥" : "Walk today and add your steps here.");
        const book = el(body, "article", null, "tg-paper tg-passport"); heading(book, "Our stamps · " + (t.at + 1) + " of " + L.TRIP.length);
        const grid = el(book, "div", null, "tg-stamps");
        L.TRIP.forEach((q, i) => { const s = el(grid, "figure", null, i <= t.at ? "got" : ""); art(s, "sello_" + q.id); el(s, "figcaption", i <= t.at ? q.name : L.LEGS[i] ? L.LEGS[i] + " km" : "by plane") });
    },

    // ------------------------------------------------------------ wish jar
    jar(body, day, rows) {
        const all = L.wishes(rows), open = all.filter(w => !w.done), done = all.filter(w => w.done), glass = el(body, "article", null, "tg-scene tg-shelfscene"), jar = el(glass, "div", null, "tg-jar"), kinds = ["rosa", "oro", "azul", "menta", "lila"];
        open.slice(0, 30).forEach((w, i) => { const s = art(jar, "estrella_" + kinds[i % 5], "tg-star"); s.style.left = 14 + i % 5 * 24 + (Math.floor(i / 5) % 2) * 8 + "px"; s.style.bottom = 8 + Math.floor(i / 5) * 18 + i * 13 % 5 * 2 + "px" });
        art(jar, "frasco", "tg-glass"); el(glass, "span", open.length === 1 ? "1 wish" : open.length + " wishes", "tg-name");
        const card = el(body, "div", null, "tg-desk"), add = el(card, "article", null, "tg-paper"); heading(add, "Something to do together");
        const text = field(add, "See the sea in Cartagena…"), save = this.button(add, "Fold it into a star", async () => { const t = text.value.trim(); if (!t) throw Error("empty"); await this.post("wish", { text: t }); this.api.sound("cristal") }, "tg-b main");
        text.onkeydown = e => { if (e.key === "Enter") save.click() };
        const list = el(card, "article", null, "tg-paper tg-log"); heading(list, "In the jar");
        if (!open.length) el(list, "p", "Trips, dinners, silly plans… write the first one ♥");
        open.slice().reverse().forEach(w => {
            const r = this.line(list, { mine: w.mine, data: { day: w.day } }, "estrella_" + kinds[open.indexOf(w) % 5], w.text, "", w.mine ? "my wish" : "your wish");
            this.button(r.parentNode, "We did it", async () => { await this.post("wishdone", { ref: w.id, text: w.text }); this.api.sound("descubrimiento"); this.status = "Moved to Memories ♥" }, "tg-b");
        });
        if (done.length) { const d = el(card, "article", null, "tg-paper tg-log"); heading(d, "Came true · " + done.length); for (const w of done.reverse().slice(0, 12)) this.line(d, { mine: w.mine, data: { day: w.done } }, "corazon", w.text, "", "we did it") }
    },

    // ------------------------------------------------------------ two skies
    skies(body, day, rows) {
        const mine = this.link.state.prefs.clock, theirs = rows.findLast(x => !x.mine && x.data.type === "clock")?.data, them = rows.findLast(x => !x.mine && x.data.type === "look")?.data, me = this.api.look();
        const wall = el(body, "div", null, "tg-two tg-skies"), draw = () => {
            wall.replaceChildren();
            for (const [name, look, d, side] of [["Me", me, { tz: Intl.DateTimeFormat().resolvedOptions().timeZone }, "me"], ["You", them || { who: me.who === "baozi" ? "mantou" : "baozi", outfit: {} }, theirs, "you"]]) {
                const c = L.clock(d), w = el(wall, "article", null, "tg-window " + side), view = el(w, "div", null, "tg-view"); view.dataset.sky = c?.sky || "dia";
                if (!c) { view.classList.add("off"); el(view, "p", "Their sky appears here when they turn on their clock.") }
                else { this.api.portrait(view, look, false, c.asleep); if (c.asleep) el(view, "span", "z Z z", "tg-zzz") }
                const p = el(w, "div", null, "tg-plate2"); el(p, "b", c ? c.time : "--:--"); el(p, "span", name + (c ? " · " + c.date + (c.asleep ? " · sleeping" : c.hour < 12 ? " · good morning" : c.hour < 19 ? " · good afternoon" : " · good evening") : ""));
            }
        };
        draw(); clearInterval(this.ticking); this.ticking = setInterval(() => { if (!wall.isConnected) return clearInterval(this.ticking); draw() }, 2e4);
        const card = el(body, "article", null, "tg-paper tg-wide"), row = this.button(card, "", async () => {
            const tz = mine ? "" : Intl.DateTimeFormat().resolvedOptions().timeZone;
            await this.link.prefs({ clock: !mine }); await this.post("clock", { tz });
        }, "tg-switch");
        row.setAttribute("role", "switch"); row.setAttribute("aria-checked", !!mine); el(row, "span", "Share my clock"); el(el(row, "span", null, "aj-llave" + (mine ? " on" : "")), "i");
        el(card, "small", "It shares only your time zone, never where you are. The pet sleeps from 11 pm to 7 am there.");
    },

    // ------------------------------------------------------------ visits
    visits(body, day, rows) {
        const all = rows.filter(x => x.data.type === "visit").reverse(), sent = all.some(x => x.mine && x.data.day === day), form = this.trip2 ||= { item: "arepa" }, me = this.api.look();
        const left = el(body, "article", null, "tg-paper tg-send"), way = el(left, "div", null, "tg-way"); art(way, "visits", "tg-art"); this.api.portrait(way, me, true); 
        heading(left, sent ? "Out for a visit" : "Send " + this.api.name() + " to their room");
        if (sent) el(left, "p", this.api.name() + " already went today. There will be paw prints on their floor.");
        else {
            choices(left, "tg-plates", [["arepa", "Arepa"], ["osmanto", "Osmanthus cake"], ["longjing", "Longjing tea"], ["", "Just a hug"]], form.item, (b, id, label) => { b.className = "tg-plate"; if (id) { const im = el(b, "img"); im.alt = ""; im.src = "assets/tienda/comida_" + id + ".png" } else art(b, "corazon", "tg-hug"); el(b, "span", label) }, id => { form.item = id; this.api.sound("tecla") });
            this.button(left, "Knock on their door", async () => { await this.post("visit", { who: me.who, outfit: me.outfit, ...(form.item ? { item: form.item } : {}) }); this.api.sound("paso"); this.status = this.api.name() + " is on the way ♥" }, "tg-b main");
        }
        el(left, "small", "One visit a day. The little gift is free.");
        const log = el(body, "article", null, "tg-paper tg-log"); heading(log, "The guest book");
        if (!all.length) el(log, "p", "Nobody has come by yet. Paw prints will show up in your room first.");
        for (const x of all.slice(0, 30)) {
            const item = Object.hasOwn(treats, x.data.item) ? x.data.item : "", name = this.api.name(x.data.who);
            const t = this.line(log, x, "huella", x.mine ? name + " visited you" : name + " came by", "", item ? (x.mine ? "left " : "left you ") + treats[item] : "left a hug ♥");
            if (item && !x.mine && !this.api.claimed(x.id)) this.button(t.parentNode, "Pick it up", () => this.api.claim(x.id, item), "tg-b");
        }
    }
};
