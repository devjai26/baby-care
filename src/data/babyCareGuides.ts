import { Baby, Bath, BedDouble, CarFront, Droplets, Footprints, Hand, HeartHandshake, Milk, Moon, Music, ShieldAlert, ShieldCheck, Smile, Waves, Wind } from 'lucide-react'

import type { BabyCareCategory, BabyCareGuide } from '../types'

/**
 * The Baby Care library.
 *
 * Hand-written, plain-language education for tired parents — deliberately
 * separate from the UI so the copy can be edited without touching components.
 * It is guidance, not diagnosis, and never a substitute for a paediatrician.
 */

export const BABY_CARE_CATEGORIES: BabyCareCategory[] = [
  {
    key: 'feeding',
    label: 'Feeding',
    description: 'Latching, winding and bottle basics.',
    icon: Milk,
  },
  {
    key: 'sleep',
    label: 'Sleep',
    description: 'Safe sleep and settling patterns.',
    icon: Moon,
  },
  {
    key: 'hygiene',
    label: 'Hygiene',
    description: 'Nappies, bathing and everyday care.',
    icon: Droplets,
  },
  {
    key: 'comfort',
    label: 'Comfort',
    description: 'Soothing, crying and tiny worries.',
    icon: HeartHandshake,
  },
  {
    key: 'development',
    label: 'Development',
    description: 'Tummy time and gentle stimulation.',
    icon: Footprints,
  },
  {
    key: 'safety',
    label: 'Safety',
    description: 'Handling, travel and warning signs.',
    icon: ShieldCheck,
  },
]

export function getCategory(key: BabyCareGuide['category']): BabyCareCategory {
  const category = BABY_CARE_CATEGORIES.find((entry) => entry.key === key)

  if (!category) {
    throw new Error(`Unknown Baby Care category: ${key}`)
  }

  return category
}

export const BABY_CARE_GUIDES: BabyCareGuide[] = [
  /* ----------------------------- Feeding ----------------------------- */
  {
    id: 'burping-newborn',
    title: 'Burping a newborn',
    category: 'feeding',
    featured: true,
    summary: 'How — and how long — to wind your baby after a feed, and what to do when nothing comes up.',
    intro: [
      'Newborns swallow air while feeding, and that trapped air is a common cause of fussiness after a feed. A burp usually settles it.',
      'You do not need a loud burp every time. Some babies bring up wind easily, others need a few patient minutes. Both are normal.',
    ],
    ageRange: '0–3 months',
    readMinutes: 3,
    keywords: ['burp', 'wind', 'winding', 'gas', 'reflux', 'after feed', 'spit up'],
    icon: Wind,
    steps: [
      {
        title: 'Sit baby upright',
        detail: 'Hold baby against your shoulder, or sit them on your lap with their chest against your hand so their tummy is gently straight.',
      },
      {
        title: 'Support the head and chin',
        detail: 'Keep one hand supporting the head and jaw. Never let the head flop back.',
      },
      {
        title: 'Pat and rub the back',
        detail: 'Pat gently, or rub in slow upward circles, for a minute or two, then pause.',
      },
      {
        title: 'Try a second position',
        detail: 'If nothing comes up, lay baby face-down along your forearm with the head higher than the tummy, or sit them forward and rub again.',
      },
      {
        title: 'Repeat after every feed',
        detail: 'Wind after each breast and after roughly every 60–90 ml of a bottle.',
      },
    ],
    tips: [
      'A gentle pat works better than a firm one — you are not trying to force it out.',
      'If baby is calm and content, it is fine to stop after a couple of minutes.',
      'A soft cloth over your shoulder saves your clothes from small spit-ups.',
    ],
    avoid: [
      'Do not pat hard or bounce baby to bring up wind.',
      'Never shake a baby — it can cause serious, permanent injury.',
      'Do not put baby down on their tummy to sleep "to help with gas".',
    ],
    safety: [
      'Always support the head and neck — a newborn cannot hold their head yet.',
      'Keep baby upright and supervised while winding; never prop them up alone.',
    ],
    whenToSeekHelp: [
      'Baby is choking, coughing hard, or turning blue or grey.',
      'Vomiting is forceful (projectile), or green or bloody.',
      'Baby seems in pain, arches away from feeds, or is not gaining weight.',
    ],
    relatedIds: ['breastfeeding-latch', 'bottle-feeding', 'soothing-crying-baby'],
  },
  {
    id: 'breastfeeding-latch',
    title: 'Breastfeeding positioning and latch basics',
    category: 'feeding',
    summary: 'Comfortable positions and a deep, pain-free latch that helps baby feed well.',
    intro: [
      'A good latch is the difference between a feeding that works and one that hurts. It is a skill — both you and baby are learning it.',
      'If feeding is painful at the start, the latch usually needs adjusting. That is common, and it is fixable with the right help.',
    ],
    ageRange: '0–6 months',
    readMinutes: 4,
    keywords: ['breastfeeding', 'latch', 'position', 'nipple', 'milk', 'nursing', 'express'],
    icon: Baby,
    steps: [
      {
        title: 'Get comfortable first',
        detail: 'Sit back with support behind your back and under your arms. Bring baby to you, rather than leaning down to baby.',
      },
      {
        title: 'Line baby up nose-to-nipple',
        detail: 'Baby should face your breast, tummy to tummy, with their ear, shoulder and hip in a straight line.',
      },
      {
        title: 'Wait for a wide mouth',
        detail: 'Tickle baby\u2019s lip with the nipple and wait until they open wide, like a yawn.',
      },
      {
        title: 'Bring baby on, chin first',
        detail: 'Guide baby onto the breast with the chin and lower lip touching first, taking in more of the lower part of the areola.',
      },
      {
        title: 'Check the latch',
        detail: 'You should see more areola above the top lip than below, and hear slow swallowing rather than clicking or smacking.',
      },
    ],
    tips: [
      'Try different holds — cradle, cross-cradle and side-lying all suit different people.',
      'Feeding should not stay painful after the first few seconds.',
      'Ask your midwife or a lactation consultant early if it hurts — they can help a lot.',
    ],
    avoid: [
      'Do not push baby onto the breast, forcing a shallow latch.',
      'Do not time feeds rigidly — feeding on demand is normal for newborns.',
      'Do not ignore cracked, bleeding nipples, or fever in yourself — get help.',
    ],
    safety: [
      'If you are unwell, on new medication, or worried about your milk supply, speak to a professional.',
      'Contact your midwife or doctor if you have a fever, red or painful breasts, or flu-like symptoms.',
    ],
    whenToSeekHelp: [
      'Baby feeds fewer than 6–8 times in 24 hours, or is too sleepy to feed.',
      'Fewer wet nappies than expected, or dark urine.',
      'Persistent pain, cracking, or a lump in the breast, especially with fever.',
    ],
    relatedIds: ['burping-newborn', 'bottle-feeding', 'newborn-sleep-patterns'],
  },
  {
    id: 'bottle-feeding',
    title: 'Bottle feeding basics and paced feeding',
    category: 'feeding',
    summary: 'How to bottle-feed responsively so baby stays in control of the pace.',
    intro: [
      'Bottle feeding is not just about getting milk in — pace and comfort matter too.',
      '\u201cPaced feeding\u201d copies how breastfeeding works: baby sets the rhythm, and takes breaks when they need to.',
    ],
    ageRange: '0–12 months',
    readMinutes: 3,
    keywords: ['bottle', 'formula', 'paced feeding', 'milk', 'sterilise', 'feed', 'teat'],
    icon: Milk,
    steps: [
      {
        title: 'Hold baby semi-upright',
        detail: 'Support baby in the crook of your arm, head slightly higher than the body, so they can breathe and swallow easily.',
      },
      {
        title: 'Keep the bottle almost level',
        detail: 'Hold the bottle so milk just fills the teat, letting baby pull the milk rather than having it pour in.',
      },
      {
        title: 'Offer, pause, repeat',
        detail: 'Watch for baby to pause, then wait a little before offering more. Breaks give them time to notice fullness.',
      },
      {
        title: 'Follow baby\u2019s cues to stop',
        detail: 'Turning away, closing the mouth, or pushing the teat out all mean \u201cdone\u201d.',
      },
      {
        title: 'Wind after feeds',
        detail: 'Burp baby after roughly every 60–90 ml, and again at the end of the feed.',
      },
    ],
    tips: [
      'Make up formula exactly as the tin says — never water it down or add extra powder.',
      'Use cooled, freshly boiled water for formula, as instructed on the tin.',
      'Clean and sterilise bottles before each use, following the advice where you live.',
    ],
    avoid: [
      'Do not prop the bottle or leave baby feeding alone — a serious choking risk.',
      'Do not microwave milk to warm it — hot spots can burn baby.',
      'Do not push baby to finish a bottle.',
    ],
    safety: [
      'Never add anything to a bottle other than correctly made-up formula or expressed milk.',
      'Follow your local guidance on sterilising and safe water.',
    ],
    whenToSeekHelp: [
      'Baby is choking, coughing hard, or struggling to breathe.',
      'Baby refuses feeds repeatedly, or is unusually sleepy.',
      'Fewer wet nappies than expected.',
    ],
    relatedIds: ['burping-newborn', 'breastfeeding-latch', 'soothing-crying-baby'],
  },

  /* ------------------------------ Sleep ------------------------------ */
  {
    id: 'safe-sleep-setup',
    title: 'Safe sleep setup',
    category: 'sleep',
    summary: 'The simple, evidence-based rules for a safe sleep space — every sleep, day and night.',
    intro: [
      'Where and how a baby sleeps matters more than any gadget. The safest setup is simple and a little boring — that is exactly the point.',
      'Use the same setup for naps and night sleep, at home and when you are away.',
    ],
    ageRange: '0–12 months',
    readMinutes: 3,
    keywords: ['safe sleep', 'cot', 'bassinet', 'back to sleep', 'bedding', 'SIDS', 'sudden infant death'],
    icon: BedDouble,
    steps: [
      {
        title: 'Put baby on their back',
        detail: 'Every sleep, every time — including short naps. Back sleeping is the single strongest protective habit.',
      },
      {
        title: 'Use a firm, flat, separate surface',
        detail: 'A cot or bassinet that meets safety standards, ideally in your room for the first 6 months.',
      },
      {
        title: 'Keep the sleep space bare',
        detail: 'A fitted sheet only. No pillows, bumper pads, toys, nests, or loose blankets.',
      },
      {
        title: 'Keep baby comfortably warm, not hot',
        detail: 'Use a well-fitted sleeping bag or a blanket-free layer, and check baby is not sweating or flushed.',
      },
      {
        title: 'Keep it smoke-free',
        detail: 'Nobody should smoke around baby or in the home.',
      },
    ],
    tips: [
      'Room-sharing — baby in your room, on their own surface — lowers risk.',
      'Feeding, then back to the cot, is fine to repeat all night.',
      'Firm and flat always beats inclined, soft, or \u201ccocoon\u201d products.',
    ],
    avoid: [
      'Never use pillows, nests, sleeping pods, or cot bumpers.',
      'Do not put baby to sleep on a sofa, armchair, or waterbed.',
      'Never let baby sleep unsupervised in a car seat, swing, or bouncer.',
    ],
    safety: [
      'Sleep positioners and inclined sleepers are not safe for unsupervised sleep.',
      'If baby falls asleep in a sling or carrier, keep the face visible and away from fabric at all times.',
    ],
    whenToSeekHelp: [
      'Baby has noisy breathing, or pauses in breathing.',
      'Baby is unusually floppy or very sleepy.',
      'Fever of 38°C (100.4°F) or higher in a baby under 3 months — seek urgent care.',
    ],
    relatedIds: ['newborn-sleep-patterns', 'soothing-crying-baby', 'safe-handling'],
  },
  {
    id: 'newborn-sleep-patterns',
    title: 'Understanding newborn sleep patterns',
    category: 'sleep',
    summary: 'Why newborns wake so often, and what \u201cnormal\u201d really looks like in the early weeks.',
    intro: [
      'Newborns sleep a lot, but in short stretches — usually around 14–17 hours across a full day.',
      'They have no body clock yet, so day and night look the same to them for a while. This is normal, and it passes.',
    ],
    ageRange: '0–3 months',
    readMinutes: 3,
    keywords: ['newborn sleep', 'waking', 'day and night', 'naps', 'sleep pattern', 'night feeds'],
    icon: Moon,
    steps: [
      {
        title: 'Expect short stretches',
        detail: 'Feeding every 2–3 hours is normal, and it is how baby grows and how your milk supply builds.',
      },
      {
        title: 'Learn the sleepy cues',
        detail: 'Yawning, gazing away, and jerky movements mean \u201ctired\u201d. Settling is easier before crying starts.',
      },
      {
        title: 'Separate day and night gently',
        detail: 'Keep daytime bright and chatty; keep night-time dim and calm, with minimal play.',
      },
      {
        title: 'Wind down before sleep',
        detail: 'A short, repeatable routine (feed, cuddle, cot) helps baby link the steps to sleep.',
      },
      {
        title: 'Put baby down drowsy but awake',
        detail: 'When you can, let the last part of falling asleep happen in the cot.',
      },
    ],
    tips: [
      'Always follow safe sleep rules, no matter how tired you are.',
      'Short \u201ccatnaps\u201d are normal in the first weeks.',
      'Share night feeds with a partner or supporter if you can.',
    ],
    avoid: [
      'Do not try to force longer night sleep with harsh routines in the early weeks.',
      'Do not use sleep positioners or inclined products.',
      'Do not compare your baby to others — patterns vary widely.',
    ],
    safety: [
      'If you feel overwhelmed or exhausted, put baby safely in the cot and take a breath — never shake or handle baby roughly.',
      'Ask for help if you are struggling to cope.',
    ],
    whenToSeekHelp: [
      'Baby is very hard to wake for feeds.',
      'Baby cries inconsolably for long periods and cannot be settled.',
      'You feel unable to cope, or unsafe — reach out to a professional straight away.',
    ],
    relatedIds: ['safe-sleep-setup', 'soothing-crying-baby', 'tummy-time'],
  },

  /* ----------------------------- Hygiene ----------------------------- */
  {
    id: 'bathing-newborn',
    title: 'Bathing a newborn',
    category: 'hygiene',
    summary: 'A calm, safe bath routine — including how to wash without ever leaving baby alone.',
    intro: [
      'Newborns do not need a daily bath — two or three times a week is plenty. Between baths, top-and-tail the face, hands and nappy area.',
      'Get everything ready before you start, because you never let go of baby while they are in the water.',
    ],
    ageRange: '0–6 months',
    readMinutes: 4,
    keywords: ['bath', 'bathing', 'sponge bath', 'water temperature', 'skin', 'wash', 'top and tail'],
    icon: Bath,
    steps: [
      {
        title: 'Get everything ready first',
        detail: 'A warm room, warm water (about 37–38°C, tested with your wrist or elbow), a towel, a clean nappy and clothes, all within reach.',
      },
      {
        title: 'Start with the face and eyes',
        detail: 'Use plain warm water and a soft cloth. Wipe each eye from the inner corner outward with a clean part of the cloth.',
      },
      {
        title: 'Wash the body',
        detail: 'Support the head and neck with one arm. Lower baby in feet-first, keeping the head above water and away from the taps.',
      },
      {
        title: 'Wash the hair last',
        detail: 'Use a little baby wash if you like, then rinse carefully, shielding the eyes.',
      },
      {
        title: 'Wrap and dry straight away',
        detail: 'Lift baby out, wrap them in a warm towel, and dry carefully — especially in the skin creases.',
      },
    ],
    tips: [
      'Keep the room warm — newborns lose heat quickly.',
      'Keep baths short and calm; there is no rush.',
      'A two-person bath is easier for the first few weeks.',
    ],
    avoid: [
      'Never leave baby alone in the bath, not even for a second, or to answer the door.',
      'Do not add oils, salts or bubble products to the water unless a professional advises it.',
      'Do not use a bath seat as a substitute for your hands.',
    ],
    safety: [
      'Keep a hand in contact with baby the entire time.',
      'Keep the water shallow, and the head supported and out of the water.',
    ],
    whenToSeekHelp: [
      'Baby has a fever, or seems unwell.',
      'Open, crusty, or spreading sores, or skin that is very dry, cracked or bleeding.',
      'The umbilical stump is red, swollen, smelly or bleeding.',
    ],
    relatedIds: ['diaper-changing', 'soothing-crying-baby', 'safe-handling'],
  },
  {
    id: 'diaper-changing',
    title: 'Nappy changing and preventing nappy rash',
    category: 'hygiene',
    summary: 'A quick, clean change routine, plus how to keep delicate skin comfortable.',
    intro: [
      'Newborns may need 8–12 changes a day. Changing often is the simplest way to keep skin healthy.',
      'A red, sore bottom is common and usually settles with gentle care and more frequent changing.',
    ],
    ageRange: '0–12 months',
    readMinutes: 3,
    keywords: ['nappy', 'diaper', 'rash', 'change', 'skin', 'wipes', 'cord'],
    icon: Droplets,
    steps: [
      {
        title: 'Set up safely',
        detail: 'Use a changing mat on a low, stable surface with everything within reach — never leave baby alone up high.',
      },
      {
        title: 'Clean gently',
        detail: 'Use plain warm water or fragrance-free wipes. Wipe front to back to reduce the risk of infection.',
      },
      {
        title: 'Pat dry and air briefly',
        detail: 'Let the skin dry fully before a fresh nappy; a minute of air time helps.',
      },
      {
        title: 'Add a barrier cream if needed',
        detail: 'A thin layer of a simple barrier cream can protect sore skin. Ask your health professional which to use.',
      },
      {
        title: 'Fasten comfortably',
        detail: 'The nappy should be snug, with room for a finger at the waist and around the legs.',
      },
    ],
    tips: [
      'Change soon after a soiled nappy — waiting makes irritation worse.',
      'Keep the cord stump exposed and dry.',
      'Let baby have supervised nappy-free time on a towel.',
    ],
    avoid: [
      'Never leave baby unattended on a changing table or bed, even for a moment.',
      'Do not use talcum powder or scented products on broken skin.',
      'Do not fasten the nappy too tightly.',
    ],
    safety: [
      'Keep a hand on baby at all times on any raised surface.',
      'If you use a changing table, use the strap and stay right there.',
    ],
    whenToSeekHelp: [
      'The rash is blistering, weeping, spreading, or bleeding.',
      'The rash does not improve after 2–3 days of frequent changes and barrier cream.',
      'Baby is unwell, or has a fever under 3 months (38°C and above — seek urgent care).',
    ],
    relatedIds: ['bathing-newborn', 'soothing-crying-baby', 'safe-handling'],
  },

  /* ----------------------------- Comfort ----------------------------- */
  {
    id: 'soothing-crying-baby',
    title: 'Soothing a crying baby',
    category: 'comfort',
    summary: 'Why babies cry, a calm sequence to try, and how to stay steady when nothing seems to work.',
    intro: [
      'Crying is how babies communicate — hunger, tiredness, discomfort, or simply needing you. It is not a sign you are doing something wrong.',
      'Some crying has no obvious cause. That is exhausting, and it is normal. It usually peaks around 6–8 weeks and then eases.',
    ],
    ageRange: '0–6 months',
    readMinutes: 4,
    keywords: ['crying', 'colic', 'soothe', 'settle', 'calm', 'winding', 'fussing'],
    icon: Smile,
    steps: [
      {
        title: 'Run through the basics',
        detail: 'Is baby hungry, wet, tired, too hot or too cold, or needing a burp? Check these first, quickly.',
      },
      {
        title: 'Try close comfort',
        detail: 'Hold baby skin-to-skin, or swaddle securely once feeding is well established, and rock gently.',
      },
      {
        title: 'Add gentle sound or motion',
        detail: 'A steady shush, a soft hum, or slow rhythmic rocking often helps.',
      },
      {
        title: 'Change the scene',
        detail: 'A different room, some fresh air, or a walk in the pram can reset a fussy baby.',
      },
      {
        title: 'Take a break if you need to',
        detail: 'If you feel frustrated, put baby safely in the cot and step away for a few minutes.',
      },
    ],
    tips: [
      'It is fine to take turns with a partner or supporter.',
      'A calm adult helps a baby settle — your own calm matters too.',
      'Every baby has a witching hour; it does end.',
    ],
    avoid: [
      'Never shake or roughly handle a baby — it can cause severe injury or death.',
      'Do not leave a young baby to \u201ccry it out\u201d in the early weeks.',
      'Do not give any medicine or gripe water unless a professional advises it.',
    ],
    safety: [
      'If you ever feel you might hurt the baby, put them down safely and get help immediately.',
      'Never leave baby alone with someone who might lose control.',
    ],
    whenToSeekHelp: [
      'Crying with fever, poor feeding, or unusual drowsiness.',
      'A high-pitched or weak cry, or baby is floppy.',
      'Crying for 3 hours or more, several days a week, that you cannot soothe.',
    ],
    relatedIds: ['newborn-sleep-patterns', 'burping-newborn', 'newborn-hiccups'],
  },
  {
    id: 'newborn-hiccups',
    title: 'Newborn hiccups and when they are harmless',
    category: 'comfort',
    summary: 'Why hiccups are common (and usually nothing to worry about), plus gentle ways to ride them out.',
    intro: [
      'Most newborn hiccups are normal and harmless. They often happen after feeding, or when baby is excited.',
      'They usually stop on their own within a few minutes, and they do not upset a happy baby.',
    ],
    ageRange: '0–6 months',
    readMinutes: 2,
    keywords: ['hiccups', 'hiccough', 'winding', 'feeding', 'diaphragm'],
    icon: Waves,
    steps: [
      {
        title: 'Pause the feed',
        detail: 'If hiccups start mid-feed, let baby rest and have a short break.',
      },
      {
        title: 'Hold upright and wind gently',
        detail: 'Keep baby upright and try a gentle burp.',
      },
      {
        title: 'Wait it out',
        detail: 'Most hiccups settle on their own. Try to stay relaxed — babies often mirror your calm.',
      },
    ],
    tips: [
      'Feeding baby a little more slowly can help.',
      'Hiccups are not a sign you did anything wrong.',
      'A happy, hiccupping baby usually needs nothing but time.',
    ],
    avoid: [
      'Do not startle baby, or hold their breath, to stop hiccups.',
      'Do not give water, gripe water or medicine for ordinary hiccups.',
      'Do not shake or bounce baby.',
    ],
    safety: [
      'See a professional if hiccups come with vomiting, coughing, difficulty breathing, or are constant and interfering with feeding.',
    ],
    whenToSeekHelp: [
      'Hiccups occur constantly and disrupt feeding or sleep.',
      'They come with choking, coughing, or trouble breathing.',
      'Baby seems unwell, or is not feeding well.',
    ],
    relatedIds: ['burping-newborn', 'soothing-crying-baby', 'bottle-feeding'],
  },

  /* --------------------------- Development --------------------------- */
  {
    id: 'tummy-time',
    title: 'Supervised tummy time',
    category: 'development',
    summary: 'Short, supervised bursts on the tummy that build the strength for rolling and crawling.',
    intro: [
      'Tummy time builds the neck, shoulder and core strength your baby needs to reach, roll and crawl.',
      'It only counts when baby is awake and you are right there watching. It is never a sleep position.',
    ],
    ageRange: '0–6 months',
    readMinutes: 3,
    keywords: ['tummy time', 'development', 'neck strength', 'rolling', 'play', 'awake'],
    icon: Footprints,
    steps: [
      {
        title: 'Start small',
        detail: 'Begin with 1–2 minutes, a few times a day, on a firm, flat surface such as a play mat on the floor.',
      },
      {
        title: 'Get down to their level',
        detail: 'Lie face-to-face, or place a safe mirror or high-contrast toy just ahead.',
      },
      {
        title: 'Add it to the routine',
        detail: 'Try it after a nappy change or on waking, when baby is alert and not too full.',
      },
      {
        title: 'Build up over time',
        detail: 'Work gradually towards around 20–30 minutes a day, in short bursts, by about 3 months.',
      },
      {
        title: 'Switch positions if needed',
        detail: 'If baby fusses, try lying them on your chest or across your lap instead.',
      },
    ],
    tips: [
      'Some babies protest at first — short and frequent beats long and upset.',
      'Chest-to-chest tummy time still counts.',
      'Always return to back sleeping afterwards.',
    ],
    avoid: [
      'Never leave baby on their tummy to sleep.',
      'Never do tummy time on a sofa, bed, or other raised surface.',
      'Do not push on if baby is upset, unwell, or just after a feed.',
    ],
    safety: [
      'Tummy time must always be supervised, and only while baby is awake.',
      'Keep the area clear, and stay down on the floor with baby.',
    ],
    whenToSeekHelp: [
      'Baby cannot lift their head at all by around 3–4 months.',
      'Baby seems very stiff, or very floppy.',
      'You notice a flat spot on the head, or baby always turns to one side.',
    ],
    relatedIds: ['newborn-sleep-patterns', 'sensory-play', 'safe-handling'],
  },
  {
    id: 'sensory-play',
    title: 'Age-appropriate interaction and sensory play',
    category: 'development',
    summary: 'Simple, screen-free ways to talk, look and play with your newborn as their senses wake up.',
    intro: [
      'You are your baby\u2019s favourite toy. Talking, singing and gentle play help their brain grow.',
      'For newborns, simple is best — faces, voices, and slow-moving contrast.',
    ],
    ageRange: '0–6 months',
    readMinutes: 3,
    keywords: ['play', 'sensory', 'talking', 'development', 'interaction', 'eye contact', 'singing'],
    icon: Music,
    steps: [
      {
        title: 'Talk and narrate',
        detail: 'Describe what you are doing in a warm, sing-song voice. Pause, and give baby a turn to respond.',
      },
      {
        title: 'Use faces and eye contact',
        detail: 'Hold baby about 20–30 cm away so they can focus. Pull simple faces, then wait.',
      },
      {
        title: 'Sing and hum',
        detail: 'Songs and gentle rhythms soothe, and they build the foundations of language.',
      },
      {
        title: 'Offer high-contrast things',
        detail: 'Black-and-white patterns, or a simple baby-safe mirror, give newborn eyes something to lock onto.',
      },
      {
        title: 'Follow their cues',
        detail: 'When baby looks away or gets fussy, they are done. Stop and let them rest.',
      },
    ],
    tips: [
      'Short, frequent interactions beat long, tiring ones.',
      'You do not need expensive toys — a rattle or a soft scarf works.',
      'Everyday care — nappy changes, baths — is already sensory play.',
    ],
    avoid: [
      'Avoid screens for babies this young.',
      'Do not over-stimulate with loud, busy toys or crowds.',
      'Do not prop baby in front of a screen as a settling tool.',
    ],
    safety: [
      'Keep play gentle, and always supervised.',
      'Choose age-appropriate toys without small or loose parts.',
    ],
    whenToSeekHelp: [
      'Baby does not seem to respond to sound or faces.',
      'Baby rarely settles, or seems unusually irritable.',
      'You have any concerns about vision, hearing or development — ask early.',
    ],
    relatedIds: ['tummy-time', 'soothing-crying-baby', 'safe-handling'],
  },

  /* ------------------------------ Safety ----------------------------- */
  {
    id: 'safe-handling',
    title: 'Holding, handling and never shaking a baby',
    category: 'safety',
    summary: 'Supporting a newborn safely — and why shaking is never, ever okay.',
    intro: [
      'A newborn\u2019s neck is weak and their head is heavy, so every hold needs to support both.',
      'No matter how frustrated or exhausted you feel, a baby must never be shaken — not even gently.',
    ],
    ageRange: '0–12 months',
    readMinutes: 3,
    keywords: ['holding', 'handling', 'shaking', 'head support', 'neck', 'safe', 'picking up'],
    icon: Hand,
    steps: [
      {
        title: 'Support the head and neck',
        detail: 'Cradle the head in the crook of your arm, or under your palm, whenever you lift or carry baby.',
      },
      {
        title: 'Hold close to your body',
        detail: 'Keep baby against your chest or side for stability, rather than holding them out at arm\u2019s length.',
      },
      {
        title: 'Move slowly and smoothly',
        detail: 'Avoid sudden jolts or fast turns.',
      },
      {
        title: 'Hand over with care',
        detail: 'Tell the other person you are passing baby, and wait until they are ready.',
      },
      {
        title: 'Put safety first when you are frustrated',
        detail: 'If you feel overwhelmed, place baby safely in the cot and step away.',
      },
    ],
    tips: [
      'Two hands for lifting: one to support the head, one for the bottom.',
      'Keep one hand on baby on any raised surface.',
      'Calm adults make safer carers — take breaks when you need them.',
    ],
    avoid: [
      'Never shake a baby — it can cause brain injury, blindness or death.',
      'Never throw a baby in the air, or jiggle them roughly.',
      'Never let an older child carry a newborn unsupervised.',
    ],
    safety: [
      'If you are afraid you might hurt the baby, put them down and call someone for help right away.',
      'If a baby has been shaken, they need emergency medical care even if they look fine at first.',
    ],
    whenToSeekHelp: [
      'After any shaking, fall, or knock to the head — seek emergency care immediately.',
      'Baby is drowsy, vomiting, or not acting normally.',
      'Any bruising in a baby who is not yet crawling.',
    ],
    relatedIds: ['soothing-crying-baby', 'car-seat-safety', 'urgent-signs-help'],
  },
  {
    id: 'car-seat-safety',
    title: 'Car seat and travel safety basics',
    category: 'safety',
    summary: 'Choosing, fitting and using a car seat correctly — the single biggest travel safety step.',
    intro: [
      'A correctly fitted, correctly used car seat is the most important travel safety item you will buy.',
      'Newborns always ride rear-facing, in the back, in a seat that fits your car and your baby.',
    ],
    ageRange: '0–12 months',
    readMinutes: 3,
    keywords: ['car seat', 'travel', 'rear facing', 'straps', 'harness', 'journey', 'safety'],
    icon: CarFront,
    steps: [
      {
        title: 'Choose the right seat',
        detail: 'Use an approved infant or convertible seat suited to your baby\u2019s weight and height, used rear-facing.',
      },
      {
        title: 'Fit it correctly',
        detail: 'Follow the seat manual and your car\u2019s instructions. It should not move more than about 2.5 cm at the belt path.',
      },
      {
        title: 'Buckle up snugly',
        detail: 'The harness should sit close to the body with no twists, the straps flat, and the chest clip at armpit level.',
      },
      {
        title: 'Adjust for thick clothing',
        detail: 'Avoid bulky coats under the harness — buckle up first, then add a blanket over the top.',
      },
      {
        title: 'Keep journeys short',
        detail: 'For newborns, take regular breaks, and never leave baby in the seat for sleep once you arrive.',
      },
    ],
    tips: [
      'Put the seat in the back — ideally the middle, if the manual allows.',
      'Have the fit checked by a professional or a car seat clinic if you can.',
      'Always follow the specific instructions for your seat and your car.',
    ],
    avoid: [
      'Never put a rear-facing seat in front of an active airbag.',
      'Never hold baby in your arms instead of using a seat.',
      'Never use a second-hand seat with an unknown history or missing parts.',
    ],
    safety: [
      'Never leave baby unattended in a car, even briefly.',
      'Do not use the car seat as a bed for unsupervised sleep.',
    ],
    whenToSeekHelp: [
      'After any crash, even a minor one, have baby checked and the seat assessed or replaced.',
    ],
    relatedIds: ['safe-handling', 'safe-sleep-setup', 'urgent-signs-help'],
  },
  {
    id: 'urgent-signs-help',
    title: 'Signs your baby needs urgent medical help',
    category: 'safety',
    summary: 'The warning signs that mean \u201cseek help now\u201d — and why trusting your instinct is right.',
    intro: [
      'Some signs mean your baby needs to be seen straight away. It is always better to check than to wait.',
      'This is general guidance. If something feels wrong, trust your instinct and seek medical help.',
    ],
    ageRange: '0–12 months',
    readMinutes: 3,
    keywords: ['emergency', 'urgent', 'fever', 'breathing', 'warning signs', 'when to call doctor', 'seizure'],
    icon: ShieldAlert,
    steps: [
      {
        title: 'Call emergency services if…',
        detail: 'Baby is struggling to breathe, is blue or grey, is unresponsive, or is having a seizure.',
      },
      {
        title: 'Seek urgent care if…',
        detail: 'Baby has a temperature of 38°C (100.4°F) or above and is under 3 months old.',
      },
      {
        title: 'Also get seen quickly if…',
        detail: 'Baby is not feeding, has fewer wet nappies, is unusually drowsy, or has a rash that does not fade when pressed.',
      },
      {
        title: 'Trust your instinct',
        detail: 'If something feels wrong, it is always reasonable to seek help — no one will mind.',
      },
    ],
    tips: [
      'Keep your doctor\u2019s and emergency numbers somewhere easy to find.',
      'Note the time, temperature and symptoms, so you can tell the clinician clearly.',
      'Babies can change quickly — do not wait to \u201csee if it gets worse\u201d.',
    ],
    avoid: [
      'Do not give medicine to bring down a fever in a young baby without medical advice.',
      'Do not rely on online advice instead of seeing a clinician.',
      'Do not delay when a baby is struggling or unresponsive.',
    ],
    safety: [
      'Fever of 38°C (100.4°F) or higher in a baby under 3 months needs urgent medical assessment.',
      'Any difficulty breathing, blue or grey colour, unresponsiveness or seizure needs emergency care.',
    ],
    whenToSeekHelp: [
      'In an emergency, call your local emergency number immediately.',
      'For anything you are unsure about, contact your doctor or health service without delay.',
    ],
    relatedIds: ['safe-handling', 'newborn-sleep-patterns', 'soothing-crying-baby'],
  },
]

/** The one guide surfaced as the featured highlight on the library page. */
export const FEATURED_GUIDE_ID = 'burping-newborn'

export function getGuide(id: string): BabyCareGuide | undefined {
  return BABY_CARE_GUIDES.find((guide) => guide.id === id)
}

export function getRelatedGuides(guide: BabyCareGuide): BabyCareGuide[] {
  return guide.relatedIds
    .map((id) => getGuide(id))
    .filter((entry): entry is BabyCareGuide => entry !== undefined)
}
