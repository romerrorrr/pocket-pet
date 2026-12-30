import {ART,el,art,veil} from "./togetherUi.js";
// What each Together page is for and how to use it. Keep it true: change it when the page changes.
// [picture, what it is for, steps, good to know]
const HOW = {
    Home:["corazon","Together joins your two phones. Everything you send here appears on your partner’s phone, and in no other place.",[
        "Tap the heart on the red thread to send “thinking of you”. Hearts float up in their room.",
        "Tap a card to open an activity. A red number means something new is waiting for you.",
        "Something doesn’t arrive? Both of you need internet. Open any page and tap Sync.",
        "The gold key is Privacy: choose what is shared on its own."],
        ["Your two games stay separate. Coins, clothes and rooms don’t mix.","Inside every activity, tap How to see how it works."]],
    Pairing:["llave","Join two phones once, and Together opens for both. Do it side by side.",[
        "First phone: paste the private activation code and tap Create invite.",
        "Send the invitation to your partner directly. It works for 10 minutes.",
        "Second phone: open Together, paste the invitation and tap Join. A six-digit number appears.",
        "First phone: type that number and tap Confirm pair. Then tap Sync on the second phone."],
        ["The invitation is a key. Never post it or send it to anyone else.","Don’t delete the app or clear its website data: the link lives on the phone."]],
    Mail:["mail","Little notes, long letters and a free treat, any time of day.",[
        "Write on the paper.",
        "Send note for something quick. As a letter for something to keep: it is saved in Memories.",
        "Open in 7 days makes a time capsule. They can only read it a week later.",
        "One free treat a day: tap a food to send it. Your partner taps Accept gift and it goes to their fridge."],
        ["Notes can’t be edited after you send them.","The treat costs no coins."]],
    Envelopes:["envelopes","Red envelopes with real coins from your game, like a hóngbāo.",[
        "Pick a design, then the amount: tap − and +, type it, or choose a lucky number.",
        "Add a few words if you like, and tap Send envelope. The coins leave your purse right then.",
        "On the other phone, tap Open. The coins go into their purse."],
        ["52 and 520 sound like “I love you” in Chinese. 88 is good luck. 99 is forever.","Nobody opened it in 7 days? The coins come back to you.","The most you can send in one envelope is 5,200."]],
    Gifts:["gifts","Buy something from the shop for your partner, wrapped with a bow.",[
        "In the shop, tap anything to see it and choose Buy as gift.",
        "Pick the paper, write a note and choose when it arrives: now, on a special date or another day.",
        "Tap Wrap & send. It uses your coins.",
        "They open the box and it is theirs: clothes, decorations, pets, rooms…"],
        ["Tap Add to wishlist in the shop and your partner sees it here.","A present waits 7 days after it arrives. If nobody opens it, your coins come back."]],
    Drawings:["drawings","A tiny canvas for the two of you. Send it as a postcard and hang the best one.",[
        "Draw with your finger. From left to right: thin pencil, thick pencil, paint bucket, eraser and undo.",
        "Tap the button with the palette’s name to change all the colors.",
        "Write a line on the back and tap Send postcard.",
        "Under the canvas are the ones you both sent. Tap Frame it in my room to hang one."],
        ["One drawing hangs at a time. Take it down whenever you want.","Every postcard is kept in Memories."]],
    "Open when":["openwhen","Letters for a certain moment, sealed until it comes.",[
        "Choose the moment: “you miss me”, “it’s raining”, “you can’t sleep”…",
        "Write the letter and tap Seal the letter.",
        "Your partner sees it closed under Letters for me, and opens it when the moment comes."],
        ["“You can’t sleep” opens from 10 pm to 5 am. “It’s raining” opens when it rains there. “A special day” opens on its date.","The others open whenever they are needed.","After it is opened, the letter goes to Memories."]],
    Today:["today","Your day, side by side: steps, tonight’s question and a photo.",[
        "In the notebook, open Days and tap Steps to write today’s steps. Then tap Share my steps here.",
        "Answer tonight’s question in the notebook. Come back and tap Share this answer.",
        "Pick one of today’s photos and tap Send selected copy.",
        "Share my outfit shows them what your character is wearing."],
        ["You see each other’s answer only after both have shared.","Nothing from your diary is sent unless you tap it."]],
    "Our tree":["tree","A tree you can only grow together.",[
        "Tap Water our tree. Once a day each.",
        "It counts when you both water it on the same day.",
        "It grows after 1, 3, 7, 14, 30 and 60 days watered together."],
        ["They don’t have to be days in a row. If you miss one, the tree waits for you.","Once it’s a little tree, it blooms for three days on your anniversary."]],
    "Two skies":["skies","Two windows: the time and the sky where each of you is.",[
        "Turn on Share my clock. Your partner does the same on their phone.",
        "The left window is yours and the right one is theirs.",
        "Look before you call: from 11 pm to 7 am their character is asleep."],
        ["Only your time zone is shared, never where you are.","Turn it off here at any time."]],
    Visits:["visits","Send your character to your partner’s room, with something in its hands.",[
        "Choose what to bring: an arepa, osmanthus cake, Longjing tea or just a hug.",
        "Tap Knock on their door.",
        "They find paw prints on their floor and tap them to see who came.",
        "In The guest book, Pick it up puts the food in the fridge."],
        ["One visit a day each.","What you bring is free."]],
    Games:["games","A small goal for the two of you, new every Monday.",[
        "Tap Join so your rounds count. It shares only which game you played and the day.",
        "Play from the TV in your room. Each round fills a heart.",
        "Fill three hearts each before Monday.",
        "Tap Share my records to compare your best scores."],
        ["One week the goal is three different games. The next, three different days."]],
    "Our trip":["trip","Your steps, added together, walk from Hangzhou through China and Colombia.",[
        "In the notebook, open Days and tap Steps to write today’s steps.",
        "Come here and tap Add my steps. Your partner does the same.",
        "The heart moves along the map. Each city you reach leaves a stamp."],
        ["The flight between the two countries is free.","Steps you share in Today count here too. You don’t need to add them twice."]],
    "Wish jar":["jar","Plans you want to live together, folded into paper stars.",[
        "Write a plan and tap Fold it into a star.",
        "You both see the same jar and can add as many as you like.",
        "When you live one, tap We did it."],
        ["Wishes that came true are kept in Memories."]],
    Memories:["memories","Everything worth keeping, month by month.",[
        "Choose a month to see its letters, photos, answers, drawings and wishes.",
        "Tap Our month’s book to open the little book of that month."],
        ["Quick notes, hearts and treats stay in Mail.","This lives on your two phones. Your game’s backup doesn’t include it."]],
    "Our months":["months","A little book for every month: steps, photos, places, moods and what you shared in Together.",[
        "Tap a cover to open it, and tap the page to go on.",
        "The one with the bookmark is this month. You can peek before it ends.",
        "Tap Save inside the book to keep a page as a picture."],
        ["Each book is finished on the last day of its month.","Write in your diary and share in Together, and the book gets fuller."]],
    Privacy:["llave","You decide what is sent on its own.",[
        "Turn each switch on or off. Only new things are shared, never old ones.",
        "Letters, photos, answers and diary pages always need your tap.",
        "Unlink phones deletes the shared mailbox for both of you."],
        ["Mail is encrypted: only your two phones can read it.","Unlinking can’t be undone, but your games are not touched."]]
};
const SEEN="together_how";
const seen=()=>{try{return JSON.parse(localStorage.getItem(SEEN))||[]}catch{return []}};
export function explain(page,sound){
    const [picture,about,steps,notes]=HOW[page];
    try{localStorage.setItem(SEEN,JSON.stringify([...new Set([...seen(),page])]))}catch{}
    sound?.("hoja");
    const {root,end}=veil("How it works");root.classList.add("explaining");
    const card=el(root,"article",null,"tg-paper tg-how"),head=el(card,"div",null,"tg-howhead");
    art(head,picture,picture==="corazon"||picture==="llave"?"small":"");
    const say=el(head,"div");
    el(say,"b",page==="Home"?"How Together works":page==="Pairing"?"How to join two phones":"How: "+page);el(say,"p",about);
    const list=el(card,"ol",null,"tg-steps");
    for(const s of steps)el(el(list,"li"),"span",s);
    const know=el(card,"div",null,"tg-know");el(know,"b","Good to know");
    for(const n of notes)el(know,"p",n);
    const done=el(card,"button","Got it","tg-b main");done.type="button";done.onclick=()=>{sound?.("tocar");end()};
    done.focus({preventScroll:true});
}
// The same button on every page. It stays gold until it has been read once.
export function howButton(root,page,sound){
    const b=el(root,"button","How","tg-b tg-ask-how"+(seen().includes(page)?"":" fresh"));b.type="button";
    b.setAttribute("aria-label","How it works");
    b.onclick=()=>{b.classList.remove("fresh");explain(page,sound)};
    return b;
}
