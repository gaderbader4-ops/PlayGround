# PlayGround

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/gaderbader4-ops/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/gaderbader4-ops/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/gaderbader4-ops/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/gaderbader4-ops/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/gaderbader4-ops/PlayGround).
- 🛠️ [Check build runs](https://github.com/gaderbader4-ops/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/gaderbader4-ops/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/gaderbader4-ops).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->

# أفق السرعة — Horizon Rush

لعبة سباق سيارات ثلاثية الأبعاد بعالم مفتوح، مصمّمة أولاً للهاتف وتعمل في المتصفح. الواجهة عربية بالكامل، والرسومات والأصوات مولّدة برمجياً باستخدام Three.js.

## أوضاع اللعب

- **سباق الحلبة**: 3 لفّات ضد 5 منافسين بالذكاء الاصطناعي، مع لوحة ترتيب مباشرة ومكافآت حسب المركز.
- **تحدي الزمن**: لفّتان ضد الساعة للفوز بميدالية ذهبية أو فضية أو برونزية.
- **جولة حرة**: استكشف المهرجان والطرق الوعرة واجمع 12 لوحة XP.
- **المرآب**: 3 سيارات بخصائص مختلفة وألوان طلاء متعددة.

## التحكم

- **الهاتف**: أزرار لمس للغاز والفرامل والتوجيه والنيترو والانجراف. تدعم اللمس المتعدد.
- **الحاسوب**: `W A S D` أو الأسهم للقيادة، `Space` للانجراف، `Shift` للنيترو، `R` لاسترداد السيارة، `Esc`/`P` للإيقاف المؤقت.

## التشغيل

```bash
npm install
npm run dev      # خادم التطوير على المنفذ 3002
npm run build    # بناء الإنتاج إلى مجلد dist
npm run preview  # معاينة نسخة الإنتاج
```

يُحفظ التقدّم (الرصيد، السيارة المختارة، أفضل الأزمنة، اللوحات المجمّعة) محلياً في `localStorage` تحت المفتاح `horizon-rush-save-v1`.

