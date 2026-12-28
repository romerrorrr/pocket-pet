// Original English prompts; keep old IDs in preguntas.js unchanged.
// Each line is one hand-written question, not a templated combination.
const leer = texto => texto.trim().split("\n").map(s => s.trim()).filter(Boolean);

export const QUIEN_EXTRA = leer(`
Who's more likely to buy a snack just because the packaging is cute?
Who's more likely to notice a tiny animal from across the street?
Who's more likely to take the scenic route on purpose?
Who's more likely to finish a drink before the food arrives?
Who's more likely to pack a suitcase the night before?
Who's more likely to give a plant a dramatic name?
Who's more likely to make friends with a shopkeeper?
Who's more likely to order the same favorite dish every time?
Who's more likely to try a new flavor without reading the label?
Who's more likely to save the prettiest piece of wrapping paper?
Who's more likely to spend an afternoon in a stationery shop?
Who's more likely to spot a typo on a restaurant menu?
Who's more likely to remember a street by its bakery?
Who's more likely to make a tiny souvenir collection?
Who's more likely to bring an umbrella on a sunny day?
Who's more likely to turn a quick grocery trip into an adventure?
Who's more likely to name the clouds?
Who's more likely to wear slippers all day at home?
Who's more likely to buy a book for its cover?
Who's more likely to pick out the perfect postcard?
Who's more likely to build a blanket fort on a rainy day?
Who's more likely to keep a secret recipe?
Who's more likely to invent a silly nickname for dinner?
Who's more likely to discover a hidden cafe?
Who's more likely to wake up hungry?
Who's more likely to do a little victory dance while cooking?
Who's more likely to spend too long arranging the cushions?
Who's more likely to take a photo of a funny sign?
Who's more likely to remember the name of a background character?
Who's more likely to befriend a stray cat?
Who's more likely to stop and watch the rain?
Who's more likely to collect movie tickets?
Who's more likely to make a beautiful breakfast plate?
Who's more likely to describe a dream in great detail?
Who's more likely to work out how a mystery ends first?
Who's more likely to put on pajamas before sunset?
Who's more likely to choose the window seat?
Who's more likely to make up lyrics to a melody?
Who's more likely to wear mismatched socks by accident?
Who's more likely to pick a tiny gift for no occasion?
Who's more likely to find a four-leaf clover?
Who's more likely to give an object a second life instead of throwing it away?
Who's more likely to find the best seat in a cafe?
Who's more likely to spend ten minutes greeting a dog?
Who's more likely to forget that tea is still steeping?
Who's more likely to save room for a second dessert?
Who's more likely to turn cleaning into a karaoke session?
Who's more likely to remember the weather on a special day?
Who's more likely to give directions with hand gestures?
Who's more likely to suggest visiting a museum?
Who's more likely to hunt for a particular ingredient?
Who's more likely to use a funny sticker in a serious conversation?
Who's more likely to choose a ridiculously large mug?
Who's more likely to be excited about a new notebook?
Who's more likely to take home a pretty fallen leaf?
Who's more likely to find the perfect present at a flea market?
Who's more likely to make a snack for the other without being asked?
Who's more likely to recognize a place from one little detail?
Who's more likely to make up a game while waiting in line?
Who's more likely to get attached to a fictional sidekick?
Who's more likely to remember where the spare batteries are?
Who's more likely to suggest a spontaneous picnic?
Who's more likely to read every sign at an exhibition?
Who's more likely to laugh at their own joke before finishing it?
Who's more likely to make a house guest feel instantly welcome?
Who's more likely to check the moon phase?
Who's more likely to spend the morning rearranging a shelf?
Who's more likely to befriend the neighbor's pet?
Who's more likely to give a surprisingly thoughtful compliment?
Who's more likely to turn a leftover meal into something delicious?
Who's more likely to ask a stranger for a local recommendation?
Who's more likely to be the first to notice a change in the seasons?
Who's more likely to take the longest choosing an ice cream flavor?
Who's more likely to remember a funny thing the other said in their sleep?
Who's more likely to make an ordinary Tuesday feel like a celebration?
`);

export const ABIERTAS_EXTRA = leer(`
What little detail about today would you put in a scrapbook for us?
What would you serve at a tiny cafe run by the two of us?
What's a nickname that only makes sense to us?
What would be our signature breakfast if we had a bed-and-breakfast?
What was the first thing about me that made you curious?
What's a sound that belongs in our home?
Which of our everyday habits would make a funny comic strip?
What is a tiny luxury you love sharing with me?
Which of our photos would you turn into a painting?
What would you put in a care package for me?
What's something ordinary that became more fun after we met?
If we had a garden, what would you plant for us?
What would our little neighborhood shop sell?
What's a joke between us that still hasn't gotten old?
If we opened a restaurant, what would you name our first dish?
What piece of furniture could tell the funniest story about us?
How would you describe our evenings to someone who had never seen them?
What's a little thing you hope I'll remember about today's weather?
What would you put in our shared time capsule from this month?
What's an object you'd choose to represent our first year together?
What is your favorite kind of silence to share with me?
What would you want to find in a letter I hid for you?
What is something about our home that makes it uniquely ours?
If we spent a day without phones, what would we do?
What would we name a little boat if we owned one?
What would be the funniest rule in a board game about us?
What's a meal that tastes better when we eat it together?
What would you wish for if we saw a shooting star tonight?
Which chore could we turn into a two-person game?
What's a snack combination you think I should try?
What is an underrated talent of mine?
What's a time I surprised you by being good at something?
What little thing do you notice about me that others might miss?
What's a way we've become more alike?
What's a difference between us that you enjoy?
What is something you've taught me without realizing it?
What's something I taught you that you use often?
What is a funny misunderstanding from when we first met?
What's a moment when you realized I was really listening?
What kind of encouragement feels right when you're having a difficult day?
How do you like to be welcomed home?
What is a small boundary that helps you feel comfortable?
What does being on your side look like on a busy day?
What's something you're getting better at asking for?
How do you feel most supported when trying something new?
What's one thing we can make easier for each other this week?
What helps you feel close to me even when we're doing separate things?
What kind of quiet time do you need to recharge?
How do you know when you're ready to talk about something difficult?
What's something you wish people understood about you more easily?
What is a way we can make disagreeing feel less stressful?
What's a compliment you'd like to get more often?
What makes you feel appreciated for the things you do every day?
What's an act of patience from me you remember?
When did we solve a problem in a way that made you laugh afterward?
What makes a hug feel especially comforting?
What is a small favor that means more to you than it might seem?
What is something you want to protect in your own life as we grow together?
What new habit would you like us to try for one week?
What is something we do well without having to talk about it?
If we could redesign our morning routine, what would you keep?
What would you put on a playlist for one of our walks?
What kind of surprise makes you happiest?
What can we do on a really low-energy day and still enjoy ourselves?
What's the nicest thing about coming back to the same place together?
What would you make for me on a cold evening?
What is your favorite kind of celebration that doesn't cost anything?
What's a little tradition we could start on the first day of each month?
What would make our next long journey more comfortable?
What's a small household task you actually enjoy doing beside me?
What is one place nearby you'd like us to explore more slowly?
Where would you take me on a tour of the places that shaped you?
What was your favorite thing to do during school holidays?
Which dish from your childhood would you show me how to make?
What did a typical Sunday look like for you when you were little?
What childhood game would you like to play with me?
What did you believe as a kid that seems funny now?
What decoration did you love in your childhood home?
What's a family story you think I would enjoy hearing?
What was the first thing you ever saved up to buy?
What place did you imagine visiting when you were younger?
What is a phrase you grew up hearing all the time?
What did you want to learn to do as a child?
What's an old favorite film you'd enjoy introducing me to?
What's something about your hometown that photos don't capture?
What was your favorite treat after school?
What's an object from your childhood you wish you still had?
What does your favorite childhood holiday smell like?
What would younger-you find surprising about our life today?
What is something your family taught you about being a good guest?
What's a custom you've discovered through my culture that makes you happy?
What food would you combine from our two cultures into a new dish?
What is a word we use that doesn't translate perfectly?
What local market would you love to visit together?
What would you teach me about the neighborhood where you grew up?
What's a cultural misunderstanding that became a good memory?
What holiday food would you like us to learn to cook together?
Which landscape in your country do you most want me to see?
What would you include in a little exhibition about our two countries?
What part of another culture would you like us to discover together?
What is a travel ritual we already have without noticing?
If we had a day in a new city with no itinerary, where would we start?
What's the most interesting thing you've seen from a train window?
What would you choose as a souvenir from a place, other than a magnet?
What kind of landscape makes you want to stay a little longer?
What travel memory would you describe through its sounds?
What place would you enjoy revisiting in a different season?
What would our ideal rainy-day itinerary look like?
What locally made object would you want to bring home from a trip?
What is a small kindness from a stranger that you remember while traveling?
What sort of room would you like to stay in for a weekend?
What's an unexpected place you think we would enjoy?
What would you pack for a picnic in a place we've never visited?
What is a city you think suits my personality?
What's a destination that would suit both of our interests?
What would we do on a weekend in the countryside?
If we traveled by train for a whole day, how would we pass the time?
What new type of food would you be excited to discover together?
What would you want to photograph on a quiet morning in a new town?
What would we put on a map of our favorite memories?
What do you hope our future kitchen smells like?
What's a tiny detail you'd want in our future garden or balcony?
What kind of view would you love to wake up to someday?
What would you want our home to have for rainy afternoons?
What's an experience you'd like to collect instead of another possession?
What tradition would you love to share with future family or friends?
What small thing would make our future neighborhood feel welcoming?
What would you like us to become more confident doing together?
What's a long-term project that would be satisfying to finish side by side?
What would you like to celebrate even if nobody else thought it was a big deal?
What would your dream day off look like ten years from now?
What hobby would you like to make space for in our future?
What would you want us to do more often when life gets busy?
What's a skill you think we would make a funny team learning?
What kind of old photograph would you love to find of us someday?
What would you like our future selves to thank us for?
What's a small thing you hope we have more time for one day?
What would you put in a yearly book of our memories?
What would make a future home feel peaceful to you?
What's a little adventure you'd like us to plan before next year?
If we designed a room for a tiny fox, what would it look like?
What kind of fictional world would you want to visit with me for an hour?
What would our matching superhero powers be?
If our pets could write us a letter, what would they say?
What decoration would you make if we had a pottery workshop?
What fish would you invent for our game's aquarium?
If we had a two-person radio show, what would we talk about?
What would a theme park based on our everyday life include?
If we made a short film together, what would it be about?
What would our two characters wear to a silly formal dinner?
What would be the funniest NPC to meet on one of our walks?
If we could own a tiny bookshop, what would be in the front window?
What painting would you recreate with us as the subjects?
What would a constellation named after us look like?
If we made a museum of our funniest moments, what would be its centerpiece?
What would we call an imaginary island that belonged to us?
What would we put in a vending machine designed for each other?
If our relationship had a fictional holiday, how would people celebrate it?
What would our neighbors say if we lived inside a cartoon?
What would you design for a pair of matching cups that still felt like us?
What is something you've changed your mind about recently?
What gives you a sense of wonder lately?
What's a small decision you're glad you made?
What do you wish you could spend more time noticing?
What kind of art makes you want to share it with someone?
What do you feel you're becoming more curious about?
What's something new you've learned about your own preferences?
What is a question you'd like your future self to answer?
What's something you find relaxing that other people might not?
What is a type of kindness you think deserves more attention?
What do you find beautiful about getting older?
What is a skill you admire in a person who inspires you?
What's a moment in your life when you felt brave in a quiet way?
What does a balanced week feel like to you?
What's something you want to give yourself permission to enjoy?
What makes you feel at ease in an unfamiliar place?
What do you do to make a difficult task feel smaller?
What do you like about the way your mind works?
What's a belief you've grown more comfortable expressing?
What is an everyday thing you would like to understand better?
What would you like us to notice about each other more often?
What's something peaceful you'd like to do together this evening?
What is a small part of your day you want me to hear about?
What felt especially easy about being together today?
What would be a nice way for us to end this week?
What part of today's routine would you like to keep tomorrow?
What's an ordinary memory from this month that's worth saving?
What would you like to thank us for making time for recently?
What's a gentle thing we could do to make tomorrow nicer?
What are you glad we didn't rush today?
`);

export const DIARIO_EXTRA = leer(`
What was the first thing you noticed this morning?
What was the nicest sound you heard today?
Which moment felt the most peaceful?
What did the air smell like when you went outside?
What made your surroundings feel familiar?
What did you notice on a wall, sign, or window?
What tiny detail caught your eye on a walk?
What did the light look like in your favorite spot?
What was your favorite texture today?
What ordinary object looked unexpectedly beautiful?
Which part of the day would you photograph if you could?
What did you hear through an open window today?
What was the prettiest shadow you saw?
What interesting color combination did you notice?
What did the evening feel like when you stepped outside?
What was the most inviting doorway you passed?
Which moment of today felt the slowest?
What did you notice on your way home?
Did anything look different in the changing light?
What was your favorite view today?
What was happening around you while you waited somewhere?
What little detail made a place feel cozy?
What did you notice about the weather beyond the temperature?
What was the most interesting building you saw?
What sound would you record for a memory of today?
Which part of your room did you enjoy being in?
What did you notice about a plant or tree?
What was the most interesting thing you saw someone carrying?
What made a quiet moment feel complete?
Where did you feel the strongest breeze?
What did you see that reminded you of another place?
What little pattern did you notice in the world today?
What unusual shape caught your attention?
What did the ground look like beneath your feet?
What was the most peaceful corner you found?
What did the city or neighborhood feel like today?
Which everyday sound would you miss if it disappeared?
What made the season feel present today?
What made a familiar route feel a little different?
What scene from today would make a nice postcard?

What was the first thing you enjoyed eating or drinking?
What flavor did you find most interesting today?
What meal made you feel especially at home?
What would you add to today's lunch if you could?
What food reminded you of someone?
Did you discover an ingredient you want to use again?
Which meal felt worth taking your time with?
What did you enjoy preparing today?
What would you call a dish inspired by today's mood?
What was the nicest thing about sitting down to eat?
What did you learn about your own taste today?
What food would you happily share with someone right now?
What was a smell from a kitchen that you liked?
Which drink suited today's weather?
Did a familiar flavor taste different today?
What was the most comforting part of a meal?
What would today's ideal picnic have included?
What was a little snack you enjoyed?
Which meal would you like to recreate someday?
What did you feel like eating but didn't get to?
What was the most surprising thing about your breakfast?
If you could name today's cafe special, what would it be?
What ingredient would you like to learn more about?
What food would you recommend to someone who visited today?
What was a satisfying little task you finished in the kitchen?
What did you appreciate about a place where you ate?
What kind of dessert would fit your evening?
What flavor makes you think of today's weather?
What meal would have been different if you shared it with a friend?
What was a simple thing you made that turned out well?
What did you notice about the way your food was served?
What would you put in tomorrow's lunchbox?
What did you enjoy about taking a break for food?
What kitchen sound did you hear today?
What was the nicest smell in a shop or restaurant?
What food would you choose for a cozy night in?
What dish would you teach someone how to make?
What ingredient would you add to your next grocery list?
What was a small food-related memory from today?
What did you enjoy about your last cup of tea or coffee?

Who made an ordinary moment nicer today?
What was a conversation you enjoyed listening to?
When did you feel understood today?
What was a small gesture you appreciated?
What did someone tell you that stayed with you?
Who would you like to send a little thank-you to?
What did you do to make someone's day easier?
What was a moment of good company?
What did you notice about someone you care about?
What would you like to ask someone tomorrow?
What was a sweet thing you saw someone do?
When did you feel comfortable being yourself around someone?
What was something you shared today?
What made a conversation feel easy?
What did you tell someone that you were happy to share?
Who made you feel welcome today?
What was a sentence you enjoyed hearing?
What did you learn about someone close to you?
What would you tell a friend about today's best part?
What was a gentle way someone showed they cared?
Who inspired your curiosity today?
What was a moment that made you feel connected?
What is one thing you appreciated about being alone today?
What little thing would you like to do for someone soon?
What did someone explain in a helpful way?
Who did you think about when you saw something interesting?
What was a conversation that gave you a new perspective?
What was a time you felt listened to?
What was a shared laugh that you want to remember?
What did you notice about the way someone welcomed another person?
What was a pleasant encounter with a stranger?
What kind words would you offer yourself tonight?
What did you appreciate about someone's point of view?
What made a moment with another person feel unhurried?
What would you like to remember about the people you saw today?
What little act of care did you receive?
When did you feel comfortable asking for help?
What did you enjoy doing alongside someone?
What is a message you would enjoy receiving right now?
What was one good thing about the company you kept today?

What task was easier than you expected?
What part of your routine worked well today?
What did you finish that had been waiting a while?
What did you decide to leave for another day?
What helped you begin something you had been putting off?
What did you make a little more organized?
What small choice gave you more breathing room?
What did you learn by trying something rather than planning it?
What was a moment when you focused without noticing the time?
What did you handle more calmly than before?
What did you enjoy figuring out?
What did you give your attention to instead of scrolling?
What went better after you took a break?
What is one thing you did at your own pace?
What did you find a simpler way to do?
What tool or object made something easier today?
What tiny problem did you solve?
What did you practice today, even a little?
What is something you started without needing to finish?
What did you do that felt pleasantly productive?
What did you decide was good enough?
What was an interesting question you came across?
When did you notice yourself making progress?
What did you read that stayed in your thoughts?
What did you learn from a mistake today?
What did you make with your hands?
What idea did you want to write down?
What did you choose to do differently today?
What did you find satisfying to tidy up?
What was something you remembered just in time?
What did you enjoy concentrating on?
What did you realize wasn't as complicated as it seemed?
What did you do today that future-you might thank you for?
What part of your routine could be gentler tomorrow?
What did you get better at through repetition?
What did you learn by observing someone else?
What was a decision you made with confidence?
What did you discover by being patient?
What did you do that helped your day feel less cluttered?
What was the smallest step you took toward something important?

What feeling was most noticeable when you woke up?
When did you feel most at ease in your own company?
What thought felt lighter by the end of the day?
What helped you feel grounded?
What would have made a difficult moment a little softer?
What emotion came and went more quickly than you expected?
When did you feel especially curious?
What gave you a sense of comfort today?
What did you let yourself feel without needing to explain it?
What kind of rest did you need most?
What did you feel grateful to have time for?
What was a moment when you felt quietly brave?
What did you notice about your energy as the day passed?
What was a thought you were glad to let go of?
What made you feel a little more hopeful?
What did you allow yourself to enjoy without rushing?
When did you feel more like yourself than usual?
What was a moment of uncertainty that you handled gently?
What kind of encouragement would you give yourself about today?
What did you do to make a transition feel easier?
What was a moment when you chose patience?
What feeling would you like to carry into tomorrow?
What feeling would you like to leave behind tonight?
What helped you settle after a busy moment?
What did you discover about what you need?
When did you feel free to be imperfect?
What was a gentle reminder you received today?
What did you notice about the way you responded to stress?
What made you feel less alone?
What did you want to give yourself more space for?
What did you feel ready to try, even if you haven't yet?
What did you enjoy without needing a reason?
What is something you're learning to be patient with?
What part of yourself did you appreciate today?
What gave you an unexpected feeling of relief?
What was a little moment of excitement?
What did you accept without trying to change it?
What made the day feel manageable?
What was something you didn't need to prove to anyone?
What is one thing you can be kind to yourself about tonight?

What title would you give today's chapter?
If today were a comic, what would the final panel show?
What object would you put in a miniature museum of today?
What would today's postcard say on the back?
What fictional character would have enjoyed spending today with you?
If today were an episode of a cozy show, what would its opening scene be?
Which animal matches the pace of your day?
What would a five-second animation of today look like?
What would today's imaginary newspaper headline be?
What would you call the paint color of today's afternoon?
What would a tiny souvenir of today look like?
What would you draw in the margin of today's page?
If the day had a narrator, what would they say?
What three objects would appear in a still life of today?
What would you name a street based on today's mood?
What would today's room in a little game look like?
Which scene from today would you turn into a watercolor?
If today had a signature scent, what would it be?
What would the cover of a book about this morning look like?
What would you add to a soundtrack for tonight?
What would a creature living on your desk have noticed today?
What would today's stamp design look like?
If today's weather wrote you a note, what would it say?
Which small detail would you include in a miniature model of today?
What would today's adventure be called in a video game?
What would a souvenir shop sell to remember this day?
What kind of character would you invent based on a thing you saw?
What one object would you animate from your surroundings today?
What would a poem about today's window view begin with?
What would a map of your thoughts look like tonight?
What would the end credits of today thank?
If today was a tiny island, what would be its landmark?
What would your ideal illustration of tonight include?
What costume would represent your mood today?
What would the name of today's constellation be?
What would you put on an imaginary ticket for today's best moment?
What would be the most interesting scene to view from a bird's perspective?
What would today's weather forecast sound like in a fairy tale?
What would you put in a little box to remember the atmosphere of today?
What would be a fitting final caption for today's photos?

What did you enjoy about moving around today?
What did you notice about a place you've been many times?
What was a pleasant reason to leave the house?
What would you like to revisit from today's route?
What did you find that wasn't on your original plan?
What was the nicest part of arriving somewhere?
What did you see through a vehicle window?
What little thing made waiting feel less boring?
What did you enjoy about getting ready to go somewhere?
What was a place where you felt welcome to stay?
What did you learn about your neighborhood?
What would you show someone if they joined your walk today?
What did you discover while looking for something else?
What kind of shop did you enjoy passing?
What was the most interesting thing in a shop window?
What place was quieter than you expected?
What place would you like to see at a different time of day?
What was a nice excuse to slow down outside?
What did you enjoy about returning home?
Which place did you feel most comfortable in today?
What was something you almost walked past but stopped to look at?
What view did you find yourself looking back at?
What did you notice about how people used a public space?
What did you learn from a street sign or little notice?
What was a path you'd like to walk again?
What did you enjoy about being somewhere unfamiliar?
What kind of place would have suited your energy today?
What was an interesting difference between two places you visited?
What did you see in a small corner you might normally ignore?
What would you take a visitor to see on your usual route?
What part of a journey was more enjoyable than the destination?
What made an outdoor moment feel comfortable?
What would you explore if you had an extra hour nearby?
What did you find especially charming about a place?
What did you notice about the people moving through your neighborhood?
What was a memorable sound while you were on your way somewhere?
What little choice changed the course of your day?
What did you find enjoyable about taking the longer way around?
What would you like to know about the history of a place you saw?
What made somewhere feel worth remembering?

What did today remind you of from your childhood?
What old habit did you find yourself doing?
What memory surfaced unexpectedly?
What was something you used to overlook but appreciate now?
What do you wish you had taken a photo of in the past?
What do you think you would have noticed differently a year ago?
What old favorite would you like to return to?
What was a familiar thing that felt comforting?
What would you want to tell yourself about this week in a year?
What memory do you associate with today's time of year?
What did you notice about how your preferences have changed?
What was a moment you would like to revisit through writing?
What little memory belongs on a page even if nothing dramatic happened?
What was something you enjoyed today that you didn't expect to years ago?
What personal tradition would you like to continue?
What would you like to remember about your present home?
What was a memory of someone that made you smile?
What did you appreciate about the stage of life you're in?
What did you do today that reminded you of your family?
What piece of your past do you feel thankful for?
What thing have you slowly come to understand better?
What did you notice that made time feel visible?
What is an idea you've carried with you for a long time?
What would you like to remember about your current routine?
What object in your home has an interesting memory attached to it?
What did you learn about yourself by looking back?
What small moment would you be happy to read about again?
What did you notice today that felt like a new beginning?
What part of your life would you enjoy documenting more often?
What would you want an old friend to know about your life lately?
What small dream felt closer today?
What is a place you would like to visit again one day?
What would you like to learn about next?
What would be a lovely way to spend your next free morning?
What are you curious to try this month?
What small pleasure would you like to make more time for?
What could you do tomorrow to make the evening feel more peaceful?
What is something you want to notice more often from now on?
What would you like to make or fix sometime soon?
What little goal feels exciting rather than urgent?

What was a moment of stillness you enjoyed today?
What would you do with ten extra minutes tonight?
What small thing would make tomorrow morning nicer?
What did you enjoy about the last hour of your day?
What is one thing you can put down until morning?
What is your favorite part of getting ready for bed?
What unfinished thought would you like to save for later?
What did today teach you about slowing down?
What is something you want to give a fresh start tomorrow?
What quiet activity would you enjoy before sleeping?
What did you appreciate about having a place to come back to?
What was a good moment that nearly went unnoticed?
What would you like to take more slowly next time?
What made today feel a little different from yesterday?
What gentle intention would you set for tomorrow?
What is one thing that feels worth celebrating tonight?
What would you like to write on the last line of today's page?
`);
