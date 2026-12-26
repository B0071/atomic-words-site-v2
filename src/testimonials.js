// Learner testimonials for the home page.
//
// REAL: put real ones here, only with the learner's permission. When a language has at least three,
// they replace the samples below for that language.
//   { name: "Dilnoza", role: "IELTS student", city: "Tashkent", photo: "/people/dilnoza.jpg", text: "…" }
//   (photos in public/people/, square, at least 88×88; without a photo the card shows initials)
export const TESTIMONIALS = {
  en: [],
  ru: [],
  uz: [],
};

// VIDEOS: 1 to 4 short vertical clips from real learners, with their permission. Make each file with
// scripts/video-testimonial.sh (see content/testimonials/README.md); it writes the files into
// public/videos/. Subtitles are WebVTT, one per language; the page's language is switched on by default.
//   { name: "Dilnoza", role: "IELTS student", city: "Tashkent", file: "dilnoza",
//     subs: ["en", "ru", "uz"] }
//   → public/videos/dilnoza.mp4, dilnoza.jpg (poster), dilnoza.en.vtt, dilnoza.ru.vtt, dilnoza.uz.vtt
export const VIDEO_TESTIMONIALS = [];

// The block stays hidden until real ones arrive: 3 text testimonials in a language, or at least one video.
// Set to true to show the labelled samples below instead in the meantime.
export const SHOW_SAMPLES = false;

// SAMPLES: placeholders written by us, shown until real ones exist, and always labelled
// "Sample testimonial" on the card. Never present these as real.
export const SAMPLE_TESTIMONIALS = {
  en: [
    { name: "Madina", role: "IELTS student", city: "Tashkent", text: "I used to fill a notebook and forget half of it. Now I save words from my practice tests in seconds, and the review tells me exactly what to go over." },
    { name: "Aziz", role: "English teacher", city: "Samarkand", text: "I give my class words as homework and see who actually reviews them. The sentences make the difference: they remember how a word is used." },
    { name: "Sardor", role: "University student", city: "Bukhara", text: "I catch words on the bus, in lectures, in videos. Brackets in a message and it's saved. Ten minutes a day on the way home is enough." },
    { name: "Nilufar", role: "Office worker", city: "Namangan", text: "I don't have time for long lessons. A few minutes of review in the morning and the words from work emails finally stick." },
    { name: "Jasur", role: "10th grade pupil", city: "Fergana", text: "The streak keeps me going. I've never kept a vocabulary list for more than a week before." },
    { name: "Olga", role: "Parent", city: "Tashkent", text: "My son and I both use it. It lives in Telegram, so there was nothing new to install and nothing to learn." },
  ],
  ru: [
    { name: "Мадина", role: "Готовится к IELTS", city: "Ташкент", text: "Раньше я заполняла тетрадь и забывала половину. Теперь сохраняю слова из пробных тестов за секунды, а повторение само говорит, что повторять." },
    { name: "Азиз", role: "Учитель английского", city: "Самарканд", text: "Даю классу слова на дом и вижу, кто их правда повторяет. Предложения решают всё: ученики помнят, как слово употребляется." },
    { name: "Сардор", role: "Студент", city: "Бухара", text: "Ловлю слова в автобусе, на лекциях, в видео. Скобки в сообщении — и слово сохранено. Десяти минут по дороге домой хватает." },
    { name: "Нилуфар", role: "Офисный сотрудник", city: "Наманган", text: "На длинные уроки нет времени. Несколько минут повторения утром, и слова из рабочих писем наконец запоминаются." },
    { name: "Жасур", role: "Ученик 10 класса", city: "Фергана", text: "Серия дней не даёт бросить. Раньше я не вёл список слов дольше недели." },
    { name: "Ольга", role: "Мама ученика", city: "Ташкент", text: "Пользуемся вместе с сыном. Всё в Telegram, так что ничего не пришлось устанавливать и осваивать." },
  ],
  uz: [
    { name: "Madina", role: "IELTSga tayyorlanmoqda", city: "Toshkent", text: "Avval daftarni toʻldirib, yarmini unutardim. Endi sinov testlaridagi soʻzlarni soniyalarda saqlayman, takrorlash esa nimani qaytarishni oʻzi aytadi." },
    { name: "Aziz", role: "Ingliz tili oʻqituvchisi", city: "Samarqand", text: "Sinfimga soʻzlarni uyga vazifa qilib beraman va kim haqiqatan takrorlayotganini koʻraman. Gaplar katta farq qiladi: soʻz qanday ishlatilishini eslab qolishadi." },
    { name: "Sardor", role: "Talaba", city: "Buxoro", text: "Soʻzlarni avtobusda, maʼruzada, videoda uchrataman. Xabarda qavs — va soʻz saqlandi. Uyga ketayotib oʻn daqiqa yetarli." },
    { name: "Nilufar", role: "Ofis xodimi", city: "Namangan", text: "Uzoq darslarga vaqtim yoʻq. Ertalab bir necha daqiqa takrorlash, va ish xatlaridagi soʻzlar nihoyat esda qolmoqda." },
    { name: "Jasur", role: "10-sinf oʻquvchisi", city: "Fargʻona", text: "Ketma-ket kunlar tashlab qoʻyishga qoʻymaydi. Avval soʻzlar roʻyxatini bir haftadan ortiq yuritmaganman." },
    { name: "Olga", role: "Ota-ona", city: "Toshkent", text: "Oʻgʻlim bilan birga foydalanamiz. Hammasi Telegramʼda, shuning uchun hech narsa oʻrnatish va oʻrganish shart boʻlmadi." },
  ],
};
