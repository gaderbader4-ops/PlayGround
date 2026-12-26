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

## VICE 6 — عالم مفتوح للجوال (PWA)

لعبة عالم مفتوح عربية تعمل باللمس ولوحة المفاتيح، مبنية بالكامل بـ Canvas و Web Audio بدون أي أصول خارجية.

- 5 مهام قصصية عربية، 14 قرص نيون قابل للجمع، مستويات مطلوبية وشرطة، ورشة، مستشفى، متجر أسلحة، مطاعم، ومخبأ آمن.
- مدينة إجرائية 5300×4800 بواجهات مباني مجسّمة (نوافذ مضاءة ليلاً، واجهات محلات، أبواب وشرفات) وظلال ومركبات بارزة ثلاثية الإحساس.
- تحكم كامل للهاتف: عصا افتراضية، أزرار تفاعل/إطلاق/ركض/تبديل سلاح، اهتزاز، وأمان للمناطق الآمنة، مع دعم أفقي ورأسي.
- PWA قابل للتثبيت ويعمل دون اتصال (`manifest.webmanifest` + `sw.js` + أيقونات PNG).

### التشغيل

```bash
python3 -m http.server 4173
# ثم افتح http://127.0.0.1:4173/index.html
```

### التحكم

- الهاتف: العصا للحركة/القيادة، زر السياق (تفاعل/اركب/انزل)، إطلاق، ركض/فرامل يد، تبديل السلاح، الهاتف، الخريطة.
- الكمبيوتر: `WASD` حركة، `Shift` ركض، `E` تفاعل/اركب، `F` إطلاق، `Q` تبديل السلاح، `R` راديو، `Tab` هاتف، `M` خريطة، `Space` فرامل يد.

### التحقق

- `?debug=1` يفعّل واجهة `window.__vice` لاختبارات المتصفح (حالة اللعبة، الانتقال، المهام).
