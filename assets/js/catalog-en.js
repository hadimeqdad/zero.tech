
/* ZeroTech English Catalog */

(function () {
  var ZT = window.ZERO_TECH;
  if (!ZT) return;

  ZT.config.brandName = "ZeroTech";
  ZT.config.supportHours = "Daily, 10 AM – 10 PM";
  ZT.config.shippingNote = "Free express delivery nationwide";

  var categories = {
    audio: {
      label: "Headphones & Earbuds",
      subtitle: "Pure sound and intelligent noise cancellation",
      alt: "ZeroTech wireless headphones and earbuds"
    },
    charger: {
      label: "Chargers & Cables",
      subtitle: "High power in a compact and durable design",
      alt: "Fast GaN charger with braided USB-C cable"
    },
    powerbank: {
      label: "Power Banks",
      subtitle: "Portable energy with slim magnetic design",
      alt: "Slim magnetic wireless power bank"
    },
    watch: {
      label: "Smartwatches",
      subtitle: "Health tracking and notifications on your wrist",
      alt: "Minimal smartwatch with OLED display"
    }
  };

  ZT.categories.forEach(function (category) {
    var translated = categories[category.id];
    if (translated) {
      category.label = translated.label;
      category.subtitle = translated.subtitle;
      category.alt = translated.alt;
    }
  });

  var products = {
    "zero-studio": {
      name: "Zero Studio Wireless Headphones",
      shortDescription: "Active noise cancellation and 40-hour playback",
      fullDescription: "Zero Studio over-ear headphones feature an anodized aluminum body, breathable memory foam cushions, and adaptive active noise cancellation. They deliver clear, balanced sound for work, travel, and extended listening.",
      categoryLabel: "Headphones & Earbuds",
      imageAlt: "Matte silver Zero Studio wireless over-ear headphones",
      variants: {
        silver: "Matte Silver",
        "space-gray": "Space Gray"
      },
      specs: [
        ["Connection", "Bluetooth 5.3 and audio cable"],
        ["Battery Life", "Up to 40 hours of playback"],
        ["Noise Cancellation", "Adaptive Active Noise Cancellation (ANC)"],
        ["Charging Port", "USB-C with fast charging"]
      ]
    },

    "zero-air-pro": {
      name: "Zero Air Pro Earbuds",
      shortDescription: "Spatial audio, lightweight design, and moisture resistance",
      fullDescription: "Zero Air Pro wireless earbuds combine a lightweight ergonomic design, precise spatial audio, and a compact charging case for clear calls and music throughout the day.",
      categoryLabel: "Headphones & Earbuds",
      imageAlt: "Pearl white Zero Air Pro wireless earbuds with charging case",
      variants: {
        "pearl-white": "Pearl White",
        graphite: "Graphite"
      },
      specs: [
        ["Resistance", "IPX4 sweat and splash resistance"],
        ["Playback", "6 hours (30 hours with charging case)"],
        ["Audio Quality", "Spatial audio and dual microphones"],
        ["Case Charging", "Wireless and USB-C"]
      ]
    },

    "zero-mag-10k": {
      name: "Zero Mag Magnetic Power Bank",
      shortDescription: "10,000 mAh capacity with 20W fast charging",
      fullDescription: "Zero Mag features a slim profile, brushed aluminum body, and strong magnetic attachment. It attaches to the back of your phone and also supports 20W wired fast charging.",
      categoryLabel: "Power Banks",
      imageAlt: "Zero Mag aluminum magnetic power bank with 10,000 mAh capacity",
      variants: {
        "natural-silver": "Natural Silver",
        "titanium-dark": "Dark Titanium"
      },
      specs: [
        ["Battery Capacity", "10,000 mAh"],
        ["Wired Output", "20W PD via USB-C"],
        ["Wireless Charging", "Magnetic charging up to 15W"],
        ["Body", "Durable anodized aluminum"]
      ]
    },

    "zero-gan-65": {
      name: "Zero GaN 65W Wall Charger",
      shortDescription: "Compact design with a durable braided cable",
      fullDescription: "This 65W GaN wall charger offers controlled operating temperatures and fast charging for phones, tablets, and laptops. A 1.5-meter braided USB-C cable is included.",
      categoryLabel: "Chargers & Cables",
      imageAlt: "Zero GaN 65W fast wall charger with braided cable",
      variants: {
        "matte-white": "Matte White"
      },
      specs: [
        ["Maximum Power", "65W (PD 3.0 support)"],
        ["Cable Length", "1.5-meter durable braided cable"],
        ["Protection", "Temperature and voltage fluctuation control"],
        ["Compatibility", "USB-C phones, tablets, and laptops"]
      ]
    },

    "zero-watch-s1": {
      name: "Zero Watch S1 Smartwatch",
      shortDescription: "Titanium frame and daily health tracking",
      fullDescription: "Zero Watch S1 combines a curved OLED display, lightweight titanium frame, and soft silicone strap. It offers heart rate, blood oxygen, sleep tracking, and daily notifications.",
      categoryLabel: "Smartwatches",
      imageAlt: "Zero Watch S1 with titanium frame and light gray strap",
      variants: {
        "mist-gray": "Mist Gray",
        midnight: "Matte Black"
      },
      specs: [
        ["Display", "Always-on curved OLED"],
        ["Battery Life", "Up to 7 days of typical use"],
        ["Water Resistance", "5 ATM (suitable for swimming)"],
        ["Sensors", "Heart rate, blood oxygen, and sleep tracking"]
      ]
    },

    "zero-audio-duo": {
      name: "Zero Duo Audio Bundle",
      shortDescription: "Over-ear headphones and wireless earbuds in one package",
      fullDescription: "If you need over-ear headphones for focus at home or work and lightweight earbuds for daily travel, the Zero Duo bundle gives you both at a better combined price.",
      categoryLabel: "Headphones & Earbuds",
      imageAlt: "Audio bundle with silver over-ear headphones and white earbuds",
      variants: {
        "studio-set": "Silver & Pearl White"
      },
      specs: [
        ["Package Contents", "Zero Studio + Zero Air Pro"],
        ["Savings", "950,000 Toman less than buying separately"],
        ["Warranty", "12-month authenticity and replacement warranty"],
        ["Included Accessories", "USB-C charging cable and protective case"]
      ]
    }
  };

  ZT.products.forEach(function (product) {
    var translated = products[product.id];
    if (!translated) return;

    product.name = translated.name;
    product.shortDescription = translated.shortDescription;
    product.fullDescription = translated.fullDescription;
    product.categoryLabel = translated.categoryLabel;
    product.imageAlt = translated.imageAlt;

    product.variants.forEach(function (variant) {
      if (translated.variants[variant.id]) {
        variant.name = translated.variants[variant.id];
      }
    });

    product.specs.forEach(function (spec, index) {
      if (translated.specs[index]) {
        spec.label = translated.specs[index][0];
        spec.value = translated.specs[index][1];
      }
    });
  });

  var numberFormatter = new Intl.NumberFormat("en-US");

  ZT.formatPersianNumber = function (value) {
    return numberFormatter.format(value);
  };

  ZT.formatToman = function (value) {
    return numberFormatter.format(value) + " Toman";
  };
})();
