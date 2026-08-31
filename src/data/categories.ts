import { CategoryDefinition } from '../types';

export const CATEGORIES: CategoryDefinition[] = [
  {
    id: 'aqeedah_mahabbah',
    name: 'عقائد و محبت',
    iconName: 'HeartHandshake',
    description: 'توحید و رسالت، عشقِ مصطفیٰ ﷺ اور عقائدِ اہلِ سنت و جماعت',
    topics: [
      'عقیدہ توحید',
      'عشقِ رسول ﷺ',
      'عظمتِ صحابہ و اہلِ بیت',
      'حیاتِ انبیاء',
      'شفاعتِ کبریٰ'
    ]
  },
  {
    id: 'special_days',
    name: 'ایامِ مخصوصہ',
    iconName: 'CalendarDays',
    description: 'مبارک ایام و راتیں، ولادت و معراج اور اسلامی تہوار',
    topics: [
      'میلاد النبی ﷺ',
      'معراج النبی ﷺ',
      'شبِ برات',
      'شبِ قدر',
      'یومِ عاشورہ',
      'عیدین'
    ]
  },
  {
    id: 'tasawwuf_sulook',
    name: 'تصوف و سلوک',
    iconName: 'Flame',
    description: 'ذکرِ الٰہی، طریقت و معرفت، نسبتِ سیفیہ اور تزکیۂ نفس',
    topics: [
      'ذکرِ الٰہی',
      'اصلاحِ نفس',
      'نسبتِ سیفیہ',
      'عظمتِ اولیاء',
      'پیر کے آداب',
      'بیعت کی ضرورت'
    ]
  },
  {
    id: 'rights_duties',
    name: 'حقوق و فرائض',
    iconName: 'Scale',
    description: 'حقوق الوالدین، حقوق العباد اور گھریلو و معاشرتی ذمہ داریاں',
    topics: [
      'حقوق الوالدین',
      'آدابِ مرشد',
      'حقوق العباد',
      'تربیتِ اولاد',
      'رزقِ حلال'
    ]
  },
  {
    id: 'ethics_morals',
    name: 'اخلاقیات',
    iconName: 'Sparkles',
    description: 'صبر و شکر، توبہ و عاجزی اور برائیوں سے اجتناب',
    topics: [
      'صبر و شکر',
      'توبہ کی فضیلت',
      'تواضع و عاجزی',
      'غیبت کی مذمت',
      'جھوٹ سے بچاؤ'
    ]
  },
  {
    id: 'worships',
    name: 'عبادات',
    iconName: 'MoonStar',
    description: 'نماز، تلاوت، زکوٰۃ اور درود و سلام کے فضائل و برکات',
    topics: [
      'فضائلِ نماز',
      'نمازِ باجماعت',
      'زکوٰۃ و صدقات',
      'فضائلِ درود و سلام',
      'تلاوتِ قرآن'
    ]
  }
];
