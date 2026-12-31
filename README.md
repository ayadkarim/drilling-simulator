# ⛽ Drilling Simulator — محاكي الحفر والسيطرة على البئر

![License](https://img.shields.io/badge/license-MIT-gold) ![Single file](https://img.shields.io/badge/single--file-HTML-black) ![Tests](https://img.shields.io/badge/tests-27%2F27-brightgreen) ![Arabic](https://img.shields.io/badge/lang-العربية%20%7C%20English-blue)

**محاكي تدريبي مجاني مفتوح المصدر** للحفر والسيطرة على البئر، يعمل بملف HTML واحد دون خادم أو تثبيت — افتحه على الآيفون أو أي متصفح وابدأ التدريب.

A **free, open-source training simulator** for drilling & well control in a single HTML file — no server, no install. Open it on iPhone or any browser and train.

## الميزات | Features

| | |
|---|---|
| 🎛️ عدادات تناظرية ناعمة الحركة | Hook Load · Pump Pressure · Choke Pressure · Rotary Torque |
| 🚨 كشف كيك حي | Flow Out > Flow In، زيادة حوض، إنذار + اهتزاز + صوت اختياري |
| 🔒 إغلاق كامل | BOP، قراءة SIDPP / SICP / Pit Gain |
| 🌀 تدوير عبر الچوك | تحكم بفتحة الچوك والمضخة SPM ووزن الطين |
| 📈 رسوم اتجاه لحظية | ضغط الچوك والمضخة، زيادة الحوض، Flow Out |
| 🎓 سيناريوهات | كيك غازي أثناء الحفر · سواب أثناء السحب · هجرة غاز بعد الإغلاق · حفر طبيعي |
| 🛠️ طرق قتل موجهة | Driller's Method وWait & Weight بخطوات تظهر بوقتها |
| 🏆 تقييم أداء | نقاط + قائمة أخطاء (تأخر إغلاق، ضغط چوك عالٍ…) وحفظ أفضل نتيجة |
| 🌐 عربي / English | واجهة كاملة RTL/LTR، تصميم أسود وذهبي مريح للعين |

## التشغيل | Run

افتح `index.html` مباشرة، أو:

```bash
npx serve .   # optional
node test.js  # physics tests: 27/27
```

## الفيزياء | Physics (simplified, documented)

- Hydrostatic: `P = 0.052 × MW(ppg) × TVD(ft)`
- `SIDPP = formation pressure − hydrostatic in drillpipe`
- Kill mud: `KMW = MW + SIDPP / (0.052 × TVD)`
- Influx rate grows with underbalance (linear, capped); pit gain tracks gas in well
- Pump friction `∝ SPM^1.8`; choke back-pressure rises as the choke closes and with gas at surface
- Gas migration: shut-in SIDPP & SICP rise together without circulation

**الحدود بصراحة:** نموذج تدريبي مبسط — لا نمذجة حرارية/انضغاط غاز كاملة، لا فقدان دورة أو كسر تكوين، ولا بديل عن شهادة Well Control أو إجراءات موقعك. **ليس للقرارات التشغيلية.**

**Honest limits:** simplified training model — no full gas compressibility/temperature model, no losses or formation breakdown, not a substitute for Well Control certification or site procedures. **Not for operational decisions.**

## الإسناد | Attribution

عمل أصيل مستوحى وظيفياً من محاكيات السيطرة على البئر التدريبية عموماً؛ لا يحتوي كوداً أو أصولاً من أي تطبيق مدفوع. للاطلاع على محرك أعمق مفتوح المصدر: [Greybeard00007/wellcontrol](https://github.com/Greybeard00007/wellcontrol) (MIT).

Original work, functionally inspired by well-control training simulators in general; contains no code or assets from any paid app. For a deeper open-source engine see Greybeard00007/wellcontrol (MIT).

## الترخيص | License

MIT — استعمله وطوّره وشاركه بحرية.
