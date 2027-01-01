
/* =========================================================
   ZeroTech — English UI Localization
   Translates dynamic interface text without changing app.js
   ========================================================= */

(function () {
  'use strict';

  const translations = [
    ['به سبد خرید اضافه شد', 'added to cart'],
    ['سلام، سفارش جدید Zero tech:', 'Hello, new ZeroTech order:'],
    ['جمع کل:', 'Total:'],
    ['نام گیرنده:', 'Customer name:'],
    ['شماره تماس:', 'Phone number:'],
    ['آدرس تحویل:', 'Delivery address:'],
    ['متن سفارش کپی شد', 'Order text copied'],
    ['امکان کپی خودکار وجود ندارد', 'Automatic copying is unavailable'],

    ['جستجوی محصولات', 'Search products'],
    ['جستجو در هدفون، هندزفری، شارژر، پاوربانک یا ساعت...', 'Search headphones, earbuds, chargers, power banks or watches...'],
    ['بستن جستجو', 'Close search'],
    ['جزئیات محصول', 'Product details'],
    ['سبد خرید', 'Shopping cart'],
    ['حریم خصوصی', 'Privacy policy'],
    ['بستن', 'Close'],
    ['متوجه شدم', 'Got it'],

    ['دسته‌بندی‌های سریع', 'Quick categories'],
    ['پیشنهادهای Zero tech', 'ZeroTech recommendations'],
    ['نتایج جستجو (', 'Search results ('],
    ['محصولی با این عبارت پیدا نشد', 'No products found'],
    ['نام محصول یا دسته‌بندی دیگری را امتحان کنید.', 'Try another product name or category.'],

    ['موجود', 'In stock'],
    ['رنگ انتخابی:', 'Selected color:'],
    ['مشخصات کلیدی', 'Key specifications'],
    ['کاهش تعداد', 'Decrease quantity'],
    ['افزایش تعداد', 'Increase quantity'],
    ['افزودن به سبد خرید', 'Add to cart'],
    ['سفارش سریع در تلگرام', 'Quick order via Telegram'],

    ['تکمیل اطلاعات سفارش', 'Complete your order details'],
    ['سفارش شما ثبت شد', 'Your order has been placed'],
    ['بازگشت به سبد خرید', 'Back to cart'],
    ['بستن سبد خرید', 'Close shopping cart'],
    ['ممنون از خرید شما،', 'Thank you for your order,'],
    ['کد پیگیری سفارش:', 'Order tracking code:'],
    ['شماره تماس', 'Phone number'],
    ['آدرس تحویل', 'Delivery address'],
    ['جمع کل', 'Total'],
    ['ارسال سفارش در تلگرام', 'Send order via Telegram'],
    ['کپی متن سفارش', 'Copy order details'],
    ['بازگشت به فروشگاه', 'Back to store'],

    ['نام و نام خانوادگی', 'Full name'],
    ['شماره موبایل یا آیدی تلگرام', 'Phone number or Telegram username'],
    ['شهر و آدرس کامل', 'City and full address'],
    ['خلاصه سفارش', 'Order summary'],
    ['تأیید و ادامه به تلگرام', 'Confirm and continue to Telegram'],
    ['مثلاً: علی محمدی', 'e.g. John Smith'],
    ['09123456789 / @username', 'Phone number / @username'],
    ['تهران، خیابان...', 'City, street and full address...'],

    ['سبد خرید شما خالی است', 'Your shopping cart is empty'],
    ['محصول مورد نظرتان را انتخاب کنید تا سفارش خود را در تلگرام ثبت کنید.', 'Choose a product to place your order via Telegram.'],
    ['مشاهده محصولات', 'Browse products'],
    ['ثبت نهایی از طریق تلگرام', 'Complete your order via Telegram'],
    ['تکمیل اطلاعات و ثبت سفارش', 'Enter details and place order'],
    ['ارسال سریع سبد به تلگرام', 'Send cart to Telegram'],

    ['لطفاً نام، شماره تماس و آدرس تحویل را کامل وارد کنید.', 'Please enter your name, phone number and delivery address.'],
    ['سفارش محصول', 'Order product'],
    ['جزئیات', 'Details'],
    ['محصولی یافت نشد', 'No products found'],
    ['فیلتر یا عبارت جستجو را تغییر دهید.', 'Try changing the filter or search term.'],
    ['نمایش همه محصولات', 'Show all products'],

    ['لطفاً نام، راه ارتباطی و متن پیام را کامل وارد کنید.', 'Please enter your name, contact details and message.'],
    ['سلام، پیام جدید از سایت Zero tech:', 'Hello, a new message from the ZeroTech website:'],
    ['نام:', 'Name:'],
    ['موضوع:', 'Subject:'],
    ['راه ارتباطی:', 'Contact details:'],
    ['پیام:', 'Message:']
  ];

  const attributeTranslations = {
    'aria-label': [
      ['جستجوی محصولات', 'Search products'],
      ['بستن جستجو', 'Close search'],
      ['جزئیات محصول', 'Product details'],
      ['سبد خرید', 'Shopping cart'],
      ['حریم خصوصی', 'Privacy policy'],
      ['بستن', 'Close'],
      ['کاهش تعداد', 'Decrease quantity'],
      ['افزایش تعداد', 'Increase quantity']
    ],
    placeholder: [
      ['جستجو در هدفون، هندزفری، شارژر، پاوربانک یا ساعت...', 'Search headphones, earbuds, chargers, power banks or watches...'],
      ['مثلاً: علی محمدی', 'e.g. John Smith'],
      ['تهران، خیابان...', 'City, street and full address...']
    ]
  };

  function translateText(value) {
    let result = value;

    translations.forEach(function (item) {
      result = result.split(item[0]).join(item[1]);
    });

    return result;
  }

  function translateAttributes(element) {
    if (!element || element.nodeType !== 1) return;

    Object.keys(attributeTranslations).forEach(function (attribute) {
      if (!element.hasAttribute(attribute)) return;

      let value = element.getAttribute(attribute);

      attributeTranslations[attribute].forEach(function (item) {
        value = value.split(item[0]).join(item[1]);
      });

      element.setAttribute(attribute, value);
    });
  }

  function translateNode(node) {
    if (!node) return;

    if (node.nodeType === Node.TEXT_NODE) {
      const updated = translateText(node.nodeValue);

      if (updated !== node.nodeValue) {
        node.nodeValue = updated;
      }

      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      translateAttributes(node);

      // Do not modify user-entered values or script/style content.
      if (
        node.tagName === 'SCRIPT' ||
        node.tagName === 'STYLE' ||
        node.tagName === 'INPUT' ||
        node.tagName === 'TEXTAREA'
      ) {
        return;
      }

      Array.from(node.childNodes).forEach(translateNode);
    }
  }

  function startLocalization() {
    translateNode(document.body);

    const observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        if (mutation.type === 'characterData') {
          translateNode(mutation.target);
        }

        mutation.addedNodes.forEach(function (node) {
          translateNode(node);
        });

        if (mutation.type === 'attributes') {
          translateAttributes(mutation.target);
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['aria-label', 'placeholder']
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startLocalization);
  } else {
    startLocalization();
  }
})();
