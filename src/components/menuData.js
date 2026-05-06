export const menuData = [
  { title: 'الرئيسية', path: '/' },
  { title: 'معلومات الجامعه', path: '/university-info' },
  { title: 'التقديم الالكتروني', path: '/online-admission' },
  {
    title: 'السكن و الخدمات',
    path: '/housing-services',
    children: [
      { title: 'IKEA', path: '/service/ikea' },
      { title: 'MAROUF COFFEE', path: '/service/marouf' },
      { title: 'ICON7', path: '/service/icon7' },
      { title: 'مخبز خاشوقة', path: '/service/khashoka' },
      { title: 'بن العميد', path: '/service/alameed' },
      { title: 'الممشى', path: '/service/promenade' },
      { title: 'صيدلية', path: '/service/pharmacy' },
      { title: 'سوبر ماركت', path: '/service/supermarket' },
      { title: 'بلازا', path: '/service/plaza' },
      { title: 'سكن الطالبات 1', path: '/housing/1' },
      { title: 'سكن الطالبات 2', path: '/housing/2' },
      { title: 'سكن الطلاب 1', path: '/housing/3' },
      { title: 'سكن الطلاب 2', path: '/housing/4' },
      { title: 'سكن الطلاب 3', path: '/housing/5' },
      { title: 'سكن الطلاب 4', path: '/housing/6' }
    ]
  },
  {
    title: 'دليل النقل',
    path: '/transport-guide',
    children: [
      { title: 'النقل الجامعي', path: '/transport-guide/university' },
      { title: 'النقل العام', path: '/transport-guide/public' }
    ]
  },
  { title: 'البرامج الاكاديمية', path: '/academic-programs' }
];
