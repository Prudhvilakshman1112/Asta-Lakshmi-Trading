// ============================================
// PRODUCT DATA - Asta Lakshmi Trading Company
// Premium Product Catalog — No Prices Displayed
// ============================================

// SVG product image generator for products without photos
function productSVG(name, color1, color2, icon, accent) {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${color1}"/>
        <stop offset="100%" style="stop-color:${color2}"/>
      </linearGradient>
      <radialGradient id="glow" cx="70%" cy="30%" r="60%">
        <stop offset="0%" style="stop-color:${accent};stop-opacity:0.2"/>
        <stop offset="100%" style="stop-color:${accent};stop-opacity:0"/>
      </radialGradient>
      <linearGradient id="shine" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:rgba(255,255,255,0.06)"/>
        <stop offset="50%" style="stop-color:rgba(255,255,255,0)"/>
        <stop offset="100%" style="stop-color:rgba(255,255,255,0.03)"/>
      </linearGradient>
    </defs>
    <rect fill="url(#bg)" width="600" height="340" rx="0"/>
    <rect fill="url(#glow)" width="600" height="340"/>
    <rect fill="url(#shine)" width="600" height="340"/>
    <line x1="0" y1="339" x2="600" y2="339" stroke="${accent}" stroke-opacity="0.15" stroke-width="1"/>
    <text x="300" y="140" fill="${accent}" font-size="64" font-family="serif" text-anchor="middle" opacity="0.9">${icon}</text>
    <text x="300" y="200" fill="#E8D5A3" font-size="20" font-family="Georgia,serif" font-weight="700" text-anchor="middle" letter-spacing="1">${name}</text>
    <text x="300" y="228" fill="#A8A29E" font-size="11" font-family="sans-serif" font-weight="400" text-anchor="middle" letter-spacing="3" text-transform="uppercase">ASTA LAKSHMI TRADING</text>
    <rect x="240" y="240" width="120" height="1" fill="${accent}" opacity="0.3"/>
  </svg>`)}`;
}

const PRODUCTS = [
  // =============================================
  // --- ANTHRACITE COAL (sorted by size order) ---
  // =============================================
  {
    id: 'anthracite-0-13',
    name: 'Black Anthracite Coal 0-13mm',
    category: 'anthracite',
    categoryLabel: 'Anthracite Coal',
    moq: '30 Tonne',
    size: '0-13mm',
    hsn: '2713',
    image: 'images/products/black-anthracite.jpg',
    badge: null,
    description: 'Hard, compact variety of coal with a submetallic lustre. Highest carbon content, fewest impurities, and the highest energy density of all types of coal. Ideal for industrial heating and water filtration.'
  },
  {
    id: 'anthracite-1-5',
    name: 'High Grade Anthracite Coal 1-5mm',
    category: 'anthracite',
    categoryLabel: 'Anthracite Coal',
    moq: '5 Tonne',
    size: '1-5mm',
    hsn: '2713',
    image: 'images/products/high-grade-anthracite.jpg',
    badge: 'High Grade',
    description: 'The highest rank of coal. It is a hard, brittle, and black lustrous coal, often referred to as hard coal, containing a high percentage of fixed carbon and a low percentage of volatile matter.'
  },
  {
    id: 'anthracite-2-5',
    name: 'Dried Anthracite Coal 2-5mm',
    category: 'anthracite',
    categoryLabel: 'Anthracite Coal',
    moq: '5 Tonne',
    size: '2-5mm',
    hsn: '2713',
    image: 'images/products/dried-anthracite.jpg',
    badge: 'Premium',
    description: 'Anthracite, also known as hard coal and black coal, is a hard, compact variety of coal with a submetallic lustre. It has the highest carbon content, the fewest impurities, and the highest energy density of all types of coal.'
  },
  {
    id: 'anthracite-5-10',
    name: '82FC Black Anthracite Coal 5-10mm',
    category: 'anthracite',
    categoryLabel: 'Anthracite Coal',
    moq: '5 Tonne',
    size: '5-10mm',
    hsn: '2713',
    image: 'images/products/82fc-anthracite.jpg',
    badge: null,
    description: 'Anthracite is a hard, very low content of volatile compact variety of coal with a high luster. Carbon content between 92.1% and 98%, fewest impurities, and highest calorific content. Perfect for boilers and furnaces.'
  },
  {
    id: 'anthracite-5-20',
    name: '80FC Black Anthracite Coal 5-20mm',
    category: 'anthracite',
    categoryLabel: 'Anthracite Coal',
    moq: '30 Tonne',
    size: '5-20mm',
    hsn: '2713',
    image: 'images/products/80fc-anthracite.jpg',
    badge: 'Best Value',
    description: 'A hard, very low content of volatile compact variety of coal with a high luster. Carbon content between 80% and 92%, ideal for industrial applications requiring medium-large size grades.'
  },
  {
    id: 'anthracite-10-30',
    name: 'Anthracite Coal 10-30mm',
    category: 'anthracite',
    categoryLabel: 'Anthracite Coal',
    moq: '5 Tonne',
    size: '10-30mm',
    hsn: '2713',
    image: productSVG('Anthracite 10-30mm', '#0d0d0d', '#1a1a1a', '◆', '#C9A54E'),
    badge: null,
    description: 'Medium-sized anthracite coal chunks with excellent calorific value. Ideal for industrial furnaces and boilers. Premium quality with consistent sizing for demanding industrial processes.'
  },

  // =============================================
  // --- ANTHRACITE FILTER MEDIA ---
  // =============================================
  {
    id: 'anthracite-filter-media',
    name: 'Anthracite Filter Media',
    category: 'filter-media',
    categoryLabel: 'Filter Media',
    moq: '10 Tonne',
    size: '1.2-2.4mm',
    hsn: '2713',
    image: 'images/products/anthracite-filter-media.png',
    badge: 'Specialized',
    description: '1.2 to 2.4mm precision-graded anthracite filter media — the most widely specified size for municipal and industrial dual-media filter beds. Custom sizes available on request. Delivery within 7 days.'
  },
  {
    id: 'anthracite-filter-0.5-1',
    name: 'Anthracite Filter Media 0.5-1mm',
    category: 'filter-media',
    categoryLabel: 'Filter Media',
    moq: '10 Tonne',
    size: '0.5-1mm',
    hsn: '2713',
    image: 'images/products/anthracite-filter-media.png',
    badge: 'Ultra Fine',
    description: 'Ultra-fine grade anthracite filter media for advanced water purification and high-precision filtration. Delivers exceptional turbidity removal and fine particle retention in polishing and tertiary treatment systems.'
  },
  {
    id: 'anthracite-filter-1-2',
    name: 'Anthracite Filter Media 1-2mm',
    category: 'filter-media',
    categoryLabel: 'Filter Media',
    moq: '10 Tonne',
    size: '1-2mm',
    hsn: '2713',
    image: 'images/products/anthracite-filter-media.png',
    badge: 'Fine Grade',
    description: 'Fine grade anthracite filter media ideal for polishing filters, tertiary treatment, and high-clarity water applications. Precision-screened for uniform particle distribution and consistent filtration performance.'
  },
  {
    id: 'anthracite-filter-1.2-2.4',
    name: 'Anthracite Filter Media 1.2-2.4mm',
    category: 'filter-media',
    categoryLabel: 'Filter Media',
    moq: '10 Tonne',
    size: '1.2-2.4mm',
    hsn: '2713',
    image: 'images/products/anthracite-filter-media.png',
    badge: 'Standard WTP',
    description: 'Standard water treatment grade — the most widely specified size for municipal and industrial dual-media filter beds. Meets international water treatment standards with 80-92% fixed carbon content.'
  },
  {
    id: 'anthracite-media-05',
    name: 'Anthracite Media 0.5-1.2mm',
    category: 'filter-media',
    categoryLabel: 'Filter Media',
    moq: '10 Tonne',
    size: '0.5-1mm',
    hsn: '2713',
    image: productSVG('Anthracite Media 0.5mm', '#0d1520', '#152535', '💧', '#5B9BD5'),
    badge: 'Specialized',
    description: 'Fine-grade anthracite filter media for advanced water purification systems. Superior filtration performance with uniform particle distribution. Perfect for municipal and industrial water treatment plants.'
  },
  {
    id: 'carbon-filter-media',
    name: 'Carbon Filter Media',
    category: 'filter-media',
    categoryLabel: 'Filter Media',
    moq: '1000 Kg',
    size: 'Granular/Powdered',
    hsn: '2713',
    image: productSVG('Carbon Filter Media', '#101520', '#1a2530', '⚗', '#3A8FB7'),
    badge: 'New',
    description: 'Anthracite carbon granules available in granular (GAC) and powdered (PAC) forms. Provides a large surface area for effective contaminant removal in water treatment. Industrial and municipal grade.'
  },

  // =============================================
  // --- IMPORTED COAL ---
  // =============================================
  {
    id: 'rb3-south-african',
    name: 'RB3 South African Coal',
    category: 'imported',
    categoryLabel: 'Imported Coal',
    moq: '5 Tonne',
    size: 'Standard',
    hsn: '2701',
    image: productSVG('RB3 South African Coal', '#1a150d', '#2a2015', '🌍', '#B87333'),
    badge: 'Imported',
    description: 'Premium RB3 grade South African steam coal. Widely used in power generation and industrial heating. Reliable quality with consistent specifications sourced directly from South African mines.'
  },
  {
    id: 'usa-steam-coal',
    name: 'USA Black Steam Coal',
    category: 'imported',
    categoryLabel: 'Imported Coal',
    moq: '5 Tonne',
    size: 'Standard',
    hsn: '2701',
    image: productSVG('USA Black Steam Coal', '#121212', '#1e1e1e', '🇺🇸', '#A0522D'),
    badge: 'Imported',
    description: 'High quality American steam coal for power generation and industrial applications. Premium grade with excellent thermal value imported via Gangavaram port, Visakhapatnam.'
  },
  {
    id: 'australia-pci',
    name: 'Australia PCI Coal',
    category: 'imported',
    categoryLabel: 'Imported Coal',
    moq: '100 Tonne',
    size: 'Standard',
    hsn: '2701',
    image: productSVG('Australia PCI Coal', '#0f1510', '#1a251a', '🦘', '#CD853F'),
    badge: 'Imported',
    description: 'Australian Pulverized Coal Injection (PCI) coal for blast furnace operations. Same-day delivery available for bulk orders. Superior quality sourced from leading Australian producers.'
  },

  // =============================================
  // --- COKING COAL ---
  // =============================================
  {
    id: 'coking-coal',
    name: 'Coking Coal',
    category: 'coke',
    categoryLabel: 'Coking Coal',
    moq: '25 Tonne',
    size: 'Standard',
    hsn: '2701',
    image: 'images/products/coking-coal.png',
    badge: 'Premium',
    description: 'Premium grade coking coal essential for steel and metallurgical industries. High coking properties with low ash and sulfur content. Sourced from world-class producers and delivered via Gangavaram port.'
  },
  {
    id: 'australian-coking',
    name: 'Australian Coking Coal',
    category: 'coke',
    categoryLabel: 'Coking Coal',
    moq: '25 Tonne',
    size: 'Standard',
    hsn: '2704',
    image: productSVG('Australian Coking Coal', '#100d15', '#181520', '⛏', '#9B7DC9'),
    badge: 'Imported',
    description: 'Premium Australian coking coal for metallurgical applications. Essential raw material for steel manufacturing with high coking properties and consistent quality guaranteed.'
  },

  // =============================================
  // --- PCI COAL ---
  // =============================================
  {
    id: 'pci-coal',
    name: 'PCI Coal (Pulverized Coal Injection)',
    category: 'imported',
    categoryLabel: 'Imported Coal',
    moq: '50 Tonne',
    size: 'Pulverized',
    hsn: '2701',
    image: 'images/products/pci-coal.png',
    badge: 'Specialized',
    description: 'Pulverized Coal Injection (PCI) coal used in blast furnace operations to replace coke. Reduces production costs in steel manufacturing. Fine-milled to specification for direct injection into blast furnaces.'
  },

  // =============================================
  // --- MET COKE ---
  // =============================================
  {
    id: '5mm-met-coke',
    name: '5mm Met Coke Fines',
    category: 'coke',
    categoryLabel: 'Met Coke',
    moq: '5 Tonne',
    size: '0-5mm',
    hsn: '2704',
    image: productSVG('Met Coke Fines 5mm', '#1a1210', '#251a15', '🔥', '#D4A04E'),
    badge: null,
    description: 'Fine metallurgical coke for iron and steel manufacturing. High fixed carbon content with low ash and sulfur levels. Ideal for sintering plants and other metallurgical processes.'
  },
  {
    id: '10mm-met-coke',
    name: '10mm Low Ash Met Coke',
    category: 'coke',
    categoryLabel: 'Met Coke',
    moq: '25 Tonne',
    size: '10mm+',
    hsn: '2704',
    image: productSVG('Low Ash Met Coke', '#15100d', '#201810', '⬢', '#E8A54E'),
    badge: 'Premium',
    description: 'Low ash metallurgical coke with 10mm+ sizing. Essential for steel production in blast furnaces. Superior quality with minimal impurities and high fixed carbon content.'
  },

  // =============================================
  // --- PETROLEUM COKE ---
  // =============================================
  {
    id: 'petroleum-coke',
    name: 'Petroleum Coke (Pet Coke)',
    category: 'coke',
    categoryLabel: 'Petroleum Coke',
    moq: '25 Tonne',
    size: 'Standard',
    hsn: '2713',
    image: 'images/products/petroleum-coke.png',
    badge: 'Specialized',
    description: 'High-carbon petroleum coke (petcoke) used in cement, power generation, aluminum, and other industries. Available in fuel-grade and calcined grades with high calorific value and low moisture content.'
  },

  // =============================================
  // --- COKE FINES ---
  // =============================================
  {
    id: 'coke-fines',
    name: 'Coke Fines',
    category: 'coke',
    categoryLabel: 'Coke Fines',
    moq: '10 Tonne',
    size: '0-6mm',
    hsn: '2704',
    image: 'images/products/coke-fines.png',
    badge: null,
    description: 'Fine grade coke particles recovered from metallurgical coke production. Used in sintering, briquetting, and various industrial fuel applications. Cost-effective option with high calorific value.'
  },

  // =============================================
  // --- MINERALS ---
  // =============================================
  {
    id: 'pink-quartz',
    name: 'Pink Quartz Stones',
    category: 'minerals',
    categoryLabel: 'Minerals',
    moq: '10 Kg',
    size: 'Assorted',
    hsn: '2506',
    image: productSVG('Pink Quartz Stones', '#1a1015', '#251520', '💎', '#E8A0B4'),
    badge: 'New',
    description: 'Beautiful pink quartz stones for decorative and industrial applications. Natural mineral with excellent hardness and aesthetic appeal. Available in assorted sizes.'
  },
  {
    id: 'green-quartz',
    name: 'Green Quartz Stone',
    category: 'minerals',
    categoryLabel: 'Minerals',
    moq: '30 Tonne',
    size: 'Bulk',
    hsn: '2506',
    image: productSVG('Green Quartz Stone', '#0d1510', '#1a2a1a', '◈', '#7BC88E'),
    badge: 'New',
    description: 'Natural green quartz stone for construction and decorative purposes. Available in bulk quantities with consistent quality and competitive pricing.'
  },
  {
    id: 'clear-quartz',
    name: 'Clear Quartz Crystal',
    category: 'minerals',
    categoryLabel: 'Minerals',
    moq: '1 Kg',
    size: 'Natural',
    hsn: '2506',
    image: productSVG('Clear Quartz Crystal', '#131318', '#1e1e28', '✦', '#C8C0E8'),
    badge: 'New',
    description: 'Premium clear quartz crystal. Highly valued for its transparency and purity. Used in industrial, decorative, and healing applications with consistent quality guaranteed.'
  }
];

export default PRODUCTS;
