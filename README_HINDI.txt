SEEKHO AUR KAMAO - Version 1 PWA
=================================

शुरू कैसे करें (Android Mobile):

महत्वपूर्ण:
PWA और Service Worker को ठीक से चलाने के लिए वेबसाइट HTTPS पर होस्ट करनी होगी।
ZIP को सीधे File Manager में खोलकर index.html चलाने से कुछ फीचर चलेंगे, लेकिन Install/PWA और offline cache ठीक से काम नहीं करेंगे।

सबसे आसान तरीका:
1. ZIP को Extract करें।
2. GitHub पर नया Public या Private Repository बनाएं।
3. इस Folder की सभी files repository के root में upload करें।
4. Netlify पर account बनाएं और "Add new site / Import an existing project" चुनें।
5. GitHub repository connect करें। Build command खाली रखें और Publish directory में "." लिखें।
6. Deploy होने के बाद Netlify का HTTPS link Chrome में खोलें।
7. Chrome के menu में "Install app" या "Add to Home screen" चुनें।

बिना GitHub वाला विकल्प:
Netlify Drop उपलब्ध हो तो extracted folder upload कर सकते हैं:
https://app.netlify.com/drop

ऐप के फीचर:
- Home dashboard
- Courses और course lessons
- YouTube URL player (जहां embedding allowed हो)
- AI Teacher Demo Mode (सीमित तैयार जवाब; अभी वास्तविक Gemini AI नहीं)
- Practical Projects और local practice save
- Admin Demo Panel (PIN 2468)
- PWA manifest और service worker

Admin Demo:
Admin tab > PIN 2468
Admin द्वारा जोड़े गए courses/lessons सिर्फ उसी browser के localStorage में save होते हैं।
यह shared online admin system नहीं है।

महत्वपूर्ण सुरक्षा:
- Demo PIN 2468 असुरक्षित है; इसे public production admin login न बनाएं।
- कोई Gemini API key frontend files में न डालें।
- Real AI के लिए secure backend / serverless function और server-side API key secret बनाएं।
- Multi-user data के लिए Firebase Authentication, Firestore Security Rules और admin role checks लगाएं।
- Payment processing केवल trusted payment gateway के server-verified webhook से करें।
- YouTube video embed availability creator settings पर निर्भर करती है।
- यह prototype नौकरी, प्रमाणपत्र की सरकारी मान्यता या कमाई की गारंटी नहीं देता।

Files:
index.html              Main app screen
styles.css              Blue + White design
app.js                  App interactions and demo data
manifest.webmanifest    PWA configuration
sw.js                   Offline cache
icon.svg                App icon
README_HINDI.txt        Setup guide
