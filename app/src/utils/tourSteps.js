// The first-visit tour's steps, in order. Each one highlights a real element on the feed;
// CoachTour leaves out a step whose element is not on the screen (for example, no routes match).
// The home-screen step has no element: it is a card in the middle of the screen with the
// install steps for the visitor's phone, and is left out when the site already runs from the
// home screen or on a computer.
export const TOUR_STEPS = [
  {
    selector: '[data-tour="search"]',
    title: 'לאן יוצאים היום?',
    text: 'חפשו מקום או אזור, או סננו לפי אזור, סוג תחנה וסוג טיול.',
  },
  {
    selector: '.feed .route-card',
    title: 'מסלול שלם, מהטבע ועד הארוחה',
    text: 'לחצו על כרטיס כדי לראות את כל התחנות לפי הסדר. ♡ שומר את המסלול בלשונית "שמורים".',
  },
  {
    selector: '[data-tour="theme"]',
    title: 'יום או לילה?',
    text: 'הכפתור המסומן עובר בין מצב בהיר למצב כהה, שנוח לעיניים בערב. הבחירה נשמרת לפעם הבאה.',
  },
  {
    id: 'install',
    selector: null,
    title: 'כמו אפליקציה, במסך הבית',
    text: 'מומלץ מאוד להוסיף את האתר למסך הבית: הוא נפתח מהאייקון בלחיצה אחת, במסך מלא ובלי שורת כתובת, כמו אפליקציה. זה לוקח פחות מדקה:',
  },
  {
    selector: '.feed .human-note',
    title: 'נכתב על ידי מטיילים',
    text: 'כל מסלול נכתב על ידי אנשים שהיו שם, לא על ידי בינה מלאכותית.',
  },
];
