import { Category } from '@/types/category';
import { Product } from '@/types/product';
import { CATEGORIES } from '@/constants/categories';

const now = new Date().toISOString();

export const mockCategories: Category[] = CATEGORIES.map((cat, i) => ({
  id: cat.id,
  slug: cat.slug,
  name_ka: cat.nameKa,
  name_en: cat.nameEn,
  description_ka: null,
  description_en: null,
  icon: cat.emoji,
  image_url: null,
  parent_id: null,
  sort_order: i,
  is_active: true,
  created_at: now,
}));

const productData: { name_ka: string; name_en: string; price: number; sale_price: number | null; cat: string; brand: string; img: string; featured: boolean }[] = [
  { name_ka: 'ტელეფონის მაგნიტური დამჭერი', name_en: 'Magnetic Phone Holder', price: 25, sale_price: 19, cat: '1', brand: 'Baseus', img: 'https://picsum.photos/seed/holder/400/400', featured: true },
  { name_ka: 'USB-C სწრაფი დამტენი', name_en: 'USB-C Fast Charger', price: 35, sale_price: null, cat: '1', brand: 'Anker', img: 'https://picsum.photos/seed/charger/400/400', featured: true },
  { name_ka: 'Bluetooth FM ტრანსმიტერი', name_en: 'Bluetooth FM Transmitter', price: 29, sale_price: 22, cat: '1', brand: 'Ugreen', img: 'https://picsum.photos/seed/bluetooth/400/400', featured: true },
  { name_ka: 'ვიდეორეგისტრატორი 1080P', name_en: '1080P Dash Camera', price: 89, sale_price: 69, cat: '1', brand: 'Viofo', img: 'https://picsum.photos/seed/dashcam/400/400', featured: true },
  { name_ka: 'მანქანის მტვერსასრუტი', name_en: 'Portable Car Vacuum', price: 55, sale_price: null, cat: '2', brand: 'Xiaomi', img: 'https://picsum.photos/seed/vacuum/400/400', featured: true },
  { name_ka: 'მიკროფიბრის ნაკრები (5ც)', name_en: 'Microfiber Cloth Set (5pc)', price: 15, sale_price: 12, cat: '2', brand: 'ChemicalGuys', img: 'https://picsum.photos/seed/microfiber/400/400', featured: false },
  { name_ka: 'საწმენდი გელი', name_en: 'Cleaning Gel', price: 10, sale_price: null, cat: '2', brand: 'AutoClean', img: 'https://picsum.photos/seed/gel/400/400', featured: false },
  { name_ka: 'საბარგულის ორგანიზატორი', name_en: 'Trunk Organizer', price: 45, sale_price: 35, cat: '3', brand: 'CarSpace', img: 'https://picsum.photos/seed/trunk/400/400', featured: true },
  { name_ka: 'სავარძლის უკანა ჯიბე', name_en: 'Seat Back Pocket Organizer', price: 20, sale_price: null, cat: '3', brand: 'CarSpace', img: 'https://picsum.photos/seed/seatpocket/400/400', featured: false },
  { name_ka: 'სავარძლის ნაპრალის შემავსებელი', name_en: 'Seat Gap Filler (2pc)', price: 18, sale_price: 14, cat: '3', brand: 'DropStop', img: 'https://picsum.photos/seed/gapfiller/400/400', featured: false },
  { name_ka: 'საჭის ტყავის საფარი', name_en: 'Leather Steering Cover', price: 30, sale_price: null, cat: '4', brand: 'AutoLux', img: 'https://picsum.photos/seed/steering/400/400', featured: true },
  { name_ka: 'ორთოპედიული სავარძლის ბალიში', name_en: 'Orthopedic Seat Cushion', price: 40, sale_price: 32, cat: '4', brand: 'ComfortDrive', img: 'https://picsum.photos/seed/cushion/400/400', featured: true },
  { name_ka: 'მზის ჩამკეტი (წინა)', name_en: 'Windshield Sunshade', price: 22, sale_price: null, cat: '4', brand: 'SunBlock', img: 'https://picsum.photos/seed/sunshade/400/400', featured: false },
  { name_ka: 'LED ინტერიერის განათება RGB', name_en: 'RGB Interior LED Strip', price: 35, sale_price: 28, cat: '5', brand: 'GlowRide', img: 'https://picsum.photos/seed/ledstrip/400/400', featured: true },
  { name_ka: 'სურნელი - ავტომატური', name_en: 'Auto Air Freshener', price: 12, sale_price: null, cat: '5', brand: 'Yankee', img: 'https://picsum.photos/seed/freshener/400/400', featured: false },
  { name_ka: 'საგანგებო ჩაქუჩი + საჭრისი', name_en: 'Emergency Hammer + Cutter', price: 15, sale_price: null, cat: '6', brand: 'SafeEscape', img: 'https://picsum.photos/seed/hammer/400/400', featured: false },
  { name_ka: 'საბურავის კომპრესორი 12V', name_en: '12V Tire Compressor', price: 65, sale_price: 52, cat: '6', brand: 'AirForce', img: 'https://picsum.photos/seed/compressor/400/400', featured: true },
  { name_ka: 'Jump Starter 12000mAh', name_en: 'Jump Starter 12000mAh', price: 95, sale_price: 79, cat: '6', brand: 'NOCO', img: 'https://picsum.photos/seed/jumpstart/400/400', featured: true },
  { name_ka: '3-in-1 დამტენის კაბელი', name_en: '3-in-1 Charging Cable', price: 12, sale_price: 9, cat: '7', brand: 'Baseus', img: 'https://picsum.photos/seed/cable3in1/400/400', featured: false },
  { name_ka: 'LED ფანარი მინი', name_en: 'Mini LED Flashlight', price: 15, sale_price: null, cat: '7', brand: 'Olight', img: 'https://picsum.photos/seed/flashlight/400/400', featured: false },
];

export const mockProducts: Product[] = productData.map((p, i) => ({
  id: `prod-${i + 1}`,
  sku: `SKU-${1000 + i}`,
  name_ka: p.name_ka,
  name_en: p.name_en,
  description_ka: `${p.name_ka} - მაღალი ხარისხის პროდუქტი`,
  description_en: `${p.name_en} - High quality product`,
  price: p.price,
  sale_price: p.sale_price,
  currency: 'GEL',
  category_id: p.cat,
  brand: p.brand,
  stock_quantity: 50,
  is_active: true,
  is_featured: p.featured,
  specifications: {},
  images: [
    {
      id: `img-${i + 1}`,
      product_id: `prod-${i + 1}`,
      url: p.img,
      alt_text: p.name_en,
      sort_order: 0,
      is_primary: true,
    },
  ],
  created_at: new Date(Date.now() - i * 86400000).toISOString(),
  updated_at: now,
}));
