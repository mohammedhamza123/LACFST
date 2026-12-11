import type { Lang } from './config';

export function getActivitiesPage(lang: Lang) {
  if (lang === 'en') {
    return {
      eyebrow: 'Programs',
      title: 'Activities',
      lead: 'Academic workshops and scientific field visits that build capacity and spread a culture of sustainability.',
      workshopsTitle: 'Workshops',
      workshopDate: '8–9 November 2026 · Ajdabiya',
      workshopTitle: 'Professionalism in preparing and writing scientific theses',
      workshopBody:
        'A workshop for master’s and doctoral students at the Academy of Graduate Studies — Ajdabiya branch, from research idea to a complete thesis aligned with international standards (10 training hours).',
      workshopAudience: 'Audience: master’s and doctoral students',
      workshopPlace: 'Place: Libyan Academy — Ajdabiya',
      workshopTopics: 'Topics: methodology, analysis, APA7, research ethics',
      visitsTitle: 'Scientific field visits',
      visitsLead: 'Linking scientific research to environmental and development realities.',
      visitsBody:
        'The association organizes field visits to sites and institutions related to carbon footprint, energy, and sustainability to strengthen applied learning and local partnerships.',
      visitsNote: '[Placeholder] Upcoming field schedules will be published here once approved.',
    };
  }

  return {
    eyebrow: 'البرامج',
    title: 'النشاطات',
    lead: 'ورش عمل أكاديمية وزيارات علمية ميدانية تدعم بناء القدرات ونشر ثقافة الاستدامة.',
    workshopsTitle: 'ورش العمل',
    workshopDate: '8–9 نوفمبر 2026 · أجدابيا',
    workshopTitle: 'الاحتراف في إعداد وكتابة الرسائل العلمية',
    workshopBody:
      'ورشة مقدَّمة لطلبة الماجستير والدكتوراه في أكاديمية الدراسات العليا — فرع أجدابيا، من الفكرة البحثية إلى الرسالة المتكاملة وفق المعايير الدولية (10 ساعات تدريبية).',
    workshopAudience: 'الفئة: طلبة الماجستير والدكتوراه',
    workshopPlace: 'المكان: الأكاديمية الليبية — أجدابيا',
    workshopTopics: 'محاور: المنهجية، التحليل، APA7، أخلاقيات البحث',
    visitsTitle: 'الزيارات العلمية الميدانية',
    visitsLead: 'ربط البحث العلمي بالواقع البيئي والتنموي.',
    visitsBody:
      'تنظّم الجمعية زيارات علمية ميدانية إلى مواقع ومؤسسات ذات صلة بالبصمة الكربونية والطاقة والاستدامة، لتعزيز التعلم التطبيقي وبناء الشراكات المحلية.',
    visitsNote: '[تجريبي] تفاصيل الجداول الميدانية القادمة ستُنشر هنا فور اعتمادها.',
  };
}
