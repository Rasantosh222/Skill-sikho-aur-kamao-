SEEKHO AUR KAMAO - Version 2 PWA
=================================

V2 में शामिल:
- Student Registration और Login (Local Demo)
- Admin Login (Demo PIN 2468)
- Admin-only Course, Lesson और Project creation UI
- Admin lesson में YouTube URL जोड़ता है
- Student को केवल embedded lesson player और notes दिखते हैं; URL input/link नहीं
- Fullscreen, Landscape और Portrait orientation controls (browser/device support पर निर्भर)
- Course search, project practice, AI Teacher demo
- PWA install और offline shell cache

अपडेट करने का तरीका:
1. इस ZIP को Extract करें।
2. GitHub Repository में पुरानी files replace करें और सभी files root में upload करें।
3. Commit changes करें।
4. Netlify auto-deploy पूरा होने दें।
5. Chrome में website खोलकर hard refresh करें; जरूरत हो तो site data/cache clear करके फिर खोलें।

Admin Demo PIN: 2468

बहुत जरूरी सीमाएं (Production से पहले):
1. यह V2 अभी Local Demo है। Student accounts, added courses, lessons, projects और practice browser के localStorage में save होते हैं। अलग-अलग मोबाइलों पर data share नहीं होगा।
2. Demo PIN और localStorage authentication सुरक्षित नहीं हैं। Public launch से पहले Firebase Authentication + Firestore/secure database + server-side admin role/security rules जरूरी हैं। Admin role केवल server-side verified होना चाहिए।
3. वास्तविक password storage के लिए इस demo को इस्तेमाल न करें। इसे केवल testing के लिए रखें।
4. YouTube player पर YouTube का logo/attribution या कुछ controls दिख सकते हैं; YouTube embed में इन्हें पूरी तरह हटाना संभव/अनुमत नहीं है। कुछ वीडियो owner embedding बंद कर सकते हैं।
5. Fullscreen/Orientation lock कुछ Android browsers में ही काम कर सकता है। Orientation lock न चले तो fullscreen करके फोन घुमाएं।
6. AI Teacher अभी Demo replies देता है, live Gemini API नहीं। API key frontend में न डालें।

Deployment settings:
Base directory: blank
Build command: blank
Publish directory: .
Functions directory: default
