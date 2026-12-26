/* ==========================================================================
   VICE 6 — Content: weapons, vehicles, collectibles, story missions
   ========================================================================== */

export const WEAPONS = {
  pistol: {
    id: 'pistol', name: 'مسدس', en: 'PISTOL', magSize: 12, dmg: 34, rate: 0.27, spread: 0.035,
    pellets: 1, range: 640, bulletSpeed: 1650, sfx: 'pistol', kick: 2.2, reload: 1.05, tracer: '#ffe59a',
  },
  smg: {
    id: 'smg', name: 'رشاش', en: 'SMG', magSize: 30, dmg: 19, rate: 0.085, spread: 0.075,
    pellets: 1, range: 560, bulletSpeed: 1600, sfx: 'smg', kick: 1.1, reload: 1.35, tracer: '#8df3ff',
  },
  shotgun: {
    id: 'shotgun', name: 'شوزن', en: 'SHOTGUN', magSize: 6, dmg: 17, rate: 0.82, spread: 0.2,
    pellets: 7, range: 350, bulletSpeed: 1450, sfx: 'shotgun', kick: 5, reload: 1.7, tracer: '#ffb37a',
  },
};
export const WEAPON_ORDER = ['pistol', 'smg', 'shotgun'];

export function defaultWeapons() {
  return {
    pistol: { owned: true, mag: 12, reserve: 60 },
    smg: { owned: false, mag: 0, reserve: 0 },
    shotgun: { owned: false, mag: 0, reserve: 0 },
  };
}

/* Vehicle models. w = width (across), l = length (along heading), speeds in px/s. */
export const CAR_MODELS = {
  runner: { id: 'runner', name: 'فايس رانر', en: 'VICE RUNNER', kind: 'sports', w: 38, l: 84, maxSpeed: 440, accel: 335, brake: 640, grip: 9, steer: 3.05, mass: 1.0, hp: 155, color: '#ff3d8f', accent: '#39e7ff', glow: '#ff3d8f', featured: true },
  viper: { id: 'viper', name: 'فايس فايبر', en: 'VICE VIPER', kind: 'race', w: 38, l: 90, maxSpeed: 530, accel: 440, brake: 740, grip: 10, steer: 3.25, mass: 0.95, hp: 165, color: '#f4f6ff', accent: '#ff2e88', glow: '#38e8ff', featured: true },
  neonGT: { id: 'neonGT', name: 'نيون GT', en: 'NEON GT', kind: 'sports', w: 38, l: 82, maxSpeed: 455, accel: 360, brake: 650, grip: 9, steer: 3.1, mass: 1.0, hp: 145, color: '#38e8ff', accent: '#1a1f3d', glow: '#38e8ff', featured: true },
  coral: { id: 'coral', name: 'كورال كاب', en: 'CORAL CAB', kind: 'sedan', w: 38, l: 78, maxSpeed: 335, accel: 255, brake: 560, grip: 8, steer: 3.0, mass: 1.1, hp: 140, color: '#ff7f6e', accent: '#ffe0d0', glow: '#ff7f6e', featured: true },
  van: { id: 'van', name: 'فان هافانا', en: 'HAVANA VAN', kind: 'van', w: 44, l: 96, maxSpeed: 305, accel: 225, brake: 520, grip: 6.5, steer: 2.4, mass: 1.5, hp: 210, color: '#ffd166', accent: '#7a3cff', glow: '#ffd166', featured: true },
  palm: { id: 'palm', name: 'بالم كروزر', en: 'PALM CRUISER', kind: 'suv', w: 42, l: 88, maxSpeed: 325, accel: 255, brake: 545, grip: 7.2, steer: 2.6, mass: 1.3, hp: 175, color: '#4dd8b0', accent: '#0f3f48', glow: '#4dffb8', featured: true },
  sedan: { id: 'sedan', name: 'سيدان', en: 'SEDAN', kind: 'sedan', w: 36, l: 76, maxSpeed: 315, accel: 245, brake: 545, grip: 8, steer: 3.0, mass: 1.1, hp: 120, color: '#9aa7c7', accent: '#2b3350', glow: '' },
  taxi: { id: 'taxi', name: 'تاكسي', en: 'TAXI', kind: 'sedan', w: 36, l: 76, maxSpeed: 325, accel: 255, brake: 545, grip: 8, steer: 3.0, mass: 1.1, hp: 120, color: '#ffc53d', accent: '#1c1c24', glow: '' },
  hatch: { id: 'hatch', name: 'هاتشباك', en: 'HATCH', kind: 'sedan', w: 34, l: 66, maxSpeed: 305, accel: 255, brake: 545, grip: 8.4, steer: 3.1, mass: 0.95, hp: 105, color: '#c58bff', accent: '#2a2040', glow: '' },
  truck: { id: 'truck', name: 'شاحنة', en: 'TRUCK', kind: 'truck', w: 48, l: 112, maxSpeed: 250, accel: 180, brake: 460, grip: 6, steer: 2.0, mass: 2.0, hp: 270, color: '#6d7a8f', accent: '#2f3748', glow: '' },
  police: { id: 'police', name: 'VCPD إنترسبتور', en: 'VCPD', kind: 'police', w: 38, l: 84, maxSpeed: 415, accel: 345, brake: 690, grip: 9, steer: 3.05, mass: 1.2, hp: 185, color: '#f2f5ff', accent: '#1a3c8f', glow: '#58a6ff', featured: true },
};

export const TRAFFIC_MODELS = ['sedan', 'taxi', 'hatch', 'palm', 'coral', 'neonGT', 'sedan', 'taxi'];
export const PARKED_MODELS = ['coral', 'neonGT', 'palm', 'sedan', 'hatch', 'taxi', 'palm'];
export const TRAFFIC_COLORS = ['#e85d75', '#5fa8e8', '#f2c14e', '#7d6bea', '#4fc3a1', '#e08a4f', '#c7d0e0', '#ff7f9e', '#636e8f'];

/* 14 hidden Neon Discs (px world coordinates, all validated walkable). */
export const COLLECTIBLES = [
  { id: 'disk-01', x: 2400, y: 2280, name: 'حديقة الوسط' },
  { id: 'disk-02', x: 2230, y: 2400, name: 'نافورة الوسط' },
  { id: 'disk-03', x: 5150, y: 3300, name: 'نهاية الرصيف' },
  { id: 'disk-04', x: 4700, y: 1220, name: 'شاطئ فينيسيا' },
  { id: 'disk-05', x: 3000, y: 2480, name: 'ساحة الغروب' },
  { id: 'disk-06', x: 1800, y: 600, name: 'نجمة الشمال' },
  { id: 'disk-07', x: 830, y: 3700, name: 'مستودع الميناء' },
  { id: 'disk-08', x: 1200, y: 3580, name: 'ساحة الحاويات' },
  { id: 'disk-09', x: 3760, y: 2400, name: 'نادي نيون' },
  { id: 'disk-10', x: 1900, y: 1900, name: 'مستشفى سانت لوسي' },
  { id: 'disk-11', x: 2050, y: 1450, name: 'ورشة كروم' },
  { id: 'disk-12', x: 4200, y: 3600, name: 'حديقة النخيل' },
  { id: 'disk-13', x: 4200, y: 1200, name: 'حديقة الشمال' },
  { id: 'disk-14', x: 600, y: 600, name: 'زاوية الحيّ الهادئ' },
];

/* Story missions. Steps drive a tiny state machine in game.js. */
export const MISSIONS = [
  {
    id: 'm1', title: 'البداية في فيلا روز', startLabel: 'سيارة ريكو', kicker: 'المهمة 1 من 5 · القيادة الأولى',
    reward: 300, start: { x: 1130, y: 3185, r: 105 },
    story: 'ريكو، وصلتَ للتو إلى أوشن سيتي. سيارتك «فايس رانر» تنتظر أمام فيلا روز، وورشة كروم تريد فحصها قبل أن تجري المدينة في عروقك. اركب وقد بها إلى الورشة.',
    outro: 'فحص المهندسون فايس رانر وأضافوا لمسة نيون. سمعتك تسبقك الآن، والمدينة تفتح أبوابها.',
    steps: [
      { type: 'enterVehicle', vehicle: 'runner', label: 'اركب فايس رانر', hint: 'سيارة ريكو الرياضية واقفة أمام فيلا روز', radius: 40 },
      { type: 'driveTo', x: 1800, y: 1445, r: 108, label: 'قُد إلى ورشة كروم', hint: 'ورشة كروم شمال وسط المدينة — اتبع العلامة', inVehicle: true },
    ],
  },
  {
    id: 'm2', title: 'ليلة في هافانا', startLabel: 'ورشة كروم', kicker: 'المهمة 2 من 5 · سرقة الفان',
    reward: 800, start: { x: 1800, y: 1445, r: 105 },
    story: 'صديقك في الورشة يطلب خدمة: فان هافانا محمّل بشحنة غامضة في موقف هافانا. اسرقه، ثم وصّله إلى مستودع الميناء 9 قبل أن تلحق بك العصبة... أو الشرطة.',
    outro: 'نزلت الشحنة بسلام واختفت الشرطة خلف الأفق. 800 دولار في جيبك، والميناء يعرف اسمك الآن.',
    steps: [
      { type: 'goto', x: 1800, y: 2588, r: 104, label: 'اذهب إلى موقف هافانا', hint: 'الموقف جنوب حي ليتل هافانا' },
      { type: 'enterVehicle', vehicle: 'van', label: 'اسرق فان هافانا', hint: 'الفان الأصفر واقف في الموقف — اركبه', radius: 44, onEnterWanted: 2, onEnterReason: 'سرقة فان هافانا' },
      { type: 'driveTo', x: 600, y: 3705, r: 116, label: 'وصّل الفان إلى مستودع الميناء', hint: 'مستودع الميناء 9 غرب المدينة', needMissionVehicle: true },
    ],
  },
  {
    id: 'm3', title: 'حساب في ساحة الحاويات', startLabel: 'أميونيشن فيس', kicker: 'المهمة 3 من 5 · تصفية الحساب',
    reward: 1200, start: { x: 2400, y: 3150, r: 96 },
    story: 'عصبة نيون سرقت دفعتك في ساحة الحاويات. مرّ على أميونيشن فيس إن احتجت ذخيرة أو سلاحًا أقوى، ثم توجّه إلى الساحة وعلّمهم أن أوشن سيتي ليست ساحتهم.',
    outro: 'تتناثر الحاويات على آثار المعركة، والعصبة لن تنسى وجهك. 1200 دولار ثمنًا للدفعة... والفائدة.',
    steps: [
      { type: 'goto', x: 1200, y: 3700, r: 138, label: 'توجّه إلى ساحة الحاويات', hint: 'غرب المدينة، قرب الميناء' },
      { type: 'eliminate', label: 'اقضِ على أفراد العصبة', hint: 'التصويب تلقائي — وجّه سلاحك نحوهم وأطلق', spawnAt: { x: 1200, y: 3690, offsets: [[-140, -30], [-80, 30], [0, -20], [70, 25], [140, -25], [30, 75]] } },
    ],
  },
  {
    id: 'm4', title: 'سباق أوشن درايف', startLabel: 'فندق أوسيان', kicker: 'المهمة 4 من 5 · سباق الكورنيش',
    reward: 1500, start: { x: 3545, y: 3160, r: 102 },
    story: 'سائقو المدينة يتحدثون عن سباق ليلي على كورنيش أوشن درايف وجائزته 1500 دولار. «فايس فايبر» تنتظر عند فندق أوسيان. لا تخفّف السرعة... الكورنيش لا يرحم.',
    outro: 'عبرت خط النهاية أولًا وسط هتافات الكورنيش. 1500 دولار وسمعة نجم سباقات في المدينة.',
    steps: [
      { type: 'enterVehicle', vehicle: 'viper', label: 'اركب فايس فايبر', hint: 'الوحش الأبيض ينتظر أمام الفندق', radius: 42 },
      {
        type: 'race', label: 'أكمل سباق الكورنيش', hint: 'اعبر جميع البوابات الزرقاء قبل نفاد الوقت', timeLimit: 100, radius: 62,
        checkpoints: [[4500, 3300], [4500, 3900], [3900, 3900], [3300, 3900], [3300, 3300], [3900, 2700], [4500, 2700], [4500, 2100]],
      },
    ],
  },
  {
    id: 'm5', title: 'ليلة الحصار', startLabel: 'نادي نيون', kicker: 'المهمة 5 من 5 · النهاية',
    reward: 5000, start: { x: 3560, y: 2552, r: 106 },
    story: 'عصبة نيون خطفت صديقك واحتجزته في نادي نيون. اقتحم النادي، أنقذ صديقك، ثم اهرب من مطاردة الشرطة إلى فيلا روز. هذه الليلة تُغيّر كل شيء.',
    outro: 'أطفأت أنوار النيون خلفك ووصلت فيلا روز قبل أن تُطبق الشرطة الحصار. صديقك بأمان، وأوشن سيتي أصبحت لك. 5000 دولار... والمدينة كلها في انتظارك.',
    steps: [
      { type: 'goto', x: 3600, y: 2560, r: 112, label: 'توجّه إلى نادي نيون', hint: 'النادي في حي هافانا — شرق مركز الشرطة' },
      { type: 'eliminate', label: 'اقضِ على أفراد العصبة', hint: 'حرّر صديقك من قبضة العصبة', spawnAt: { x: 3620, y: 2555, offsets: [[-90, 10], [0, -20], [80, 20], [-40, 70], [50, 75], [120, -15], [-110, 80], [20, 120]] } },
      { type: 'driveTo', x: 1130, y: 3175, r: 118, label: 'اهرب إلى فيلا روز', hint: 'الشرطة تبحث عنك — لا تتوقف!', footOk: true, onStartWanted: 3, onStartReason: 'اشتباك مسلح في نادي نيون' },
    ],
  },
];

export const SHOP_INFO = {
  ammo: { kicker: 'AMMU-NATION', title: 'أميونيشن فيس', desc: 'أسلحة وذخيرة وأدرع — الأسعار نارية والخصومات معدومة.' },
  burger: { kicker: 'BURGER TIDE', title: 'برغر تايد', desc: 'أفضل برغر على الكورنيش... وربما الوحيد. الطعام يعيد صحتك.' },
  garage: { kicker: 'CHROME GARAGE', title: 'ورشة كروم', desc: 'إصلاح، رشّ، وإخفاء عن أعين الشرطة.' },
  hospital: { kicker: 'ST. LUCY HOSPITAL', title: 'مستشفى سانت لوسي', desc: 'نُعيد لك صحتك... ونرسل الفاتورة.' },
  safehouse: { kicker: 'CASA ROSA', title: 'فيلا روز', desc: 'مخبأك الآمن في المدينة. ارتح، احفظ تقدمك، واستعد للليلة التالية.' },
};

/* Pure helpers shared by runtime modules. */
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, k) => a + (b - a) * k;
export function lerpAngle(a, b, k) {
  let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * k;
}
export function angleDiff(a, b) {
  return ((a - b + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
}
export function dist2(ax, ay, bx, by) { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; }
export function dist(ax, ay, bx, by) { return Math.sqrt(dist2(ax, ay, bx, by)); }

export function fmtClock(hours) {
  const h = ((hours % 24) + 24) % 24;
  const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}
export function dayPhase(hours) {
  const h = ((hours % 24) + 24) % 24;
  if (h < 5) return 'ليل';
  if (h < 6.8) return 'فجر';
  if (h < 12) return 'صباح';
  if (h < 16.5) return 'ظهر';
  if (h < 19.5) return 'غروب';
  return 'ليل';
}
export function nightAmount(hours) {
  const h = ((hours % 24) + 24) % 24;
  if (h >= 20 || h < 5) return 1;
  if (h >= 18) return (h - 18) / 2;
  if (h < 7) return 1 - (h - 5) / 2;
  return 0;
}
export function fmtDist(px) {
  const m = Math.max(0, Math.round(px * 0.25));
  if (m >= 1000) return `${(m / 1000).toFixed(1)} كم`;
  return `${m} م`;
}
export function fmtTime(sec) {
  sec = Math.max(0, Math.floor(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
