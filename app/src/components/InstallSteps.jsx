// The home-screen install instructions, shared by the "הוספה למסך הבית" page and the first-visit tour,
// so the two never drift apart.

// iPads ask for the desktop site and say "Macintosh", so a Mac with a touch screen is an iPad
export const isIosDevice = () => /iphone|ipad|ipod/i.test(window.navigator.userAgent)
  || (/macintosh/i.test(window.navigator.userAgent) && window.navigator.maxTouchPoints > 1);

export const isPhoneOrTablet = () => isIosDevice() || /android/i.test(window.navigator.userAgent);

export function IosSteps() {
  return (
    <ol>
      <li>פתחו את האתר ב־Safari (לא בתוך וואטסאפ או אפליקציה אחרת).</li>
      <li>לחצו על כפתור השיתוף (ריבוע עם חץ למעלה). לא רואים אותו? הוא בתפריט <b>⋯</b> שליד שורת הכתובת.</li>
      <li>גללו (או לחצו "עוד") ובחרו <b>"הוסף למסך הבית"</b>.</li>
      <li>לחצו <b>"הוסף"</b>.</li>
    </ol>
  );
}

export function AndroidSteps() {
  return (
    <ol>
      <li>פתחו את האתר ב־Chrome.</li>
      <li>לחצו על שלוש הנקודות בפינה.</li>
      <li>בחרו <b>"התקנת אפליקציה"</b> או <b>"הוספה למסך הבית"</b>.</li>
      <li>אשרו, והאייקון יופיע במסך הבית.</li>
    </ol>
  );
}
