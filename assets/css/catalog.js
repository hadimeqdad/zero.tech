/* ==========================================================================
   Zero tech — Product Catalog & Store Configuration
   Edit TELEGRAM_USERNAME below to connect your live Telegram account.
   ========================================================================== */

window.ZERO_TECH = (function () {
  var STORE_CONFIG = {
    brandName: 'Zero tech',
    telegramUsername: 'zerotech_shop',
    telegramUrl: 'https://t.me/zerotech_shop',
    whatsappUrl: 'https://wa.me/message/64F75TYQX77KI1',
    supportHours: 'هر روز از ساعت ۱۰ تا ۲۲',
    shippingNote: 'ارسال اکسپرس رایگان به سراسر کشور',
  };

  var CATEGORIES = [
    {
      id: 'audio',
      label: 'هدفون و هندزفری',
      subtitle: 'تجربه صدای خالص و حذف نویز هوشمند',
      image: './assets/images/category-audio-duo.jpg',
      alt: 'هدفون بی‌سیم نقره‌ای و هندزفری سفید مرواریدی Zero tech کنار هم',
    },
    {
      id: 'charger',
      label: 'شارژر و کابل',
      subtitle: 'توان بالا در ابعادی کوچک و مقاوم',
      image: './assets/images/campaign-charger.jpg',
      alt: 'شارژر دیواری سریع GaN سفید مات به همراه کابل بافته‌شده USB-C',
    },
    {
      id: 'powerbank',
      label: 'پاوربانک',
      subtitle: 'انرژی همراه با طراحی باریک و مگنتی',
      image: './assets/images/category-powerbank.jpg',
      alt: 'پاوربانک بی‌سیم مگنتی باریک با بدنه آلومینیوم آنودایزشده',
    },
    {
      id: 'watch',
      label: 'ساعت هوشمند',
      subtitle: 'پایش سلامت و اعلان ها روی مچ دست',
      image: './assets/images/category-smartwatch.jpg',
      alt: 'ساعت هوشمند مینیمال با قاب تیتانیومی و نمایشگر خمیده OLED',
    },
  ];

  var PRODUCTS = [
    {
      id: 'zero-studio',
      name: 'هدفون بی سیم Zero Studio',
      shortDescription: 'حذف نویز فعال و ۴۰ ساعت پخش مداوم',
      fullDescription:
        'هدفون روگوشی Zero Studio با بدنه آلومینیوم آنودایزشده، بالشتک‌های مموری‌فوم تنفس‌پذیر و فناوری حذف نویز فعال تطبیقی، صدایی شفاف و متعادل برای کار، سفر و گوش‌دادن طولانی‌مدت فراهم می‌کند.',
      category: 'audio',
      categoryLabel: 'هدفون و هندزفری',
      price: 8900000,
      image: './assets/images/hero-headphones.jpg',
      imageAlt: 'هدفون بی‌سیم روگوشی Zero Studio با رنگ نقره‌ای مات',
      featured: true,
      variants: [
        { id: 'silver', name: 'نقره‌ای مات', swatchHex: '#d4d6da' },
        { id: 'space-gray', name: 'خاکستری فضایی', swatchHex: '#4f5257' },
      ],
      specs: [
        { label: 'نوع اتصال', value: 'بلوتوث ۵.۳ و کابل صوتی' },
        { label: 'عمر باتری', value: 'تا ۴۰ ساعت پخش مداوم' },
        { label: 'حذف نویز', value: 'حذف نویز فعال تطبیقی (ANC)' },
        { label: 'درگاه شارژ', value: 'USB-C با شارژ سریع' },
      ],
    },
    {
      id: 'zero-air-pro',
      name: 'هندزفری Zero Air Pro',
      shortDescription: 'صدای فضایی، سبک و مقاوم در برابر رطوبت',
      fullDescription:
        'هندزفری بی‌سیم Zero Air Pro با طراحی ارگونومیک سبک، صدای فضایی دقیق و کیس شارژ جمع‌وجور، همراهی مطمئن برای مکالمه شفاف و موسیقی در تمام طول روز است.',
      category: 'audio',
      categoryLabel: 'هدفون و هندزفری',
      price: 4450000,
      image: './assets/images/campaign-earbuds.jpg',
      imageAlt: 'هندزفری بی‌سیم Zero Air Pro سفید مرواریدی کنار کیس شارژ',
      featured: true,
      variants: [
        { id: 'pearl-white', name: 'سفید مرواریدی', swatchHex: '#f4f4f6' },
        { id: 'graphite', name: 'گرافیتی', swatchHex: '#3c3e42' },
      ],
      specs: [
        { label: 'مقاومت', value: 'استاندارد IPX4 در برابر تعریق و پاشش آب' },
        { label: 'پخش مداوم', value: '۶ ساعت (۳۰ ساعت با کیس شارژ)' },
        { label: 'کیفیت صدا', value: 'صدای فضایی و میکروفون دوگانه' },
        { label: 'شارژ کیس', value: 'بی‌سیم و USB-C' },
      ],
    },
    {
      id: 'zero-mag-10k',
      name: 'پاوربانک مگنتی Zero Mag',
      shortDescription: 'ظرفیت ۱۰۰۰۰ میلی آمپر با شارژ سریع ۲۰ وات',
      fullDescription:
        'پاوربانک مگنتی Zero Mag با ضخامت کم، بدنه برس‌خورده آلومینیومی و آهنربای قدرتمند، بدون نیاز به کابل اضافی روی پشت گوشی قرار می‌گیرد و از شارژ سریع ۲۰ وات سیمی هم پشتیبانی می‌کند.',
      category: 'powerbank',
      categoryLabel: 'پاوربانک',
      price: 2600000,
      image: './assets/images/category-powerbank.jpg',
      imageAlt: 'پاوربانک مگنتی آلومینیومی Zero Mag با ظرفیت ۱۰۰۰۰ میلی‌آمپر',
      featured: true,
      variants: [
        { id: 'natural-silver', name: 'نقره‌ای آلومینیومی', swatchHex: '#cfd2d6' },
        { id: 'titanium-dark', name: 'تیتانیوم تیره', swatchHex: '#595d63' },
      ],
      specs: [
        { label: 'ظرفیت باتری', value: '۱۰۰۰۰ میلی‌آمپر ساعت' },
        { label: 'خروجی سیمی', value: '۲۰ وات PD از طریق USB-C' },
        { label: 'شارژ بی‌سیم', value: 'مگنتی تا ۱۵ وات' },
        { label: 'بدنه', value: 'آلومینیوم آنودایزشده مقاوم' },
      ],
    },
    {
      id: 'zero-gan-65',
      name: 'شارژر دیواری Zero GaN 65W',
      shortDescription: 'ابعاد جمع‌وجور همراه با کابل بافته‌شده مقاوم',
      fullDescription:
        'شارژر دیواری مبتنی بر فناوری GaN با توان ۶۵ وات و دمای کنترل‌شده، مناسب برای شارژ سریع گوشی، تبلت و لپ‌تاپ. همراه با کابل بافته‌شده ۱.۵ متری USB-C در بسته عرضه می‌شود.',
      category: 'charger',
      categoryLabel: 'شارژر و کابل',
      price: 1950000,
      image: './assets/images/campaign-charger.jpg',
      imageAlt: 'شارژر دیواری سریع GaN 65W با کابل بافته‌شده',
      featured: false,
      variants: [
        { id: 'matte-white', name: 'سفید مات', swatchHex: '#f1f2f4' },
      ],
      specs: [
        { label: 'حداکثر توان', value: '۶۵ وات (پشتیبانی از PD 3.0)' },
        { label: 'طول کابل', value: '۱.۵ متر بافته‌شده مقاوم' },
        { label: 'محافظت', value: 'کنترل حرارت و نوسان ولتاژ' },
        { label: 'سازگاری', value: 'گوشی، تبلت و لپ‌تاپ‌های USB-C' },
      ],
    },
    {
      id: 'zero-watch-s1',
      name: 'ساعت هوشمند Zero Watch S1',
      shortDescription: 'قاب تیتانیومی و پایش دقیق سلامت روزانه',
      fullDescription:
        'ساعت هوشمند Zero Watch S1 با نمایشگر خمیده OLED، قاب تیتانیومی سبک و بند سیلیکونی نرم، پایش ضربان قلب، اکسیژن خون، خواب و اعلان‌های روزانه را با وضوح بالا ارائه می‌دهد.',
      category: 'watch',
      categoryLabel: 'ساعت هوشمند',
      price: 6800000,
      image: './assets/images/category-smartwatch.jpg',
      imageAlt: 'ساعت هوشمند Zero Watch S1 با قاب تیتانیومی و بند خاکستری روشن',
      featured: false,
      variants: [
        { id: 'mist-gray', name: 'خاکستری روشن', swatchHex: '#c8ccd1' },
        { id: 'midnight', name: 'مشکی مات', swatchHex: '#25272a' },
      ],
      specs: [
        { label: 'نمایشگر', value: 'OLED خمیده همیشه روشن' },
        { label: 'عمر باتری', value: 'تا ۷ روز استفاده معمولی' },
        { label: 'مقاومت در برابر آب', value: '۵ اتمسفر (مناسب شنا)' },
        { label: 'حسگرها', value: 'ضربان قلب، اکسیژن خون و خواب' },
      ],
    },
    {
      id: 'zero-audio-duo',
      name: 'مجموعه صوتی Zero Duo',
      shortDescription: 'ترکیب هدفون روگوشی و هندزفری بی‌سیم در یک بسته',
      fullDescription:
        'اگر هم برای تمرکز در خانه و محل کار به هدفون روگوشی نیاز دارید و هم برای رفت‌وآمد روزانه دنبال هندزفری سبک هستید، مجموعه صوتی Zero Duo با قیمتی به‌صرفه‌تر هر دو را در اختیار شما می‌گذارد.',
      category: 'audio',
      categoryLabel: 'هدفون و هندزفری',
      price: 12400000,
      image: './assets/images/category-audio-duo.jpg',
      imageAlt: 'مجموعه صوتی شامل هدفون روگوشی نقره‌ای و هندزفری سفید',
      featured: false,
      variants: [
        { id: 'studio-set', name: 'نقره‌ای و سفید مرواریدی', swatchHex: '#e2e4e8' },
      ],
      specs: [
        { label: 'محتویات بسته', value: 'Zero Studio + Zero Air Pro' },
        { label: 'صرفه‌جویی', value: '۹۵۰,۰۰۰ تومان کمتر از خرید جداگانه' },
        { label: 'ضمانت', value: '۱۲ ماه ضمانت اصالت و تعویض' },
        { label: 'لوازم همراه', value: 'کابل شارژ USB-C و کیف محافظ' },
      ],
    },
  ];

  var faFormatter = new Intl.NumberFormat('fa-IR');

  function formatPersianNumber(value) {
    return faFormatter.format(value);
  }

  function formatToman(value) {
    return formatPersianNumber(value) + ' تومان';
  }

  function buildTelegramOrderUrl(message) {
    return (
      'https://t.me/' +
      STORE_CONFIG.telegramUsername +
      '?text=' +
      encodeURIComponent(message)
    );
  }

  function buildWhatsAppOrderUrl(message) {
    return STORE_CONFIG.whatsappUrl + '?text=' + encodeURIComponent(message);
  }

  function getProductById(productId) {
    return PRODUCTS.find(function (p) {
      return p.id === productId;
    }) || null;
  }

  return {
    config: STORE_CONFIG,
    categories: CATEGORIES,
    products: PRODUCTS,
    formatPersianNumber: formatPersianNumber,
    formatToman: formatToman,
    buildTelegramOrderUrl: buildTelegramOrderUrl,
    buildWhatsAppOrderUrl: buildWhatsAppOrderUrl,
    getProductById: getProductById,
  };
})();
