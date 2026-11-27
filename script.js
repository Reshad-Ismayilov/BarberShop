const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const toast = document.querySelector(".toast");
const languagePicker = document.querySelector(".language-picker");
const languageTrigger = document.querySelector(".language-trigger");
const languageOptions = document.querySelector(".language-options");
const languageCurrent = document.querySelector("#current-language");
let toastTimer;

const phraseTranslations = {
  "NAXÇIVAN": ["Nakhchivan", "Нахчыван", "Nahçıvan"],
  "Xidmətlər": ["Services", "Услуги", "Hizmetler"],
  "Paketlər": ["Packages", "Пакеты", "Paketler"],
  "Haqqımda": ["About", "Обо мне", "Hakkımda"],
  "Əlaqə": ["Contact", "Контакты", "İletişim"],
  "Görüş təyin et": ["Book an appointment", "Записаться", "Randevu al"],
  "NAXÇIVAN · KİŞİ BƏRBƏRİ": ["NAKHCHIVAN · MEN'S BARBER", "НАХЧЫВАН · МУЖСКОЙ БАРБЕР", "NAHÇIVAN · ERKEK BERBERİ"],
  "Sizin Stiliniz.": ["Your style.", "Ваш стиль.", "Tarzınız."],
  "Sizin imzanızdır.": ["Your signature.", "Ваша индивидуальность.", "İmzanızdır."],
  "Səliqəli kəsim, dəqiq kontur və sizə yaraşan görünüş. Özünüzə ayırdığınız vaxtın fərqini hiss edin.": [
    "A precise cut, clean lines and a look that suits you. Make time for yourself and feel the difference.",
    "Точная стрижка, чистые линии и образ, который вам подходит. Найдите время для себя и почувствуйте разницу.",
    "Özenli kesim, net hatlar ve size yakışan bir görünüm. Kendinize ayırdığınız zamanın farkını hissedin."
  ],
  "Xidmətlərə bax": ["Explore services", "Наши услуги", "Hizmetlere göz at"],
  "Ali ilə tanış olun": ["Meet Ali", "Познакомьтесь с Али", "Ali ile tanışın"],
  "6 illik təcrübə": ["6 years of experience", "6 лет опыта", "6 yıllık deneyim"],
  "Peşəkar sertifikat": ["Professional certificate", "Профессиональный сертификат", "Profesyonel sertifika"],
  "ALI BARBER · PEŞƏKAR BƏRBƏR": ["ALI BARBER · PROFESSIONAL BARBER", "ALI BARBER · ПРОФЕССИОНАЛЬНЫЙ БАРБЕР", "ALI BARBER · PROFESYONEL BERBER"],
  "İŞ TƏCRÜBƏSİ": ["EXPERIENCE", "ОПЫТ РАБОТЫ", "DENEYİM"],
  "İL": ["YEARS", "ЛЕТ", "YIL"],
  "DƏQİQLİK · KEYFİYYƏT · STİL": ["PRECISION · QUALITY · STYLE", "ТОЧНОСТЬ · КАЧЕСТВО · СТИЛЬ", "ÖZEN · KALİTE · TARZ"],
  "AŞAĞI KEÇ": ["SCROLL DOWN", "ЛИСТАЙТЕ ВНИЗ", "AŞAĞI KAYDIR"],
  "Fərdi yanaşma": ["Personal approach", "Индивидуальный подход", "Kişiye özel yaklaşım"],
  "Peşəkar qulluq": ["Professional care", "Профессиональный уход", "Profesyonel bakım"],
  "Münasib qiymətlər": ["Fair prices", "Доступные цены", "Uygun fiyatlar"],
  "Rahat qəbul": ["Easy booking", "Удобная запись", "Kolay randevu"],
  "XİDMƏTLƏR": ["SERVICES", "УСЛУГИ", "HİZMETLER"],
  "Özünüzə yaraşan": ["A style made", "Ваш стиль,", "Size yakışan"],
  "stil.": ["for you.", "который вам подходит.", "tarz."],
  "Hər detalda səliqə, hər görüşdə sizə uyğun nəticə.": [
    "Attention to every detail and a result tailored to you.",
    "Внимание к каждой детали и результат, который подходит именно вам.",
    "Her ayrıntıda özen, her randevuda size özel sonuç."
  ],
  "Saç kəsimi": ["Haircut", "Стрижка", "Saç kesimi"],
  "Klassik və müasir kəsim": ["Classic and modern cuts", "Классические и современные стрижки", "Klasik ve modern kesimler"],
  "Saqqal": ["Beard trim", "Стрижка бороды", "Sakal düzeltme"],
  "Forma və kontur": ["Shape and outline", "Форма и контур", "Şekillendirme ve kontur"],
  "Saç yuma": ["Hair wash", "Мытьё волос", "Saç yıkama"],
  "Təravətli qulluq": ["A refreshing clean", "Освежающий уход", "Canlandırıcı bakım"],
  "Lpicqa": ["Hair styling", "Укладка волос", "Saç şekillendirme"],
  "Səliqəli tamamlayıcı qulluq": ["The finishing touch", "Завершающий уход", "Tamamlayıcı bakım"],
  "Maska": ["Face mask", "Маска для лица", "Yüz maskesi"],
  "Üz üçün qulluq": ["Facial care", "Уход за лицом", "Yüz bakımı"],
  "Saçın rənglənməsi": ["Hair coloring", "Окрашивание волос", "Saç boyama"],
  "Rəng təravəti": ["A fresh new color", "Обновление цвета", "Taze bir renk"],
  "Saqqalın rənglənməsi": ["Beard coloring", "Окрашивание бороды", "Sakal boyama"],
  "Təbii görünüş": ["A natural look", "Естественный вид", "Doğal görünüm"],
  "Qaşın iplə düzəldilməsi": ["Threading", "Коррекция бровей нитью", "İple kaş alımı"],
  "Dəqiq forma": ["A precise shape", "Точная форма", "Net şekil"],
  "Üz baxımı": ["Facial treatment", "Уход за лицом", "Cilt bakımı"],
  "Təmiz və təravətli dəri": ["Clean, refreshed skin", "Чистая и свежая кожа", "Temiz ve canlı bir cilt"],
  "Keratin": ["Keratin treatment", "Кератиновое выпрямление", "Keratin bakımı"],
  "Saça hamar və baxımlı görünüş": ["Smooth, well-groomed hair", "Гладкие и ухоженные волосы", "Pürüzsüz ve bakımlı saçlar"],
  "Xidmət və paket seçimi ilə bağlı sualınız varsa,": ["Questions about a service or package?", "Есть вопросы об услугах или пакетах?", "Hizmetler veya paketler hakkında sorunuz mu var?"],
  "əlaqə saxlayın": ["Get in touch", "Свяжитесь с нами", "Bize ulaşın"],
  "SİZƏ XÜSUSİ TƏKLİF": ["A SPECIAL OFFER FOR YOU", "СПЕЦИАЛЬНОЕ ПРЕДЛОЖЕНИЕ", "SİZE ÖZEL TEKLİF"],
  "Birlikdə daha": ["More value", "Выгоднее", "Birlikte daha"],
  "sərfəli.": ["together.", "вместе.", "hesaplı."],
  "Sevdiyiniz xidmətləri xüsusi paket qiyməti ilə seçin.": [
    "Choose your favorite services at a special package price.",
    "Выберите любимые услуги по специальной цене в пакете.",
    "Sevdiğiniz hizmetleri özel paket fiyatıyla seçin."
  ],
  "GÜNDƏLİK TƏRAVƏT": ["EVERYDAY FRESH", "ЕЖЕДНЕВНАЯ СВЕЖЕСТЬ", "GÜNLÜK FERAHLIK"],
  "Gündəlik görünüş üçün ideal seçim": ["The perfect everyday refresh", "Идеальный выбор на каждый день", "Günlük görünüm için ideal seçim"],
  "Yuma": ["Wash", "Мытьё", "Yıkama"],
  "paket qiyməti": ["package price", "цена пакета", "paket fiyatı"],
  "Paketi seç": ["Choose package", "Выбрать пакет", "Paketi seç"],
  "ƏN ÇOX SEÇİLƏN": ["MOST POPULAR", "ПОПУЛЯРНЫЙ ВЫБОР", "EN ÇOK TERCİH EDİLEN"],
  "TAM BAXIM": ["COMPLETE CARE", "ПОЛНЫЙ УХОД", "KAPSAMLI BAKIM"],
  "Başdan sona təravətli görünüş": ["A fresh look from head to toe", "Свежий образ с головы до ног", "Baştan sona canlı bir görünüm"],
  "Saqqala xına": ["Beard henna", "Хна для бороды", "Sakala kına"],
  "PREMIUM BAXIM": ["PREMIUM CARE", "ПРЕМИУМ-УХОД", "PREMIUM BAKIM"],
  "Tam görünüş, xüsusi qulluq": ["The complete look, elevated care", "Полный образ и особый уход", "Eksiksiz görünüm, özel bakım"],
  "Qaş düzəltmə": ["Eyebrow shaping", "Коррекция бровей", "Kaş şekillendirme"],
  "ORİJİNAL PDF-İ AÇ": ["OPEN ORIGINAL PDF", "ОТКРЫТЬ ОРИГИНАЛ PDF", "ORİJİNAL PDF'İ AÇ"],
  "PEŞƏKARLIQ HƏR DETALDA": ["PROFESSIONALISM IN EVERY DETAIL", "ПРОФЕССИОНАЛИЗМ В КАЖДОЙ ДЕТАЛИ", "HER DETAYDA PROFESYONELLİK"],
  "ALI BARBER HAQQINDA": ["ABOUT ALI BARBER", "ОБ АЛИ БАРБЕРЕ", "ALI BARBER HAKKINDA"],
  "Yaxşı görünüş": ["Looking your best", "Хороший образ", "İyi görünmek"],
  "özünəinamdır.": ["builds confidence.", "придаёт уверенность.", "özgüven verir."],
  "Salam, mən Ali. Artıq 6 ildir kişi saç və saqqal baxımı ilə məşğulam. Məqsədim sizə sadəcə kəsim deyil, özünüzü yaxşı hiss etdirən, üz cizgilərinizə uyğun səliqəli görünüş bəxş etməkdir.": [
    "Hello, I'm Ali. I've been working in men's hair and beard care for 6 years. My goal is to offer more than a haircut: a polished look that suits your features and makes you feel your best.",
    "Здравствуйте, я Али. Уже 6 лет я занимаюсь мужскими стрижками и уходом за бородой. Моя цель — не просто подстричь вас, а создать аккуратный образ, который подходит вашим чертам и помогает чувствовать себя увереннее.",
    "Merhaba, ben Ali. 6 yıldır erkek saç ve sakal bakımıyla ilgileniyorum. Amacım yalnızca saç kesmek değil; yüz hatlarınıza yakışan, kendinizi iyi hissettiren özenli bir görünüm sunmak."
  ],
  "Peşə-ixtisas təhsili və diqqətli yanaşma ilə hər müştərinin istəyinə uyğun nəticə yaratmağa çalışıram.": [
    "With professional training and a thoughtful approach, I work to create a result that matches each client's wishes.",
    "Профессиональное образование и внимательный подход помогают мне создавать результат с учётом пожеланий каждого клиента.",
    "Mesleki eğitimim ve özenli yaklaşımımla her müşterinin isteğine uygun sonuçlar sunmaya çalışıyorum."
  ],
  "Sertifikata bax": ["View certificate", "Посмотреть сертификат", "Sertifikayı görüntüle"],
  "il": ["years", "лет", "yıl"],
  "iş təcrübəsi": ["of experience", "опыта работы", "deneyim"],
  "və davamlı inkişaf": ["and continuous growth", "и постоянное развитие", "ve sürekli gelişim"],
  "NÖVBƏTİ GÖRÜNÜŞÜNÜZÜ PLANLAYIN": ["PLAN YOUR NEXT LOOK", "ЗАПЛАНИРУЙТЕ СВОЙ НОВЫЙ ОБРАЗ", "YENİ GÖRÜNÜMÜNÜZÜ PLANLAYIN"],
  "Stilinizə vaxt": ["Make time for", "Найдите время для", "Tarzınıza zaman"],
  "ayırın.": ["your style.", "своего стиля.", "ayırın."],
  "Qəbul üçün zəng edin və ya WhatsApp-da yazın. Sizə uyğun vaxtı birlikdə seçək.": [
    "Call or message us on WhatsApp to book. We'll find a time that works for you.",
    "Позвоните или напишите в WhatsApp, чтобы записаться. Подберём удобное для вас время.",
    "Randevu için arayın veya WhatsApp'tan yazın. Size uygun bir zaman birlikte belirleyelim."
  ],
  "WhatsApp-da yaz": ["Message on WhatsApp", "Написать в WhatsApp", "WhatsApp'tan yazın"],
  "ZƏNG EDİN": ["CALL US", "ПОЗВОНИТЕ", "BİZİ ARAYIN"],
  "TIKTOK": ["TIKTOK", "TIKTOK", "TIKTOK"],
  "TikTok hesabına bax ↗": ["Visit TikTok profile ↗", "Открыть профиль TikTok ↗", "TikTok profilini gör ↗"],
  "ÜNVAN": ["ADDRESS", "АДРЕС", "ADRES"],
  "Heydər Əliyev prospekti": ["Heydar Aliyev Avenue", "Проспект Гейдара Алиева", "Haydar Aliyev Caddesi"],
  "Naxçıvan, Azərbaycan": ["Nakhchivan, Azerbaijan", "Нахчыван, Азербайджан", "Nahçıvan, Azerbaycan"],
  "Xəritədə aç ↗": ["Open map ↗", "Открыть карту ↗", "Haritada aç ↗"],
  "ÖDƏNİŞ ÜSULLARI · KOPYALAMAQ ÜÇÜN TOXUNUN": ["PAYMENT METHODS · TAP TO COPY", "СПОСОБЫ ОПЛАТЫ · НАЖМИТЕ, ЧТОБЫ СКОПИРОВАТЬ", "ÖDEME YÖNTEMLERİ · KOPYALAMAK İÇİN DOKUNUN"],
  "ABB kart": ["ABB card", "Карта ABB", "ABB kartı"],
  "M10": ["M10", "M10", "M10"],
  "NAXÇIVAN, AZƏRBAYCAN": ["NAKHCHIVAN, AZERBAIJAN", "НАХЧЫВАН, АЗЕРБАЙДЖАН", "NAHÇIVAN, AZERBAYCAN"],
  "STİLİNİZİN ÜNVANI": ["YOUR DESTINATION FOR STYLE", "ВАШ АДРЕС СТИЛЯ", "TARZINIZIN ADRESİ"],
  "Ali Barber. Bütün hüquqlar qorunur.": ["Ali Barber. All rights reserved.", "Ali Barber. Все права защищены.", "Ali Barber. Tüm hakları saklıdır."],
  "Yuxarı qayıt ↑": ["Back to top ↑", "Вернуться наверх ↑", "Yukarı dön ↑"]
};

const interfaceText = {
  az: {
    title: "Ali Barber | Stilinizin ünvanı",
    description: "Ali Barber — Naxçıvanda peşəkar saç, saqqal və üz baxımı. Xidmətlər, endirimli paketlər və əlaqə.",
    chooseLanguage: "Dili seçin", menu: "Əsas menyu", openMenu: "Menyunu aç", closeMenu: "Menyunu bağla",
    brand: "Ali Barber ana səhifə", benefits: "Ali Barber üstünlükləri", experience: "6 il təcrübə",
    certificate: "Sertifikatın orijinal PDF faylını aç", certificateImage: "Ali-nin bərbər ixtisası üzrə sertifikatı",
    map: "Ali Barber ünvanı — Naxçıvan", whatsapp: "Ali ilə WhatsApp-da əlaqə saxla",
    copySuccess: "Ödəniş məlumatı kopyalandı", copyError: "Kopyalama alınmadı",
    appointment: "Salam, Ali. Görüş təyin etmək istəyirəm.",
    whatsappGreeting: "Salam, Ali. Məlumat almaq istəyirəm."
  },
  en: {
    title: "Ali Barber | Your destination for style",
    description: "Ali Barber in Nakhchivan: professional haircuts, beard and facial care. Services, special packages and contact details.",
    chooseLanguage: "Choose language", menu: "Main menu", openMenu: "Open menu", closeMenu: "Close menu",
    brand: "Ali Barber home", benefits: "Ali Barber benefits", experience: "6 years of experience",
    certificate: "Open the original certificate PDF", certificateImage: "Ali's professional barber certificate",
    map: "Ali Barber location — Nakhchivan", whatsapp: "Contact Ali on WhatsApp",
    copySuccess: "Payment details copied", copyError: "Could not copy",
    appointment: "Hello, Ali. I would like to book an appointment.",
    whatsappGreeting: "Hello, Ali. I'd like some information."
  },
  ru: {
    title: "Ali Barber | Ваш адрес стиля",
    description: "Ali Barber в Нахчыване: профессиональные стрижки, уход за бородой и лицом. Услуги, специальные пакеты и контакты.",
    chooseLanguage: "Выберите язык", menu: "Главное меню", openMenu: "Открыть меню", closeMenu: "Закрыть меню",
    brand: "На главную Ali Barber", benefits: "Преимущества Ali Barber", experience: "6 лет опыта",
    certificate: "Открыть оригинал сертификата PDF", certificateImage: "Профессиональный сертификат барбера Али",
    map: "Адрес Ali Barber — Нахчыван", whatsapp: "Связаться с Али в WhatsApp",
    copySuccess: "Платёжные данные скопированы", copyError: "Не удалось скопировать",
    appointment: "Здравствуйте, Али. Хочу записаться на стрижку.",
    whatsappGreeting: "Здравствуйте, Али. Хотел(а) бы узнать подробности."
  },
  tr: {
    title: "Ali Barber | Tarzınızın adresi",
    description: "Nahçıvan'da Ali Barber: profesyonel saç kesimi, sakal ve yüz bakımı. Hizmetler, özel paketler ve iletişim.",
    chooseLanguage: "Dil seçin", menu: "Ana menü", openMenu: "Menüyü aç", closeMenu: "Menüyü kapat",
    brand: "Ali Barber ana sayfa", benefits: "Ali Barber'ın avantajları", experience: "6 yıllık deneyim",
    certificate: "Sertifikanın orijinal PDF dosyasını aç", certificateImage: "Ali'nin profesyonel berberlik sertifikası",
    map: "Ali Barber adresi — Nahçıvan", whatsapp: "WhatsApp'tan Ali'ye ulaşın",
    copySuccess: "Ödeme bilgileri kopyalandı", copyError: "Kopyalanamadı",
    appointment: "Merhaba Ali. Randevu almak istiyorum.",
    whatsappGreeting: "Merhaba Ali. Bilgi almak istiyorum."
  }
};

const packageMessages = {
  fresh: {
    az: "10 AZN-lik Sade paketi",
    en: "the 10 AZN Sade package",
    ru: "пакет Sade за 10 AZN",
    tr: "10 AZN'lik Sade paketi"
  },
  signature: {
    az: "15 AZN-lik Deluxe paketi",
    en: "the 15 AZN Deluxe package",
    ru: "пакет Deluxe за 15 AZN",
    tr: "15 AZN'lik Deluxe paketi"
  },
  gentleman: {
    az: "20 AZN-lik Premium paketi",
    en: "the 20 AZN Premium package",
    ru: "пакет Premium за 20 AZN",
    tr: "20 AZN'lik Premium paketi"
  }
};

const originalTextNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let textNode;
while ((textNode = textWalker.nextNode())) {
  originalTextNodes.push({ node: textNode, value: textNode.nodeValue });
}

let currentLanguage = "az";

function localizedWhatsApp(message) {
  return `https://wa.me/994602060206?text=${encodeURIComponent(message)}`;
}

function updateWhatsAppLinks() {
  const ui = interfaceText[currentLanguage];
  document.querySelector(".nav-cta").href = localizedWhatsApp(ui.appointment);
  document.querySelector(".contact-heading .button").href = localizedWhatsApp(ui.appointment);
  document.querySelector(".whatsapp-float").href = localizedWhatsApp(ui.whatsappGreeting);

  document.querySelectorAll(".booking-link").forEach((link) => {
    const packageName = packageMessages[link.dataset.package][currentLanguage];
    const message = currentLanguage === "az"
      ? `Salam, Ali. ${packageName} üçün qəbul vaxtı təyin etmək istəyirəm.`
      : currentLanguage === "ru"
        ? `Здравствуйте, Али. Хочу записаться на ${packageName}.`
        : currentLanguage === "tr"
          ? `Merhaba Ali. ${packageName} için randevu almak istiyorum.`
          : `Hello, Ali. I would like to book ${packageName}.`;
    link.href = localizedWhatsApp(message);
    link.target = "_blank";
    link.rel = "noopener";
  });
}

function applyLanguage(language) {
  currentLanguage = interfaceText[language] ? language : "az";
  const ui = interfaceText[currentLanguage];
  const languageIndex = { en: 0, ru: 1, tr: 2 }[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.title = ui.title;
  document.querySelector('meta[name="description"]').content = ui.description;
  languageTrigger.setAttribute("aria-label", ui.chooseLanguage);
  languageOptions.setAttribute("aria-label", ui.chooseLanguage);
  languageOptions.querySelectorAll("[data-language]").forEach((option) => {
    option.setAttribute("aria-pressed", String(option.dataset.language === currentLanguage));
  });
  navigation.setAttribute("aria-label", ui.menu);
  menuButton.setAttribute("aria-label", menuButton.getAttribute("aria-expanded") === "true" ? ui.closeMenu : ui.openMenu);

  originalTextNodes.forEach(({ node, value }) => {
    const key = value.trim().replace(/\s+/g, " ");
    const translated = languageIndex === undefined ? undefined : phraseTranslations[key]?.[languageIndex];
    if (translated === undefined) {
      node.nodeValue = value;
      return;
    }
    const prefix = value.match(/^\s*/)?.[0] ?? "";
    const suffix = value.match(/\s*$/)?.[0] ?? "";
    node.nodeValue = `${prefix}${translated}${suffix}`;
  });

  languageCurrent.textContent = currentLanguage.toUpperCase();
  document.querySelector(".brand").setAttribute("aria-label", ui.brand);
  document.querySelector(".hero-stamp").setAttribute("aria-label", ui.experience);
  document.querySelector(".intro-strip").setAttribute("aria-label", ui.benefits);
  document.querySelector(".certificate-preview").setAttribute("aria-label", ui.certificate);
  document.querySelector(".certificate-preview img").alt = ui.certificateImage;
  document.querySelector(".map-frame iframe").title = ui.map;
  document.querySelector(".whatsapp-float").setAttribute("aria-label", ui.whatsapp);
  updateWhatsAppLinks();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

async function copyText(value) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
    } else {
      const field = document.createElement("textarea");
      field.value = value;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Copy unavailable");
    }
    showToast(interfaceText[currentLanguage].copySuccess);
  } catch {
    showToast(`${interfaceText[currentLanguage].copyError}: ${value}`);
  }
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? interfaceText[currentLanguage].openMenu : interfaceText[currentLanguage].closeMenu);
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", interfaceText[currentLanguage].openMenu);
  });
});

function closeLanguageMenu(returnFocus = false) {
  languageOptions.hidden = true;
  languageTrigger.setAttribute("aria-expanded", "false");
  if (returnFocus) languageTrigger.focus();
}

function openLanguageMenu() {
  languageOptions.hidden = false;
  languageTrigger.setAttribute("aria-expanded", "true");
  languageOptions.querySelector('[aria-pressed="true"]').focus();
}

document.querySelectorAll(".copy-payment").forEach((button) => {
  button.addEventListener("click", () => copyText(button.dataset.copy));
});

languageTrigger.addEventListener("click", () => {
  if (languageTrigger.getAttribute("aria-expanded") === "true") {
    closeLanguageMenu();
  } else {
    openLanguageMenu();
  }
});

languageOptions.addEventListener("click", (event) => {
  const option = event.target.closest("[data-language]");
  if (!option) return;
  applyLanguage(option.dataset.language);
  try {
    localStorage.setItem("ali-barber-language", currentLanguage);
  } catch {
    // Language switching still works when storage is unavailable.
  }
  closeLanguageMenu(true);
});

languagePicker.addEventListener("keydown", (event) => {
  const options = [...languageOptions.querySelectorAll("[data-language]")];
  const activeIndex = options.indexOf(document.activeElement);

  if (event.key === "Escape") {
    closeLanguageMenu(true);
    return;
  }

  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (languageOptions.hidden) {
      openLanguageMenu();
      return;
    }
    const direction = event.key === "ArrowDown" ? 1 : -1;
    options[(activeIndex + direction + options.length) % options.length].focus();
  }
});

document.addEventListener("pointerdown", (event) => {
  if (!languagePicker.contains(event.target)) closeLanguageMenu();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

try {
  currentLanguage = localStorage.getItem("ali-barber-language") || "az";
} catch {
  currentLanguage = "az";
}
applyLanguage(currentLanguage);
