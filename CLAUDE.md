# CLAUDE.md: המטבח של אביגיל (ספר מתכונים)

אפליקציית ספר מתכונים (PWA) בעברית, בשביל אביגיל, חברה של המשתמש.
קודם לקרוא את `MEMORY.md` שבתיקייה הזאת. שם רשום מה נעשה, מה הוחלט ומה עדיין לא נבדק.

## המשתמש
- לא טכני. לענות בעברית פשוטה, בלי מונחים טכניים.
- Claude עושה הכול בעצמו: קוד, עיצוב, תמונות, בדיקה והעלאה לאתר. המשתמש רק מאשר ונותן פרטים.
- המשתמש מבקש שינויים קטנים בעיצוב אחד אחרי השני, כמו "נגיעה ימינה" או "להגדיל קצת". משנים מעט בכל פעם, בודקים בטלפון (375px) ומעלים לאתר.
- בסוף כל תשובה לשים את הקישור לאתר החי.
- `CLAUDE.md` ו-`MEMORY.md` מגובים בגיטהאב (בקשה של המשתמש). בסוף כל עבודה לעדכן את `MEMORY.md` ולעשות לו push.

## איפה זה יושב
- אתר חי: https://natan50300.github.io/recipe-book-app/
- ריפו: `natan50300/recipe-book-app`, ציבורי. הוא נבנה עם GitHub Pages מ-`main`, מהתיקייה הראשית.
- המתכונים נשמרים **בטלפון של אביגיל** (localStorage, המפתח `recipe-book.v1`), לא בשרת. בדף הבית יש כפתורי גיבוי ושחזור.

## מבנה
- **ענן (Firebase `avigail-kitchen`)**: `cloud.js` + `firebase-config.js`. כל מכשיר נכנס אנונימית ושולח את המתכונים שלו ל-Firestore. המנהל (המשתמש, דרך Google) רואה הכול ב-`#/admin`. ה-rules נמצאים רק ב-Firebase console ולא בריפו, כי יש בהם את המייל של המשתמש. ב-console נכנסים עם Claude in Chrome.
- `index.html`, `app.js` (כל הלוגיקה, ניווט עם hash), `styles.css` (שכבות שנוספו בסוף הקובץ; הכלל האחרון גובר), `sw.js` (service worker), `manifest.json`.
- `images/`: תמונות קטגוריות (`cat-*.jpg`), ורקע הכותרת `hero-foods.jpg`.
- אייקונים: `app-icon-cake-*.png`, `apple-touch-icon-cake.png` (RGB, בלי שקיפות, בשביל אייפון).

## להעלות שינוי לאתר (חובה בכל שינוי ב-CSS או ב-JS)
1. להעלות את גרסת `?v=2026...` בכל הקבצים: 3 מקומות ב-`index.html`, ועוד ב-`sw.js` ASSETS.
2. להעלות את `CACHE` ב-`sw.js` (`recipe-book-vNN`).
3. אם `manifest.json` השתנה, להעלות גם את `manifest.json?v=N` ב-index.html וב-sw.js.
4. commit, push, ואז לחכות שהבנייה של Pages תסתיים:
   `until [ "$(gh api repos/natan50300/recipe-book-app/pages/builds/latest --jq '.status + " " + .commit[0:7]')" = "built $H" ]; do sleep 5; done`
5. לוודא עם `curl` שהשינוי נמצא באתר החי.

## בדיקה מקומית
- שרת python על פורט 5180 (`.claude/launch.json`), דרך הדפדפן המובנה. בטלפון בודקים עם `resize_window` preset mobile.
- ה-CSS נשמר בזיכרון של הדפדפן, אז בבדיקה מחליפים את ה-href של ה-stylesheet ל-`styles.css?x=<זמן>`.

## לקחים חשובים (לא לשבור)
- **לא** לשים `overflow-x:hidden` גם על `html` וגם על `body`, כי זה הורג את הגלילה בטלפון. רק `body{overflow-x:clip}`.
- עמודות grid עם `minmax(0,1fr)`. שדות קלט בגודל 16px בטלפון, כדי שאייפון לא יעשה זום.
- viewport עם `maximum-scale=1, user-scalable=no`, כדי שזה ירגיש כמו אפליקציה.
- שם ואייקון במסך הבית נשמרים בטלפון בזמן ההתקנה. שינוי שלהם דורש למחוק את האייקון ולהוסיף אותו מחדש. כל השאר מתעדכן לבד.
- באייפון, מחיקת האייקון מוחקת גם את המתכונים. לכן לפני התקנה מחדש צריך לגבות.

## תמונות עם ChatGPT
- דרך ChatGPT של המשתמש ב-Chrome (Claude in Chrome), לא דרך API. ב-ChatGPT לא לוחצים על Share.
- מורידים ל-`~/Downloads`, ממירים עם PIL ל-JPG (720px לקטגוריה, 1600px לרקע) ושומרים ב-`images/`.
