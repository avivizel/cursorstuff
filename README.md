# המנעול הבא · PQC לכיתה י׳

אתר סטטי בעברית (RTL) שמסביר **הצפנה פוסט־קוונטית** (Post-Quantum Cryptography) לתלמיד תיכון סקרן, בערך גיל 15–16.

הרעיונות נכתבו מחדש בעברית לפי המדריך החופשי [pqc101.com](https://pqc101.com) (עודכן ב־3 בדצמבר 2026). זה אינו תרגום מילה במילה.

## מה יש באתר

1. **פתיחה** — למה המנעולים של האינטרנט מעניינים עכשיו
2. **הצפנה היום** — מנעול משותף מול מפתח ציבורי, תיבת דואר עם חריץ
3. **מהו מחשב קוונטי** — קיוביט, גלים, האלגוריתם של שור (בלי מיתוס «כל התשובות בבת אחת»)
4. **האיום** — Q-Day, Harvest now decrypt later, ומחשבון מוסקה אינטראקטיבי
5. **המנעולים החדשים** — NIST FIPS 203/204/205: ML-KEM, ML-DSA, SLH-DSA; סריגים; הכלאה
6. **מי עושה מה** — NIST, CISA, BSI, NCSC, מערך הסייבר בישראל, יפן, דפדפנים, וציר זמן
7. **חדשות** — 26 בדצמבר 2026 (יפן); 22 בדצמבר (בית הנבחרים); 21 בדצמבר (Meta, ועדת ארה״ב–סין); 18 בדצמבר (BSI, Microsoft); 16–17 בדצמבר (מחקר קלאסי על עקומים); 16 בדצמבר (AWS); 15 בדצמבר (מערך הסייבר, טיוטה מ־10 בדצמבר); 11 בדצמבר (מנכ״ל IBM); 10 בדצמבר (חברת RSA); 5 בדצמבר (Anthropic ו־OpenAI); 3 בדצמבר (NIST, דפדפנים); 2 בדצמבר (ממשל ארה״ב + שמונה חברות); 1 בדצמבר (NCSC); 30 בנובמבר (Anthropic); אוקטובר 2026; אוגוסט 2024 / מרץ 2025
8. **ביטקוין** — הסבר קריפטוגרפי קצר, בלי ייעוץ פיננסי
9. **מילון מונחים** — עם חיפוש
10. **חידון** — שישה שאלות רב־ברירה ומשוב מיידי (רק JavaScript בדפדפן)

## GitHub

הקוד נמצא בריפו הציבורי [avivizel/cursorstuff](https://github.com/avivizel/cursorstuff).

**GitHub Pages עדיין לא פעיל.** כתובת `https://avivizel.github.io/cursorstuff/` מחזירה 404 עד שמפעילים Pages ידנית:

1. פתחו [Settings → Pages](https://github.com/avivizel/cursorstuff/settings/pages)
2. תחת **Build and deployment** → **Source** בחרו **Deploy from a branch**
3. **Branch:** `main`, **Folder:** `/ (root)` → **Save**

אם תרצו שם ברור יותר, שנו את שם הריפו ב־GitHub (למשל `pqc-kita-yod`).

## איך לראות במחשב שלכם

אין התקנה. שלושה קבצים: `index.html`, `styles.css`, `app.js`.

**פתיחה ישירה**

פתחו את `index.html` בדפדפן (לחיצה כפולה, או גרירה לחלון הדפדפן).

**שרת מקומי קטן** (נוח יותר, ושומר על כתובות `#`)

```bash
python3 -m http.server 4821
```

ואז: [http://127.0.0.1:4821](http://127.0.0.1:4821)

הגופנים (Heebo ו־Rubik) נטענים מ־Google Fonts. בלי רשת יופיעו גופני המערכת, והעמוד עדיין יעבוד.

## פריסה לכל אחסון סטטי

העלו את שלושת הקבצים (ו־`README.md` אם תרצו) לשורש של:

- GitHub Pages
- Netlify / Cloudflare Pages / Vercel
- כל תיקיית `public/` של שרת סטטי

אין בנייה, אין תלויות, אין מפתחות API.

## נגישות וכיוון

- `lang="he"` ו־`dir="rtl"` על המסמך
- ניווט מקלדת, `:focus-visible`, דילוג לתוכן
- ניגודיות גבוהה על רקע נייר חם
- עיצוב רספונסיבי לנייד ולמסך רחב

## קרדיט

מקור ההשראה: [pqc101.com](https://pqc101.com).  
תקני NIST: [csrc.nist.gov/projects/post-quantum-cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography).  
יוזמת CISA: [cisa.gov/quantum](https://www.cisa.gov/quantum).
