export interface RecommendedBuild {
  id: string;
  title: string;
  titleTh: string;
  tag: string;
  tagTh: string;
  strategy: string;
  strategyTh: string;
  perks: {
    name: string;
    icon: string;
    rarity?: string;
    priority?: string;
  }[];
  addons?: {
    name: string;
    icon: string;
    rarity?: string;
  }[];
  perkIds?: string[];
  addonIds?: string[];
}

export const KILLER_RECOMMENDED_BUILDS: Record<string, RecommendedBuild[]> = {
  // 1. The Nurse
  'k-nurse': [
    {
      id: 'nurse-build-1',
      title: 'World Championship Tournament Meta',
      titleTh: 'บิลด์แข่งทัวร์นาเมนต์ระดับโลก (Tournament Meta)',
      tag: 'Extreme Slowdown',
      tagTh: 'ชะลอเครื่องขั้นสุด',
      strategy: 'Combines Lethal Pursuer with Nowhere to Hide for 100% aura tracking, backed by Pain Res and Deadlock to shut down fast generators.',
      strategyTh: 'เริ่มเกมเห็นออร่าทันทีด้วย Lethal Pursuer และเช็คตำแหน่งด้วย Nowhere to Hide พร้อมหยุดเครื่องด้วย Pain Res และ Deadlock',
      perks: [
        { name: 'Lethal Pursuer', icon: '/pic/Perks/Killers/TheNemesis/LethalPursuer.png' },
        { name: 'Nowhere to Hide', icon: '/pic/Perks/Killers/TheKnight/NowhereToHide.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
        { name: 'Deadlock', icon: '/pic/Perks/Killers/TheCenobite/Deadlock.png' },
      ],
      perkIds: ['p-lethal', 'p-nowhere-to-hide', 'p-pain-res', 'p-deadlock'],
    },
    {
      id: 'nurse-build-2',
      title: 'Full Aura Sniper & Wallhack',
      titleTh: 'บิลด์ส่องออร่าทะลุกำแพง 100% (Wallhack)',
      tag: 'Aura Reading',
      tagTh: 'มองเห็นตำแหน่งรอบทิศ',
      strategy: 'Reveals healing Survivors and long-range generator repairs with Nurse\'s Calling and BBQ, allowing precision blink snipes through walls.',
      strategyTh: 'จับตำแหน่งคนฮีลด้วย Nurse\'s Calling และจับตำแหน่งไกลด้วย BBQ ทำให้วาร์ปทะลุกำแพงไปฟันได้อย่างแม่นยำ',
      perks: [
        { name: "A Nurse's Calling", icon: '/pic/Perks/Killers/TheNurse/ANursesCalling.png' },
        { name: 'Barbecue & Chilli', icon: '/pic/Perks/Killers/TheCannibal/BarbecueAndChili.png' },
        { name: "I'm All Ears", icon: '/pic/Perks/Killers/TheGhostface/ImAllEars.png' },
        { name: 'Lethal Pursuer', icon: '/pic/Perks/Killers/TheNemesis/LethalPursuer.png' },
      ],
      perkIds: ['p-nurses-calling', 'p-bbq', 'p-im-all-ears', 'p-lethal'],
    },
    {
      id: 'nurse-build-3',
      title: 'Bleedout & Thanatophobia Attrition',
      titleTh: 'บิลด์กดดันเลือดไหล & ชะลอเครื่องทั้งทีม',
      tag: 'Attrition / Slowdown',
      tagTh: 'ตัดกำลัง & ก่อกวน',
      strategy: 'Keep all Survivors injured to stack maximum Thanatophobia and Sloppy Butcher penalties, slowing repair speeds by up to 20%.',
      strategyTh: 'ไล่ตีให้บาดเจ็บทั้ง 4 คนเพื่อสะสมสถานะ Thanatophobia ขั้นสุด ทำให้ปั่นไฟช้าลงอย่างมหาศาล',
      perks: [
        { name: 'Thanatophobia', icon: '/pic/Perks/Killers/TheNurse/Thanatophobia.png' },
        { name: 'Sloppy Butcher', icon: '/pic/Perks/Killers/General/SloppyButcher.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
        { name: 'Corrupt Intervention', icon: '/pic/Perks/Killers/ThePlague/CorruptIntervention.png' },
      ],
      perkIds: ['p-thanatophobia', 'p-sloppy', 'p-pain-res', 'p-corrupt'],
    },
  ],

  // 2. The Blight
  'k-blight': [
    {
      id: 'blight-build-1',
      title: 'Hex: Blood Favour Pallet Shredder',
      titleTh: 'บิลด์ล็อกไม้ & วิ่งชนความเร็วสูง',
      tag: 'Anti-Pallet',
      tagTh: 'ล็อกไม้ & ไล่ล่าเร็ว',
      strategy: 'Damaging a Survivor blocks all pallets within 32m via Blood Favour protected by Undying, guaranteeing an immediate follow-up down.',
      strategyTh: 'ฟันโดนแล้วล็อกไม้รอบตัวทันทีด้วย Blood Favour และปกป้องโทเท็มด้วย Undying การันตีการล้มในไม่กี่วินาที',
      perks: [
        { name: 'Hex: Blood Favour', icon: '/pic/Perks/Killers/TheBlight/HexBloodFavor.png' },
        { name: 'Hex: Undying', icon: '/pic/Perks/Killers/TheBlight/HexUndying.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
        { name: 'Barbecue & Chilli', icon: '/pic/Perks/Killers/TheCannibal/BarbecueAndChili.png' },
      ],
      perkIds: ['p-blood-favour', 'p-undying', 'p-pain-res', 'p-bbq'],
    },
    {
      id: 'blight-build-2',
      title: 'Ultimate Gen Regression Bomb',
      titleTh: 'บิลด์ระเบิดเจนคู่ Pop & Pain Res',
      tag: 'Gen Control',
      tagTh: 'คุมเครื่องขั้นสูง',
      strategy: 'High traversal speed allows Blight to reach hooked Pain Res gens and instantly kick them with Pop Goes the Weasel for 45% total regression.',
      strategyTh: 'ใช้ความเร็ววิ่งข้ามแมพไปเตะซ้ำด้วย Pop หลัง Pain Res ทำงาน ลดความคืบหน้าเครื่องรวมกว่า 45%',
      perks: [
        { name: 'Pop Goes the Weasel', icon: '/pic/Perks/Killers/TheClown/PopGoesTheWeasel.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
        { name: 'Nowhere to Hide', icon: '/pic/Perks/Killers/TheKnight/NowhereToHide.png' },
        { name: 'Lethal Pursuer', icon: '/pic/Perks/Killers/TheNemesis/LethalPursuer.png' },
      ],
      perkIds: ['p-pop', 'p-pain-res', 'p-nowhere-to-hide', 'p-lethal'],
    },
    {
      id: 'blight-build-3',
      title: 'Endgame Comeback Demon',
      titleTh: 'บิลด์ดักประตูท้ายเกม No Way Out',
      tag: 'Endgame Pressure',
      tagTh: 'ล็อกประตูท้ายเกม',
      strategy: 'Stack No Way Out tokens during aggressive chases to lock down both exit gates for 60 seconds while rushing between levers.',
      strategyTh: 'สะสมสแต็ค No Way Out จากการแขวนเพื่อบล็อกประตูทางออก 60 วินาที พร้อมวิ่งตรวจประตูด้วยความเร็วสูง',
      perks: [
        { name: 'No Way Out', icon: '/pic/Perks/Killers/TheTrickster/NoWayOut.png' },
        { name: 'Hex: No One Escapes Death (NOED)', icon: '/pic/Perks/Killers/General/NoOneEscapesDeath.png' },
        { name: 'Deadlock', icon: '/pic/Perks/Killers/TheCenobite/Deadlock.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
      ],
      perkIds: ['p-no-way-out', 'p-noed', 'p-deadlock', 'p-pain-res'],
    },
  ],

  // 3. The Mastermind (Wesker)
  'k-wesker': [
    {
      id: 'wesker-build-1',
      title: '0.2s Lightning Vault Assassin',
      titleTh: 'บิลด์โดดข้ามหน้าต่างความเร็วแสง (Vault God)',
      tag: 'Anti-Loop',
      tagTh: 'ปิดหน้าต่าง & พุ่งจับ',
      strategy: 'Combines Superior Anatomy and Bamboozle to vault windows in the blink of an eye, instantly cutting off loop escapes.',
      strategyTh: 'รวม Superior Anatomy กับ Bamboozle เพื่อโดดข้ามหน้าต่างเร็วกว่าปกติ ปิดทางหนีของ Survivor ทันที',
      perks: [
        { name: 'Superior Anatomy', icon: '/pic/Perks/Killers/TheMasterMind/SuperiorAnatomy.png' },
        { name: 'Bamboozle', icon: '/pic/Perks/Killers/TheClown/Bamboozle.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
        { name: 'Lethal Pursuer', icon: '/pic/Perks/Killers/TheNemesis/LethalPursuer.png' },
      ],
      perkIds: ['p-superior-anatomy', 'p-bamboozle', 'p-pain-res', 'p-lethal'],
    },
    {
      id: 'wesker-build-2',
      title: '40m Terror Radius Starstruck Combo',
      titleTh: 'บิลด์เสียงหัวใจ 40m + วันฮิตดาวน์ Starstruck',
      tag: 'Exposed Swarm',
      tagTh: 'วันฮิตดาวน์รอบตัว',
      strategy: 'Wesker\'s massive 40m base terror radius makes Starstruck and Awakened Awareness cover nearly half the trial area while carrying.',
      strategyTh: 'รัศมีหัวใจกว้าง 40m ของเวสเกอร์ทำให้ Starstruck ส่งผลเกือบครึ่งแมพทันทีที่อุ้มคน',
      perks: [
        { name: 'Starstruck', icon: '/pic/Perks/Killers/TheTrickster/Starstruck.png' },
        { name: 'Awakened Awareness', icon: '/pic/Perks/Killers/TheMasterMind/AwakenedAwarenesss.png' },
        { name: 'Agitation', icon: '/pic/Perks/Killers/TheTrapper/Agitation.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
      ],
      perkIds: ['p-starstruck', 'p-agitation', 'p-pain-res'],
    },
    {
      id: 'wesker-build-3',
      title: 'Terminus Anti-Adrenaline Lockdown',
      titleTh: 'บิลด์ปิดตาย Adrenaline ท้ายเกม (Terminus)',
      tag: 'Endgame Broken',
      tagTh: 'ห้ามฮีลท้ายเกม',
      strategy: 'Afflicts all injured Survivors with permanent Broken status in the endgame, completely negating Adrenaline and forcing free downs.',
      strategyTh: 'ทำให้ผู้รอดชีวิตที่บาดเจ็บติดสถานะ Broken ห้ามฮีล ลบล้างผลของ Adrenaline ทันทีเมื่อไฟติด',
      perks: [
        { name: 'Terminus', icon: '/pic/Perks/Killers/TheMasterMind/Terminus.png' },
        { name: 'No Way Out', icon: '/pic/Perks/Killers/TheTrickster/NoWayOut.png' },
        { name: 'Deadlock', icon: '/pic/Perks/Killers/TheCenobite/Deadlock.png' },
        { name: 'Pop Goes the Weasel', icon: '/pic/Perks/Killers/TheClown/PopGoesTheWeasel.png' },
      ],
      perkIds: ['p-terminus', 'p-no-way-out', 'p-deadlock', 'p-pop'],
    },
  ],

  // 4. The Lich (Vecna)
  'k-vecna': [
    {
      id: 'vecna-build-1',
      title: 'Weave Attunement Item Wallhack Meta',
      titleTh: 'บิลด์ทำไอเทมตก ส่องออร่าทะลุกำแพงถาวร',
      tag: 'Meta Wallhack',
      tagTh: 'เมต้าส่องออร่า',
      strategy: 'Smack Survivors to drop items with Franklin\'s Demise, turning every dropped item into a permanent 8m wallhack scanner.',
      strategyTh: 'ฟันทำไอเทมตกด้วย Franklin\'s Demise เปลี่ยนไอเทมบนพื้นให้กลายเป็นเครื่องสแกนออร่าทะลุกำแพงตลอดเวลา',
      perks: [
        { name: 'Weave Attunement', icon: '/pic/Perks/Killers/TheLich/WeaveAttunement.png' },
        { name: "Franklin's Demise", icon: '/pic/Perks/Killers/TheCannibal/FranklinsDemise.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
        { name: 'Surge (Jolt)', icon: '/pic/Perks/Killers/TheDemogorgon/Surge.png' },
      ],
      perkIds: ['p-weave', 'p-franklins', 'p-pain-res', 'p-surge'],
    },
    {
      id: 'vecna-build-2',
      title: 'Mage Hand Pallet Lockdown',
      titleTh: 'บิลด์ปิดตายไม้ & ไล่ล่าต่อเนื่อง',
      tag: 'Chase Mastery',
      tagTh: 'คุมลูป & พังไม้',
      strategy: 'Use Mage Hand to block or lift dropped pallets while Bamboozle blocks windows, giving Survivors zero safe escape routes.',
      strategyTh: 'ใช้คาถา Mage Hand ยกไม้ขึ้นและล็อกไม้ พร้อมใช้ Bamboozle ปิดหน้าต่าง ไม่เหลือทางรอดให้ลูป',
      perks: [
        { name: 'Bamboozle', icon: '/pic/Perks/Killers/TheClown/Bamboozle.png' },
        { name: 'Enduring', icon: '/pic/Perks/Killers/TheHillbilly/Enduring.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
        { name: 'Nowhere to Hide', icon: '/pic/Perks/Killers/TheKnight/NowhereToHide.png' },
      ],
      perkIds: ['p-bamboozle', 'p-enduring', 'p-pain-res', 'p-nowhere-to-hide'],
    },
    {
      id: 'vecna-build-3',
      title: 'Exhaustion & Screaming Hex Harassment',
      titleTh: 'บิลด์ตัด Exhaustion & ก่อกวนด้วยเวท',
      tag: 'Harassment',
      tagTh: 'ตัดเพิร์ควิ่ง & กวนสมาธิ',
      strategy: 'Inflicts Exhaustion whenever Survivors disturb crows with Languid Touch, preventing Sprint Burst and Dead Hard during spells.',
      strategyTh: 'ติดสถานะ Exhaustion เมื่อบินกวนนกด้วย Languid Touch ตัดสกิลวิ่งหนีของ Survivor ทั้งหมด',
      perks: [
        { name: 'Languid Touch', icon: '/pic/Perks/Killers/TheLich/LanguidTouch.png' },
        { name: 'Deadlock', icon: '/pic/Perks/Killers/TheCenobite/Deadlock.png' },
        { name: 'Pop Goes the Weasel', icon: '/pic/Perks/Killers/TheClown/PopGoesTheWeasel.png' },
        { name: 'Lethal Pursuer', icon: '/pic/Perks/Killers/TheNemesis/LethalPursuer.png' },
      ],
      perkIds: ['p-deadlock', 'p-pop', 'p-lethal'],
    },
  ],

  // 5. The Plague
  'k-plague': [
    {
      id: 'plague-build-1',
      title: 'Permanent Broken & Infection Snowball',
      titleTh: 'บิลด์ติดเชื้อทั้งทีม & วันฮิตดาวน์ถาวร',
      tag: 'Snowball Meta',
      tagTh: 'เมต้าสโนว์บอล',
      strategy: 'Blocks 3 gens with Corrupt, infects everyone to force permanent Broken states, and triggers Infectious Fright on downs.',
      strategyTh: 'ล็อก 3 เจนต้นเกมด้วย Corrupt แล้วพ่นอ้วกติดเชื้อทั้งทีม บังคับให้เลือดเหลือ 1 ขีดถาวร',
      perks: [
        { name: 'Corrupt Intervention', icon: '/pic/Perks/Killers/ThePlague/CorruptIntervention.png' },
        { name: 'Infectious Fright', icon: '/pic/Perks/Killers/ThePlague/InfectiousFright.png' },
        { name: 'Thanatophobia', icon: '/pic/Perks/Killers/TheNurse/Thanatophobia.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
      ],
      perkIds: ['p-corrupt', 'p-infectious-fright', 'p-thanatophobia', 'p-pain-res'],
    },
    {
      id: 'plague-build-2',
      title: 'Fountain Denial & Corrupt Purge Firehose',
      titleTh: 'บิลด์อ้วกเพลิงพิฆาต Corrupt Purge',
      tag: 'Ranged Annihilation',
      tagTh: 'ยิงไกลล้างทีม',
      strategy: 'If Survivors cleanse, drink from fountains and unleash rapid-fire Corrupt Purge across loops with Deadlock stalling time.',
      strategyTh: 'ถ้าคนล้างตัว ให้กินน้ำพุดำแล้วพ่นอ้วกโจมตีระยะไกลทะลุไม้และกำแพง',
      perks: [
        { name: 'Deadlock', icon: '/pic/Perks/Killers/TheCenobite/Deadlock.png' },
        { name: 'Pop Goes the Weasel', icon: '/pic/Perks/Killers/TheClown/PopGoesTheWeasel.png' },
        { name: 'Nowhere to Hide', icon: '/pic/Perks/Killers/TheKnight/NowhereToHide.png' },
        { name: 'Lethal Pursuer', icon: '/pic/Perks/Killers/TheNemesis/LethalPursuer.png' },
      ],
      perkIds: ['p-deadlock', 'p-pop', 'p-nowhere-to-hide', 'p-lethal'],
    },
    {
      id: 'plague-build-3',
      title: 'Undetectable Terror Transfer Ambush',
      titleTh: 'บิลด์โอนเสียงหัวใจ & ลอบฟันไร้เสียง',
      tag: 'Stealth Plague',
      tagTh: 'สเตลท์ & ซุ่มโจมตี',
      strategy: 'Hit the Obsession to transfer your terror radius with Dark Devotion, then walk up completely silently to vomit on gens.',
      strategyTh: 'ฟัน Obsession เพื่อโอนเสียงหัวใจไปที่ตัวเป้าหมาย แล้วเดินไปแอบพ่นอ้วกใส่เครื่องปั่นไฟแบบไร้เสียง',
      perks: [
        { name: 'Dark Devotion', icon: '/pic/Perks/Killers/ThePlague/DarkDevotion.png' },
        { name: 'Surge (Jolt)', icon: '/pic/Perks/Killers/TheDemogorgon/Surge.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
        { name: "A Nurse's Calling", icon: '/pic/Perks/Killers/TheNurse/ANursesCalling.png' },
      ],
      perkIds: ['p-surge', 'p-pain-res', 'p-nurses-calling'],
    },
  ],

  // 6. The Shape (Michael Myers)
  'k-myers': [
    {
      id: 'myers-build-1',
      title: 'Piece of Death (Tombstone Mori Meta)',
      titleTh: 'บิลด์ชิ้นส่วนหลุมศพ Mori ทันที (Tombstone)',
      tag: 'Instant Mori',
      tagTh: 'จับฆ่าทันที',
      strategy: 'Accumulate Play With Your Food tokens, stalk to Tier 3, and immediately execute full health Survivors on the spot.',
      strategyTh: 'สะสมความเร็วจาก Play With Your Food ดูดสแตล์คถึงขั้น 3 แล้วจับฆ่าหมกป่าได้ทันทีโดยไม่ต้องแขวน',
      perks: [
        { name: 'Play with Your Food', icon: '/pic/Perks/Killers/TheShape/PlayWithYourFood.png' },
        { name: 'Corrupt Intervention', icon: '/pic/Perks/Killers/ThePlague/CorruptIntervention.png' },
        { name: 'Deadlock', icon: '/pic/Perks/Killers/TheCenobite/Deadlock.png' },
        { name: 'No Way Out', icon: '/pic/Perks/Killers/TheTrickster/NoWayOut.png' },
      ],
      perkIds: ['p-play-with-your-food', 'p-corrupt', 'p-deadlock', 'p-no-way-out'],
    },
    {
      id: 'myers-build-2',
      title: 'Scratched Mirror Infinite Wallhack (Léry\'s)',
      titleTh: 'บิลด์กระจกสะท้อน ส่องทะลุกำแพงตลอดเกม',
      tag: 'Pure Stealth',
      tagTh: 'ส่องทะลุกำแพง',
      strategy: 'Stay in Tier 1 with zero terror radius and unlimited 32m aura vision through walls for terrifying jumpscare ambushes.',
      strategyTh: 'ล็อกขั้น 1 ไร้เสียงหัวใจถาวร ส่องเห็นออร่าทะลุกำแพง 32 เมตร ดักฟันแบบ Jumpscare',
      perks: [
        { name: 'Save the Best for Last', icon: '/pic/Perks/Killers/TheShape/SaveTheBestForLast.png' },
        { name: 'Sloppy Butcher', icon: '/pic/Perks/Killers/General/SloppyButcher.png' },
        { name: 'Surge (Jolt)', icon: '/pic/Perks/Killers/TheDemogorgon/Surge.png' },
        { name: 'Hex: Plaything', icon: '/pic/Perks/Killers/TheCenobite/HexPlaything.png' },
      ],
      perkIds: ['p-save-the-best', 'p-sloppy', 'p-surge'],
    },
    {
      id: 'myers-build-3',
      title: 'STBFL Machine Gun Tier 3',
      titleTh: 'บิลด์ฟันรัวปืนกล Save the Best for Last',
      tag: 'Rapid Attack',
      tagTh: 'ฟันรัวลดคูลดาวน์',
      strategy: 'Reach 8 stacks of STBFL for 32% attack recovery, making unhook trades impossible and securing rapid downs.',
      strategyTh: 'สะสม STBFL ครบ 8 สแต็ค ลดคูลดาวน์การฟัน 32% ฟันซ้ำได้อย่างรวดเร็วจนผู้รอดชีวิตหนีไม่ทัน',
      perks: [
        { name: 'Save the Best for Last', icon: '/pic/Perks/Killers/TheShape/SaveTheBestForLast.png' },
        { name: 'Bamboozle', icon: '/pic/Perks/Killers/TheClown/Bamboozle.png' },
        { name: 'Pop Goes the Weasel', icon: '/pic/Perks/Killers/TheClown/PopGoesTheWeasel.png' },
        { name: 'Corrupt Intervention', icon: '/pic/Perks/Killers/ThePlague/CorruptIntervention.png' },
      ],
      perkIds: ['p-save-the-best', 'p-bamboozle', 'p-pop', 'p-corrupt'],
    },
  ],

  // 7. The Spirit
  'k-spirit': [
    {
      id: 'spirit-build-1',
      title: 'Pentimento & Hex Calamity',
      titleTh: 'บิลด์โทเท็มคำสาปคู่ Pentimento',
      tag: 'Hex Slowdown',
      tagTh: 'ชะลอเครื่องโทเท็ม',
      strategy: 'Forces Survivors to cleanse Devour or Haunted, instantly giving you 30% Pentimento repair slowdown on rekindle.',
      strategyTh: 'บังคับให้คนแก้โทเท็ม Devour หรือ Haunted แล้วชุบโทเท็มใหม่ด้วย Pentimento ลดการปั่นไฟ 30%',
      perks: [
        { name: 'Hex: Devour Hope', icon: '/pic/Perks/Killers/TheHag/DevourHope.png' },
        { name: 'Hex: Undying', icon: '/pic/Perks/Killers/TheBlight/HexUndying.png' },
        { name: 'Hex: Pentimento', icon: '/pic/Perks/Killers/TheArtist/HexPentimento.png' },
        { name: 'Hex: Haunted Ground', icon: '/pic/Perks/Killers/TheSpirit/HauntedGround.png' },
      ],
      perkIds: ['p-devour-hope', 'p-undying', 'p-pentimento', 'p-haunted-ground'],
    },
    {
      id: 'spirit-build-2',
      title: 'Pallet Shredder (Spirit Fury + Enduring)',
      titleTh: 'บิลด์เดินทะลุไม้ Spirit Fury + Enduring',
      tag: 'Pallet Destroyer',
      tagTh: 'ทำลายไม้ทันที',
      strategy: 'Walk directly through pallet stuns; the Entity instantly shatters the pallet and allows an immediate hit while phasing.',
      strategyTh: 'ยอมโดนทับไม้เพื่อให้ Entity ทำลายไม้ทันที แล้วฟันซ้ำอย่างต่อเนื่องไม่มีสะดุด',
      perks: [
        { name: 'Spirit Fury', icon: '/pic/Perks/Killers/TheSpirit/SpiritFury.png' },
        { name: 'Enduring', icon: '/pic/Perks/Killers/TheHillbilly/Enduring.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
        { name: 'Surge (Jolt)', icon: '/pic/Perks/Killers/TheDemogorgon/Surge.png' },
      ],
      perkIds: ['p-spirit-fury', 'p-enduring', 'p-pain-res', 'p-surge'],
    },
    {
      id: 'spirit-build-3',
      title: 'Audio Tracking & Rapid Phase Kill',
      titleTh: 'บิลด์ดักฟังเสียงเท้า & วาร์ปฟันแม่นยำ',
      tag: 'Aura & Audio',
      tagTh: 'ตรวจจับเสียง & รอยเลือด',
      strategy: 'Enhances breathing and footstep sounds with Stridor, making blind phasing 100% accurate against Iron Will.',
      strategyTh: 'เพิ่มเสียงหายใจและเสียงร้องด้วย Stridor ช่วยให้ฟังทิศทางระหว่างเฟสได้อย่างแม่นยำ',
      perks: [
        { name: 'Stridor', icon: '/pic/Perks/Killers/TheNurse/Stridor.png' },
        { name: 'Sloppy Butcher', icon: '/pic/Perks/Killers/General/SloppyButcher.png' },
        { name: 'Pop Goes the Weasel', icon: '/pic/Perks/Killers/TheClown/PopGoesTheWeasel.png' },
        { name: 'Nowhere to Hide', icon: '/pic/Perks/Killers/TheKnight/NowhereToHide.png' },
      ],
      perkIds: ['p-sloppy', 'p-pop', 'p-nowhere-to-hide'],
    },
  ],
};

// Fallback generator for other killers that don't have custom bespoke builds yet
export function getRecommendedBuildsForKiller(killerId: string): RecommendedBuild[] {
  if (KILLER_RECOMMENDED_BUILDS[killerId]) {
    return KILLER_RECOMMENDED_BUILDS[killerId];
  }

  // Generate 3 standard high-performance competitive builds for any killer
  return [
    {
      id: `${killerId}-meta-1`,
      title: 'Tournament Gen Lockdown Meta',
      titleTh: 'บิลด์ล็อกเครื่องปั่นไฟระดับการแข่งขัน (Tournament Meta)',
      tag: 'Gen Slowdown',
      tagTh: 'ชะลอเครื่องสูงสุด',
      strategy: 'Combines early game gen blocking with high-value hook regression and aura tracking on kicks.',
      strategyTh: 'ล็อกเครื่องช่วงต้นเกมด้วย Corrupt ลดความคืบหน้าด้วย Pain Res และส่องออร่ารอบตัวเมื่อเตะเครื่อง',
      perks: [
        { name: 'Corrupt Intervention', icon: '/pic/Perks/Killers/ThePlague/CorruptIntervention.png' },
        { name: 'Scourge Hook: Pain Resonance', icon: '/pic/Perks/Killers/TheArtist/PainResonance.png' },
        { name: 'Pop Goes the Weasel', icon: '/pic/Perks/Killers/TheClown/PopGoesTheWeasel.png' },
        { name: 'Nowhere to Hide', icon: '/pic/Perks/Killers/TheKnight/NowhereToHide.png' },
      ],
      perkIds: ['p-corrupt', 'p-pain-res', 'p-pop', 'p-nowhere-to-hide'],
    },
    {
      id: `${killerId}-meta-2`,
      title: 'Aggressive Chase & Anti-Loop',
      titleTh: 'บิลด์ไล่ล่าดุดัน & ปิดลูปหน้าต่าง (Anti-Loop)',
      tag: 'Chase Power',
      tagTh: 'เน้นไล่ล่า & พังไม้',
      strategy: 'Shuts down pallet loops and windows rapidly to secure quick downs and maintain relentless chase momentum.',
      strategyTh: 'ปิดลูปหน้าต่างด้วย Bamboozle ลดสตันไม้ด้วย Enduring และฟันทำลายเครื่องรอบตัวด้วย Surge',
      perks: [
        { name: 'Bamboozle', icon: '/pic/Perks/Killers/TheClown/Bamboozle.png' },
        { name: 'Enduring', icon: '/pic/Perks/Killers/TheHillbilly/Enduring.png' },
        { name: 'Surge (Jolt)', icon: '/pic/Perks/Killers/TheDemogorgon/Surge.png' },
        { name: 'Lethal Pursuer', icon: '/pic/Perks/Killers/TheNemesis/LethalPursuer.png' },
      ],
      perkIds: ['p-bamboozle', 'p-enduring', 'p-surge', 'p-lethal'],
    },
    {
      id: `${killerId}-meta-3`,
      title: 'Endgame Gate Lockdown & Comeback',
      titleTh: 'บิลด์พลิกเกมช่วงเปิดประตูทางออก (Endgame Clutch)',
      tag: 'Endgame',
      tagTh: 'ดักประตูท้ายเกม',
      strategy: 'Provides massive insurance during the endgame collapse, locking exit gates for up to 60 seconds with instant down lethality.',
      strategyTh: 'สะสมสแต็ค No Way Out เพื่อบล็อกประตูทางออก 60 วินาที พร้อมวันฮิตดาวน์ด้วย NOED พลิกเกม 4K',
      perks: [
        { name: 'No Way Out', icon: '/pic/Perks/Killers/TheTrickster/NoWayOut.png' },
        { name: 'Hex: No One Escapes Death (NOED)', icon: '/pic/Perks/Killers/General/NoOneEscapesDeath.png' },
        { name: 'Deadlock', icon: '/pic/Perks/Killers/TheCenobite/Deadlock.png' },
        { name: 'Barbecue & Chilli', icon: '/pic/Perks/Killers/TheCannibal/BarbecueAndChili.png' },
      ],
      perkIds: ['p-no-way-out', 'p-noed', 'p-deadlock', 'p-bbq'],
    },
  ];
}
