/**
 * NiladriA3 Site Configuration
 * Admin-configurable business details, menu pricing, availability, and testimonials.
 * Strictly 100% Pure Vegetarian Odia Culinary Heritage.
 */
window.SITE_CONFIG = {
  brandName: "NiladriA3",
  tagline: "Odisha's Heritage on Every Plate",
  supportingTagline: "Pure Vegetarian. Deeply Traditional. Beautifully Presented.",
  location: "Mumbai, India",
  phoneDisplay: "+91 99303 99226",
  whatsappNumber: "919930399226",
  instagramUrl: "https://www.instagram.com/niladria3/",
  fssaiNumber: "21526071005738",

  // Set `price` to a string like "₹450" when ready; null displays "Price on Request".
  dishes: [
    {
      id: "signature-thali",
      name: "Odia Signature Vegetarian Thali",
      category: "thalis",
      categoryLabel: "Signature Thalis",
      image: "assets/images/hd-prasad-thali.jpg",
      alt: "Odia Signature Vegetarian Thali served on a kansa brass plate over a fresh banana leaf with kheeri, steamed rice, dalma, and crisp sides",
      description:
        "A complete traditional brass-plate meal featuring steamed rice, temple-style Dalma, crispy seasonal bhaja, tangy khata, and saffron-cardamom Kheeri.",
      highlights: ["Steamed Rice", "Temple Dalma", "Seasonal Bhaja", "Saffron Kheeri"],
      serving: "Serves 1",
      price: null,
      availability: "Available to Order",
      isVeg: true,
    },
    {
      id: "dalma-rice",
      name: "Traditional Dalma & Rice",
      category: "dishes",
      categoryLabel: "Traditional Dishes",
      image: "assets/images/hd-dalma-rice.jpg",
      alt: "Traditional Odia Dalma in a hammered brass bowl alongside ghee-drizzled steamed white rice on a fresh banana leaf",
      description:
        "Odisha's soulful signature—yellow lentils slow-simmered with pumpkin, raw banana, and bottle gourd, finished with roasted cumin and pure ghee tempering.",
      highlights: ["Chana & Toor Dal", "Seasonal Vegetables", "Roasted Cumin-Chilli Tadka", "Ghee-Drizzled Rice"],
      serving: "Serves 1–2",
      price: null,
      availability: "Available to Order",
      isVeg: true,
    },
    {
      id: "dahi-baigana",
      name: "Dahi Baigana",
      category: "dishes",
      categoryLabel: "Traditional Dishes",
      image: "assets/images/hd-dahi-baigana.jpg",
      alt: "Odia Dahi Baigana with golden-fried eggplant slices folded into whipped curd tempered with mustard seeds and curry leaves",
      description:
        "Tender pan-seared brinjal slices folded into silky whipped curd, gently tempered with mustard seeds, curry leaves, green chillies, and roasted cumin.",
      highlights: ["Golden Brinjal", "Whipped Fresh Curd", "Mustard & Curry Leaf", "Roasted Jeera"],
      serving: "250g Bowl",
      price: null,
      availability: "Available to Order",
      isVeg: true,
    },
    {
      id: "besara-special",
      name: "Besara Special",
      category: "dishes",
      categoryLabel: "Traditional Dishes",
      image: "assets/images/hd-besara.jpg",
      alt: "Odia Besara featuring drumsticks, pumpkin, raw banana, and brinjal in a golden mustard-cumin gravy in a brass katori",
      description:
        "Seasonal vegetables—drumsticks, pumpkin, raw banana, and brinjal—simmered in a stone-ground mustard and cumin gravy tempered with panch phoron.",
      highlights: ["Stone-Ground Mustard", "Panch Phoron", "Drumsticks & Pumpkin", "Homestyle Gravy"],
      serving: "300g Bowl",
      price: null,
      availability: "Available to Order",
      isVeg: true,
    },
    {
      id: "santula",
      name: "Santula",
      category: "dishes",
      categoryLabel: "Traditional Dishes",
      image: "assets/images/hd-santula.jpg",
      alt: "Odia Santula medley of boiled and lightly tossed seasonal vegetables tempered with panch phoron in a ceramic bowl",
      description:
        "A wholesome, lightly spiced medley of tender seasonal vegetables tempered in mustard oil with crushed aromatics, panch phoron, and green chillies.",
      highlights: ["Lightly Spiced", "Seasonal Produce", "Panch Phoron Tempering", "Homestyle Comfort"],
      serving: "300g Bowl",
      price: null,
      availability: "Available to Order",
      isVeg: true,
    },
    {
      id: "pakhala-bhata",
      name: "Pakhala Bhata",
      category: "dishes",
      categoryLabel: "Traditional Dishes",
      image: "assets/images/hd-pakhala-bhata.jpg",
      alt: "Odia Pakhala Bhata in a hammered kansa bowl served on a banana leaf with Saga Bhaja, Aloo Bharta, and Badi Chura",
      description:
        "Cooling, lightly fermented rice infused with curd, curry leaves, and roasted cumin—accompanied by crispy Saga Bhaja, Aloo Bharta, and Badi Chura.",
      highlights: ["Dahi Pakhala", "Saga Bhaja", "Badi Chura", "Aloo Bharta & Lime"],
      serving: "Complete Platter",
      price: null,
      availability: "Available to Order",
      isVeg: true,
    },
    {
      id: "pitha-collection",
      name: "Traditional Odia Pitha Collection",
      category: "pitha",
      categoryLabel: "Pitha & Desserts",
      image: "assets/images/hd-enduri-pitha.jpg",
      alt: "Steamed Odia Enduri Pitha wrapped in fragrant turmeric leaves served with spiced Matar Tarkari",
      description:
        "Artisanal festive pithas crafted to order—aromatic turmeric-leaf Enduri Pitha, steamed Manda Pitha, golden Kakara Pitha, and sesame Arisa Pitha.",
      highlights: ["Enduri Pitha", "Manda Pitha", "Kakara Pitha", "Arisa Pitha"],
      serving: "Assorted Box / Pre-Order",
      price: null,
      availability: "Pre-Order",
      isVeg: true,
    },
    {
      id: "festival-thali",
      name: "Festival Special Vegetarian Thali",
      category: "festivals",
      categoryLabel: "Festive Specials",
      image: "assets/images/hd-habisha-thali.jpg",
      alt: "Festival Special Habisha and Panchuka Vegetarian Thali served on a hammered brass plate with eight traditional items",
      description:
        "An auspicious 8-item ceremonial platter featuring Gheea Arna, Habisa Dalma, Kanika, Mahura, Ou Khata, Dahi Pacheedi, Saga Bhaja, and Rasabali.",
      highlights: ["Gheea Arna & Kanika", "Habisa Dalma & Mahura", "Ou Khata & Dahi Pacheedi", "Rasabali Sweet"],
      serving: "Ceremonial Thali",
      price: null,
      availability: "Festive & Pre-Order",
      isVeg: true,
    },
  ],

  beverages: [
    {
      id: "chhass",
      name: "Chhass",
      note: "Traditional Spiced Buttermilk",
      description:
        "Chilled churned buttermilk delicately seasoned with roasted cumin, crushed ginger, fresh coriander, and curry leaves.",
      serving: "Chilled Glass / Bulk Dispenser",
      price: null,
      availability: "Available",
    },
    {
      id: "lassi",
      name: "Lassi",
      note: "Rich Creamy Curd",
      description:
        "Velvety hand-churned sweet curd blended with fragrant cardamom and topped with lightly toasted nuts.",
      serving: "Chilled Glass / Event Counter",
      price: null,
      availability: "Available",
    },
    {
      id: "chilli-mango",
      name: "Chilli Mango",
      note: "Sweet & Tangy Refreshment",
      description:
        "Vibrant ripe mango cooler balanced with a gentle warmth of green chilli, rock salt, and fresh lime.",
      serving: "Seasonal / Events",
      price: null,
      availability: "Seasonal",
    },
    {
      id: "limbu-pani",
      name: "Limbu Pani",
      note: "Classic Fresh Lime",
      description:
        "Crisp freshly squeezed lime refresher balanced with black salt, sugar, and cooling mint leaves.",
      serving: "Chilled Glass / Bulk",
      price: null,
      availability: "Available",
    },
    {
      id: "jaljira",
      name: "Jaljira",
      note: "Aromatic Cumin & Mint",
      description:
        "Zesty digestive cooler infused with roasted cumin, tamarind, mint, and traditional Indian spices.",
      serving: "Chilled Glass / Event Counter",
      price: null,
      availability: "Available",
    },
  ],

  // Add verified customer testimonials here when permission is granted.
  // Never fabricate reviews; when empty, the UI renders verified service highlights.
  testimonials: [],
};
