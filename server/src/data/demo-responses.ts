import type { ChatCategory, ChatMessage } from '../schemas/chat.schema.js'

/**
 * Curated answers used when no OpenAI API key is configured.
 *
 * These are pre-written, not generated. The API labels every reply produced
 * from this file with `mode: "demo"`, and the UI tells the parent the answers
 * are preconfigured rather than live.
 */

export type DemoLanguage = 'en' | 'hi'

export interface DemoVariant {
  reply: string
  suggestions: string[]
}

export interface DemoScenario {
  id: string
  category: ChatCategory
  /** Lower-case substrings; multi-word phrases score higher when matching. */
  keywords: string[]
  en: DemoVariant
  hi: DemoVariant
}

export interface DemoAnswer {
  reply: string
  suggestions: string[]
  category: ChatCategory
}

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'crying-after-feeding',
    category: 'crying',
    keywords: [
      'crying after feeding',
      'crying after a feed',
      'cry after feeding',
      'crying after feed',
      'feed ke baad ro',
      'doodh ke baad ro',
      'inconsolable',
      'fussy',
      'colic',
      'crying',
      'ro raha',
      'roti hai',
      'rona',
    ],
    en: {
      reply: `That sounds exhausting, and you are not doing anything wrong. Crying straight after a feed is usually one of three things: trapped wind, a wet or dirty nappy, or simply wanting to be held.

Try this, in order:
1. Burp him properly — upright on your shoulder, gentle pats for 2-3 minutes.
2. Check the nappy, and whether he is too warm or too cold.
3. Offer a short top-up feed; some babies want a little more after a pause.
4. Hold him skin-to-skin and rock gently — newborns often settle with closeness.

What to avoid:
- Do not shake him or bounce him hard to make him stop.
- Do not feed again and again in quick succession if he is spitting up a lot.

If the crying is high-pitched, lasts two hours or more, or he looks like he is in pain, check with your paediatrician.

Does he settle when you hold him upright?`,
      suggestions: [
        'What if he still does not burp?',
        'Could this be colic?',
        'How do I know if he is feeding enough?',
      ],
    },
    hi: {
      reply: `Ye bahut common hai, aur aap kuch galat nahi kar rahi. Feed ke baad rona aksar teen cheezon mein se ek hota hai — atki hui gas, gili nappy, ya sirf godi mein aana.

Ye try karein, isi order mein:
1. Achhe se dakaar dilwaein — seedha kandhe pe, 2-3 minute dheere se thap-thap.
2. Nappy check karein, aur dekhein zyada garam ya thanda toh nahi.
3. Thoda top-up feed dein — kuch babies ko pause ke baad thoda aur chahiye.
4. Skin-to-skin leke dheere se jhulayein — paas rakhne se newborns ko aaram milta hai.

Kya avoid karein:
- Chup karane ke liye hilana ya zor se uchhalna bilkul nahi.
- Agar bahut spit-up ho raha hai toh baar-baar turant feed na karwaein.

Agar rona high-pitched ho, 2 ghante se zyada chale, ya dard jaisa lage — doctor se baat karein.

Seedha uthane pe shaant hota hai?`,
      suggestions: [
        'Agar phir bhi dakaar nahi aaye toh?',
        'Kya ye colic ho sakta hai?',
        'Kaise pata chalega ki wo pura feed ho gaya?',
      ],
    },
  },
  {
    id: 'burping',
    category: 'feeding',
    keywords: ['burp', 'burping', 'dakaar', 'trapped wind', 'wind nikalna', 'gas'],
    en: {
      reply: `Burping is mostly about position and patience — some babies just need longer than others.

How to do it:
1. Hold him upright against your shoulder, his tummy against your chest, his chin clear of your shoulder.
2. Support his head and neck with one hand, and pat or rub his back gently with the other.
3. Give it 2-3 minutes. If nothing comes up, change position instead of patting harder.

Three positions that work well:
- Over the shoulder — best for most babies.
- Sitting on your lap, leaning slightly forward, supported under the chin.
- Lying face-down along your forearm.

What to avoid:
- Do not pat hard or bounce him.
- Do not pause a calm feed every few sips to force a burp.

If he does not burp at all, that is often fine. Put him down on his back and keep an eye on him for a few minutes.

Which position have you been trying so far?`,
      suggestions: [
        'What if he still does not burp?',
        'How long should burping take?',
        'Is spitting up normal?',
      ],
    },
    hi: {
      reply: `Dakaar dilana zyada tar position aur sabr ka kaam hai — kuch babies ko thoda zyada time lagta hai.

Kaise karein:
1. Use seedha apne kandhe pe rakhein, tummy aapke seene se lagi ho, thodi kandhe se upar.
2. Ek haath se sir aur gardan sambhalein, doosre se peeth pe halke se thap-thap ya rub karein.
3. 2-3 minute dein. Kuch na aaye toh zor se nahi, position badal kar dekhein.

Teen position achhi chalti hain:
- Kandhe pe — zyada tar babies ke liye best.
- Godi mein baithakar, thoda aage jhukaya hua, thodi ke neeche support.
- Apni baah pe mooh ke bal (forearm pe).

Kya avoid karein:
- Zor se thap-thap ya uchhalna nahi.
- Aaram se feed ho raha ho toh har ghoont ke baad zabardasti burp na karwaein.

Dakaar na bhi aaye toh aksar theek hota hai — use peeth ke bal litayein aur kuch minute nazar rakhein.

Aap kaunsi position try kar rahi hain?`,
      suggestions: [
        'Agar phir bhi dakaar nahi aaye toh?',
        'Dakaar dilane mein kitna time lagta hai?',
        'Spit-up hona normal hai kya?',
      ],
    },
  },
  {
    id: 'safe-sleep',
    category: 'sleep',
    keywords: [
      'safe sleep',
      'sleep',
      'sleeping',
      'nap',
      'night waking',
      'sula',
      'sona',
      'sulana',
      'neend',
      'co-sleep',
      'cosleep',
      'bedshare',
      'swaddle',
    ],
    en: {
      reply: `Safe sleep is one of the few things you can fully control, and it genuinely matters.

Every sleep, day and night:
1. Put him down on his back — every single time.
2. Use a firm, flat mattress with a fitted sheet, in his own cot or bassinet.
3. Keep the cot clear: no pillows, blankets, toys, positioners or bumpers.
4. Keep the room comfortably cool and use a wearable sleep sack instead of a loose blanket.
5. Share your room with him, not your bed, for the first six months.

What to avoid:
- Do not let him sleep on a sofa, cushion or bean bag.
- Do not put him to sleep on his side or tummy.
- Do not use loose blankets or soft bedding, however cold the night feels.

A newborn will sleep roughly 14-17 hours a day in short stretches, and waking to feed is normal. If he is hard to wake, feeding poorly, or struggling to breathe in any position, get medical help.

Would you like help with night waking too?`,
      suggestions: [
        'How much should a newborn sleep?',
        'Why does he wake so often at night?',
        'Is swaddling safe?',
      ],
    },
    hi: {
      reply: `Safe sleep un chhoti cheezon mein se hai jinhe aap puri tarah control kar sakti hain.

Har neend mein, din ho ya raat:
1. Use hamesha peeth ke bal litayein — har baar.
2. Sakht, flat mattress aur achhi fitted sheet, apne alag cot ya bassinet mein.
3. Cot bilkul khaali: koi pillow, blanket, toy, positioner ya bumper nahi.
4. Kamra thoda thanda rakhein aur loose blanket ki jagah wearable sleep sack use karein.
5. Pehle 6 mahine usi kamre mein rakhein, par alag palang pe.

Kya avoid karein:
- Sofa, cushion ya bean bag pe sulaana bilkul nahi.
- Karwat (side) ya pet ke bal sulaana nahi.
- Raat thandi lage toh bhi loose blanket ya soft bedding nahi.

Naya newborn din mein takriban 14-17 ghante sota hai, chhoti-chhoti baar mein — aur feed ke liye uthna normal hai. Agar uthana mushkil ho, feed theek na le, ya kisi bhi position mein saans lene mein dikkat lage — turant medical help lein.

Raat ki neend ke baare mein bhi madad chahiye?`,
      suggestions: [
        'Newborn kitna sona chahiye?',
        'Raat mein baar-baar kyun uthta hai?',
        'Swaddle karna safe hai?',
      ],
    },
  },
  {
    id: 'feeding-enough',
    category: 'feeding',
    keywords: [
      'feeding enough',
      'enough milk',
      'getting enough',
      'weight gain',
      'how much',
      'kitna',
      'feeding cues',
      'hunger cues',
      'latch',
      'milk supply',
      'formula',
      'breastfeed',
      'doodh',
      'feed',
      'feeding',
    ],
    en: {
      reply: `It is hard not to worry about this one. Wet nappies and weight gain tell you far more than how long a feed lasts.

Reassuring signs:
- Six or more wet nappies a day by the end of the first week, with daily stools.
- Steady weight gain after the first week or two.
- He seems content for a while after feeds and wakes on his own for the next one.
- You can hear regular swallowing during the feed, not just fast sucking.

Early hunger cues:
- Turning his head and opening his mouth (rooting), hands to mouth, or licking.
- Crying is a late cue — it is easier for him to feed before he reaches that point.

What to avoid:
- Do not stretch feeds to a fixed clock in the early weeks.
- Do not judge a breastfeed by minutes alone.

If there are fewer than six wet nappies a day, dark urine, or no weight gain after two weeks, see your paediatrician.

How often is he feeding in 24 hours at the moment?`,
      suggestions: [
        'How do I know if the latch is good?',
        'Is formula okay if my supply is low?',
        'How often should I burp him?',
      ],
    },
    hi: {
      reply: `Iska tension lena normal hai. Achhi baat ye hai ki gili nappies aur weight gain, feed ki length se zyada bata dete hain.

Tasalli dene wale signs:
- Pehle hafte ke end tak din mein 6 ya zyada gili nappies, aur roz potty.
- Pehle 1-2 hafte ke baad weight dheere-dheere badh raha ho.
- Feed ke baad thodi der khush lage, aur agli baar khud uthke maange.
- Feed ke dauraan nigalne ki awaaz aaye, sirf tez choosna nahi.

Bhookh ke early signals:
- Sir ghumana aur mooh kholna (rooting), haath mooh ki taraf, ya jeebh nikalna.
- Rona late signal hai — usse pehle feed karana aasan hota hai.

Kya avoid karein:
- Shuru ke hafton mein feed ko fixed clock pe na todein.
- Sirf minutes se ye na maanein ki feed pura hua.

Agar din mein 6 se kam gili nappy, gehra peshab, ya 2 hafte baad bhi weight na badhe — doctor se milna zaruri hai.

Filhaal 24 ghante mein kitni baar feed hota hai?`,
      suggestions: [
        'Latch theek hai ya nahi, kaise pata chalega?',
        'Milk kam lage toh formula theek hai?',
        'Dakaar kitni baar dilana chahiye?',
      ],
    },
  },
  {
    id: 'diaper',
    category: 'hygiene',
    keywords: [
      'diaper',
      'nappy',
      'nappies',
      'change nappy',
      'diaper change',
      'poop',
      'stool',
      'pee',
      'potty',
      'rash',
    ],
    en: {
      reply: `Nappy changes are quick to get the hang of, and Aarav will settle into his own pattern soon.

Step by step:
1. Lay him on his back on a clean, flat surface and keep one hand on him at all times.
2. Clean front to back with warm water and cotton wool, or a plain water wipe.
3. Pat dry, then let the skin air for a moment before the fresh nappy.
4. Fasten so two fingers fit at the waist, and point his penis downward so he does not leak.

What to avoid:
- Do not use talcum powder, strong soaps or perfumed wipes on a newborn.
- Do not pull the foreskin back — it does not need to be retracted.
- Do not leave him unattended on a changing table, even for a second.

In the first weeks, many newborns pass a stool after almost every feed — that is normal. If you see blood in the stool, a nappy rash that blisters or spreads, or the cord area turning red and smelly, check with your paediatrician.

Is there anything in the nappy that has been worrying you?`,
      suggestions: [
        'How many wet nappies should there be a day?',
        'How do I treat nappy rash?',
        'When should the cord stump fall off?',
      ],
    },
    hi: {
      reply: `Nappy badalna jaldi aa jata hai, aur Aarav ki apni routine bhi jaldi ban jayegi.

Step by step:
1. Use saaf, flat jagah pe peeth ke bal litayein aur hamesha ek haath uspe rakhein.
2. Aage se peeche ki taraf saaf karein — garam paani aur cotton wool, ya plain water wipe se.
3. Halke se sukhayein, phir nayi nappy se pehle thodi der hawa lagne dein.
4. Itna tight karein ki kamar pe do ungli aa jaaye, aur penis ko neeche ki taraf rakhein taaki leak na ho.

Kya avoid karein:
- Naye baby pe talcum powder, tez soap ya perfumed wipes bilkul nahi.
- Foreskin ko zor se peeche na khinchein — uski zarurat nahi.
- Changing table pe use ek second ke liye bhi akela na chhodein.

Shuru ke hafton mein kai newborns lagbhag har feed ke baad potty karte hain — ye normal hai. Agar potty mein khoon, chhaale wala ya failta hua nappy rash, ya cord area laal aur badboo wala lage — doctor se baat karein.

Nappy mein koi aisi baat hai jo aapko pareshan kar rahi hai?`,
      suggestions: [
        'Din mein kitni gili nappy honi chahiye?',
        'Nappy rash ka ilaaj kaise karein?',
        'Cord kab tak gir jati hai?',
      ],
    },
  },
  {
    id: 'bathing',
    category: 'hygiene',
    keywords: [
      'bath',
      'bathe',
      'bathing',
      'nahana',
      'nahla',
      'sponge bath',
      'umbilical',
      'cord',
      'cord stump',
    ],
    en: {
      reply: `In the first couple of weeks you do not need a full bath every day — top-and-tail washing is gentler.

How to do it:
1. Pick the warmest room, have everything within arm's reach, and never leave him alone in water.
2. Use plain warm water. If you use soap, keep it mild and unscented.
3. Wash the face first with plain water, then the body, then the nappy area last.
4. Support his head and neck at all times, and keep him warm — wrap the parts you are not washing.
5. Keep it short, around 5 minutes. Two to three baths a week is plenty at this age.

What to avoid:
- Do not let the water go below your elbow's idea of warm — test it on your inner wrist.
- Do not scrub the cord stump; keep it clean and dry and let it fall off on its own.
- Do not use bubble baths, oils or powders on a newborn's skin.

If the cord area becomes red, swollen, or smelly, or his skin looks dry and cracked, speak to your paediatrician.

Do you have help at bath time, or is it just you?`,
      suggestions: [
        'How often should I bathe a newborn?',
        'What temperature should the water be?',
        'How do I care for the umbilical cord?',
      ],
    },
    hi: {
      reply: `Shuru ke 1-2 hafte mein roz poora bath zaruri nahi — top-and-tail (sirf zaruri hisse) dhona zyada aasan hai.

Kaise karein:
1. Sabse garam kamra chunein, saari cheezein haath ki pahunch mein rakhein, aur use paani mein kabhi akela na chhodein.
2. Saada garam paani use karein. Soap laana ho toh mild aur unscented.
3. Pehle chehra saade paani se, phir body, aur nappy area sabse aakhir mein.
4. Sir aur gardan ko hamesha support dein, aur use garam rakhein — jo hissa dho rahe hain uske ilawa baaki dhakka rakhein.
5. Chhota rakhein, takriban 5 minute. Is umar mein hafte mein 2-3 baar bath kaafi hai.

Kya avoid karein:
- Paani ki garamai apni kalai (inner wrist) pe test karein, kabhi zyada garam nahi.
- Cord stump ko ragadna nahi — saaf aur sookha rakhein, khud gir jayegi.
- Naye baby ki skin pe bubble bath, oil ya powder nahi.

Agar cord area laal, sooji hui ya badboo wali ho, ya skin sookhi aur phati lage — apne paediatrician se baat karein.

Bath ke time koi help karta hai, ya aap akele handle karti hain?`,
      suggestions: [
        'Newborn ko kitni baar nahana chahiye?',
        'Paani ka temperature kitna ho?',
        'Nabhi (cord) ki dekhbhal kaise karein?',
      ],
    },
  },
  {
    id: 'tummy-time',
    category: 'development',
    keywords: ['tummy time', 'tummytime', 'tummy', 'floor time', 'neck strength', 'pet ke bal'],
    en: {
      reply: `Tummy time builds the neck and shoulder strength he will need for rolling and sitting. Short and often beats long and rare.

How to do it:
1. Start with 1-2 minutes, a few times a day, while he is awake and alert.
2. Lay him on a firm, flat surface — your chest counts too, and some babies prefer it.
3. Get down at his eye level and talk or use a high-contrast toy.
4. Build up gradually to about 10 minutes a few times a day by the time he is a couple of months old.

What to avoid:
- Do not do tummy time right after a feed.
- Do not leave him on his tummy to sleep, and do not leave him unattended.
- Do not force it if he is crying hard — end the session and try again later.

Tummy time is for play, always supervised. If he arches strangely, seems stiff on one side, or cannot lift his head at all by two months, mention it at your next visit.

How does he react when he is on his tummy?`,
      suggestions: [
        'How long should tummy time be?',
        'He cries during tummy time — what can I do?',
        'What milestones should I expect at one month?',
      ],
    },
    hi: {
      reply: `Tummy time se gardan aur kandhon ki strength banti hai, jo aage rolling aur baithne ke liye chahiye. Thoda-thoda aur baar-baar, lambi ek baar se behtar hai.

Kaise karein:
1. 1-2 minute se shuru karein, din mein kuch baar, jab wo jaag raha ho aur alert ho.
2. Sakht, flat jagah pe litayein — aapka seena bhi chalega, kai babies ko wahi pasand hota hai.
3. Uski aankhon ke level pe aa jaayein aur baat karein ya contrast wala toy dikhayein.
4. Dheere-dheere badhayein — 2 mahine tak din mein kuch baar 10 minute tak.

Kya avoid karein:
- Feed ke turant baad tummy time nahi.
- Tummy pe sulaakar chhodna nahi, aur akela bhi nahi chhodna.
- Zor se ro raha ho toh zabardasti nahi — session rok dein, baad mein try karein.

Tummy time khelne ke liye hai, hamesha nazar mein. Agar wo ajeeb tarah se arch kare, ek taraf akda lage, ya 2 mahine tak sir bilkul na utha paaye — next visit pe zaroor batayein.

Tummy pe hone pe wo kaisa react karta hai?`,
      suggestions: [
        'Tummy time kitni der karna chahiye?',
        'Tummy time pe wo rota hai — kya karun?',
        'Ek mahine mein kaunse milestones expect karein?',
      ],
    },
  },
  {
    id: 'hiccups',
    category: 'health',
    keywords: ['hiccup', 'hiccups', 'hichki', 'hichkiyan'],
    en: {
      reply: `Newborn hiccups look dramatic but are almost always harmless — his diaphragm is still learning the rhythm.

What usually helps:
- Pause the feed, sit him upright, and burp him.
- Give him a few minutes. Hiccups often stop on their own.
- If he is calm and comfortable, let them be.

What to avoid:
- Do not try to stop them by startling him or pulling on his tongue.
- Do not give water or gripe water to a newborn.
- Do not over-feed to "top up" through the hiccups.

Call your paediatrician if hiccups come with spitting up most feeds, poor weight gain, or he seems to be in discomfort rather than just hiccupping.

Are the hiccups happening around feeds, or randomly through the day?`,
      suggestions: [
        'Are hiccups a sign of reflux?',
        'Is gripe water safe for a newborn?',
        'He spits up after most feeds — is that normal?',
      ],
    },
    hi: {
      reply: `Naye baby ki hichkiyan dekhne mein badi lagti hain, par takriban hamesha harmless hoti hain — uska diaphragm abhi rhythm seekh raha hai.

Aksar kya madad karta hai:
- Feed rok dein, use seedha baithayein, aur dakaar dilwaein.
- Kuch minute dein. Hichkiyan khud ruk jaati hain.
- Agar wo aaram se hai, toh hichkiyon ko chalne dein.

Kya avoid karein:
- Use daraakar ya jeebh kheenchkar rukwane ki koshish nahi.
- Naye baby ko paani ya gripe water bilkul nahi.
- Hichki ke beech zyada feed na dein.

Apne paediatrician se baat karein agar hichki ke saath zyada tar feed spit ho jaayein, weight na badhe, ya wo bechain lage — sirf hichki na ho.

Hichkiyan feed ke aas-paas hoti hain, ya din mein kabhi bhi?`,
      suggestions: [
        'Hichki reflux ka sign hai?',
        'Gripe water newborn ke liye safe hai?',
        'Zyada tar feed ke baad spit-up normal hai?',
      ],
    },
  },
  {
    id: 'blocked-nose',
    category: 'health',
    keywords: [
      'blocked nose',
      'stuffy nose',
      'runny nose',
      'congestion',
      'cold',
      'sneezing',
      'sneeze',
      'cough',
      'zukam',
      'nak band',
    ],
    en: {
      reply: `A blocked nose is very common in newborns — their nasal passages are tiny, and they have not learned to breathe through their mouths yet.

What usually helps:
- Saline drops or spray in each nostril, then wait a minute.
- Gentle suction with a bulb syringe if he is struggling to feed.
- Keep him upright on your shoulder after feeds, and let him sleep on a flat, firm surface as usual.
- Offer smaller, more frequent feeds while he is congested.

What to avoid:
- Do not give cough or cold medicine to a newborn.
- Do not use menthol rubs, vapour rubs or essential oils on or near him.
- Do not use cotton buds inside the nose.

Seek urgent help if he is struggling to breathe, breathing fast, grunting, flaring his nostrils, going blue or pale, or refusing feeds and hard to wake.

Is he feeding normally at the moment?`,
      suggestions: [
        'How do I use saline drops safely?',
        'Could this be a chest infection?',
        'How can I help him feed with a blocked nose?',
      ],
    },
    hi: {
      reply: `Nak band hona naye babies mein bahut common hai — unke naak ke raste chhote hote hain, aur mooh se saans lena abhi seekha nahi.

Aksar kya madad karta hai:
- Dono nathunon mein saline drops ya spray, phir ek minute rukein.
- Feed mein takleef ho toh bulb syringe se halke se suction karein.
- Feed ke baad use seedha kandhe pe rakhein, aur neend waise hi flat, sakht jagah pe.
- Nak band ho toh thodi-thodi aur zyada baar feed dein.

Kya avoid karein:
- Naye baby ko cough ya cold ki dawa bilkul nahi.
- Menthol rub, vapour rub ya essential oil uske paas ya uspe nahi.
- Naak ke andar cotton bud nahi.

Turant help lein agar saans lene mein takleef, tez saans, grunting, nostril phailna, neela ya peela padna, ya feed chhodna aur uthana mushkil ho.

Filhaal feed normal kar raha hai?`,
      suggestions: [
        'Saline drops safely kaise use karein?',
        'Kya ye chest infection ho sakta hai?',
        'Nak band hone pe feed kaise karwau?',
      ],
    },
  },
]

const URGENT: Record<DemoLanguage, DemoVariant> = {
  en: {
    reply: `Please treat this as urgent. Contact emergency services or your paediatrician right now — do not wait to see whether it improves.

While you are getting help:
- Keep him with you and do not leave him alone.
- Do not give any medicine, and do not feed him if he is struggling to breathe.
- If he stops breathing or goes limp, call for emergency help immediately — start CPR only if you are trained.

I am a prototype assistant, so I cannot assess him. A real clinician needs to see him now.`,
    suggestions: [],
  },
  hi: {
    reply: `Ise urgent maanein. Turant emergency services ya apne paediatrician se contact karein — ye sochkar wait na karein ki apne aap theek ho jayega.

Jab tak madad aa rahi hai:
- Use apne paas rakhein, akela bilkul na chhodein.
- Agar saans lene mein dikkat hai toh koi dawa na dein aur feed bhi na karwaein.
- Agar saans ruk jaaye ya body dheeli ho jaaye, turant emergency help bulayein — CPR sirf tab karein jab aap trained hain.

Main ek prototype assistant hoon, is liye main use assess nahi kar sakti. Abhi ek asli doctor ko usse dekhna zaruri hai.`,
    suggestions: [],
  },
}

const OPENING_FALLBACK: Record<DemoLanguage, DemoVariant> = {
  en: {
    reply: `I can help with feeding, sleep, crying, nappies, bathing, tummy time, and all those "is this normal?" worries.

Tell me a little more about what you are seeing, and I will keep it practical. If you mention his age and what has changed, I can be more specific.

What is on your mind right now?`,
    suggestions: [
      'My baby is crying a lot',
      'How do I burp my baby?',
      'How can I help my baby sleep?',
    ],
  },
  hi: {
    reply: `Main feeding, neend, rone, nappy, nahane, tummy time, aur "ye normal hai kya?" waali baaton mein madad kar sakti hoon.

Thoda batayein aap kya dekh rahi hain, main practical rakhoongi. Umar aur aaj kya badla — ye bata dein toh zyada specific jawab de sakti hoon.

Abhi kya pareshani hai?`,
    suggestions: [
      'Mera baby bahut rota hai',
      'Dakaar kaise dilwau?',
      'Baby ko achhi neend ke liye kya karun?',
    ],
  },
}

const CONTINUATION_FALLBACK: Record<DemoLanguage, DemoVariant> = {
  en: {
    reply: `Let us stay with this. Tell me a little more about what you are seeing now — how long it has been going on, whether feeding and nappies are normal, and if anything changed today.

If it ever feels like an emergency — breathing trouble, unusual colour, or hard to wake — please contact emergency services straight away instead of waiting for a reply here.

What has changed since we last spoke?`,
    suggestions: ['It is still happening', 'Should I call the doctor?', 'What should I watch for?'],
  },
  hi: {
    reply: `Chalein isi pe baat karte hain. Thoda aur batayein — kitne time se aisa hai, feed aur nappy normal hain ya nahi, aur aaj kuch badla?

Agar kabhi emergency jaisa lage — saans ki dikkat, colour ajeeb, ya uthana mushkil — yahan jawab ka intezaar na karein, turant emergency help lein.

Pichhli baat ke baad kya badla?`,
    suggestions: ['Abhi bhi wahi ho raha hai', 'Doctor ko call karun?', 'Kis cheez pe nazar rakhun?'],
  },
}

const CAUTION_NOTE: Record<DemoLanguage, string> = {
  en: '\n\nIf anything changes — feeding, breathing, colour, or how alert he is — check with your paediatrician rather than waiting.',
  hi: '\n\nAgar kuch badle — feed, saans, colour, ya alertness — toh wait karne ki jagah apne paediatrician se baat karein.',
}

const ROMAN_HINGLISH_TOKENS =
  /\b(kya|kaise|kaisa|kaisi|kyun|kyu|mera|meri|mere|hamara|humara|hai|hain|nahi|nahin|karu|karun|karein|karna|karun|raha|rahi|rahe|hua|hui|koi|aur|thoda|bahut|bohot|zyada|bacche|baccha|doodh|rona|rota|hichki|dakaar|sona|sula|sulana|nahana|nahla|bukhar|zukam|godi|pareshan|aisa|wala|wale|dena|lena|lagta|lagti|chahiye|khana|peena|kitna|kitni)\b/i

export function detectLanguage(text: string): DemoLanguage {
  if (/[\u0900-\u097F]/.test(text)) return 'hi'

  return ROMAN_HINGLISH_TOKENS.test(text) ? 'hi' : 'en'
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

interface KeywordMatcher {
  weight: number
  pattern: RegExp
}

/**
 * Keywords are compiled once. Single words are matched on word boundaries so
 * "nap" does not match inside "nappy"; phrases are matched as substrings and
 * weighted higher because they are more specific.
 */
function compileKeywords(keywords: string[]): KeywordMatcher[] {
  return keywords.map((keyword) =>
    keyword.includes(' ')
      ? { weight: 2, pattern: new RegExp(escapeRegExp(keyword), 'i') }
      : { weight: 1, pattern: new RegExp(`\\b${escapeRegExp(keyword)}(s|es|ing)?\\b`, 'i') },
  )
}

const SCENARIO_MATCHERS = DEMO_SCENARIOS.map((scenario) => ({
  scenario,
  keywords: compileKeywords(scenario.keywords),
}))

function bestScenario(text: string): DemoScenario | null {
  let best: DemoScenario | null = null
  let bestScore = 0

  for (const entry of SCENARIO_MATCHERS) {
    let score = 0

    for (const keyword of entry.keywords) {
      if (keyword.pattern.test(text)) score += keyword.weight
    }

    if (score > bestScore) {
      best = entry.scenario
      bestScore = score
    }
  }

  return best
}

const FALLBACK_CATEGORY: ChatCategory = 'general'

/**
 * Picks a curated answer. Recent parent messages are folded in when the new
 * message alone is too short to match (e.g. "what if that does not work?").
 */
export function selectDemoAnswer(params: {
  message: string
  history: ChatMessage[]
  isUrgent: boolean
  isCaution: boolean
}): DemoAnswer {
  const { message, history, isUrgent, isCaution } = params
  const language = detectLanguage(message)
  const normalized = message.toLowerCase()

  if (isUrgent) {
    const urgent = URGENT[language]

    return { reply: urgent.reply, suggestions: urgent.suggestions, category: 'health' }
  }

  const direct = bestScenario(normalized)

  if (direct) {
    const variant = direct[language]
    const reply = isCaution ? `${variant.reply}${CAUTION_NOTE[language]}` : variant.reply

    return { reply, suggestions: variant.suggestions, category: direct.category }
  }

  const recentParentMessages = history
    .filter((entry) => entry.role === 'user')
    .slice(-3)
    .map((entry) => entry.content.toLowerCase())
    .join(' ')

  const contextual = recentParentMessages.length > 0 ? bestScenario(recentParentMessages) : null

  if (contextual) {
    const variant = contextual[language]
    const reply = isCaution ? `${variant.reply}${CAUTION_NOTE[language]}` : variant.reply

    return { reply, suggestions: variant.suggestions, category: contextual.category }
  }

  const fallback = history.length > 0 ? CONTINUATION_FALLBACK[language] : OPENING_FALLBACK[language]
  const reply = isCaution ? `${fallback.reply}${CAUTION_NOTE[language]}` : fallback.reply

  return { reply, suggestions: fallback.suggestions, category: FALLBACK_CATEGORY }
}
