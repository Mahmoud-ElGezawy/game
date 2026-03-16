// استخدم مسار مطلق من جذر الموقع حتى يعمل في dev و build
const soundsBase = '/assets/sounds/';

// عدّل الأسماء هنا لتطابق أسماء الملفات في مجلد الأصوات
const sounds = {
  // success: صوت النجاح النهائي في صفحة النتيجة
  success: `${soundsBase}Sucusess.mp3`,
  // fail: صوت الفشل النهائي في صفحة النتيجة
  fail: `${soundsBase}Faile.mp3`,
  // clapping: تصفيق قصير يُستخدم لكل إجابة صحيحة أثناء اللعب
  clapping: `${soundsBase}clapping.mp3`,
  // click: صوت الكليك / الاختيار الخاطئ أثناء اللعب
  click: `${soundsBase}fail-click.mp3`
};

export const playSound = (key) => {
  const src = sounds[key];
  if (!src) return;

  const sources = Array.isArray(src) ? src : [src];

  for (const url of sources) {
    try {
      const audio = new Audio(url);
      audio.play().catch(() => {});
      break;
    } catch {
      // جرّب المسار التالي إن وُجد
    }
  }
};


