export interface CategoryDefinition {
  id: string;
  slug: string;
  nameKa: string;
  nameEn: string;
  emoji: string;
  subcategories: { slug: string; nameKa: string; nameEn: string }[];
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    id: '1',
    slug: 'tech-gadgets',
    nameKa: 'ტექნოლოგია და გაჯეტები',
    nameEn: 'Tech & Gadgets',
    emoji: '📱',
    subcategories: [
      { slug: 'phone-holders', nameKa: 'ტელეფონის დამჭერები', nameEn: 'Phone Holders' },
      { slug: 'usb-chargers', nameKa: 'USB დამტენები', nameEn: 'USB Chargers' },
      { slug: 'bluetooth-adapters', nameKa: 'Bluetooth ადაპტერები', nameEn: 'Bluetooth Adapters' },
      { slug: 'fm-transmitters', nameKa: 'FM ტრანსმიტერები', nameEn: 'FM Transmitters' },
      { slug: 'dash-cameras', nameKa: 'ვიდეორეგისტრატორი', nameEn: 'Dash Cameras' },
    ],
  },
  {
    id: '2',
    slug: 'cleaning-care',
    nameKa: 'სისუფთავე და მოვლა',
    nameEn: 'Cleaning & Care',
    emoji: '🧹',
    subcategories: [
      { slug: 'car-vacuum', nameKa: 'მანქანის მტვერსასრუტი', nameEn: 'Car Vacuum' },
      { slug: 'microfiber-cloths', nameKa: 'მიკროფიბრის ტილოები', nameEn: 'Microfiber Cloths' },
      { slug: 'cleaning-gels', nameKa: 'საწმენდი გელები', nameEn: 'Cleaning Gels' },
      { slug: 'trash-bins', nameKa: 'ნაგვის ურნა', nameEn: 'Trash Bins' },
    ],
  },
  {
    id: '3',
    slug: 'organization',
    nameKa: 'ორგანიზაცია და სივრცე',
    nameEn: 'Organization & Space',
    emoji: '📦',
    subcategories: [
      { slug: 'trunk-organizers', nameKa: 'საბარგულის ორგანიზატორები', nameEn: 'Trunk Organizers' },
      { slug: 'seat-back-pockets', nameKa: 'სავარძლის უკანა ჯიბეები', nameEn: 'Seat Back Pockets' },
      { slug: 'seat-gap-fillers', nameKa: 'სავარძლის ნაპრალის შემავსებელი', nameEn: 'Seat Gap Fillers' },
      { slug: 'headrest-hooks', nameKa: 'ჩანთის საკიდები', nameEn: 'Headrest Hooks' },
    ],
  },
  {
    id: '4',
    slug: 'comfort',
    nameKa: 'კომფორტი',
    nameEn: 'Comfort',
    emoji: '😌',
    subcategories: [
      { slug: 'steering-covers', nameKa: 'საჭის საფარები', nameEn: 'Steering Wheel Covers' },
      { slug: 'seat-cushions', nameKa: 'სავარძლის ბალიშები', nameEn: 'Seat Cushions' },
      { slug: 'sunshades', nameKa: 'მზის დამცავი', nameEn: 'Sunshades' },
      { slug: 'neck-pillows', nameKa: 'კისრის ბალიშები / საბნები', nameEn: 'Neck Pillows & Blankets' },
    ],
  },
  {
    id: '5',
    slug: 'interior-style',
    nameKa: 'ინტერიერის დიზაინი',
    nameEn: 'Interior Style',
    emoji: '✨',
    subcategories: [
      { slug: 'led-lights', nameKa: 'LED განათებები', nameEn: 'LED Lights' },
      { slug: 'air-fresheners', nameKa: 'სურნელები', nameEn: 'Air Fresheners' },
      { slug: 'decorations', nameKa: 'დეკორაციები', nameEn: 'Decorations' },
      { slug: 'stickers-emblems', nameKa: 'სტიკერები / ემბლემები', nameEn: 'Stickers & Emblems' },
    ],
  },
  {
    id: '6',
    slug: 'safety-emergency',
    nameKa: 'უსაფრთხოება',
    nameEn: 'Safety & Emergency',
    emoji: '🛠️',
    subcategories: [
      { slug: 'emergency-hammer', nameKa: 'საგანგებო ჩაქუჩი', nameEn: 'Emergency Hammer' },
      { slug: 'tire-compressor', nameKa: 'საბურავის კომპრესორი', nameEn: 'Tire Compressor' },
      { slug: 'jump-starter', nameKa: 'Jump Starter', nameEn: 'Jump Starter' },
      { slug: 'blind-spot-mirrors', nameKa: 'ბრმა ზონის სარკეები', nameEn: 'Blind Spot Mirrors' },
    ],
  },
  {
    id: '7',
    slug: 'daily-essentials',
    nameKa: 'ყოველდღიური Must-Have',
    nameEn: 'Daily Essentials',
    emoji: '🧰',
    subcategories: [
      { slug: 'charging-cables', nameKa: 'დამტენის კაბელები', nameEn: 'Charging Cables' },
      { slug: 'tissues', nameKa: 'ხელსახოცები', nameEn: 'Tissues' },
      { slug: 'wipes', nameKa: 'სველი ხელსახოცები', nameEn: 'Wipes' },
      { slug: 'flashlights', nameKa: 'პატარა ფანარი', nameEn: 'Small Flashlight' },
    ],
  },
];
