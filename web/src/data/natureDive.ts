export type NatureScene = {
  id: number;
  src: string;
  title: string;
  line: string;
  greenIndex: number;
};

export type NatureChapter = {
  label: string;
  line1: string;
  line2: string;
  start: number;
  end: number;
};

/** يحترم base الخاص بـ GitHub Pages (`/LACFST`) والمحلي (`/`) */
function publicUrl(path: string) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  return `${base}${path.replace(/^\//, '')}`;
}

/**
 * سلسلة متناسقة ومفهومة:
 * خريطة ليبيا الخضراء → مظلة الغابة → قمم الأشجار → ممر الغابة → المسار → الورقة → الشتلة → عودة
 * الرسائل تربط ما تراه العين برسالة الجمعية.
 */
export const NATURE_SCENES: NatureScene[] = [
  {
    id: 1,
    src: publicUrl('nature/dive-01-libya.jpg'),
    title: 'ليبيا الخضراء',
    line: 'وطن يتجه نحو اقتصاد منخفض الكربون',
    greenIndex: 72,
  },
  {
    id: 2,
    src: publicUrl('nature/dive-02-canopy.jpg'),
    title: 'غطاء أخضر',
    line: 'قياس البصمة الكربونية وحماية المناخ',
    greenIndex: 88,
  },
  {
    id: 3,
    src: publicUrl('nature/dive-03-treetops.jpg'),
    title: 'اقتراب من التفاصيل',
    line: 'قاعدة بيانات أدق… قرارات أوضح',
    greenIndex: 90,
  },
  {
    id: 4,
    src: publicUrl('nature/dive-04-corridor.jpg'),
    title: 'مسار التحول',
    line: 'بناء القدرات الوطنية خطوة بخطوة',
    greenIndex: 86,
  },
  {
    id: 5,
    src: publicUrl('nature/dive-05-path.jpg'),
    title: 'نحو المستقبل',
    line: 'طاقة متجددة وكفاءة في الموارد',
    greenIndex: 84,
  },
  {
    id: 6,
    src: publicUrl('nature/dive-06-leaf.jpg'),
    title: 'وعي ينمو',
    line: 'ثقافة الاستدامة في المجتمع',
    greenIndex: 92,
  },
  {
    id: 7,
    src: publicUrl('nature/dive-07-seedling.jpg'),
    title: 'بذرة الأثر',
    line: 'ابتكار وشراكات لأجيال قادمة',
    greenIndex: 80,
  },
];

export const NATURE_COUNT = NATURE_SCENES.length;

export const NATURE_CHAPTERS: NatureChapter[] = [
  { label: '٠١ · الوطن', line1: 'ليبيا', line2: 'خضراء', start: 0, end: 0 },
  { label: '٠٢ · التحول', line1: 'نقيس', line2: 'ونحمي', start: 1, end: 3 },
  { label: '٠٣ · الأثر', line1: 'نزرع', line2: 'المستقبل', start: 4, end: 6 },
];

export function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export function chapterForIndex(
  index: number,
  chapters: NatureChapter[] = NATURE_CHAPTERS,
): NatureChapter {
  const i = mod(index, NATURE_COUNT);
  for (const c of chapters) {
    if (i >= c.start && i <= c.end) return c;
  }
  return chapters[0];
}

export function greenAt(T: number): number {
  const k = Math.floor(T);
  const f = T - k;
  const a = NATURE_SCENES[mod(k, NATURE_COUNT)].greenIndex;
  const b = NATURE_SCENES[mod(k + 1, NATURE_COUNT)].greenIndex;
  const s = f * f * (3 - 2 * f);
  return a + (b - a) * s;
}
