import { Award, Globe, Leaf, ShieldCheck } from 'lucide-react';
import { NavLink, Product, ValueProp, Stat } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Products', path: '/products' },
  { name: 'Quality', path: '/quality' },
  { name: 'Export', path: '/export' },
  { name: 'Contact', path: '/contact' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ajwa Al-Madina',
    nameAr: 'عجوة المدينة',
    arabicName: 'عجوة المدينة',
    description: 'The "Holy Date" from Madinah, renowned for its soft texture, sweet taste, and immense health benefits.',
    descriptionAr: 'تمر المدينة المبارك، يشتهر بقوامه الطري ومذاقه الحلو وفوائده الصحية العظيمة.',
    category: 'Premium',
    categoryAr: 'فاخر',
    image: 'https://picsum.photos/id/113/600/600',
  },
  {
    id: '2',
    name: 'Royal Sukkari',
    nameAr: 'سكري ملكي',
    arabicName: 'سكري ملكي',
    description: 'Known as the "Queen of Dates", Sukkari offers a melt-in-the-mouth sweetness and golden caramel color.',
    descriptionAr: 'يعرف بـ "ملكة التمور"، يقدم السكري حلاوة تذوب في الفم ولوناً ذهبياً كراميلياً.',
    category: 'Premium',
    categoryAr: 'فاخر',
    image: 'https://picsum.photos/id/106/600/600',
  },
  {
    id: '3',
    name: 'Medjool Premium',
    nameAr: 'مجدول فاخر',
    arabicName: 'مجدول فاخر',
    description: 'Large, fleshy, and succulent. Our Medjool dates are carefully selected for their impressive size and rich flavor.',
    descriptionAr: 'كبير الحجم، ولحمي القوام. تم اختيار تمور المجدول لدينا بعناية لحجمها المثير ونكهتها الغنية.',
    category: 'Organic',
    categoryAr: 'عضوي',
    image: 'https://picsum.photos/id/326/600/600',
  },
  {
    id: '4',
    name: 'Stuffed Khidri',
    nameAr: 'خدري محشي',
    arabicName: 'خدري محشي',
    description: 'Premium Khidri dates stuffed with caramelized almonds and pistachios. A perfect luxury gift.',
    descriptionAr: 'تمور خدري فاخرة محشوة باللوز المكرمل والفستق. هدية فاخرة ومثالية.',
    category: 'Stuffed',
    categoryAr: 'محشي',
    image: 'https://picsum.photos/id/431/600/600',
  },
];

export const VALUE_PROPS: ValueProp[] = [
  {
    title: 'Heritage & Tradition',
    titleAr: 'تراث وعراقة',
    description: 'Cultivating the finest palms in Al-Qassim for over 70 years.',
    descriptionAr: 'زراعة أجود أنواع النخيل في القصيم لأكثر من 70 عاماً.',
    icon: Leaf,
  },
  {
    title: 'Global Export Standards',
    titleAr: 'معايير تصدير عالمية',
    description: 'ISO 22000 certified with logistics reaching 30+ countries.',
    descriptionAr: 'حاصلون على شهادة ISO 22000 مع خدمات لوجستية تصل إلى أكثر من 30 دولة.',
    icon: Globe,
  },
  {
    title: 'Premium Quality',
    titleAr: 'جودة فاخرة',
    description: 'Rigorous optical sorting and quality control for every date.',
    descriptionAr: 'فرز بصري دقيق ومراقبة جودة صارمة لكل تمرة.',
    icon: Award,
  },
  {
    title: '100% Organic Options',
    titleAr: 'خيارات عضوية 100٪',
    description: 'Certified organic farming practices ensuring purity.',
    descriptionAr: 'ممارسات زراعية عضوية معتمدة تضمن النقاء.',
    icon: ShieldCheck,
  },
];

export const STATS: Stat[] = [
  { label: 'Years of Heritage', labelAr: 'سنوات من العراقة', value: '70+', valueAr: '+٧٠' },
  { label: 'Farms Owned', labelAr: 'مزارع مملوكة', value: '12', valueAr: '١٢' },
  { label: 'Countries Served', labelAr: 'دولة نخدمها', value: '35', valueAr: '٣٥' },
  { label: 'Tons Annually', labelAr: 'طن سنوياً', value: '5000+', valueAr: '+٥٠٠٠' },
];
