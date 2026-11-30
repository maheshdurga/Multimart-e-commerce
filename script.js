/* ==========================================================================
   MultiMart — Storefront & Product Details Application (Vanilla JavaScript)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Data: Categories & Product Catalog
     ------------------------------------------------------------------------ */
  const CATEGORIES = [
    {
      name: 'All',
      label: 'All Categories',
      slug: 'all',
      description: 'Browse our complete collection across fashion, electronics, home essentials, beauty, and groceries.',
      bannerImage: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=160&q=75'
    },
    {
      name: 'Fashion',
      label: 'Fashion',
      slug: 'fashion',
      description: 'Everyday apparel, shirts, dresses, and tailored trousers crafted for comfort and style.',
      bannerImage: 'https://images.unsplash.com/photo-1483985988635-76728e1935b8?auto=format&fit=crop&w=1200&q=80',
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=160&q=75'
    },
    {
      name: 'Electronics',
      label: 'Electronics',
      slug: 'electronics',
      description: 'Wireless audio, smartwatches, portable speakers, and modern tech for work and play.',
      bannerImage: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=160&q=75'
    },
    {
      name: 'Home & Living',
      label: 'Home & Living',
      slug: 'home-living',
      description: 'Warm lighting, soft textiles, and durable cookware to refresh every room.',
      bannerImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=160&q=75'
    },
    {
      name: 'Beauty',
      label: 'Beauty',
      slug: 'beauty',
      description: 'Gentle skincare serums, botanical mists, and everyday makeup essentials.',
      bannerImage: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=160&q=75'
    },
    {
      name: 'Footwear',
      label: 'Footwear',
      slug: 'footwear',
      description: 'Breathable running sneakers and cushioned everyday loafers built for all-day comfort.',
      bannerImage: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=160&q=75'
    },
    {
      name: 'Accessories',
      label: 'Accessories',
      slug: 'accessories',
      description: 'Watches, structured bags, and polarized eyewear to complete any outfit.',
      bannerImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=160&q=75'
    },
    {
      name: 'Grocery',
      label: 'Grocery',
      slug: 'grocery',
      description: 'Single-origin coffee, cold-pressed oils, and pure pantry staples delivered fresh.',
      bannerImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=160&q=75'
    }
  ];

  const PRODUCT_SUBCATEGORIES = {
    1: 'Headphones',
    2: 'Shirts',
    3: 'Lighting',
    4: 'Skincare',
    5: 'Sneakers',
    6: 'Watches',
    7: 'Coffee & Beverages',
    8: 'Smartwatches',
    9: 'Dresses',
    10: 'Home Decor',
    11: 'Skincare',
    12: 'Loafers',
    13: 'Bags',
    14: 'Pantry & Oils',
    15: 'Audio & Speakers',
    16: 'Trousers & Jeans',
    17: 'Kitchen Products',
    18: 'Makeup',
    19: 'Eyewear',
    20: 'Pantry & Oils'
  };

  const CLOTHING_SIZE_GUIDE = [
    { size: 'S', chest: '36–38 in', length: '27 in' },
    { size: 'M', chest: '38–40 in', length: '28 in' },
    { size: 'L', chest: '40–42 in', length: '29 in' },
    { size: 'XL', chest: '42–44 in', length: '30 in' },
    { size: 'XXL', chest: '44–46 in', length: '31 in' }
  ];

  const FOOTWEAR_SIZE_GUIDE = [
    { size: 'UK 6', us: '7', cm: '25.0 cm' },
    { size: 'UK 7', us: '8', cm: '25.8 cm' },
    { size: 'UK 8', us: '9', cm: '26.7 cm' },
    { size: 'UK 9', us: '10', cm: '27.5 cm' },
    { size: 'UK 10', us: '11', cm: '28.3 cm' }
  ];

  const PRODUCTS = [
    {
      id: 1,
      name: 'Wireless Noise-Cancelling Headphones',
      category: 'Electronics',
      price: 79.99,
      originalPrice: 129.99,
      rating: 4.7,
      reviews: 1842,
      popularity: 98,
      collections: ['trending', 'bestsellers', 'deals'],
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Matte Black', hex: '#1f2937' },
        { name: 'Silver Mist', hex: '#d1d5db' },
        { name: 'Midnight Blue', hex: '#1e3a8a' }
      ],
      description: 'Crisp studio sound with active noise cancellation, 35-hour battery life, and soft memory-foam ear cushions for all-day listening.',
      returnPolicy: '14-day easy returns & replacement'
    },
    {
      id: 2,
      name: 'Classic Relaxed-Fit Cotton Overshirt',
      category: 'Fashion',
      price: 34.50,
      originalPrice: 55.00,
      rating: 4.5,
      reviews: 620,
      popularity: 91,
      collections: ['trending', 'new'],
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Olive Stone', hex: '#6b705c' },
        { name: 'Charcoal', hex: '#374151' },
        { name: 'Sand', hex: '#d6ccc2' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      sizeGuide: CLOTHING_SIZE_GUIDE,
      details: {
        material: '100% Combed Cotton Twill',
        fit: 'Relaxed Fit',
        care: 'Machine wash cold, tumble dry low'
      },
      description: 'Breathable 100% combed cotton twill overshirt tailored for effortless everyday layering across seasons.',
      returnPolicy: '14-day easy exchange & return'
    },
    {
      id: 3,
      name: 'Minimalist Ceramic Table Lamp',
      category: 'Home & Living',
      price: 42.00,
      originalPrice: 68.00,
      rating: 4.6,
      reviews: 415,
      popularity: 85,
      collections: ['recommended', 'new'],
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Warm Ivory', hex: '#f3efe6' },
        { name: 'Terracotta', hex: '#c26d53' }
      ],
      description: 'Matte ceramic base paired with a warm linen drum shade for soft ambient bedroom or desk lighting.',
      returnPolicy: '14-day easy returns & replacement'
    },
    {
      id: 4,
      name: 'Hydrating Vitamin C Glow Serum',
      category: 'Beauty',
      price: 22.99,
      originalPrice: 36.00,
      rating: 4.8,
      reviews: 1290,
      popularity: 95,
      collections: ['bestsellers', 'recommended'],
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Lightweight daily brightening serum with 15% Vitamin C and hyaluronic acid for smooth, radiant skin.',
      returnPolicy: '7-day replacement for damaged items'
    },
    {
      id: 5,
      name: 'Lightweight Knit Running Sneakers',
      category: 'Footwear',
      price: 54.99,
      originalPrice: 89.99,
      rating: 4.6,
      reviews: 980,
      popularity: 94,
      collections: ['trending', 'deals'],
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Crimson Red', hex: '#dc2626' },
        { name: 'Slate Grey', hex: '#475569' },
        { name: 'Cloud White', hex: '#f8fafc' }
      ],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      sizeGuide: FOOTWEAR_SIZE_GUIDE,
      details: {
        material: 'Breathable Engineered Mesh',
        fit: 'True to size',
        care: 'Wipe with damp cloth, air dry'
      },
      description: 'Breathable engineered mesh upper with responsive foam cushioning for daily runs, gym sessions, and walks.',
      returnPolicy: '14-day easy size exchange & return'
    },
    {
      id: 6,
      name: 'Chronograph Stainless Steel Watch',
      category: 'Accessories',
      price: 89.00,
      originalPrice: 145.00,
      rating: 4.8,
      reviews: 740,
      popularity: 93,
      collections: ['bestsellers', 'deals'],
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Brushed Silver', hex: '#cbd5e1' },
        { name: 'Graphite Black', hex: '#1e293b' }
      ],
      description: 'Water-resistant brushed steel timepiece with sapphire-coated mineral glass and clean minimalist dial.',
      returnPolicy: '14-day easy returns & 1-year warranty'
    },
    {
      id: 7,
      name: 'Organic Roasted Arabica Coffee Beans (500g)',
      category: 'Grocery',
      price: 14.99,
      originalPrice: 21.00,
      rating: 4.9,
      reviews: 2110,
      popularity: 97,
      collections: ['bestsellers', 'recommended'],
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Medium-dark roast single-origin Arabica beans with smooth dark chocolate and caramel tasting notes.',
      returnPolicy: 'Replacement available for damaged packaging'
    },
    {
      id: 8,
      name: 'Smart Fitness Tracker Watch',
      category: 'Electronics',
      price: 49.50,
      originalPrice: 85.00,
      rating: 4.4,
      reviews: 1120,
      popularity: 89,
      collections: ['trending', 'deals'],
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Obsidian', hex: '#111827' },
        { name: 'Rose Sand', hex: '#e2b4bd' }
      ],
      description: 'AMOLED touch display, 24/7 heart-rate monitoring, sleep tracking, and up to 10 days of battery life.',
      returnPolicy: '14-day easy returns & replacement'
    },
    {
      id: 9,
      name: 'Pleated High-Waist Midi Dress',
      category: 'Fashion',
      price: 44.00,
      originalPrice: 72.00,
      rating: 4.6,
      reviews: 530,
      popularity: 86,
      collections: ['new', 'recommended'],
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Deep Navy', hex: '#1e3a5f' },
        { name: 'Burgundy', hex: '#7f1d1d' },
        { name: 'Sage', hex: '#84a98c' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      sizeGuide: CLOTHING_SIZE_GUIDE,
      details: {
        material: 'Soft Viscose Blend',
        fit: 'A-Line Regular Fit',
        care: 'Gentle machine wash, hang dry'
      },
      description: 'Flowy woven midi dress with subtle pleating and convenient side pockets, suited for work or weekend.',
      returnPolicy: '14-day easy exchange & return'
    },
    {
      id: 10,
      name: 'Woven Cotton Throw Blanket',
      category: 'Home & Living',
      price: 28.00,
      originalPrice: 45.00,
      rating: 4.7,
      reviews: 390,
      popularity: 82,
      collections: ['recommended', 'deals'],
      image: 'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Oatmeal', hex: '#e6dfd5' },
        { name: 'Slate Blue', hex: '#64748b' }
      ],
      description: 'Soft waffle-weave 100% cotton throw blanket, breathable and machine washable for year-round comfort.',
      returnPolicy: '14-day easy returns & replacement'
    },
    {
      id: 11,
      name: 'Botanical Rosewater Facial Mist',
      category: 'Beauty',
      price: 16.50,
      originalPrice: 24.00,
      rating: 4.5,
      reviews: 440,
      popularity: 80,
      collections: ['new'],
      image: 'assets/rosewater-mist.jpg',
      images: [
        'assets/rosewater-mist.jpg'
      ],
      description: 'Refreshing alcohol-free rosewater and aloe vera mist to hydrate and calm skin anytime.',
      returnPolicy: '7-day replacement for damaged items'
    },
    {
      id: 12,
      name: 'Suede Everyday Casual Loafers',
      category: 'Footwear',
      price: 59.00,
      originalPrice: 92.00,
      rating: 4.5,
      reviews: 310,
      popularity: 83,
      collections: ['new', 'recommended'],
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Tan Suede', hex: '#b08968' },
        { name: 'Espresso', hex: '#4a3728' }
      ],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      sizeGuide: FOOTWEAR_SIZE_GUIDE,
      details: {
        material: 'Soft Faux Suede & Rubber Sole',
        fit: 'Regular Fit',
        care: 'Brush gently with suede brush'
      },
      description: 'Cushioned insole and flexible rubber outsole for all-day comfort and smart-casual polish.',
      returnPolicy: '14-day easy size exchange & return'
    },
    {
      id: 13,
      name: 'Structured Vegan Leather Tote Bag',
      category: 'Accessories',
      price: 46.99,
      originalPrice: 78.00,
      rating: 4.7,
      reviews: 865,
      popularity: 92,
      collections: ['trending', 'bestsellers'],
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Cognac', hex: '#9a5b32' },
        { name: 'Classic Black', hex: '#18181b' }
      ],
      details: {
        material: 'Pebbled Vegan Leather',
        fit: 'Fits up to 14" laptop',
        care: 'Wipe clean with dry cloth'
      },
      description: 'Spacious everyday tote with padded 14-inch laptop sleeve and zippered interior organizer pockets.',
      returnPolicy: '14-day easy returns & replacement'
    },
    {
      id: 14,
      name: 'Extra Virgin Cold-Pressed Olive Oil (1L)',
      category: 'Grocery',
      price: 18.50,
      originalPrice: 26.00,
      rating: 4.8,
      reviews: 920,
      popularity: 88,
      collections: ['recommended', 'deals'],
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'First cold-pressed Mediterranean olive oil rich in antioxidants for everyday cooking and dressings.',
      returnPolicy: 'Replacement available for damaged packaging'
    },
    {
      id: 15,
      name: 'Portable Bluetooth Mini Speaker',
      category: 'Electronics',
      price: 29.99,
      originalPrice: 49.99,
      rating: 4.6,
      reviews: 1540,
      popularity: 94,
      collections: ['bestsellers', 'deals'],
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Charcoal', hex: '#27272a' },
        { name: 'Ocean Teal', hex: '#0d9488' }
      ],
      description: 'IPX7 waterproof portable speaker with deep bass and 12 hours of continuous playtime.',
      returnPolicy: '14-day easy returns & replacement'
    },
    {
      id: 16,
      name: 'Tailored Slim-Fit Chino Trousers',
      category: 'Fashion',
      price: 38.00,
      originalPrice: 60.00,
      rating: 4.4,
      reviews: 475,
      popularity: 84,
      collections: ['bestsellers'],
      image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Khaki', hex: '#c3b091' },
        { name: 'Navy', hex: '#1e3a8a' },
        { name: 'Black', hex: '#18181b' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      sizeGuide: CLOTHING_SIZE_GUIDE,
      details: {
        material: '98% Cotton, 2% Elastane',
        fit: 'Slim Tapered Fit',
        care: 'Machine wash cold'
      },
      description: 'Stretch-cotton chinos designed for all-day comfort at the office and relaxed weekends.',
      returnPolicy: '14-day easy exchange & return'
    },
    {
      id: 17,
      name: 'Non-Stick Cast Aluminum Skillet (28cm)',
      category: 'Home & Living',
      price: 39.99,
      originalPrice: 64.00,
      rating: 4.7,
      reviews: 690,
      popularity: 90,
      collections: ['trending', 'deals'],
      image: 'assets/skillet.png',
      images: [
        'assets/skillet.png'
      ],
      description: 'Even heat distribution with PFOA-free ceramic non-stick coating and induction-ready base.',
      returnPolicy: '14-day easy returns & replacement'
    },
    {
      id: 18,
      name: 'Matte Velvet Lip Tint Set (4 Shades)',
      category: 'Beauty',
      price: 19.99,
      originalPrice: 32.00,
      rating: 4.6,
      reviews: 780,
      popularity: 87,
      collections: ['trending', 'new'],
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Long-wearing, transfer-resistant lip tints infused with jojoba oil for soft everyday comfort.',
      returnPolicy: '7-day replacement for damaged items'
    },
    {
      id: 19,
      name: 'Polarized Classic Aviator Sunglasses',
      category: 'Accessories',
      price: 24.50,
      originalPrice: 42.00,
      rating: 4.5,
      reviews: 510,
      popularity: 81,
      collections: ['new', 'deals'],
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80'
      ],
      colors: [
        { name: 'Gold / Green', hex: '#d4af37' },
        { name: 'Gunmetal / Grey', hex: '#4b5563' }
      ],
      description: 'UV400 polarized lenses with lightweight metal frames and protective hard carry case.',
      returnPolicy: '14-day easy returns & replacement'
    },
    {
      id: 20,
      name: 'Raw Wildflower Honey Jar (750g)',
      category: 'Grocery',
      price: 12.99,
      originalPrice: 18.00,
      rating: 4.8,
      reviews: 640,
      popularity: 85,
      collections: ['new', 'recommended'],
      image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Unfiltered, pure wildflower honey harvested in small batches with natural floral aroma.',
      returnPolicy: 'Replacement available for damaged packaging'
    }
  ];

  const INFO_MODAL_CONTENT = {
    about: {
      title: 'About MultiMart',
      html: '<p>MultiMart is a modern online marketplace built to make everyday shopping simple, transparent, and enjoyable. From curated fashion and home essentials to reliable electronics and daily groceries, we partner directly with verified brands to deliver consistent quality at fair prices.</p>'
    },
    contact: {
      title: 'Contact Us',
      html: '<p><strong>Customer Support:</strong> support@multimart.example</p><p style="margin-top:8px;"><strong>Phone:</strong> +1 (800) 555-0199 (Mon–Sat, 9 AM – 7 PM)</p><p style="margin-top:8px;"><strong>Headquarters:</strong> 240 Market Street, Suite 400</p>'
    },
    help: {
      title: 'Help Center',
      html: '<p>Need assistance with an order, payment, or delivery? Check your order status anytime from your account, or reach out to our 24/7 chat support team for instant help with tracking and exchanges.</p>'
    },
    shipping: {
      title: 'Shipping Information',
      html: '<p>Orders over <strong>$49</strong> qualify for free standard shipping (2–4 business days). Orders under $49 ship for a flat $4.99 fee. Express next-day delivery is available at checkout in major cities.</p>'
    },
    returns: {
      title: 'Return & Refund Policy',
      html: '<p>We offer a hassle-free <strong>14-day return window</strong> on most unused items in original packaging. Refunds are processed within 3–5 business days after pickup.</p>'
    },
    privacy: {
      title: 'Privacy Policy',
      html: '<p>Your privacy matters. MultiMart stores your cart and wishlist locally in your browser and never sells personal data to third parties. All transactions are encrypted.</p>'
    },
    terms: {
      title: 'Terms & Conditions',
      html: '<p>By browsing and placing orders on MultiMart, you agree to our standard marketplace terms regarding pricing accuracy, product availability, and fair return guidelines.</p>'
    },
    social: {
      title: 'Connect with MultiMart',
      html: '<p>Follow <strong>@MultiMartOfficial</strong> across Instagram, Facebook, X, and YouTube for daily deal drops, styling tips, and product launches.</p>'
    }
  };

  const FALLBACK_IMG =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23eef2f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%238792a2' font-family='sans-serif' font-size='16'%3EMultiMart Product%3C/text%3E%3C/svg%3E";

  /* ------------------------------------------------------------------------
     2. Persistent State (localStorage)
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    cart: 'multimart_cart_v1',
    wishlist: 'multimart_wishlist_v1',
    user: 'multimart_user_v1'
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  const BASE_PATH = document.body.dataset.basePath || '';
  const pageType = document.body.dataset.page || 'home';
  const isHomePage = pageType === 'home';
  const isProductPage = pageType === 'product';
  const isCartPage = pageType === 'cart';
  const isWishlistPage = pageType === 'wishlist';
  const isCategoryPage = pageType === 'category';
  const isContactPage = pageType === 'contact';
  const currentPageCategory = document.body.dataset.category || 'All';

  const state = {
    cart: loadStorage(STORAGE_KEYS.cart, []), // [{ id, qty, size?, color? }]
    wishlist: loadStorage(STORAGE_KEYS.wishlist, []), // [id]
    user: loadStorage(STORAGE_KEYS.user, null), // { name, email } | null
    coupon: null, // { code, type: 'percent' | 'flat', value }
    filters: {
      search: '',
      category: 'All',
      priceRange: 'all',
      sort: 'popular'
    },
    categoryFilters: {
      subcategory: 'All',
      priceRange: 'all',
      minRating: '0',
      sort: 'popular'
    },
    sliderIndex: 0,
    pdp: {
      product: null,
      selectedColor: null,
      selectedSize: null,
      qty: 1
    }
  };

  /* ------------------------------------------------------------------------
     3. DOM References
     ------------------------------------------------------------------------ */
  const dom = {
    categoryStrip: document.getElementById('categoryStrip'),
    mobileCategoryList: document.getElementById('mobileCategoryList'),
    categoryFilterSelect: document.getElementById('categoryFilterSelect'),
    priceFilterSelect: document.getElementById('priceFilterSelect'),
    sortSelect: document.getElementById('sortSelect'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    activeFilters: document.getElementById('activeFilters'),
    catalogResultText: document.getElementById('catalogResultText'),
    catalogEmptyState: document.getElementById('catalogEmptyState'),

    searchForm: document.getElementById('searchForm'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    mobileSearchForm: document.getElementById('mobileSearchForm'),
    mobileSearchInput: document.getElementById('mobileSearchInput'),

    trendingGrid: document.getElementById('trendingGrid'),
    bestSellersGrid: document.getElementById('bestSellersGrid'),
    recommendedGrid: document.getElementById('recommendedGrid'),
    newArrivalsGrid: document.getElementById('newArrivalsGrid'),
    topDealsGrid: document.getElementById('topDealsGrid'),
    catalogGrid: document.getElementById('catalogGrid'),

    heroSlider: document.getElementById('heroSlider'),
    heroTrack: document.getElementById('heroTrack'),
    heroPrev: document.getElementById('heroPrev'),
    heroNext: document.getElementById('heroNext'),
    heroDots: document.getElementById('heroDots'),

    // Product Details Page elements
    productDetailsRoot: document.getElementById('productDetailsRoot'),
    relatedProductsGrid: document.getElementById('relatedProductsGrid'),
    breadcrumbCategory: document.getElementById('breadcrumbCategory'),
    breadcrumbProduct: document.getElementById('breadcrumbProduct'),

    cartCount: document.getElementById('cartCount'),
    wishlistCount: document.getElementById('wishlistCount'),

    // Cart Page elements
    cartPageSubtitle: document.getElementById('cartPageSubtitle'),
    cartPageContent: document.getElementById('cartPageContent'),
    cartPageList: document.getElementById('cartPageList'),
    cartEmptyState: document.getElementById('cartEmptyState'),
    summaryItemCount: document.getElementById('summaryItemCount'),
    summarySubtotal: document.getElementById('summarySubtotal'),
    summaryDiscount: document.getElementById('summaryDiscount'),
    summaryDelivery: document.getElementById('summaryDelivery'),
    summaryFinalTotal: document.getElementById('summaryFinalTotal'),
    couponForm: document.getElementById('couponForm'),
    couponInput: document.getElementById('couponInput'),
    couponFeedback: document.getElementById('couponFeedback'),
    cartCheckoutBtn: document.getElementById('cartCheckoutBtn'),

    // Wishlist Page elements
    wishlistPageSubtitle: document.getElementById('wishlistPageSubtitle'),
    wishlistPageGrid: document.getElementById('wishlistPageGrid'),
    wishlistEmptyState: document.getElementById('wishlistEmptyState'),

    // Category Page elements
    categoryHero: document.getElementById('categoryHero'),
    categorySubcategories: document.getElementById('categorySubcategories'),
    categoryGrid: document.getElementById('categoryGrid'),
    categoryPriceFilter: document.getElementById('categoryPriceFilter'),
    categoryRatingFilter: document.getElementById('categoryRatingFilter'),
    categorySortSelect: document.getElementById('categorySortSelect'),
    categoryResultCount: document.getElementById('categoryResultCount'),
    categoryResetBtn: document.getElementById('categoryResetBtn'),
    categoryEmptyState: document.getElementById('categoryEmptyState'),
    categoryEmptyResetBtn: document.getElementById('categoryEmptyResetBtn'),

    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    mobileMenuBackdrop: document.getElementById('mobileMenuBackdrop'),
    closeMobileMenuBtn: document.getElementById('closeMobileMenuBtn'),

    accountBtn: document.getElementById('accountBtn'),
    accountLabel: document.getElementById('accountLabel'),
    accountModalBackdrop: document.getElementById('accountModalBackdrop'),
    accountModalTitle: document.getElementById('accountModalTitle'),
    accountModalBody: document.getElementById('accountModalBody'),
    closeAccountModal: document.getElementById('closeAccountModal'),

    infoModalBackdrop: document.getElementById('infoModalBackdrop'),
    infoModalTitle: document.getElementById('infoModalTitle'),
    infoModalBody: document.getElementById('infoModalBody'),
    closeInfoModal: document.getElementById('closeInfoModal'),

    newsletterForm: document.getElementById('newsletterForm'),
    newsletterEmail: document.getElementById('newsletterEmail'),
    newsletterFeedback: document.getElementById('newsletterFeedback'),

    toastContainer: document.getElementById('toastContainer')
  };

  /* ------------------------------------------------------------------------
     4. Helpers
     ------------------------------------------------------------------------ */
  function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
  }

  function getDiscountPercent(price, originalPrice) {
    if (!originalPrice || originalPrice <= price) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === Number(id));
  }

  function getCategoryMeta(name) {
    return CATEGORIES.find((c) => c.name === name) || CATEGORIES[0];
  }

  function getCategoryUrl(name) {
    const meta = getCategoryMeta(name);
    return `${BASE_PATH}category/${meta.slug}.html`;
  }

  function getProductUrl(id) {
    return `${BASE_PATH}product.html?id=${encodeURIComponent(id)}`;
  }

  function resolveAssetUrl(url) {
    if (!url || /^(https?:|data:|\/)/i.test(url)) return url;
    return `${BASE_PATH}${url}`;
  }

  function renderStarIcons(rating) {
    const full = Math.round(rating);
    return '&#9733;'.repeat(full) + '&#9734;'.repeat(Math.max(0, 5 - full));
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function scrollToCatalog() {
    const el = document.getElementById('catalogSection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ------------------------------------------------------------------------
     5. Rendering: Categories & Product Cards
     ------------------------------------------------------------------------ */
  function renderCategories() {
    let activeCat = state.filters.category;
    if (isCategoryPage) {
      activeCat = currentPageCategory;
    } else if (isProductPage && state.pdp.product) {
      activeCat = state.pdp.product.category;
    }

    if (dom.categoryStrip) {
      dom.categoryStrip.innerHTML = CATEGORIES.map(
        (cat) => `
        <a
          href="${getCategoryUrl(cat.name)}"
          class="category-pill ${activeCat === cat.name ? 'active' : ''}"
          data-category="${cat.name}"
        >
          <span class="category-thumb">
            <img src="${cat.image}" alt="${cat.label}" onerror="this.src='${FALLBACK_IMG}'" />
          </span>
          <span class="category-label">${cat.label}</span>
        </a>
      `
      ).join('');
    }

    if (dom.mobileCategoryList) {
      dom.mobileCategoryList.innerHTML = CATEGORIES.map(
        (cat) => `
        <li>
          <a href="${getCategoryUrl(cat.name)}" class="mobile-cat-btn" data-category="${cat.name}">
            ${cat.label}
          </a>
        </li>
      `
      ).join('');
    }

    if (dom.categoryFilterSelect) {
      dom.categoryFilterSelect.innerHTML = CATEGORIES.map(
        (cat) => `<option value="${cat.name}">${cat.label}</option>`
      ).join('');
      dom.categoryFilterSelect.value = state.filters.category;
    }
  }

  function createProductCardHTML(product) {
    const discount = getDiscountPercent(product.price, product.originalPrice);
    const isWishlisted = state.wishlist.includes(product.id);
    const inCartQty = state.cart
      .filter((item) => item.id === product.id)
      .reduce((sum, item) => sum + item.qty, 0);
    const detailUrl = getProductUrl(product.id);

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media">
          <a href="${detailUrl}" aria-label="View ${product.name}">
            <img
              src="${resolveAssetUrl(product.image)}"
              alt="${product.name}"
              loading="lazy"
              onerror="this.src='${FALLBACK_IMG}'"
            />
          </a>
          ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}
          <button
            type="button"
            class="wishlist-toggle ${isWishlisted ? 'active' : ''}"
            data-wishlist-toggle="${product.id}"
            aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
            aria-pressed="${isWishlisted}"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        <div class="product-body">
          <span class="product-category-tag">${product.category}</span>
          <h3 class="product-title">
            <a href="${detailUrl}">${product.name}</a>
          </h3>

          <div class="product-rating">
            <span class="rating-pill">${product.rating.toFixed(1)} &#9733;</span>
            <span class="review-count">(${product.reviews.toLocaleString()})</span>
          </div>

          <div class="product-pricing">
            <span class="price-current">${formatCurrency(product.price)}</span>
            ${
              product.originalPrice > product.price
                ? `<span class="price-original">${formatCurrency(product.originalPrice)}</span>`
                : ''
            }
            ${discount > 0 ? `<span class="price-off">${discount}% off</span>` : ''}
          </div>

          <button
            type="button"
            class="add-to-cart-btn ${inCartQty > 0 ? 'in-cart' : ''}"
            data-add-cart="${product.id}"
          >
            ${inCartQty > 0 ? `In Cart (${inCartQty}) &middot; Add +1` : 'Add to Cart'}
          </button>
        </div>
      </article>
    `;
  }

  function createBentoTileHTML(product, isFeature) {
    const discount = getDiscountPercent(product.price, product.originalPrice);
    const isWishlisted = state.wishlist.includes(product.id);
    const detailUrl = getProductUrl(product.id);

    return `
      <article class="bento-tile ${isFeature ? 'bento-tile--feature' : ''}" data-product-id="${product.id}">
        <a href="${detailUrl}" class="bento-tile-link" aria-label="${product.name}, ${formatCurrency(product.price)}">
          <img
            src="${product.image}"
            alt="${product.name}"
            class="bento-tile-img"
            loading="lazy"
            onerror="this.src='${FALLBACK_IMG}'"
          />
          <span class="bento-gradient" aria-hidden="true"></span>
        </a>

        ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}

        <button
          type="button"
          class="wishlist-toggle ${isWishlisted ? 'active' : ''}"
          data-wishlist-toggle="${product.id}"
          aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
          aria-pressed="${isWishlisted}"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <div class="bento-bottom-left">
          <div class="bento-pill">
            <span class="bento-pill-label">${isFeature ? product.name : product.category}</span>
            <span class="bento-pill-price">${formatCurrency(product.price)}</span>
            ${
              isFeature && product.originalPrice > product.price
                ? `<span class="bento-pill-old">${formatCurrency(product.originalPrice)}</span>`
                : ''
            }
          </div>
          ${
            isFeature
              ? `
            <div class="bento-rating-chip">
              <span class="bento-rating-star" aria-hidden="true">&#9733;</span>
              <span>${product.rating.toFixed(1)}</span>
              <span class="bento-rating-reviews">(${product.reviews.toLocaleString()})</span>
            </div>
          `
              : ''
          }
        </div>

        <button
          type="button"
          class="bento-add-btn"
          data-add-cart="${product.id}"
          aria-label="Add ${product.name} to cart"
          title="Add to Cart"
        >+</button>
      </article>
    `;
  }

  function renderBestSellersBento() {
    if (!dom.bestSellersGrid) return;
    const featureItem = getProductById(3);
    const existingFour = PRODUCTS.filter((p) => p.collections.includes('bestsellers') && p.id !== 3).slice(0, 4);
    const bentoItems = featureItem ? [featureItem, ...existingFour] : PRODUCTS.filter((p) => p.collections.includes('bestsellers')).slice(0, 5);

    dom.bestSellersGrid.innerHTML = bentoItems
      .map((product, index) => createBentoTileHTML(product, index === 0))
      .join('');
  }

  function initBentoRevealObserver() {
    if (!dom.bestSellersGrid) return;
    if (!('IntersectionObserver' in window)) {
      dom.bestSellersGrid.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            dom.bestSellersGrid.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(dom.bestSellersGrid);
  }

  function renderCuratedSections() {
    if (isProductPage) return;
    const sections = [
      { key: 'trending', el: dom.trendingGrid },
      { key: 'new', el: dom.newArrivalsGrid },
      { key: 'deals', el: dom.topDealsGrid }
    ];

    sections.forEach(({ key, el }) => {
      if (!el) return;
      const items = PRODUCTS.filter((p) => p.collections.includes(key)).slice(0, 4);
      el.innerHTML = items.map(createProductCardHTML).join('');
    });

    renderBestSellersBento();
  }

  function getFilteredProducts() {
    const { search, category, priceRange, sort } = state.filters;
    const query = search.trim().toLowerCase();

    let list = PRODUCTS.filter((product) => {
      if (category !== 'All' && product.category !== category) return false;

      if (query) {
        const matchName = product.name.toLowerCase().includes(query);
        const matchCat = product.category.toLowerCase().includes(query);
        const matchDesc = product.description.toLowerCase().includes(query);
        if (!matchName && !matchCat && !matchDesc) return false;
      }

      if (priceRange !== 'all') {
        const [minStr, maxStr] = priceRange.split('-');
        const min = Number(minStr);
        const max = Number(maxStr);
        if (product.price < min || product.price > max) return false;
      }

      return true;
    });

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case 'popular':
      default:
        list = [...list].sort((a, b) => b.popularity - a.popularity);
        break;
    }

    return list;
  }

  function renderActiveFilterChips() {
    if (!dom.activeFilters) return;
    const chips = [];
    if (state.filters.category !== 'All') {
      chips.push({ key: 'category', label: `Category: ${state.filters.category}` });
    }
    if (state.filters.search.trim()) {
      chips.push({ key: 'search', label: `Search: "${state.filters.search.trim()}"` });
    }
    if (state.filters.priceRange !== 'all') {
      const selectedOption = dom.priceFilterSelect.options[dom.priceFilterSelect.selectedIndex];
      chips.push({ key: 'priceRange', label: `Price: ${selectedOption ? selectedOption.text : state.filters.priceRange}` });
    }

    if (chips.length === 0) {
      dom.activeFilters.hidden = true;
      dom.activeFilters.innerHTML = '';
      return;
    }

    dom.activeFilters.hidden = false;
    dom.activeFilters.innerHTML = chips
      .map(
        (chip) => `
        <span class="filter-chip">
          ${chip.label}
          <button type="button" data-clear-filter="${chip.key}" aria-label="Remove filter">&times;</button>
        </span>
      `
      )
      .join('');
  }

  function renderCatalog() {
    if (isProductPage || !dom.catalogGrid) return;
    const filtered = getFilteredProducts();
    dom.catalogResultText.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} products`;

    if (filtered.length === 0) {
      dom.catalogGrid.innerHTML = '';
      dom.catalogEmptyState.hidden = false;
    } else {
      dom.catalogEmptyState.hidden = true;
      dom.catalogGrid.innerHTML = filtered.map(createProductCardHTML).join('');
    }

    renderActiveFilterChips();
  }

  function refreshAllProductViews() {
    if (isProductPage) {
      renderRelatedProducts();
      syncPdpWishlistButton();
    } else if (isCartPage) {
      renderCartPage();
    } else if (isWishlistPage) {
      renderWishlistPage();
    } else if (isCategoryPage) {
      renderCategoryPage();
    } else {
      renderCuratedSections();
      renderCatalog();
    }
  }

  /* ------------------------------------------------------------------------
     6. Dedicated Product Details Page (product.html)
     ------------------------------------------------------------------------ */
  function buildSizeGuideHTML(sizeGuide) {
    if (!sizeGuide || sizeGuide.length === 0) return '';
    const keys = Object.keys(sizeGuide[0]);
    return `
      <div class="size-guide-box" id="pdpSizeGuideBox" hidden>
        <table class="size-guide-table">
          <thead>
            <tr>
              ${keys.map((k) => `<th>${k.toUpperCase()}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${sizeGuide
              .map(
                (row) => `
              <tr>
                ${keys.map((k) => `<td>${row[k]}</td>`).join('')}
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function initProductDetailsPage() {
    if (!isProductPage || !dom.productDetailsRoot) return;

    const params = new URLSearchParams(window.location.search);
    const requestedId = Number(params.get('id'));
    const product = getProductById(requestedId) || PRODUCTS[0];

    if (!product) {
      dom.productDetailsRoot.innerHTML = `
        <div class="pdp-card empty-state">
          <h3>Product Not Found</h3>
          <p>The product you are looking for is unavailable.</p>
          <a href="index.html" class="btn btn-primary">Back to Home</a>
        </div>
      `;
      return;
    }

    state.pdp.product = product;
    state.pdp.selectedColor = product.colors && product.colors.length ? product.colors[0].name : null;
    state.pdp.selectedSize = null;
    state.pdp.qty = 1;

    document.title = `${product.name} — MultiMart`;
    if (dom.breadcrumbCategory) {
      dom.breadcrumbCategory.textContent = product.category;
      dom.breadcrumbCategory.href = getCategoryUrl(product.category);
    }
    if (dom.breadcrumbProduct) {
      dom.breadcrumbProduct.textContent = product.name;
    }

    const galleryImages = product.images && product.images.length ? product.images : [product.image];
    const discount = getDiscountPercent(product.price, product.originalPrice);
    const isWishlisted = state.wishlist.includes(product.id);
    const hasColors = Boolean(product.colors && product.colors.length > 0);
    const hasSizes = Boolean(product.sizes && product.sizes.length > 0);
    const freeDeliveryEligible = product.price >= 49;

    dom.productDetailsRoot.innerHTML = `
      <div class="pdp-card">
        <div class="pdp-layout">
          <!-- Left Side: Image Gallery -->
          <div class="pdp-gallery">
            <div class="pdp-main-image-wrap">
              <img
                src="${galleryImages[0]}"
                alt="${product.name}"
                class="pdp-main-image"
                id="pdpMainImage"
                onerror="this.src='${FALLBACK_IMG}'"
              />
            </div>
            ${
              galleryImages.length > 1
                ? `
              <div class="pdp-thumbnails" id="pdpThumbnails">
                ${galleryImages
                  .map(
                    (imgUrl, idx) => `
                  <button
                    type="button"
                    class="pdp-thumb-btn ${idx === 0 ? 'active' : ''}"
                    data-thumb-src="${imgUrl}"
                    aria-label="View image ${idx + 1}"
                  >
                    <img src="${imgUrl}" alt="${product.name} view ${idx + 1}" onerror="this.src='${FALLBACK_IMG}'" />
                  </button>
                `
                  )
                  .join('')}
              </div>
            `
                : ''
            }
          </div>

          <!-- Right Side: Product Information -->
          <div class="pdp-info">
            <span class="pdp-category">${product.category}</span>
            <h1 class="pdp-title">${product.name}</h1>

            <div class="pdp-rating-row">
              <span class="rating-pill">${product.rating.toFixed(1)} &#9733;</span>
              <span class="pdp-stars" aria-hidden="true">${renderStarIcons(product.rating)}</span>
              <span class="review-count">${product.reviews.toLocaleString()} reviews</span>
            </div>

            <div class="pdp-pricing-row">
              <span class="pdp-price-current">${formatCurrency(product.price)}</span>
              ${
                product.originalPrice > product.price
                  ? `<span class="pdp-price-original">${formatCurrency(product.originalPrice)}</span>`
                  : ''
              }
              ${discount > 0 ? `<span class="pdp-discount-text">${discount}% OFF</span>` : ''}
            </div>

            <p class="pdp-description">${product.description}</p>

            ${
              hasColors
                ? `
              <div class="pdp-option-group">
                <div class="pdp-option-header">
                  <span class="pdp-option-label">
                    Color: <span class="pdp-option-selected" id="pdpSelectedColorText">${state.pdp.selectedColor}</span>
                  </span>
                </div>
                <div class="pdp-color-list" id="pdpColorList">
                  ${product.colors
                    .map(
                      (c, idx) => `
                    <button
                      type="button"
                      class="pdp-color-btn ${idx === 0 ? 'active' : ''}"
                      data-color="${c.name}"
                    >
                      <span class="color-swatch" style="background-color:${c.hex};"></span>
                      <span>${c.name}</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
              </div>
            `
                : ''
            }

            ${
              hasSizes
                ? `
              <div class="pdp-option-group" id="pdpSizeGroup">
                <div class="pdp-option-header">
                  <span class="pdp-option-label">
                    Select Size: <span class="pdp-option-selected" id="pdpSelectedSizeText">Choose a size</span>
                  </span>
                  ${
                    product.sizeGuide
                      ? `<button type="button" class="size-guide-toggle" id="pdpSizeGuideToggle">Size Guide</button>`
                      : ''
                  }
                </div>
                <div class="pdp-size-list" id="pdpSizeList">
                  ${product.sizes
                    .map(
                      (sz) => `
                    <button type="button" class="pdp-size-btn" data-size="${sz}">${sz}</button>
                  `
                    )
                    .join('')}
                </div>
                <span class="pdp-size-error" id="pdpSizeError" hidden>Please select a size before adding to cart.</span>
                ${buildSizeGuideHTML(product.sizeGuide)}
              </div>
            `
                : ''
            }

            <!-- Quantity Selector -->
            <div class="pdp-option-group">
              <span class="pdp-option-label">Quantity</span>
              <div class="pdp-qty-wrap">
                <button type="button" class="pdp-qty-btn" id="pdpQtyDec" aria-label="Decrease quantity">&minus;</button>
                <span class="pdp-qty-val" id="pdpQtyVal">1</span>
                <button type="button" class="pdp-qty-btn" id="pdpQtyInc" aria-label="Increase quantity">+</button>
              </div>
            </div>

            <!-- Delivery Availability Check -->
            <div class="pdp-delivery-box">
              <span class="pdp-option-label">Delivery &amp; Returns</span>
              <form class="pdp-delivery-form" id="pdpDeliveryForm" novalidate>
                <label for="pdpPincodeInput" class="sr-only">Enter 6-digit Indian PIN code</label>
                <input
                  type="text"
                  id="pdpPincodeInput"
                  class="pdp-pincode-input"
                  placeholder="Enter 6-digit PIN code"
                  maxlength="6"
                  inputmode="numeric"
                />
                <button type="submit" class="btn btn-outline btn-sm">Check</button>
              </form>
              <div class="pdp-delivery-result" id="pdpDeliveryResult" aria-live="polite"></div>
              <div class="pdp-delivery-meta">
                <span>${freeDeliveryEligible ? 'Free Delivery eligible on this item' : 'Free delivery on orders over $49 ($4.99 standard shipping)'}</span>
                <span>${product.returnPolicy || '14-day easy returns & replacement'}</span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="pdp-actions">
              <button type="button" class="btn btn-primary pdp-add-cart-btn" id="pdpAddToCartBtn">
                Add to Cart
              </button>
              <button
                type="button"
                class="btn btn-outline pdp-wishlist-btn ${isWishlisted ? 'active' : ''}"
                id="pdpWishlistBtn"
              >
                ${isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            ${
              product.details
                ? `
              <div class="pdp-specs">
                ${
                  product.details.material
                    ? `<div class="pdp-spec-item"><span class="pdp-spec-label">Material</span><span class="pdp-spec-val">${product.details.material}</span></div>`
                    : ''
                }
                ${
                  product.details.fit
                    ? `<div class="pdp-spec-item"><span class="pdp-spec-label">Fit</span><span class="pdp-spec-val">${product.details.fit}</span></div>`
                    : ''
                }
                ${
                  product.details.care
                    ? `<div class="pdp-spec-item"><span class="pdp-spec-label">Care</span><span class="pdp-spec-val">${product.details.care}</span></div>`
                    : ''
                }
              </div>
            `
                : ''
            }
          </div>
        </div>
      </div>
    `;

    bindProductDetailsEvents(product);
    renderRelatedProducts();
  }

  function syncPdpWishlistButton() {
    const btn = document.getElementById('pdpWishlistBtn');
    if (!btn || !state.pdp.product) return;
    const isSaved = state.wishlist.includes(state.pdp.product.id);
    btn.classList.toggle('active', isSaved);
    btn.textContent = isSaved ? 'Saved in Wishlist' : 'Add to Wishlist';
  }

  function bindProductDetailsEvents(product) {
    // Thumbnails
    const thumbContainer = document.getElementById('pdpThumbnails');
    const mainImg = document.getElementById('pdpMainImage');
    if (thumbContainer && mainImg) {
      thumbContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-thumb-src]');
        if (!btn) return;
        mainImg.src = btn.dataset.thumbSrc;
        thumbContainer.querySelectorAll('.pdp-thumb-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
      });
    }

    // Color options
    const colorList = document.getElementById('pdpColorList');
    const colorText = document.getElementById('pdpSelectedColorText');
    if (colorList && colorText) {
      colorList.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-color]');
        if (!btn) return;
        state.pdp.selectedColor = btn.dataset.color;
        colorText.textContent = state.pdp.selectedColor;
        colorList.querySelectorAll('.pdp-color-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
      });
    }

    // Size options
    const sizeList = document.getElementById('pdpSizeList');
    const sizeText = document.getElementById('pdpSelectedSizeText');
    const sizeError = document.getElementById('pdpSizeError');
    if (sizeList && sizeText) {
      sizeList.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-size]');
        if (!btn) return;
        state.pdp.selectedSize = btn.dataset.size;
        sizeText.textContent = state.pdp.selectedSize;
        if (sizeError) sizeError.hidden = true;
        sizeList.querySelectorAll('.pdp-size-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
      });
    }

    // Size Guide toggle
    const sizeGuideToggle = document.getElementById('pdpSizeGuideToggle');
    const sizeGuideBox = document.getElementById('pdpSizeGuideBox');
    if (sizeGuideToggle && sizeGuideBox) {
      sizeGuideToggle.addEventListener('click', () => {
        sizeGuideBox.hidden = !sizeGuideBox.hidden;
      });
    }

    // Quantity controls
    const qtyDec = document.getElementById('pdpQtyDec');
    const qtyInc = document.getElementById('pdpQtyInc');
    const qtyVal = document.getElementById('pdpQtyVal');
    if (qtyDec && qtyInc && qtyVal) {
      qtyDec.addEventListener('click', () => {
        if (state.pdp.qty > 1) {
          state.pdp.qty -= 1;
          qtyVal.textContent = state.pdp.qty;
        }
      });
      qtyInc.addEventListener('click', () => {
        if (state.pdp.qty < 10) {
          state.pdp.qty += 1;
          qtyVal.textContent = state.pdp.qty;
        }
      });
    }

    // Delivery PIN code check
    const deliveryForm = document.getElementById('pdpDeliveryForm');
    const pincodeInput = document.getElementById('pdpPincodeInput');
    const deliveryResult = document.getElementById('pdpDeliveryResult');
    if (deliveryForm && pincodeInput && deliveryResult) {
      deliveryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pin = pincodeInput.value.trim();
        if (!/^[1-9][0-9]{5}$/.test(pin)) {
          deliveryResult.className = 'pdp-delivery-result error';
          deliveryResult.textContent = 'Please enter a valid 6-digit Indian PIN code (e.g., 560001).';
          return;
        }

        const firstDigit = Number(pin[0]);
        const days = firstDigit <= 4 ? '2–3 business days' : '3–5 business days';
        const shippingText = product.price >= 49 ? 'Free delivery' : 'Standard shipping $4.99 (Free over $49)';

        deliveryResult.className = 'pdp-delivery-result';
        deliveryResult.innerHTML = `<strong>Delivery available to ${pin}</strong> &mdash; Estimated arrival in <strong>${days}</strong>. ${shippingText}.`;
      });
    }

    // Add to Cart on PDP
    const addToCartBtn = document.getElementById('pdpAddToCartBtn');
    if (addToCartBtn) {
      addToCartBtn.addEventListener('click', () => {
        const requiresSize = Boolean(product.sizes && product.sizes.length > 0);
        if (requiresSize && !state.pdp.selectedSize) {
          if (sizeError) sizeError.hidden = false;
          showToast('Please select a size first');
          return;
        }

        addToCart(product.id, state.pdp.qty, {
          size: state.pdp.selectedSize,
          color: state.pdp.selectedColor
        });
      });
    }

    // Wishlist on PDP
    const wishlistBtn = document.getElementById('pdpWishlistBtn');
    if (wishlistBtn) {
      wishlistBtn.addEventListener('click', () => {
        toggleWishlist(product.id);
        syncPdpWishlistButton();
      });
    }
  }

  function renderRelatedProducts() {
    if (!isProductPage || !dom.relatedProductsGrid || !state.pdp.product) return;
    const current = state.pdp.product;
    const sameCategory = PRODUCTS.filter(
      (p) => p.category === current.category && p.id !== current.id
    );
    const others = PRODUCTS.filter(
      (p) => p.category !== current.category && p.id !== current.id
    ).sort((a, b) => b.popularity - a.popularity);

    const related = [...sameCategory, ...others].slice(0, 4);
    dom.relatedProductsGrid.innerHTML = related.map(createProductCardHTML).join('');
  }

  /* ------------------------------------------------------------------------
     6B. Dedicated Category Pages (category/*.html)
     ------------------------------------------------------------------------ */
  function getCategoryBaseProducts() {
    if (currentPageCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === currentPageCategory);
  }

  function initCategoryPage() {
    if (!isCategoryPage) return;
    const meta = getCategoryMeta(currentPageCategory);

    if (dom.categoryHero) {
      dom.categoryHero.innerHTML = `
        <div class="category-banner">
          <img src="${meta.bannerImage}" alt="${meta.label}" class="category-banner-img" onerror="this.src='${FALLBACK_IMG}'" />
          <div class="category-banner-overlay">
            <div class="category-banner-content">
              <span class="hero-tag">Category</span>
              <h1>${meta.label}</h1>
              <p>${meta.description}</p>
            </div>
          </div>
        </div>
      `;
    }

    if (dom.categorySubcategories) {
      const baseList = getCategoryBaseProducts();
      const subcats = Array.from(
        new Set(baseList.map((p) => PRODUCT_SUBCATEGORIES[p.id]).filter(Boolean))
      );

      if (subcats.length > 0) {
        dom.categorySubcategories.hidden = false;
        dom.categorySubcategories.innerHTML = ['All', ...subcats]
          .map(
            (sub) => `
            <button
              type="button"
              class="subcat-pill ${state.categoryFilters.subcategory === sub ? 'active' : ''}"
              data-subcategory="${sub}"
            >
              ${sub === 'All' ? `All ${meta.label}` : sub}
            </button>
          `
          )
          .join('');
      } else {
        dom.categorySubcategories.hidden = true;
      }
    }

    renderCategoryPage();
  }

  function renderCategoryPage() {
    if (!isCategoryPage || !dom.categoryGrid) return;

    const { subcategory, priceRange, minRating, sort } = state.categoryFilters;
    let list = getCategoryBaseProducts().filter((product) => {
      if (subcategory !== 'All' && PRODUCT_SUBCATEGORIES[product.id] !== subcategory) {
        return false;
      }

      if (priceRange !== 'all') {
        const [minStr, maxStr] = priceRange.split('-');
        const min = Number(minStr);
        const max = Number(maxStr);
        if (product.price < min || product.price > max) return false;
      }

      if (Number(minRating) > 0 && product.rating < Number(minRating)) {
        return false;
      }

      return true;
    });

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list = [...list].sort((a, b) => {
          const aNew = a.collections.includes('new') ? 1 : 0;
          const bNew = b.collections.includes('new') ? 1 : 0;
          return bNew - aNew || b.id - a.id;
        });
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case 'popular':
      default:
        list = [...list].sort((a, b) => b.popularity - a.popularity);
        break;
    }

    if (dom.categoryResultCount) {
      dom.categoryResultCount.textContent = `Showing ${list.length} ${list.length === 1 ? 'product' : 'products'}`;
    }

    if (list.length === 0) {
      dom.categoryGrid.innerHTML = '';
      if (dom.categoryEmptyState) dom.categoryEmptyState.hidden = false;
    } else {
      if (dom.categoryEmptyState) dom.categoryEmptyState.hidden = true;
      dom.categoryGrid.innerHTML = list.map(createProductCardHTML).join('');
    }
  }

  function resetCategoryPageFilters() {
    state.categoryFilters.subcategory = 'All';
    state.categoryFilters.priceRange = 'all';
    state.categoryFilters.minRating = '0';
    state.categoryFilters.sort = 'popular';

    if (dom.categoryPriceFilter) dom.categoryPriceFilter.value = 'all';
    if (dom.categoryRatingFilter) dom.categoryRatingFilter.value = '0';
    if (dom.categorySortSelect) dom.categorySortSelect.value = 'popular';

    if (dom.categorySubcategories) {
      dom.categorySubcategories.querySelectorAll('.subcat-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.subcategory === 'All');
      });
    }

    renderCategoryPage();
  }

  /* ------------------------------------------------------------------------
     7. Category, Search & Filter Actions
     ------------------------------------------------------------------------ */
  function setCategoryFilter(category, shouldScroll = true) {
    if (!isHomePage) {
      const target = category === 'All'
        ? 'index.html#catalogSection'
        : `index.html?category=${encodeURIComponent(category)}#catalogSection`;
      window.location.href = target;
      return;
    }

    state.filters.category = category;
    if (dom.categoryFilterSelect) dom.categoryFilterSelect.value = category;

    document.querySelectorAll('.category-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });

    renderCatalog();
    if (shouldScroll) {
      scrollToCatalog();
    }
  }

  function setSearchQuery(query, shouldScroll = false) {
    if (!isHomePage) {
      if (shouldScroll) {
        const trimmed = query.trim();
        window.location.href = trimmed
          ? `${BASE_PATH}index.html?search=${encodeURIComponent(trimmed)}#catalogSection`
          : `${BASE_PATH}index.html#catalogSection`;
      }
      return;
    }

    state.filters.search = query;
    dom.searchInput.value = query;
    dom.mobileSearchInput.value = query;
    dom.searchClearBtn.hidden = query.length === 0;
    renderCatalog();
    if (shouldScroll) {
      scrollToCatalog();
    }
  }

  function resetAllFilters() {
    state.filters.category = 'All';
    state.filters.search = '';
    state.filters.priceRange = 'all';
    state.filters.sort = 'popular';

    if (dom.categoryFilterSelect) dom.categoryFilterSelect.value = 'All';
    if (dom.priceFilterSelect) dom.priceFilterSelect.value = 'all';
    if (dom.sortSelect) dom.sortSelect.value = 'popular';
    dom.searchInput.value = '';
    dom.mobileSearchInput.value = '';
    dom.searchClearBtn.hidden = true;

    document.querySelectorAll('.category-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === 'All');
    });

    renderCatalog();
  }

  /* ------------------------------------------------------------------------
     8. Cart & Wishlist Logic + Dedicated Pages (cart.html & wishlist.html)
     ------------------------------------------------------------------------ */
  function updateHeaderBadges() {
    const totalCartItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    if (dom.cartCount) dom.cartCount.textContent = totalCartItems;
    if (dom.wishlistCount) dom.wishlistCount.textContent = state.wishlist.length;
  }

  function matchCartEntry(entry, id, size, color) {
    return (
      entry.id === Number(id) &&
      (entry.size || null) === (size || null) &&
      (entry.color || null) === (color || null)
    );
  }

  function addToCart(productId, qty = 1, options = {}) {
    const id = Number(productId);
    const product = getProductById(id);
    if (!product) return;

    const size = options.size || (product.sizes && product.sizes.length ? product.sizes[0] : null);
    const color = options.color || (product.colors && product.colors.length ? product.colors[0].name : null);

    const existing = state.cart.find((item) => matchCartEntry(item, id, size, color));
    if (existing) {
      existing.qty += qty;
    } else {
      const entry = { id, qty };
      if (size) entry.size = size;
      if (color) entry.color = color;
      state.cart.push(entry);
    }

    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateHeaderBadges();
    refreshAllProductViews();
    showToast(`Added "${product.name}" to cart`);
  }

  function updateCartQtyByIndex(index, delta) {
    const item = state.cart[index];
    if (!item) return;

    const nextQty = item.qty + delta;
    if (nextQty < 1) return; // Prevent quantity from going below 1

    item.qty = nextQty;
    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateHeaderBadges();
    refreshAllProductViews();
  }

  function removeFromCartByIndex(index) {
    const item = state.cart[index];
    if (!item) return;
    const product = getProductById(item.id);
    state.cart.splice(index, 1);
    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateHeaderBadges();
    refreshAllProductViews();
    if (product) showToast(`Removed "${product.name}" from cart`);
  }

  function moveCartItemToWishlist(index) {
    const item = state.cart[index];
    if (!item) return;
    const product = getProductById(item.id);

    if (!state.wishlist.includes(item.id)) {
      state.wishlist.push(item.id);
      saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
    }

    state.cart.splice(index, 1);
    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateHeaderBadges();
    refreshAllProductViews();
    if (product) showToast(`Moved "${product.name}" to wishlist`);
  }

  function calculateCartSummary() {
    let totalQty = 0;
    let sellingSubtotal = 0;
    let mrpSavings = 0;

    state.cart.forEach((entry) => {
      const product = getProductById(entry.id);
      if (!product) return;
      totalQty += entry.qty;
      sellingSubtotal += product.price * entry.qty;
      if (product.originalPrice > product.price) {
        mrpSavings += (product.originalPrice - product.price) * entry.qty;
      }
    });

    let couponDiscount = 0;
    if (state.coupon && sellingSubtotal > 0) {
      couponDiscount =
        state.coupon.type === 'percent'
          ? (sellingSubtotal * state.coupon.value) / 100
          : Math.min(state.coupon.value, sellingSubtotal);
    }

    const afterCoupon = Math.max(0, sellingSubtotal - couponDiscount);
    const delivery = afterCoupon === 0 || afterCoupon >= 49 ? 0 : 4.99;
    const finalTotal = afterCoupon + delivery;

    return {
      totalQty,
      sellingSubtotal,
      mrpSavings,
      couponDiscount,
      totalDiscount: mrpSavings + couponDiscount,
      delivery,
      finalTotal
    };
  }

  function renderCartPage() {
    if (!isCartPage || !dom.cartPageList) return;

    const totalQty = state.cart.reduce((s, item) => s + item.qty, 0);
    if (dom.cartPageSubtitle) {
      dom.cartPageSubtitle.textContent = `${totalQty} ${totalQty === 1 ? 'item' : 'items'} in your cart`;
    }

    if (state.cart.length === 0) {
      dom.cartPageContent.hidden = true;
      dom.cartEmptyState.hidden = false;
      return;
    }

    dom.cartPageContent.hidden = false;
    dom.cartEmptyState.hidden = true;

    dom.cartPageList.innerHTML = state.cart
      .map((entry, idx) => {
        const product = getProductById(entry.id);
        if (!product) return '';
        const discount = getDiscountPercent(product.price, product.originalPrice);
        const itemSubtotal = product.price * entry.qty;
        const detailUrl = getProductUrl(product.id);

        return `
          <article class="cart-item-card">
            <a href="${detailUrl}" class="cart-item-thumb">
              <img src="${product.image}" alt="${product.name}" onerror="this.src='${FALLBACK_IMG}'" />
            </a>

            <div class="cart-item-details">
              <div class="cart-item-top">
                <div>
                  <span class="product-category-tag">${product.category}</span>
                  <h3><a href="${detailUrl}" class="cart-item-title">${product.name}</a></h3>
                </div>
                <span class="cart-item-subtotal">${formatCurrency(itemSubtotal)}</span>
              </div>

              ${
                entry.color || entry.size
                  ? `
                <div class="cart-item-variants">
                  ${entry.color ? `<span>Color: <strong>${entry.color}</strong></span>` : ''}
                  ${entry.size ? `<span>Size: <strong>${entry.size}</strong></span>` : ''}
                </div>
              `
                  : ''
              }

              <div class="cart-item-pricing">
                <span class="price-current">${formatCurrency(product.price)}</span>
                ${
                  product.originalPrice > product.price
                    ? `<span class="price-original">${formatCurrency(product.originalPrice)}</span>`
                    : ''
                }
                ${discount > 0 ? `<span class="price-off">${discount}% off</span>` : ''}
              </div>

              <div class="cart-item-controls">
                <div class="qty-control">
                  <button
                    type="button"
                    class="qty-btn"
                    data-cart-dec-idx="${idx}"
                    aria-label="Decrease quantity"
                    ${entry.qty <= 1 ? 'disabled' : ''}
                  >&minus;</button>
                  <span class="qty-value">${entry.qty}</span>
                  <button type="button" class="qty-btn" data-cart-inc-idx="${idx}" aria-label="Increase quantity">+</button>
                </div>

                <div class="cart-item-links">
                  <button type="button" class="text-action-btn" data-cart-save-idx="${idx}">Move to Wishlist</button>
                  <button type="button" class="text-action-btn danger" data-cart-remove-idx="${idx}">Remove</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const summary = calculateCartSummary();
    dom.summaryItemCount.textContent = summary.totalQty;
    dom.summarySubtotal.textContent = formatCurrency(summary.sellingSubtotal);
    dom.summaryDiscount.textContent =
      summary.totalDiscount > 0 ? `-${formatCurrency(summary.totalDiscount)}` : '$0.00';
    dom.summaryDelivery.textContent = summary.delivery === 0 ? 'Free' : formatCurrency(summary.delivery);
    dom.summaryFinalTotal.textContent = formatCurrency(summary.finalTotal);
  }

  function toggleWishlist(productId) {
    const id = Number(productId);
    const product = getProductById(id);
    if (!product) return;

    const index = state.wishlist.indexOf(id);
    if (index === -1) {
      state.wishlist.push(id);
      showToast(`Saved "${product.name}" to wishlist`);
    } else {
      state.wishlist.splice(index, 1);
      showToast(`Removed "${product.name}" from wishlist`);
    }

    saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
    updateHeaderBadges();
    refreshAllProductViews();
  }

  function renderWishlistPage() {
    if (!isWishlistPage || !dom.wishlistPageGrid) return;

    const count = state.wishlist.length;
    if (dom.wishlistPageSubtitle) {
      dom.wishlistPageSubtitle.textContent = `${count} saved ${count === 1 ? 'product' : 'products'}`;
    }

    if (count === 0) {
      dom.wishlistPageGrid.innerHTML = '';
      dom.wishlistEmptyState.hidden = false;
      return;
    }

    dom.wishlistEmptyState.hidden = true;
    dom.wishlistPageGrid.innerHTML = state.wishlist
      .map((id) => {
        const product = getProductById(id);
        if (!product) return '';
        const discount = getDiscountPercent(product.price, product.originalPrice);
        const detailUrl = getProductUrl(product.id);
        const hasSizes = Boolean(product.sizes && product.sizes.length > 0);

        return `
          <article class="product-card" data-wishlist-card="${product.id}">
            <div class="product-media">
              <a href="${detailUrl}" aria-label="View ${product.name}">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
              </a>
              ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}
            </div>

            <div class="product-body">
              <span class="product-category-tag">${product.category}</span>
              <h3 class="product-title"><a href="${detailUrl}">${product.name}</a></h3>

              <div class="product-rating">
                <span class="rating-pill">${product.rating.toFixed(1)} &#9733;</span>
                <span class="review-count">(${product.reviews.toLocaleString()})</span>
              </div>

              <span class="wishlist-stock">In Stock &middot; Ready to Ship</span>

              <div class="product-pricing">
                <span class="price-current">${formatCurrency(product.price)}</span>
                ${
                  product.originalPrice > product.price
                    ? `<span class="price-original">${formatCurrency(product.originalPrice)}</span>`
                    : ''
                }
                ${discount > 0 ? `<span class="price-off">${discount}% off</span>` : ''}
              </div>

              ${
                hasSizes
                  ? `
                <div class="wishlist-size-row">
                  <label for="wishSize-${product.id}" class="wishlist-size-label">Select Size</label>
                  <select id="wishSize-${product.id}" class="wishlist-size-select" data-wish-size="${product.id}">
                    <option value="">Choose size</option>
                    ${product.sizes.map((sz) => `<option value="${sz}">${sz}</option>`).join('')}
                  </select>
                </div>
              `
                  : ''
              }

              <div class="wishlist-card-actions">
                <button type="button" class="add-to-cart-btn" data-wishlist-add-cart="${product.id}">
                  Add to Cart
                </button>
                <button type="button" class="wishlist-remove-btn" data-wishlist-toggle="${product.id}">
                  Remove from Wishlist
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     9. Drawers & Modals Management
     ------------------------------------------------------------------------ */
  function openDrawer(drawer, backdrop) {
    closeAllOverlays();
    backdrop.hidden = false;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAllOverlays() {
    if (dom.mobileDrawer) {
      dom.mobileDrawer.classList.remove('open');
      dom.mobileDrawer.setAttribute('aria-hidden', 'true');
    }
    if (dom.mobileMenuBackdrop) dom.mobileMenuBackdrop.hidden = true;
    [dom.accountModalBackdrop, dom.infoModalBackdrop].forEach((modal) => {
      if (modal) modal.hidden = true;
    });
    if (dom.mobileMenuBtn) dom.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function updateAccountUI() {
    dom.accountLabel.textContent = state.user ? state.user.name.split(' ')[0] : 'Login';
  }

  const AUTH_ILLUSTRATION_SVG = `
    <svg width="168" height="126" viewBox="0 0 220 165" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="52" cy="54" r="32" stroke="#e2d7c5" stroke-width="1.2" stroke-dasharray="3 3" />
      <circle cx="176" cy="48" r="24" stroke="#e2d7c5" stroke-width="1.2" stroke-dasharray="3 3" />
      <path d="M22 146H198" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round" />
      <!-- Smartphone -->
      <rect x="110" y="24" width="58" height="106" rx="10" transform="rotate(8 110 24)" fill="#e0f2fe" stroke="#1e293b" stroke-width="2" />
      <path d="M107 26L164 34L167 48L104 40Z" fill="#fb923c" stroke="#1e293b" stroke-width="1.8" />
      <!-- Orange Shopping Bag -->
      <path d="M84 62H138L144 146H78L84 62Z" fill="#f97316" stroke="#1e293b" stroke-width="2" stroke-linejoin="round" />
      <path d="M97 62C97 48 125 48 125 62" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" fill="none" />
      <!-- Blue Bag -->
      <path d="M60 96H92L95 146H57L60 96Z" fill="#3b82f6" stroke="#1e293b" stroke-width="2" stroke-linejoin="round" />
      <path d="M68 96C68 85 84 85 84 96" stroke="#1e293b" stroke-width="2" stroke-linecap="round" fill="none" />
      <!-- Lavender Bag -->
      <path d="M74 114H102L104 146H72L74 114Z" fill="#c4b5fd" stroke="#1e293b" stroke-width="2" stroke-linejoin="round" />
      <!-- Parcel Box -->
      <rect x="150" y="102" width="32" height="44" rx="2" fill="#fcd34d" stroke="#1e293b" stroke-width="2" />
      <line x1="166" y1="102" x2="166" y2="122" stroke="#1e293b" stroke-width="2" />
      <!-- Magnifying Glass -->
      <circle cx="136" cy="116" r="14" fill="#bae6fd" fill-opacity="0.85" stroke="#1e293b" stroke-width="2" />
      <line x1="146" y1="126" x2="158" y2="139" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" />
      <!-- Sparkles -->
      <path d="M90 22L92 28L98 30L92 32L90 38L88 32L82 30L88 28Z" fill="#fbbf24" />
      <path d="M180 76L181.5 80L185.5 81.5L181.5 83L180 87L178.5 83L174.5 81.5L178.5 80Z" fill="#f97316" />
    </svg>
  `;

  function renderAuthModalContent(mode = 'login') {
    const dialog = dom.accountModalBackdrop.querySelector('.modal-dialog');
    if (dialog) dialog.classList.add('auth-modal-dialog');

    const closeBtnHTML = `
      <button type="button" class="auth-close-btn" id="authCloseBtn" aria-label="Close modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    `;

    if (state.user) {
      const initial = state.user.name ? state.user.name.charAt(0).toUpperCase() : 'U';
      dom.accountModalBody.innerHTML = `
        ${closeBtnHTML}
        <div class="auth-profile-card">
          <div class="auth-profile-avatar">${initial}</div>
          <h3 class="auth-title" style="margin-bottom:6px;">${state.user.name}</h3>
          <p style="color:var(--color-text-muted);font-size:14px;margin-bottom:20px;">${state.user.email}</p>
          <button type="button" class="btn btn-outline btn-block" id="logoutBtn" style="border-radius:999px;height:44px;">Sign Out</button>
        </div>
      `;
      return;
    }

    const isSignup = mode === 'signup';
    dom.accountModalBody.innerHTML = `
      ${closeBtnHTML}
      <div class="auth-illustration">${AUTH_ILLUSTRATION_SVG}</div>
      <h3 class="auth-title">${isSignup ? 'Sign up' : 'Log in'}</h3>

      <form class="auth-form" id="${isSignup ? 'signupForm' : 'loginForm'}">
        ${
          isSignup
            ? `
          <div class="auth-input-wrap">
            <span class="auth-input-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>
            <input type="text" id="authName" class="auth-input" placeholder="Full Name" required />
          </div>
        `
            : ''
        }

        <div class="auth-input-wrap">
          <span class="auth-input-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="M22 7l-10 6L2 7" />
            </svg>
          </span>
          <input type="email" id="authEmail" class="auth-input" placeholder="Your Email" required />
        </div>

        <div class="auth-input-wrap">
          <span class="auth-input-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <input type="password" id="authPassword" class="auth-input" placeholder="Password" required minlength="4" />
        </div>

        ${
          !isSignup
            ? `
          <div class="auth-forgot-row">
            <button type="button" class="auth-forgot-btn" id="authForgotBtn">Forgot password?</button>
          </div>
        `
            : ''
        }

        <button type="submit" class="auth-submit-btn">
          <span>${isSignup ? 'Sign up' : 'Log in'}</span>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </button>

        <div class="auth-feedback" id="authFeedback" aria-live="polite"></div>
      </form>

      <p class="auth-footer-switch">
        ${isSignup ? 'Already have an account?' : "Don't have an account?"}
        <button type="button" class="auth-switch-btn" data-auth-mode="${isSignup ? 'login' : 'signup'}">
          ${isSignup ? 'Log in' : 'Sign up'}
        </button>
      </p>
    `;
  }

  function openAccountModal() {
    closeAllOverlays();
    renderAuthModalContent('login');
    dom.accountModalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openInfoModal(title, html) {
    closeAllOverlays();
    dom.infoModalTitle.textContent = title;
    dom.infoModalBody.innerHTML = html;
    dom.infoModalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  /* ------------------------------------------------------------------------
     10. Hero Banner Slider
     ------------------------------------------------------------------------ */
  function initHeroSlider() {
    if (!dom.heroTrack || !dom.heroSlider) return;
    const slides = Array.from(dom.heroTrack.querySelectorAll('.hero-slide'));
    const total = slides.length;
    if (total === 0) return;

    const TRANSITION_MS = 1050;
    const INTERVAL_MS = 4500;
    let isTransitioning = false;
    let timer = null;

    function resetSlideClasses(slide) {
      slide.classList.remove(
        'is-active',
        'is-exiting',
        'is-animating',
        'enter-from-right',
        'enter-from-left',
        'exit-to-left',
        'exit-to-right'
      );
    }

    // Activate first slide cleanly with initial text entrance
    resetSlideClasses(slides[0]);
    slides[0].classList.add('enter-from-right');
    void slides[0].offsetWidth;
    requestAnimationFrame(() => {
      slides[0].classList.add('is-animating', 'is-active');
      slides[0].classList.remove('enter-from-right');
    });

    function goToNextSlide() {
      if (isTransitioning || total < 2) return;
      isTransitioning = true;

      const prevIndex = state.sliderIndex;
      const nextIndex = (prevIndex + 1) % total;
      const prevSlide = slides[prevIndex];
      const nextSlide = slides[nextIndex];

      // Alternating direction:
      // Slide 1 (0), Slide 3 (2)... -> enter Right to Left
      // Slide 2 (1), Slide 4 (3)... -> enter Left to Right
      const fromRight = nextIndex % 2 === 0;

      resetSlideClasses(nextSlide);
      nextSlide.classList.add(fromRight ? 'enter-from-right' : 'enter-from-left');

      // Force layout before starting synchronized transition
      void nextSlide.offsetWidth;

      requestAnimationFrame(() => {
        prevSlide.classList.remove('is-active');
        prevSlide.classList.add('is-exiting', 'is-animating', fromRight ? 'exit-to-left' : 'exit-to-right');

        nextSlide.classList.add('is-animating', 'is-active');
        nextSlide.classList.remove('enter-from-right', 'enter-from-left');

        state.sliderIndex = nextIndex;

        setTimeout(() => {
          resetSlideClasses(prevSlide);
          nextSlide.classList.remove('is-animating');
          isTransitioning = false;
        }, TRANSITION_MS + 40);
      });
    }

    function startAutoPlay() {
      clearInterval(timer);
      timer = setInterval(goToNextSlide, INTERVAL_MS);
    }

    startAutoPlay();

    dom.heroSlider.addEventListener('mouseenter', () => clearInterval(timer));
    dom.heroSlider.addEventListener('mouseleave', startAutoPlay);
  }

  /* ------------------------------------------------------------------------
     10B. Promo Grid, Related Videos & Video Modal (#videoSection)
     ------------------------------------------------------------------------ */
  // Replace `url` with a YouTube embed URL (with ?autoplay=1) or a local MP4 path (with type: 'mp4')
  const MAIN_VIDEO = {
    id: 'main',
    title: 'See Multi Mart in action',
    subtitle: 'Product showcase & shopping walkthrough',
    duration: '1:50',
    type: 'youtube', // 'youtube' | 'mp4'
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0',
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=640&q=80'
  };

  // Related videos array — edit titles, thumbnails, durations, or URLs here
  const RELATED_VIDEOS = [
    {
      id: 'rel-1',
      title: 'How to place your first order',
      subtitle: 'Shopping guide',
      duration: '2:15',
      type: 'youtube',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0',
      thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=640&q=80'
    },
    {
      id: 'rel-2',
      title: 'Fast delivery explained',
      subtitle: 'Delivery & shipping',
      duration: '1:45',
      type: 'youtube',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0',
      thumbnail: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=640&q=80'
    },
    {
      id: 'rel-3',
      title: 'Easy returns and refunds',
      subtitle: 'Customer care',
      duration: '2:30',
      type: 'youtube',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0',
      thumbnail: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=640&q=80'
    },
    {
      id: 'rel-4',
      title: 'Top picks of the week',
      subtitle: 'Product guide',
      duration: '3:10',
      type: 'youtube',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0',
      thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=640&q=80'
    }
  ];

  function initVideoSection() {
    const promoGrid = document.getElementById('promoBentoGrid');
    const relatedGrid = document.getElementById('relatedVideosGrid');
    const mainPlayBtn = document.getElementById('mainVideoPlayBtn');

    const modalBackdrop = document.getElementById('videoModalBackdrop');
    const modalTitle = document.getElementById('videoModalTitle');
    const modalStage = document.getElementById('videoModalStage');
    const modalMeta = document.getElementById('videoModalMeta');
    const upNextList = document.getElementById('videoUpNextList');
    const closeModalBtn = document.getElementById('closeVideoModal');

    if (relatedGrid) {
      relatedGrid.innerHTML = RELATED_VIDEOS.map(
        (vid) => `
        <button
          type="button"
          class="related-video-card"
          data-video-id="${vid.id}"
          aria-label="Play video: ${vid.title}"
        >
          <span class="related-thumb-wrap">
            <img src="${vid.thumbnail}" alt="${vid.title}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
            <span class="related-play-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="7 4 20 12 7 20 7 4" />
              </svg>
            </span>
            <span class="related-duration-badge">${vid.duration}</span>
          </span>
          <span class="related-video-title">${vid.title}</span>
          <span class="related-video-sub">${vid.subtitle}</span>
        </button>
      `
      ).join('');
    }

    // Scroll-reveal observer for Promo Grid & Related Videos
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      if (promoGrid) revealObserver.observe(promoGrid);
      if (relatedGrid) revealObserver.observe(relatedGrid);
    } else {
      if (promoGrid) promoGrid.classList.add('is-visible');
      if (relatedGrid) relatedGrid.classList.add('is-visible');
    }

    if (!modalBackdrop || !modalStage || !closeModalBtn) return;

    let lastFocusedTrigger = null;

    function getVideoById(id) {
      if (id === MAIN_VIDEO.id) return MAIN_VIDEO;
      return RELATED_VIDEOS.find((v) => v.id === id);
    }

    function loadVideoIntoModal(video) {
      if (!video) return;
      modalTitle.textContent = video.title;
      modalMeta.textContent = `${video.subtitle} • ${video.duration}`;
      modalStage.innerHTML = '';

      if (video.type === 'mp4') {
        const videoEl = document.createElement('video');
        videoEl.className = 'video-embed';
        videoEl.src = video.url;
        videoEl.title = video.title;
        videoEl.controls = true;
        videoEl.autoplay = true;
        videoEl.playsInline = true;
        modalStage.appendChild(videoEl);
      } else {
        const iframe = document.createElement('iframe');
        iframe.className = 'video-embed';
        iframe.src = video.url;
        iframe.title = video.title;
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
        iframe.allowFullscreen = true;
        modalStage.appendChild(iframe);
      }

      if (upNextList) {
        const otherVideos = RELATED_VIDEOS.filter((v) => v.id !== video.id);
        upNextList.innerHTML = otherVideos
          .map(
            (v) => `
            <button type="button" class="up-next-item" data-up-next-id="${v.id}" aria-label="Play video: ${v.title}">
              <span class="up-next-thumb">
                <img src="${v.thumbnail}" alt="${v.title}" onerror="this.src='${FALLBACK_IMG}'" />
              </span>
              <span class="up-next-info">
                <span class="up-next-title">${v.title}</span>
                <span class="up-next-dur">${v.subtitle} &middot; ${v.duration}</span>
              </span>
            </button>
          `
          )
          .join('');
      }
    }

    function openVideoModal(video, triggerEl) {
      lastFocusedTrigger = triggerEl || document.activeElement;
      closeAllOverlays();
      loadVideoIntoModal(video);
      modalBackdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      closeModalBtn.focus();
    }

    function closeVideoModal() {
      if (modalBackdrop.hidden) return;
      modalStage.innerHTML = '';
      modalBackdrop.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
      lastFocusedTrigger = null;
    }

    if (mainPlayBtn) {
      mainPlayBtn.addEventListener('click', () => openVideoModal(MAIN_VIDEO, mainPlayBtn));
    }

    if (relatedGrid) {
      relatedGrid.addEventListener('click', (e) => {
        const card = e.target.closest('[data-video-id]');
        if (!card) return;
        const vid = getVideoById(card.dataset.videoId);
        if (vid) openVideoModal(vid, card);
      });
    }

    if (upNextList) {
      upNextList.addEventListener('click', (e) => {
        const item = e.target.closest('[data-up-next-id]');
        if (!item) return;
        const vid = getVideoById(item.dataset.upNextId);
        if (vid) loadVideoIntoModal(vid);
      });
    }

    closeModalBtn.addEventListener('click', closeVideoModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeVideoModal();
    });

    // Focus trap & Escape handling for Video Modal
    document.addEventListener('keydown', (e) => {
      if (modalBackdrop.hidden) return;
      if (e.key === 'Escape') {
        closeVideoModal();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = Array.from(
          modalBackdrop.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
        ).filter((el) => !el.disabled && el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     10C. Customer Reviews Marquee (#reviewsSection)
     ------------------------------------------------------------------------ */
  const CUSTOMER_REVIEWS_ROW_1 = [
    {
      name: 'Ryan Patel',
      role: 'Marketing Lead',
      initial: 'R',
      color: '#a7d7c5',
      rating: 5,
      text: 'I love how the platform remembers my preferences. Recommendations get better every visit — truly smart shopping.'
    },
    {
      name: 'Sarah Thompson',
      role: 'Project Manager',
      initial: 'S',
      color: '#e6b86a',
      rating: 5,
      text: 'Absolutely love shopping here! The product quality exceeded my expectations and delivery was lightning fast.'
    },
    {
      name: 'Michael Chen',
      role: 'Software Developer',
      initial: 'M',
      color: '#7fb36b',
      rating: 5,
      text: 'I was skeptical at first, but this store saved me hours of searching. The curated selection is a game-changer.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Data Analyst',
      initial: 'E',
      color: '#ea9b5f',
      rating: 4,
      text: 'The ability to find everything in one place is unmatched. It is like having a personal shopper 24/7.'
    },
    {
      name: 'Alex Freeman',
      role: 'Business Owner',
      initial: 'A',
      color: '#8f9df2',
      rating: 5,
      text: 'Best online shopping experience I have had. The deals are real and the checkout process is seamless.'
    }
  ];

  const CUSTOMER_REVIEWS_ROW_2 = [
    {
      name: 'Tom Nguyen',
      role: 'Freelance Designer',
      initial: 'T',
      color: '#e79667',
      rating: 5,
      text: 'The product descriptions are accurate and honest. No surprises when items arrive — exactly what was shown.'
    },
    {
      name: 'Laura Kim',
      role: 'Financial Advisor',
      initial: 'L',
      color: '#b2d8d0',
      rating: 5,
      text: 'Flash sales and exclusive deals are genuinely good. I have saved hundreds since I started shopping here.'
    },
    {
      name: 'David Patel',
      role: 'IT Consultant',
      initial: 'D',
      color: '#9aa4f0',
      rating: 5,
      text: 'I have never seen a shopping platform this user-friendly. It integrated seamlessly into my daily routine from day one.'
    },
    {
      name: 'Olivia Harper',
      role: 'Marketing Specialist',
      initial: 'O',
      color: '#d89ca3',
      rating: 5,
      text: 'This shop has boosted my gifting game tenfold. The variety and quality are spot-on and so helpful!'
    },
    {
      name: 'James Carter',
      role: 'Operations Manager',
      initial: 'J',
      color: '#e4c36d',
      rating: 5,
      text: 'The customer support and packaging are phenomenal. It understands what shoppers want and delivers every single time.'
    }
  ];

  function createReviewCardHTML(review) {
    const stars = '&#9733;'.repeat(review.rating) + '&#9734;'.repeat(Math.max(0, 5 - review.rating));
    return `
      <article class="review-card">
        <div class="review-stars" aria-label="${review.rating} out of 5 stars">${stars}</div>
        <p class="review-text">&ldquo;${review.text}&rdquo;</p>
        <div class="review-author">
          <span class="review-avatar" style="background-color:${review.color};" aria-hidden="true">${review.initial}</span>
          <div>
            <h3 class="review-name">${review.name}</h3>
            <span class="review-role">${review.role}</span>
          </div>
        </div>
      </article>
    `;
  }

  function initReviewsMarquee() {
    const row1 = document.getElementById('reviewsRow1');
    const row2 = document.getElementById('reviewsRow2');
    if (row1) {
      const cards1 = CUSTOMER_REVIEWS_ROW_1.map(createReviewCardHTML).join('');
      row1.innerHTML = cards1 + cards1;
    }
    if (row2) {
      const cards2 = CUSTOMER_REVIEWS_ROW_2.map(createReviewCardHTML).join('');
      row2.innerHTML = cards2 + cards2;
    }
  }

  /* ------------------------------------------------------------------------
     10D. Auto-Playing Video Promo Grid (#autoplayPromoSection)
     ------------------------------------------------------------------------ */
  // Edit each tile's `videoUrl` (MP4 or WebM) and `mobileVideoUrl` (smaller file for mobile) below.
  const AUTOPLAY_PROMO_VIDEOS = [
    {
      id: 'jackets',
      tileClass: 'ap-tile--1',
      category: 'Fashion',
      categoryUrl: 'category/fashion.html',
      label: 'Best offer',
      title: 'JACKETS',
      ctaText: 'Shop Now',
      ctaStyle: 'pill',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-in-a-jacket-walking-down-a-city-street-34487-large.mp4',
      mobileVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-in-a-jacket-walking-down-a-city-street-34487-small.mp4',
      poster: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'smart-gadgets',
      tileClass: 'ap-tile--2 ap-tile--dark',
      category: 'Electronics',
      categoryUrl: 'category/electronics.html',
      label: 'New arrivals',
      title: 'SMART GADGETS',
      ctaText: 'Shop Now',
      ctaStyle: 'gold',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-person-checking-a-smartwatch-on-their-wrist-42923-large.mp4',
      mobileVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-person-checking-a-smartwatch-on-their-wrist-42923-small.mp4',
      poster: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'fresh-groceries',
      tileClass: 'ap-tile--3',
      category: 'Grocery',
      categoryUrl: 'category/grocery.html',
      label: 'Buy 1 & Get 1 Free',
      title: 'FRESH GROCERIES',
      ctaText: 'Shop Now',
      ctaStyle: 'link',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-fresh-vegetables-and-fruits-on-a-wooden-table-42874-large.mp4',
      mobileVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-fresh-vegetables-and-fruits-on-a-wooden-table-42874-small.mp4',
      poster: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'jeans',
      tileClass: 'ap-tile--4',
      category: 'Fashion',
      categoryUrl: 'category/fashion.html',
      label: 'New arrivals',
      title: 'JEANS',
      ctaText: 'Shop Now',
      ctaStyle: 'pill',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-walking-in-casual-denim-jeans-42915-large.mp4',
      mobileVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-walking-in-casual-denim-jeans-42915-small.mp4',
      poster: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80'
    }
  ];

  function getMuteIconSVG(isMuted) {
    if (isMuted) {
      return `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      `;
    }
    return `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    `;
  }

  function initAutoplayPromoSection() {
    const grid = document.getElementById('autoplayPromoGrid');
    const section = document.getElementById('autoplayPromoSection');
    if (!grid || !section) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = Boolean(connection && connection.saveData);
    const isSmallOrSlow =
      window.innerWidth <= 768 ||
      (connection && (connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g'));

    const skipVideoPlayback = prefersReducedMotion || saveData;

    grid.innerHTML = AUTOPLAY_PROMO_VIDEOS.map((item) => {
      const chosenSrc = isSmallOrSlow && item.mobileVideoUrl ? item.mobileVideoUrl : item.videoUrl;
      const ctaHTML =
        item.ctaStyle === 'gold'
          ? `<span class="ap-cta-gold">${item.ctaText}</span>`
          : item.ctaStyle === 'link'
            ? `<span class="ap-cta-link">${item.ctaText} &#9656;</span>`
            : `<span class="ap-cta-pill">${item.ctaText}</span>`;

      const darkDecorHTML =
        item.id === 'smart-gadgets'
          ? `
            <span class="ap-dark-accent-line" aria-hidden="true"></span>
            <svg class="ap-sparkle ap-sparkle--tl" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" />
            </svg>
            <svg class="ap-sparkle ap-sparkle--br" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" />
            </svg>
          `
          : '';

      const titleLower = item.title.charAt(0) + item.title.slice(1).toLowerCase();

      return `
        <article class="ap-tile ${item.tileClass}" data-ap-id="${item.id}">
          <a href="${item.categoryUrl}" class="ap-tile-link" aria-label="${item.title} — ${item.label}. Shop ${item.category}">
            <img src="${item.poster}" alt="${item.title}" class="ap-poster" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
            ${
              skipVideoPlayback
                ? ''
                : `
              <video
                class="ap-video"
                src="${chosenSrc}"
                poster="${item.poster}"
                autoplay
                muted
                loop
                playsinline
                preload="metadata"
                aria-hidden="true"
              ></video>
            `
            }
            <span class="ap-overlay" aria-hidden="true"></span>
            ${darkDecorHTML}
            <div class="ap-content">
              <span class="ap-label">${item.label}</span>
              <h3 class="ap-title">${item.title}</h3>
              ${ctaHTML}
            </div>
          </a>
          ${
            skipVideoPlayback
              ? ''
              : `
            <button
              type="button"
              class="ap-mute-btn"
              data-ap-mute="${item.id}"
              data-ap-title="${titleLower}"
              aria-label="Unmute ${titleLower} video"
            >
              ${getMuteIconSVG(true)}
            </button>
          `
          }
        </article>
      `;
    }).join('');

    const videos = Array.from(grid.querySelectorAll('.ap-video'));

    // Hide video element cleanly if source fails to load so poster remains visible
    videos.forEach((video) => {
      video.addEventListener('error', () => {
        video.style.display = 'none';
      });
    });

    // Single-tile mute/unmute controller
    grid.addEventListener('click', (e) => {
      const muteBtn = e.target.closest('[data-ap-mute]');
      if (!muteBtn) return;
      e.preventDefault();
      e.stopPropagation();

      const targetTile = muteBtn.closest('.ap-tile');
      const targetVideo = targetTile ? targetTile.querySelector('.ap-video') : null;
      if (!targetVideo) return;

      const willUnmute = targetVideo.muted;

      // Mute all other videos first so only one tile has sound at a time
      grid.querySelectorAll('.ap-tile').forEach((tile) => {
        const vid = tile.querySelector('.ap-video');
        const btn = tile.querySelector('[data-ap-mute]');
        if (vid && btn) {
          vid.muted = true;
          btn.innerHTML = getMuteIconSVG(true);
          btn.setAttribute('aria-label', `Unmute ${btn.dataset.apTitle} video`);
        }
      });

      if (willUnmute) {
        targetVideo.muted = false;
        targetVideo.play().catch(() => {});
        muteBtn.innerHTML = getMuteIconSVG(false);
        muteBtn.setAttribute('aria-label', `Mute ${muteBtn.dataset.apTitle} video`);
      }
    });

    // IntersectionObserver: stagger reveal once + play/pause videos on visibility
    if ('IntersectionObserver' in window) {
      const visibilityObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              grid.classList.add('is-visible');
              videos.forEach((vid) => {
                if (vid.style.display !== 'none') {
                  vid.play().catch(() => {});
                }
              });
            } else {
              videos.forEach((vid) => vid.pause());
            }
          });
        },
        { threshold: 0.15 }
      );
      visibilityObserver.observe(section);
    } else {
      grid.classList.add('is-visible');
    }
  }

  /* ------------------------------------------------------------------------
     10E. Main Navigation Menu, Mega Menu & Scroll Spy
     ------------------------------------------------------------------------ */
  function initMainNavigation() {
    const shopMenuItem = document.getElementById('shopMenuItem');
    const shopMenuBtn = document.getElementById('shopMenuBtn');
    const megaMenu = document.getElementById('shopMegaMenu');
    const mainNavBar = document.getElementById('mainNavBar');
    const mobileAccBtn = document.getElementById('mobileShopAccordionBtn');
    const mobileAccPanel = document.getElementById('mobileShopAccordionPanel');

    let hoverCloseTimer = null;

    function openMegaMenu() {
      if (!megaMenu || !shopMenuBtn) return;
      clearTimeout(hoverCloseTimer);
      megaMenu.hidden = false;
      requestAnimationFrame(() => {
        megaMenu.classList.add('is-open');
      });
      shopMenuBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMegaMenu(returnFocus = false) {
      if (!megaMenu || !shopMenuBtn || megaMenu.hidden) return;
      megaMenu.classList.remove('is-open');
      megaMenu.hidden = true;
      shopMenuBtn.setAttribute('aria-expanded', 'false');
      if (returnFocus) shopMenuBtn.focus();
    }

    if (shopMenuBtn && megaMenu && mainNavBar) {
      const isDesktopHover = () => window.matchMedia('(hover: hover) and (min-width: 769px)').matches;

      if (shopMenuItem) {
        shopMenuItem.addEventListener('mouseenter', () => {
          if (isDesktopHover()) openMegaMenu();
        });
        shopMenuItem.addEventListener('mouseleave', () => {
          if (isDesktopHover()) {
            hoverCloseTimer = setTimeout(() => closeMegaMenu(false), 140);
          }
        });
      }

      megaMenu.addEventListener('mouseenter', () => {
        if (isDesktopHover()) clearTimeout(hoverCloseTimer);
      });
      megaMenu.addEventListener('mouseleave', () => {
        if (isDesktopHover()) {
          hoverCloseTimer = setTimeout(() => closeMegaMenu(false), 140);
        }
      });

      shopMenuBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (megaMenu.hidden) openMegaMenu();
        else closeMegaMenu(false);
      });

      document.addEventListener('click', (e) => {
        if (!megaMenu.hidden && !mainNavBar.contains(e.target)) {
          closeMegaMenu(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !megaMenu.hidden) {
          closeMegaMenu(true);
        }
      });

      // Arrow-key navigation inside the mega menu
      megaMenu.addEventListener('keydown', (e) => {
        const links = Array.from(megaMenu.querySelectorAll('a'));
        const idx = links.indexOf(document.activeElement);
        if (idx === -1) return;

        if (e.key === 'ArrowDown') {
          e.preventDefault();
          links[(idx + 1) % links.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          links[(idx - 1 + links.length) % links.length].focus();
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          const cols = Array.from(megaMenu.querySelectorAll('.mega-menu-col'));
          const currentCol = document.activeElement.closest('.mega-menu-col');
          const colIdx = cols.indexOf(currentCol);
          if (colIdx !== -1) {
            e.preventDefault();
            const nextColIdx = e.key === 'ArrowRight'
              ? (colIdx + 1) % cols.length
              : (colIdx - 1 + cols.length) % cols.length;
            const firstLink = cols[nextColIdx].querySelector('a');
            if (firstLink) firstLink.focus();
          }
        }
      });
    }

    // Mobile Drawer "Shop" Accordion
    if (mobileAccBtn && mobileAccPanel) {
      mobileAccBtn.addEventListener('click', () => {
        const expanded = mobileAccBtn.getAttribute('aria-expanded') === 'true';
        mobileAccBtn.setAttribute('aria-expanded', String(!expanded));
        mobileAccPanel.hidden = expanded;
      });
    }

    // Highlight active nav link when scrolling through sections
    if (isHomePage && 'IntersectionObserver' in window) {
      const navLinks = Array.from(document.querySelectorAll('.main-nav-link[data-nav-target]'));
      const sectionIds = navLinks.map((l) => l.dataset.navTarget);
      const observedSections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      function setActiveNav(targetId) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.navTarget === targetId);
        });
      }

      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );

      observedSections.forEach((sec) => spyObserver.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     10F. Dedicated Contact Page (contact.html)
     ------------------------------------------------------------------------ */
  function initContactPage() {
    if (!isContactPage) return;

    const form = document.getElementById('contactForm');
    const successBox = document.getElementById('contactSuccessBox');
    const anotherBtn = document.getElementById('contactAnotherBtn');
    const submitBtn = document.getElementById('contactSubmitBtn');

    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const phoneInput = document.getElementById('contactPhone');
    const subjectSelect = document.getElementById('contactSubject');
    const orderWrap = document.getElementById('contactOrderWrap');
    const messageInput = document.getElementById('contactMessage');
    const honeypotInput = document.getElementById('contactWebsite');

    const nameError = document.getElementById('contactNameError');
    const emailError = document.getElementById('contactEmailError');
    const phoneError = document.getElementById('contactPhoneError');
    const messageError = document.getElementById('contactMessageError');

    if (!form) return;

    let isSubmitting = false;

    function toggleOrderField() {
      if (!subjectSelect || !orderWrap) return;
      const val = subjectSelect.value;
      orderWrap.hidden = val !== 'Order issue' && val !== 'Delivery';
    }

    function setFieldError(input, errorEl, msg) {
      if (!input || !errorEl) return;
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = msg;
      } else {
        input.removeAttribute('aria-invalid');
        errorEl.textContent = '';
      }
    }

    toggleOrderField();
    if (subjectSelect) {
      subjectSelect.addEventListener('change', toggleOrderField);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      // Honeypot check: silently ignore bot submissions
      if (honeypotInput && honeypotInput.value.trim() !== '') {
        return;
      }

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const phoneRaw = phoneInput.value.trim();
      const phoneDigits = phoneRaw.replace(/[\s+\-()]/g, '');
      const msgVal = messageInput.value.trim();

      let hasError = false;

      if (!nameVal) {
        setFieldError(nameInput, nameError, 'Please enter your name.');
        hasError = true;
      } else {
        setFieldError(nameInput, nameError, '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(emailInput, emailError, 'Please enter a valid email address.');
        hasError = true;
      } else {
        setFieldError(emailInput, emailError, '');
      }

      if (phoneRaw && !/^\d{7,15}$/.test(phoneDigits)) {
        setFieldError(phoneInput, phoneError, 'Enter 7 to 15 digits only.');
        hasError = true;
      } else {
        setFieldError(phoneInput, phoneError, '');
      }

      if (msgVal.length < 10) {
        setFieldError(messageInput, messageError, 'Message must be at least 10 characters.');
        hasError = true;
      } else {
        setFieldError(messageInput, messageError, '');
      }

      if (hasError) return;

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      // Connect a real backend endpoint or email service (e.g., fetch('/api/contact', ...)) here
      setTimeout(() => {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        form.hidden = true;
        if (successBox) successBox.hidden = false;
      }, 950);
    });

    if (anotherBtn) {
      anotherBtn.addEventListener('click', () => {
        form.reset();
        toggleOrderField();
        [
          [nameInput, nameError],
          [emailInput, emailError],
          [phoneInput, phoneError],
          [messageInput, messageError]
        ].forEach(([inp, err]) => setFieldError(inp, err, ''));
        if (successBox) successBox.hidden = true;
        form.hidden = false;
        nameInput.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     11. Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    if (dom.mobileDrawer) {
      dom.mobileDrawer.addEventListener('click', (e) => {
        if (e.target.closest('.mobile-nav-link') || e.target.closest('.mobile-cat-btn')) {
          closeAllOverlays();
        }
      });
    }

    // Category Page controls
    if (isCategoryPage) {
      if (dom.categorySubcategories) {
        dom.categorySubcategories.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-subcategory]');
          if (!btn) return;
          state.categoryFilters.subcategory = btn.dataset.subcategory;
          dom.categorySubcategories.querySelectorAll('.subcat-pill').forEach((b) => {
            b.classList.toggle('active', b === btn);
          });
          renderCategoryPage();
        });
      }

      if (dom.categoryPriceFilter) {
        dom.categoryPriceFilter.addEventListener('change', (e) => {
          state.categoryFilters.priceRange = e.target.value;
          renderCategoryPage();
        });
      }

      if (dom.categoryRatingFilter) {
        dom.categoryRatingFilter.addEventListener('change', (e) => {
          state.categoryFilters.minRating = e.target.value;
          renderCategoryPage();
        });
      }

      if (dom.categorySortSelect) {
        dom.categorySortSelect.addEventListener('change', (e) => {
          state.categoryFilters.sort = e.target.value;
          renderCategoryPage();
        });
      }

      if (dom.categoryResetBtn) {
        dom.categoryResetBtn.addEventListener('click', resetCategoryPageFilters);
      }

      if (dom.categoryEmptyResetBtn) {
        dom.categoryEmptyResetBtn.addEventListener('click', resetCategoryPageFilters);
      }
    }

    // Search forms
    if (dom.searchForm) {
      dom.searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        setSearchQuery(dom.searchInput.value, true);
      });
      dom.searchInput.addEventListener('input', () => {
        if (isHomePage) setSearchQuery(dom.searchInput.value, false);
        else dom.searchClearBtn.hidden = dom.searchInput.value.length === 0;
      });
    }

    if (dom.searchClearBtn) {
      dom.searchClearBtn.addEventListener('click', () => {
        if (!isHomePage) {
          dom.searchInput.value = '';
          dom.searchClearBtn.hidden = true;
        } else {
          setSearchQuery('', false);
        }
        dom.searchInput.focus();
      });
    }

    if (dom.mobileSearchForm) {
      dom.mobileSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        setSearchQuery(dom.mobileSearchInput.value, true);
      });
      dom.mobileSearchInput.addEventListener('input', () => {
        if (isHomePage) setSearchQuery(dom.mobileSearchInput.value, false);
      });
    }

    // Homepage-only controls
    if (isHomePage) {
      document.querySelectorAll('[data-filter-category]').forEach((btn) => {
        btn.addEventListener('click', () => {
          setCategoryFilter(btn.dataset.filterCategory, true);
        });
      });

      document.querySelectorAll('[data-view-collection]').forEach((btn) => {
        btn.addEventListener('click', () => {
          resetAllFilters();
          scrollToCatalog();
        });
      });

      dom.categoryFilterSelect.addEventListener('change', (e) => {
        setCategoryFilter(e.target.value, false);
      });

      dom.priceFilterSelect.addEventListener('change', (e) => {
        state.filters.priceRange = e.target.value;
        renderCatalog();
      });

      dom.sortSelect.addEventListener('change', (e) => {
        state.filters.sort = e.target.value;
        renderCatalog();
      });

      dom.resetFiltersBtn.addEventListener('click', resetAllFilters);
      dom.emptyResetBtn.addEventListener('click', resetAllFilters);

      dom.activeFilters.addEventListener('click', (e) => {
        const clearBtn = e.target.closest('[data-clear-filter]');
        if (!clearBtn) return;
        const key = clearBtn.dataset.clearFilter;
        if (key === 'category') setCategoryFilter('All', false);
        if (key === 'search') setSearchQuery('', false);
        if (key === 'priceRange') {
          state.filters.priceRange = 'all';
          dom.priceFilterSelect.value = 'all';
          renderCatalog();
        }
      });
    }

    // Cart Page controls
    if (isCartPage && dom.cartPageList) {
      dom.cartPageList.addEventListener('click', (e) => {
        const inc = e.target.closest('[data-cart-inc-idx]');
        if (inc) return updateCartQtyByIndex(Number(inc.dataset.cartIncIdx), 1);

        const dec = e.target.closest('[data-cart-dec-idx]');
        if (dec) return updateCartQtyByIndex(Number(dec.dataset.cartDecIdx), -1);

        const rem = e.target.closest('[data-cart-remove-idx]');
        if (rem) return removeFromCartByIndex(Number(rem.dataset.cartRemoveIdx));

        const save = e.target.closest('[data-cart-save-idx]');
        if (save) return moveCartItemToWishlist(Number(save.dataset.cartSaveIdx));
      });

      if (dom.couponForm) {
        dom.couponForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const code = dom.couponInput.value.trim().toUpperCase();
          if (code === 'SAVE10') {
            state.coupon = { code, type: 'percent', value: 10 };
            dom.couponFeedback.textContent = 'Coupon SAVE10 applied (10% off)!';
            dom.couponFeedback.className = 'coupon-feedback success';
          } else if (code === 'WELCOME5') {
            state.coupon = { code, type: 'flat', value: 5 };
            dom.couponFeedback.textContent = 'Coupon WELCOME5 applied ($5.00 off)!';
            dom.couponFeedback.className = 'coupon-feedback success';
          } else {
            state.coupon = null;
            dom.couponFeedback.textContent = 'Invalid code. Try SAVE10 or WELCOME5.';
            dom.couponFeedback.className = 'coupon-feedback error';
          }
          renderCartPage();
        });
      }

      if (dom.cartCheckoutBtn) {
        dom.cartCheckoutBtn.addEventListener('click', () => {
          const summary = calculateCartSummary();
          state.cart = [];
          state.coupon = null;
          saveStorage(STORAGE_KEYS.cart, state.cart);
          updateHeaderBadges();
          renderCartPage();
          openInfoModal(
            'Order Confirmed!',
            `<p>Thank you for shopping with MultiMart! Your order of <strong>${summary.totalQty} item(s)</strong> (<strong>${formatCurrency(summary.finalTotal)}</strong>) has been placed and will be dispatched shortly.</p>`
          );
        });
      }
    }

    // Wishlist Page controls
    if (isWishlistPage && dom.wishlistPageGrid) {
      dom.wishlistPageGrid.addEventListener('click', (e) => {
        const addBtn = e.target.closest('[data-wishlist-add-cart]');
        if (!addBtn) return;
        const id = Number(addBtn.dataset.wishlistAddCart);
        const product = getProductById(id);
        if (!product) return;

        if (product.sizes && product.sizes.length > 0) {
          const selectEl = dom.wishlistPageGrid.querySelector(`[data-wish-size="${id}"]`);
          const chosenSize = selectEl ? selectEl.value : '';
          if (!chosenSize) {
            showToast('Please select a size before adding to cart');
            if (selectEl) selectEl.focus();
            return;
          }
          addToCart(id, 1, { size: chosenSize });
        } else {
          addToCart(id, 1);
        }
      });
    }

    // Global product card delegation (Add to Cart, Wishlist, Footer Info Modals)
    document.addEventListener('click', (e) => {
      const addCartBtn = e.target.closest('[data-add-cart]');
      if (addCartBtn) {
        addToCart(addCartBtn.dataset.addCart);
        return;
      }

      const wishlistBtn = e.target.closest('[data-wishlist-toggle]');
      if (wishlistBtn) {
        toggleWishlist(wishlistBtn.dataset.wishlistToggle);
        return;
      }

      const infoTrigger = e.target.closest('[data-info-modal]');
      if (infoTrigger) {
        e.preventDefault();
        const item = INFO_MODAL_CONTENT[infoTrigger.dataset.infoModal];
        if (item) openInfoModal(item.title, item.html);
      }
    });

    // Mobile menu drawer
    dom.mobileMenuBtn.addEventListener('click', () => {
      dom.mobileMenuBtn.setAttribute('aria-expanded', 'true');
      openDrawer(dom.mobileDrawer, dom.mobileMenuBackdrop);
    });
    dom.closeMobileMenuBtn.addEventListener('click', closeAllOverlays);
    dom.mobileMenuBackdrop.addEventListener('click', closeAllOverlays);

    // Account modal
    dom.accountBtn.addEventListener('click', openAccountModal);
    dom.closeAccountModal.addEventListener('click', closeAllOverlays);
    dom.accountModalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.accountModalBackdrop) closeAllOverlays();
    });

    dom.accountModalBody.addEventListener('submit', (e) => {
      if (e.target.id !== 'loginForm' && e.target.id !== 'signupForm') return;
      e.preventDefault();
      const email = document.getElementById('authEmail').value.trim();
      const password = document.getElementById('authPassword').value.trim();
      const nameInput = document.getElementById('authName');
      const feedback = document.getElementById('authFeedback');

      if (!email || !password) return;

      const derivedName = nameInput
        ? nameInput.value.trim()
        : email
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (ch) => ch.toUpperCase());

      if (e.target.id === 'signupForm' && !derivedName) {
        if (feedback) {
          feedback.textContent = 'Please enter your full name.';
          feedback.className = 'auth-feedback error';
        }
        return;
      }

      state.user = { name: derivedName, email };
      saveStorage(STORAGE_KEYS.user, state.user);
      updateAccountUI();
      closeAllOverlays();
      showToast(e.target.id === 'signupForm' ? `Account created! Welcome, ${derivedName}!` : `Welcome back, ${derivedName}!`);
    });

    dom.accountModalBody.addEventListener('click', (e) => {
      if (e.target.closest('#authCloseBtn')) {
        closeAllOverlays();
        return;
      }
      const switchBtn = e.target.closest('[data-auth-mode]');
      if (switchBtn) {
        renderAuthModalContent(switchBtn.dataset.authMode);
        return;
      }
      if (e.target.id === 'authForgotBtn') {
        const emailVal = document.getElementById('authEmail').value.trim();
        const feedback = document.getElementById('authFeedback');
        if (feedback) {
          feedback.className = 'auth-feedback';
          feedback.textContent = emailVal
            ? `Password reset link sent to ${emailVal}.`
            : 'Enter your email above, then click Forgot password?.';
        }
        return;
      }
      if (e.target.id === 'logoutBtn') {
        state.user = null;
        saveStorage(STORAGE_KEYS.user, null);
        updateAccountUI();
        closeAllOverlays();
        showToast('Signed out successfully');
      }
    });

    // Info modal
    dom.closeInfoModal.addEventListener('click', closeAllOverlays);
    dom.infoModalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.infoModalBackdrop) closeAllOverlays();
    });

    // Newsletter form
    dom.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = dom.newsletterEmail.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        dom.newsletterFeedback.textContent = 'Please enter a valid email address.';
        dom.newsletterFeedback.className = 'newsletter-feedback error';
        return;
      }
      dom.newsletterFeedback.textContent = 'Subscribed! Check your inbox for your welcome offer.';
      dom.newsletterFeedback.className = 'newsletter-feedback success';
      dom.newsletterEmail.value = '';
      showToast('Subscribed to MultiMart newsletter');
    });

    // Escape key closes active drawer or modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. Initialize App
     ------------------------------------------------------------------------ */
  function applyInitialUrlFilters() {
    if (!isHomePage) return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    const search = params.get('search');

    if (cat && CATEGORIES.some((c) => c.name === cat)) {
      state.filters.category = cat;
    }
    if (search) {
      state.filters.search = search;
      if (dom.searchInput) dom.searchInput.value = search;
      if (dom.mobileSearchInput) dom.mobileSearchInput.value = search;
      if (dom.searchClearBtn) dom.searchClearBtn.hidden = false;
    }
  }

  function init() {
    if (isProductPage) {
      initProductDetailsPage();
      renderCategories();
    } else if (isCartPage) {
      renderCategories();
      renderCartPage();
    } else if (isWishlistPage) {
      renderCategories();
      renderWishlistPage();
    } else if (isCategoryPage) {
      renderCategories();
      initCategoryPage();
    } else if (isContactPage) {
      initContactPage();
    } else {
      applyInitialUrlFilters();
      renderCategories();
      initHeroSlider();
      refreshAllProductViews();
      initBentoRevealObserver();
      initVideoSection();
      initReviewsMarquee();
      initAutoplayPromoSection();
    }
    updateHeaderBadges();
    updateAccountUI();
    bindEvents();
    initMainNavigation();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
