/* © 2026 Kavikuil Sarojini Elangovan. https://www.linkedin.com/in/kavikuilsarojinie/ */
/* Vizhaa India L10n Program Planner 2027: open holiday dataset (prototype)
   Layers: p = peak (high), o = official closure (medium), t = travel / prep (low)
   Dates come only from official lists (see SOURCES). Last verified 2026-12-05. */
(function (root) {
  const VERIFIED = '2026-12-05';

  const SOURCES = {
    dopt: { name: 'DoPT O.M. No. 12/2/2023-JCA (16 Jul 2026), Annexure I and II', url: 'https://utilities.cept.gov.in/dop/pdfbind.ashx?id=15435' },
    wb: { name: 'CGEWCC Kolkata, holidays 2027', url: 'https://www.staffnews.in/2026/10/list-of-holidays-2027-cgewcc-kolkata.html' },
    as: { name: 'CGEWCC Assam, holidays 2027', url: 'https://www.staffnews.in/2026/11/list-of-holidays-2027-for-assam.html' },
    gj: { name: 'Gujarat GAD Notification GS/34/2026/GAD/PBH/e-file/1/2026/4611 (4 Nov 2026)', url: 'https://ascent-hr.com/?p=46325' },
    tn: { name: 'Tamil Nadu G.O. (Ms.) No. 613 (6 Oct 2026)', url: 'https://ascent-hr.com/notification/holiday-list-tamil-nadu-2027/' },
    kl: { name: 'Kerala G.O. (P) No. 22/2026/GAD, Kerala Gazette Extraordinary No. 2800 (18 Oct 2026)', url: 'https://teamleaseregtech.com/updates/article/60696/government-of-kerala-public-holidays-under-the-negotiable-instruments-/' },
    drik: { name: 'Drik Panchang (unofficial; no government list has this date)', url: 'https://www.drikpanchang.com/navratri/navratri-date.html?year=2027' }
  };

  const REGIONS = [
    { id: 'TN', name: 'Tamil Nadu', iso: ['IN-TN'], lang: 'ta-IN', langName: 'Tamil', src: 'tn', level: 'State list' },
    { id: 'KL', name: 'Kerala', iso: ['IN-KL'], lang: 'ml-IN', langName: 'Malayalam', src: 'kl', level: 'State list' },
    { id: 'KA', name: 'Karnataka', iso: ['IN-KA'], lang: 'kn-IN', langName: 'Kannada', src: 'dopt', level: 'Central list only' },
    { id: 'AT', name: 'Andhra Pradesh & Telangana', iso: ['IN-AP', 'IN-TG'], lang: 'te-IN', langName: 'Telugu', src: 'dopt', level: 'Central list only' },
    { id: 'MH', name: 'Maharashtra', iso: ['IN-MH'], lang: 'mr-IN', langName: 'Marathi', src: 'dopt', level: 'Central list only' },
    { id: 'GJ', name: 'Gujarat', iso: ['IN-GJ'], lang: 'gu-IN', langName: 'Gujarati', src: 'gj', level: 'State list' },
    { id: 'DL', name: 'Delhi NCR', iso: ['IN-DL'], lang: 'hi-IN', langName: 'Hindi', src: 'dopt', level: 'Central list' },
    { id: 'BU', name: 'Bihar & Uttar Pradesh', iso: ['IN-BR', 'IN-UP'], lang: 'hi-IN', langName: 'Hindi, Bhojpuri, Maithili', extraLangs: ['bho', 'mai-IN'], src: 'dopt', level: 'Central list only' },
    { id: 'WB', name: 'West Bengal', iso: ['IN-WB'], lang: 'bn-IN', langName: 'Bengali', src: 'wb', level: 'Central offices, state committee' },
    { id: 'AS', name: 'Assam', iso: ['IN-AS'], lang: 'as-IN', langName: 'Assamese', src: 'as', level: 'Central offices, state committee' },
    { id: 'UR', name: 'Urdu linguists (across India)', iso: ['IN'], lang: 'ur-IN', langName: 'Urdu', src: 'dopt', level: 'Central list' }
  ];

  const ALL = REGIONS.filter(r => r.id !== 'UR').map(r => r.id);
  const D_REG_ALL = REGIONS.map(r => r.id);
  const L = (a, b, k, n) => [a, b || a, k, n]; // [start, end, layer, note]

  const WINDOWS = [
    { id: 'pongal', name: 'Pongal & Sankranti', aka: 'Thai Pongal, Makar Sankranti, Uttarayan, Magh Bihu', campaign: true,
      greet: { 'ta-IN': 'இனிய பொங்கல் நல்வாழ்த்துகள்', 'gu-IN': 'ઉત્તરાયણની શુભકામનાઓ', 'te-IN': 'సంక్రాంతి శుభాకాంక్షలు', 'kn-IN': 'ಮಕರ ಸಂಕ್ರಾಂತಿಯ ಶುಭಾಶಯಗಳು', 'as-IN': 'মাঘ বিহুৰ শুভেচ্ছা' },
      regions: {
        TN: [L('2027-01-13', '2027-01-14', 't', 'Bhogi, travel home'), L('2027-01-15', null, 'p', 'Thai Pongal'), L('2027-01-16', '2027-01-17', 'o', 'Thiruvalluvar Day, Uzhavar Thirunal (weekend)'), L('2027-01-18', null, 't', 'Return travel')],
        GJ: [L('2027-01-14', null, 'p', 'Makar Sankranti / Uttarayan'), L('2027-01-15', null, 't', 'Vasi Uttarayan (optional holiday)')],
        AT: [L('2027-01-11', '2027-01-12', 't', 'Travel home: many leave Hyderabad and take 3 to 5 days, sometimes a week (Telugu reviewer)'), L('2027-01-13', '2027-01-15', 'p', 'Bhogi, Sankranti, Kanuma: 3 main days, most people at home (Telugu reviewer). Sankranti on the central date; state list not checked'), L('2027-01-18', null, 't', 'Return travel after clubbing leave with the weekend')],
        KA: [L('2027-01-14', null, 'p', 'Makar Sankranti (central date)')],
        AS: [L('2027-01-14', null, 'p', 'Magh Bihu')]
      } },
    { id: 'eid', name: 'Eid al-Fitr', aka: 'Id-ul-Fitr, Ramzan', campaign: true, moon: true,
      greet: { 'ur-IN': 'عید مبارک', 'hi-IN': 'ईद मुबारक' },
      regions: Object.fromEntries(ALL.map(id => [id, id === 'GJ'
        ? [L('2027-03-10', null, 'o', 'Id-ul-Fitr (moon-dependent, ±1 day)'), L('2027-03-11', null, 't', '2nd day (optional holiday)'), L('2027-03-12', null, 'n', 'Many Muslim colleagues and Urdu linguists take about 2 extra days (native reviewer)')]
        : [L('2027-03-10', null, 'o', 'Id-ul-Fitr (moon-dependent, ±1 day)'), L('2027-03-11', '2027-03-12', 'n', 'Many Muslim colleagues and Urdu linguists take about 2 extra days (native reviewer)')]]).concat([['UR',
          [L('2027-03-10', null, 'p', 'Id-ul-Fitr (moon-dependent, ±1 day)'), L('2027-03-11', '2027-03-12', 't', 'Most take about 2 extra days with family (Urdu reviewer)')]]])) },
    { id: 'holi', name: 'Holi', aka: 'Holika Dahan, Dhuleti, Dol Jatra', campaign: true,
      greet: { 'hi-IN': 'होली की हार्दिक शुभकामनाएँ', 'gu-IN': 'હોળી-ધુળેટીની શુભકામનાઓ', 'mr-IN': 'होळीच्या हार्दिक शुभेच्छा', 'bn-IN': 'শুভ দোলযাত্রা' },
      regions: {
        DL: [L('2027-03-22', null, 'o', 'Holika Dahan (restricted holiday)'), L('2027-03-23', null, 'p', 'Holi')],
        UR: [L('2027-03-23', null, 'o', 'Holi (central gazetted holiday)')],
        BU: [L('2027-03-19', '2027-03-21', 't', 'Travel home'), L('2027-03-22', null, 'o', 'Holika Dahan (restricted holiday)'), L('2027-03-23', null, 'p', 'Holi'), L('2027-03-24', '2027-03-25', 't', 'Return travel')],
        GJ: [L('2027-03-22', null, 't', 'Holi (optional holiday)'), L('2027-03-23', null, 'p', 'Dhuleti')],
        MH: [L('2027-03-23', null, 'p', 'Holi / Dhulivandan (central date)')],
        WB: [L('2027-03-22', null, 'p', 'Dol Jatra'), L('2027-03-23', null, 'o', 'Holi (compulsory, central offices)')],
        AS: [L('2027-03-22', '2027-03-23', 'o', 'Holika Dahan, Holi (restricted holidays)')]
      } },
    { id: 'ugadi', name: 'Ugadi & Gudi Padwa', aka: 'Chaitra Sukladi, Cheti Chand, Telugu New Year', campaign: true,
      greet: { 'te-IN': 'ఉగాది శుభాకాంక్షలు', 'kn-IN': 'ಯುಗಾದಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು', 'mr-IN': 'गुढीपाडव्याच्या हार्दिक शुभेच्छा' },
      regions: {
        AT: [L('2027-04-07', null, 'p', 'Ugadi')],
        KA: [L('2027-04-07', null, 'p', 'Ugadi')],
        MH: [L('2027-04-07', null, 'p', 'Gudi Padwa')],
        GJ: [L('2027-04-07', null, 'o', 'Cheti Chand (public holiday)')],
        TN: [L('2027-04-07', null, 'o', 'Telugu New Year (TN public holiday)')]
      } },
    { id: 'newyear', name: 'Bohag Bihu & regional New Years', aka: 'Rongali Bihu, Puthandu, Vishu, Pohela Boishakh', campaign: true,
      greet: { 'as-IN': 'ব’হাগ বিহুৰ শুভেচ্ছা', 'ta-IN': 'இனிய தமிழ்ப் புத்தாண்டு நல்வாழ்த்துகள்', 'ml-IN': 'വിഷു ആശംസകൾ', 'bn-IN': 'শুভ নববর্ষ' },
      regions: {
        AS: [L('2027-04-14', null, 't', 'Bihu eve (typical; state list not checked)'), L('2027-04-15', null, 'p', 'Bohag / Rongali Bihu'), L('2027-04-16', null, 't', 'Bihu continues (typical; state list not checked)')],
        TN: [L('2027-04-14', null, 'p', 'Tamil New Year (Puthandu) / Ambedkar Jayanti')],
        KL: [L('2027-04-14', null, 'o', 'Ambedkar Jayanthi'), L('2027-04-15', null, 'p', 'Vishu')],
        WB: [L('2027-04-15', null, 'p', 'Pohela Boishakh (Bengali New Year)')]
      } },
    { id: 'bakrid', name: 'Eid al-Adha', aka: 'Id-ul-Zuha, Bakrid', campaign: true, moon: true,
      greet: { 'ur-IN': 'عید الاضحیٰ مبارک', 'hi-IN': 'ईद उल-अज़हा मुबारक' },
      regions: Object.fromEntries(ALL.map(id => [id, [L('2027-05-17', null, 'o', 'Id-ul-Zuha (moon-dependent, ±1 day)'), L('2027-05-18', '2027-05-19', 'n', 'Many Muslim colleagues take about 2 extra days (Urdu reviewer: both Eids are about 3 days)')]]).concat([['UR',
        [L('2027-05-17', null, 'p', 'Id-ul-Zuha (moon-dependent, ±1 day)'), L('2027-05-18', '2027-05-19', 't', 'Most take about 2 extra days with family (Urdu reviewer)')]]])) },
    { id: 'ganesh', name: 'Ganesh Chaturthi', aka: 'Vinayaka Chaturthi, Vinayakar Chathurthi', campaign: true,
      greet: { 'mr-IN': 'गणेश चतुर्थीच्या हार्दिक शुभेच्छा', 'kn-IN': 'ಗಣೇಶ ಚತುರ್ಥಿಯ ಶುಭಾಶಯಗಳು', 'te-IN': 'వినాయక చవితి శుభాకాంక్షలు', 'ta-IN': 'இனிய விநாயகர் சதுர்த்தி நல்வாழ்த்துகள்' },
      regions: {
        MH: [L('2027-09-03', null, 't', 'Preparation'), L('2027-09-04', null, 'p', 'Ganesh Chaturthi'), L('2027-09-05', '2027-09-13', 'n', 'Families keep Ganpati 1.5, 3, 5, 7 or 10 days; some take leave around visarjan (Marathi reviewer). Visarjan dates are not on official lists')],
        KA: [L('2027-09-04', null, 'p', 'Ganesh Chaturthi')],
        AT: [L('2027-09-04', null, 'p', 'Vinayaka Chavithi')],
        TN: [L('2027-09-04', null, 'o', 'Vinayakar Chathurthi')],
        GJ: [L('2027-09-04', null, 'o', 'Samvatsari (public) / Ganesh Chaturthi (optional)')]
      } },
    { id: 'onam', name: 'Onam', aka: 'Thiruvonam', campaign: true,
      greet: { 'ml-IN': 'ഓണാശംസകൾ' },
      regions: {
        KL: [L('2027-09-09', '2027-09-10', 't', 'Travel home, Onam shopping; schools close about 10 days'), L('2027-09-11', null, 'o', 'First Onam / Uthradom (2nd Saturday)'), L('2027-09-12', null, 'p', 'Thiruvonam: the main day, almost everyone wants it off'), L('2027-09-13', '2027-09-14', 'o', 'Third and Fourth Onam'), L('2027-09-15', null, 'o', 'Sree Narayana Guru Jayanthi')]
      } },
    { id: 'navratri', name: 'Navratri, Durga Puja & Dussehra', aka: 'Sharad Navratri, Durga Puja, Ayudha Pooja, Vijayadashami', campaign: true,
      greet: { 'gu-IN': 'નવરાત્રિની શુભકામનાઓ', 'bn-IN': 'শুভ শারদীয়া', 'hi-IN': 'दशहरा की हार्दिक शुभकामनाएँ', 'ta-IN': 'ஆயுத பூஜை வாழ்த்துகள்', 'kn-IN': 'ದಸರಾ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು' },
      regions: {
        GJ: [L('2027-09-30', '2027-10-08', 'g', 'Navratri: people work normal hours, a bit tired after late garba, especially the last few days (Gujarati reviewer; start date unofficial)'), L('2027-10-09', null, 'o', 'Dussehra (2nd Saturday)')],
        WB: [L('2027-10-04', '2027-10-05', 't', 'Travel, pandal hopping begins'), L('2027-10-06', '2027-10-09', 'p', 'Durga Puja: Saptami to Dashami'), L('2027-10-10', '2027-10-11', 't', 'Return travel')],
        AS: [L('2027-10-06', '2027-10-07', 'o', 'Saptami, Mahashtami (restricted holidays)'), L('2027-10-08', '2027-10-09', 'p', 'Mahanavami, Vijaya Dashami')],
        BU: [L('2027-10-07', '2027-10-08', 'o', 'Mahashtami, Mahanavami (restricted holidays)'), L('2027-10-09', null, 'p', 'Dussehra')],
        TN: [L('2027-10-08', null, 'p', 'Ayudha Pooja'), L('2027-10-09', null, 'o', 'Vijayadasami')],
        KL: [L('2027-10-09', null, 'o', 'Mahanavami (2nd Saturday)'), L('2027-10-10', null, 'o', 'Vijayadasami (Sunday): one day later than most of India')],
        KA: [L('2027-10-08', null, 'o', 'Mahanavami (restricted, central)'), L('2027-10-09', null, 'p', 'Dasara (central date); with Deepavali, the festival people take most days off for (Kannada reviewer)')],
        AT: [L('2027-10-09', null, 'o', 'Dussehra (central date)')],
        MH: [L('2027-10-09', null, 'o', 'Dussehra (central date)')],
        DL: [L('2027-10-09', null, 'o', 'Dussehra')],
        UR: [L('2027-10-09', null, 'o', 'Dussehra (central gazetted holiday)')]
      } },
    { id: 'diwali', name: 'Diwali', aka: 'Deepavali, Naraka Chaturdasi, Bestu Varas, Bhai Dooj', campaign: true,
      greet: { 'hi-IN': 'दीपावली की हार्दिक शुभकामनाएँ', 'ta-IN': 'இனிய தீபாவளி நல்வாழ்த்துகள்', 'gu-IN': 'દિવાળીની શુભકામનાઓ અને નૂતન વર્ષાભિનંદન', 'mr-IN': 'दिवाळीच्या हार्दिक शुभेच्छा', 'te-IN': 'దీపావళి శుభాకాంక్షలు', 'kn-IN': 'ದೀಪಾವಳಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು', 'bn-IN': 'শুভ দীপাবলি' },
      regions: {
        TN: [L('2027-10-26', '2027-10-27', 't', 'Travel home'), L('2027-10-28', null, 'p', 'Deepavali (one day before most of India)'), L('2027-10-29', null, 't', 'Return travel')],
        KL: [L('2027-10-28', null, 'o', 'Deepavali (one day before most of India)')],
        KA: [L('2027-10-28', null, 'o', 'Naraka Chaturdasi (restricted, central)'), L('2027-10-29', null, 'p', 'Deepavali (central date); with Dasara, the festival people take most days off for (Kannada reviewer)')],
        AT: [L('2027-10-28', null, 'o', 'Naraka Chaturdasi (restricted, central)'), L('2027-10-29', null, 'p', 'Diwali (central date; state list not checked)')],
        GJ: [L('2027-10-27', '2027-10-28', 't', 'Dhan Teras, Kali Chaudas (optional holidays); many take leave, the whole week is very quiet'), L('2027-10-29', '2027-10-30', 'p', 'Diwali, Bestu Varas (Gujarati New Year)'), L('2027-10-31', null, 'o', 'Bhai Bij (Sunday)'), L('2027-11-01', '2027-11-03', 't', 'Many local businesses stay closed 5 to 7 days, until Labh Pancham (Gujarati reviewer)')],
        MH: [L('2027-10-28', null, 'o', 'Naraka Chaturdasi (restricted)'), L('2027-10-29', null, 'p', 'Diwali'), L('2027-10-30', '2027-10-31', 'o', 'Padwa, Bhau Beej (restricted)'), L('2027-11-01', null, 't', 'Return travel')],
        DL: [L('2027-10-27', '2027-10-28', 't', 'Dhanteras, Choti Diwali, travel'), L('2027-10-29', null, 'p', 'Diwali'), L('2027-10-30', '2027-10-31', 'o', 'Govardhan Puja, Bhai Dooj (restricted)'), L('2027-11-01', null, 't', 'Return travel')],
        BU: [L('2027-10-26', '2027-10-28', 't', 'Travel home; most take 2 to 3 days, some stay through Chhath if time allows (Hindi reviewer)'), L('2027-10-29', null, 'p', 'Diwali'), L('2027-10-30', '2027-10-31', 'o', 'Govardhan Puja, Bhai Dooj (restricted)')],
        WB: [L('2027-10-28', null, 'o', 'Naraka Chaturdasi (restricted)'), L('2027-10-29', null, 'p', 'Diwali (Kali Puja date not on lists checked)')],
        AS: [L('2027-10-28', null, 'o', 'Naraka Chaturdasi (restricted)'), L('2027-10-29', null, 'p', 'Diwali')],
        UR: [L('2027-10-29', null, 'o', 'Diwali (central gazetted holiday)')]
      } },
    { id: 'chhath', name: 'Chhath Puja', aka: 'Surya Shashthi', campaign: true,
      greet: { 'hi-IN': 'छठ पूजा की हार्दिक शुभकामनाएँ' },
      regions: {
        BU: [L('2027-11-01', '2027-11-03', 't', 'Still home after Diwali, preparations'), L('2027-11-04', null, 'p', 'Chhath Puja (Surya Shashthi)'), L('2027-11-05', '2027-11-06', 't', 'Return travel')],
        DL: [L('2027-11-04', null, 'o', 'Chhath (restricted); large Purvanchali community')]
      } },
    { id: 'christmas', name: 'Christmas', aka: 'Christmas Day', campaign: true,
      greet: { 'ml-IN': 'ക്രിസ്മസ് ആശംസകൾ', 'hi-IN': 'क्रिसमस की हार्दिक शुभकामनाएँ' },
      regions: Object.fromEntries(D_REG_ALL.map(id => [id, id === 'KL'
        ? [L('2027-12-23', '2027-12-24', 't', 'Travel home'), L('2027-12-25', null, 'p', 'Christmas'), L('2027-12-27', '2027-12-31', 't', 'Year-end leave')]
        : [L('2027-12-25', null, 'o', 'Christmas (Saturday)')]])) }
  ];

  // Non-festival closures that also stop linguist work (DoPT compulsory list + state lists)
  const NATIONAL = ['2026-12-25', '2027-01-26', '2027-03-26', '2027-04-19', '2027-05-17', '2027-05-20', '2027-06-16', '2027-08-15', '2027-10-02', '2027-11-14'];
  const EXTRA = { TN: ['2027-01-01'], KL: ['2027-01-02'] };

  // US federal holidays (observed) for the approval step
  const US = ['2026-12-25', '2027-01-01', '2027-01-18', '2027-02-15', '2027-05-31', '2027-06-18', '2027-07-05', '2027-09-06', '2027-10-11', '2027-11-11', '2027-11-25', '2027-12-24'];

  // Typical festive e-commerce sale season: a pattern, not an announced date
  const SALE = ['2027-09-25', '2027-11-01'];


  // Festival campaign assets. Rates are units per working day for one linguist; fixed = days regardless of quantity.
  // who: in = India linguists (region calendar), us = US team (US calendar), prod = design / studio / dev (region calendar)
  const ASSETS = [
    { id: 'push', name: 'Push and in-app messages', unit: 'messages', qty: 10, live: 3, on: true,
      steps: [{ n: 'Transcreation', who: 'in', rate: 20, scal: true }, { n: 'Native review', who: 'in', rate: 40 }, { n: 'US approval', who: 'us', fixed: 1 }],
      flag: 'Check character limits per platform; Indic scripts can run longer.' },
    { id: 'social', name: 'Social posts', unit: 'posts', qty: 6, live: 5, on: true,
      steps: [{ n: 'Transcreation (captions, hashtags)', who: 'in', rate: 8, scal: true }, { n: 'Cultural review', who: 'in', rate: 20 }, { n: 'US approval', who: 'us', fixed: 1 }],
      flag: 'Hashtags are created in-language, not translated.' },
    { id: 'email', name: 'Email campaign', unit: 'words', qty: 600, live: 5, on: true,
      steps: [{ n: 'Translation + subject-line transcreation', who: 'in', rate: 1500, scal: true }, { n: 'Review', who: 'in', rate: 5000 }, { n: 'Rendering QA (Indic scripts)', who: 'prod', fixed: 1 }, { n: 'US approval', who: 'us', fixed: 1 }],
      flag: 'Test Indic script rendering in major email clients.' },
    { id: 'tagline', name: 'Tagline or slogan', unit: 'taglines', qty: 1, live: 14, on: true,
      steps: [{ n: 'Creative brief', who: 'us', fixed: 1 }, { n: 'Transcreation, 3 options each', who: 'in', rate: 1, min: 2, scal: true }, { n: 'Back-translation', who: 'in', rate: 3 }, { n: 'Cultural review', who: 'in', rate: 2 }, { n: 'US pick and sign-off', who: 'us', fixed: 1 }],
      flag: 'Back-translation lets US stakeholders approve what they cannot read.' },
    { id: 'ads', name: 'Display ads (text in images)', unit: 'ad variants', qty: 12, live: 7, on: false,
      steps: [{ n: 'Transcreation', who: 'in', rate: 15, scal: true }, { n: 'Review', who: 'in', rate: 30 }, { n: 'Design localization', who: 'prod', rate: 8, scal: true }, { n: 'Visual QA', who: 'in', rate: 20 }, { n: 'US approval', who: 'us', fixed: 1 }],
      flag: 'Check font support, conjuncts and line breaking in every size.' },
    { id: 'landing', name: 'Landing page', unit: 'words', qty: 1500, live: 7, on: false,
      steps: [{ n: 'Translation', who: 'in', rate: 2000, scal: true }, { n: 'Review', who: 'in', rate: 6000 }, { n: 'In-context LQA', who: 'in', rate: 5000 }, { n: 'Dev integration and QA', who: 'us', fixed: 2 }],
      flag: 'Plan around any code freeze; test on mobile with Indic fonts.' },
    { id: 'subs', name: 'Video with subtitles', unit: 'video minutes', qty: 3, live: 10, on: false,
      steps: [{ n: 'Script transcreation', who: 'in', rate: 10, scal: true }, { n: 'Review', who: 'in', rate: 20 }, { n: 'Subtitling', who: 'prod', rate: 15, scal: true }, { n: 'Subtitle QA', who: 'in', rate: 30 }, { n: 'US approval', who: 'us', fixed: 1 }],
      flag: 'Check line length and reading speed for each script.' },
    { id: 'vo', name: 'Video with voiceover', unit: 'video minutes', qty: 3, live: 14, on: false,
      steps: [{ n: 'Script transcreation', who: 'in', rate: 5, min: 2, scal: true }, { n: 'Review', who: 'in', rate: 10 }, { n: 'Studio booking and recording', who: 'prod', rate: 10, min: 3 }, { n: 'Audio QA and mix', who: 'prod', rate: 20 }, { n: 'US approval', who: 'us', fixed: 1 }],
      flag: 'Book studios and voice talent early: they close for festivals too.' }
  ];

  // Greetings checked by native speakers (Dec 2026)
  const REVIEWED = { 'gu-IN': true, 'ml-IN': true, 'kn-IN': true, 'mr-IN': true, 'hi-IN': true, 'ur-IN': true, 'te-IN': true };

  root.IFP_DATA = { REVIEWED, ASSETS, VERIFIED, SOURCES, REGIONS, WINDOWS, NATIONAL, EXTRA, US, SALE };
})(typeof window !== 'undefined' ? window : globalThis);
