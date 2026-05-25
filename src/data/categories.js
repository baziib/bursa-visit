export const CAT_META = {
  all: {
    icon: '🗺',
    tr: 'Tümü', en: 'All', fr: 'Tous', ar: 'الكل',
    color: '#444',
    grad: 'linear-gradient(135deg,#444,#888)',
    bg: '#f5f5f5',
  },
  historical: {
    icon: '🏛',
    tr: 'Tarihi', en: 'Historical', fr: 'Historique', ar: 'تاريخي',
    color: '#8B4513',
    grad: 'linear-gradient(135deg,#8B4513,#C0752A)',
    bg: '#FDF0E8',
  },
  religious: {
    icon: '🕌',
    tr: 'Dini', en: 'Religious', fr: 'Religieux', ar: 'ديني',
    color: '#2E7D52',
    grad: 'linear-gradient(135deg,#1B3A2D,#2E7D52)',
    bg: '#E8F5EE',
  },
  museum: {
    icon: '🏺',
    tr: 'Müzeler', en: 'Museums', fr: 'Musées', ar: 'متاحف',
    color: '#5C3D8F',
    grad: 'linear-gradient(135deg,#5C3D8F,#8B6BC0)',
    bg: '#F0EBF8',
  },
  nature: {
    icon: '🌿',
    tr: 'Doğa', en: 'Nature', fr: 'Nature', ar: 'طبيعة',
    color: '#1A6B3A',
    grad: 'linear-gradient(135deg,#1A6B3A,#45A85A)',
    bg: '#E8F5EC',
  },
  lake: {
    icon: '🏞',
    tr: 'Göl & Kıyı', en: 'Lakes & Coast', fr: 'Lacs & Côtes', ar: 'بحيرات وشواطئ',
    color: '#0C5C7E',
    grad: 'linear-gradient(135deg,#0C5C7E,#1A8FA0)',
    bg: '#E8F2F8',
  },
  thermal: {
    icon: '♨',
    tr: 'Termal', en: 'Thermal', fr: 'Thermal', ar: 'حرارية',
    color: '#C05A00',
    grad: 'linear-gradient(135deg,#C05A00,#E08B30)',
    bg: '#FDF3E8',
  },
  village: {
    icon: '🏘',
    tr: 'Köyler', en: 'Villages', fr: 'Villages', ar: 'قرى',
    color: '#7A5C2E',
    grad: 'linear-gradient(135deg,#7A5C2E,#B08B5A)',
    bg: '#F5F0E8',
  },
  curiosity: {
    icon: '✨',
    tr: 'Nadirler', en: 'Curiosities', fr: 'Curiosités', ar: 'نوادر',
    color: '#8B6914',
    grad: 'linear-gradient(135deg,#8B6914,#C0A030)',
    bg: '#FDF5E0',
  },
};

export const CATEGORY_KEYS = Object.keys(CAT_META).filter(c => c !== 'all');