// Content for the Learn tab: Wudu and the step-by-step Salah guide.
// Quran text: Uthmani script (Tanzil), English: Sahih International.
(function (root) {
  const L = (ar, say, mean, extra) => Object.assign({ ar, say, mean }, extra || {});

  // ---------- Common phrases ----------
  const TAKBIR = L('اللهُ أَكْبَرُ', 'Allaahu akbar', 'Allah is the Greatest.');
  const TAAWWUDH = L('أَعُوذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
    'A‘oodhu bil-laahi minash-shaytaanir-rajeem', 'I seek refuge in Allah from Satan, the accursed.');
  const BASMALA = L('بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ',
    'Bismil-laahir-Rahmaanir-Raheem', 'In the name of Allah, the Entirely Merciful, the Especially Merciful.');

  const FATIHA = [
    BASMALA,
    L('ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ', 'Al-hamdu lil-laahi rabbil-‘aalameen', '[All] praise is [due] to Allah, Lord of the worlds.'),
    L('ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ', 'Ar-Rahmaanir-Raheem', 'The Entirely Merciful, the Especially Merciful,'),
    L('مَٰلِكِ يَوۡمِ ٱلدِّينِ', 'Maaliki yawmid-deen', 'Sovereign of the Day of Recompense.'),
    L('إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ', 'Iyyaaka na‘budu wa iyyaaka nasta‘een', 'It is You we worship and You we ask for help.'),
    L('ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ', 'Ihdinas-siraatal-mustaqeem', 'Guide us to the straight path,'),
    L('صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ',
      'Siraatal-ladheena an‘amta ‘alayhim, ghayril-maghdoobi ‘alayhim wa lad-daaalleen',
      'The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.'),
  ];
  const AMEEN = L('آمِين', 'Aameen', 'O Allah, accept.');

  const KAWTHAR = [
    BASMALA,
    L('إِنَّآ أَعۡطَيۡنَٰكَ ٱلۡكَوۡثَرَ', 'Innaa a‘taynaakal-kawthar', 'Indeed, We have granted you, [O Muhammad], al-Kawthar.'),
    L('فَصَلِّ لِرَبِّكَ وَٱنۡحَرۡ', 'Fa salli li rabbika wanhar', 'So pray to your Lord and sacrifice [to Him alone].'),
    L('إِنَّ شَانِئَكَ هُوَ ٱلۡأَبۡتَرُ', 'Inna shaani-aka huwal-abtar', 'Indeed, your enemy is the one cut off.'),
  ];
  const IKHLAS = [
    BASMALA,
    L('قُلۡ هُوَ ٱللَّهُ أَحَدٌ', 'Qul huwal-laahu ahad', 'Say, "He is Allah, [who is] One,'),
    L('ٱللَّهُ ٱلصَّمَدُ', 'Allaahus-samad', 'Allah, the Eternal Refuge.'),
    L('لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ', 'Lam yalid wa lam yoolad', 'He neither begets nor is born,'),
    L('وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ', 'Wa lam yakun lahoo kufuwan ahad', 'Nor is there to Him any equivalent."'),
  ];

  const RUKU = L('سُبْحَانَ رَبِّيَ الْعَظِيمِ', 'Subhaana rabbiyal-‘adheem', 'Glory be to my Lord, the Most Great.', { count: 3 });
  const SAMI = L('سَمِعَ اللهُ لِمَنْ حَمِدَهُ', 'Sami‘al-laahu liman hamidah', 'Allah hears the one who praises Him.', { label: 'While rising' });
  const RABBANA = L('رَبَّنَا وَلَكَ الْحَمْدُ', 'Rabbanaa wa lakal-hamd', 'Our Lord, and to You belongs all praise.', { label: 'Once standing' });
  const SUJOOD = L('سُبْحَانَ رَبِّيَ الْأَعْلَىٰ', 'Subhaana rabbiyal-a‘laa', 'Glory be to my Lord, the Most High.', { count: 3 });
  const BETWEEN = L('رَبِّ اغْفِرْ لِي', 'Rabbigh-fir lee', 'My Lord, forgive me.', { count: 2 });

  const TASHAHHUD = [
    L('التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ', 'At-tahiyyaatu lil-laahi was-salawaatu wat-tayyibaat',
      'All greetings, prayers and good words are for Allah.'),
    L('السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ', 'As-salaamu ‘alayka ayyuhan-nabiyyu wa rahmatul-laahi wa barakaatuh',
      'Peace be upon you, O Prophet, and the mercy of Allah and His blessings.'),
    L('السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللهِ الصَّالِحِينَ', 'As-salaamu ‘alaynaa wa ‘alaa ‘ibaadil-laahis-saaliheen',
      'Peace be upon us and upon the righteous servants of Allah.'),
    L('أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللهُ', 'Ash-hadu an laa ilaaha illal-laah',
      'I bear witness that there is no god but Allah,', { note: 'Raise your right index finger here.' }),
    L('وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', 'Wa ash-hadu anna Muhammadan ‘abduhu wa rasooluh',
      'and I bear witness that Muhammad is His servant and His Messenger.'),
  ];
  const SALAWAT = [
    L('اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ', 'Allaahumma salli ‘alaa Muhammadin wa ‘alaa aali Muhammad',
      'O Allah, send prayers on Muhammad and on the family of Muhammad,'),
    L('كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ', 'Kamaa sallayta ‘alaa Ibraaheema wa ‘alaa aali Ibraaheem, innaka Hameedun Majeed',
      'as You sent prayers on Ibrahim and the family of Ibrahim. You are Praiseworthy, Glorious.'),
    L('اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ', 'Allaahumma baarik ‘alaa Muhammadin wa ‘alaa aali Muhammad',
      'O Allah, bless Muhammad and the family of Muhammad,'),
    L('كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ', 'Kamaa baarakta ‘alaa Ibraaheema wa ‘alaa aali Ibraaheem, innaka Hameedun Majeed',
      'as You blessed Ibrahim and the family of Ibrahim. You are Praiseworthy, Glorious.'),
  ];
  const SALAM = L('السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ', 'As-salaamu ‘alaykum wa rahmatul-laah', 'Peace be upon you and the mercy of Allah.');

  const withLabel = (l, label) => Object.assign({}, l, { label });

  // ---------- Build the steps for a prayer of n rak'ahs ----------
  function buildPrayer(n) {
    const steps = [];
    const ord = ['', '1st', '2nd', '3rd', '4th'];
    for (let r = 1; r <= n; r++) {
      if (r === 1) {
        steps.push({ r, pose: 'takbir', title: 'Opening takbir',
          note: 'Stand facing the qibla. Make your intention in your heart, then raise your hands to your ears or shoulders.',
          lines: [TAKBIR] });
      }
      steps.push({ r, pose: 'qiyam', title: r === 1 ? 'Recite Al-Fatiha' : `Stand up for the ${ord[r]} rak‘ah`,
        note: r === 1 ? 'Place your right hand over your left on your chest.' : 'Say Allahu Akbar as you stand, then recite Al-Fatiha.',
        lines: [...(r > 1 ? [withLabel(TAKBIR, 'As you stand up')] : [TAAWWUDH]), ...FATIHA, AMEEN] });
      if (r <= 2) {
        steps.push({ r, pose: 'qiyam', title: 'Recite a short surah',
          note: `Only in the 1st and 2nd rak‘ahs. Any surah you know is fine. This one is ${r === 1 ? 'Al-Kawthar (108)' : 'Al-Ikhlas (112)'}.`,
          lines: r === 1 ? KAWTHAR : IKHLAS });
      }
      steps.push({ r, pose: 'ruku', title: 'Bow (ruku‘)',
        note: 'Bow with your back flat and your hands on your knees.',
        lines: [withLabel(TAKBIR, 'As you bow'), RUKU] });
      steps.push({ r, pose: 'itidal', title: 'Rise from bowing', note: 'Stand up straight, arms by your sides.', lines: [SAMI, RABBANA] });
      steps.push({ r, pose: 'sujood', title: 'First prostration (sujood)',
        note: 'Forehead and nose, both palms, both knees and your toes on the ground.',
        lines: [withLabel(TAKBIR, 'As you go down'), SUJOOD] });
      steps.push({ r, pose: 'jalsa', title: 'Sit between the prostrations',
        note: 'Sit up on your left foot, hands resting on your thighs.',
        lines: [withLabel(TAKBIR, 'As you sit up'), BETWEEN] });
      const last = r === n;
      const middle = r === 2 && n > 2;
      steps.push({ r, pose: 'sujood', title: 'Second prostration',
        note: last || middle ? 'Then sit up for the tashahhud.' : `Then say Allahu Akbar and stand up for the ${ord[r + 1]} rak‘ah.`,
        lines: [withLabel(TAKBIR, 'As you go down'), SUJOOD], endOfRakah: true });
      if (middle) {
        steps.push({ r, pose: 'tashahhud', title: 'First tashahhud',
          note: 'Sit and recite the tashahhud. Then say Allahu Akbar and stand up for the 3rd rak‘ah.',
          lines: [withLabel(TAKBIR, 'As you sit up'), ...TASHAHHUD] });
      }
      if (last) {
        steps.push({ r, pose: 'tashahhud', title: 'Final tashahhud', note: 'Sit and recite the tashahhud.',
          lines: [withLabel(TAKBIR, 'As you sit up'), ...TASHAHHUD] });
        steps.push({ r, pose: 'tashahhud', title: 'Send blessings on the Prophet ﷺ',
          note: 'Still sitting, recite the salawat (as-salat al-Ibrahimiyyah).', lines: SALAWAT });
        steps.push({ r, pose: 'salamR', title: 'Salam to the right', note: 'Turn your face to the right.', lines: [SALAM] });
        steps.push({ r, pose: 'salamL', title: 'Salam to the left', note: 'Turn your face to the left. Your prayer is complete.', lines: [SALAM], done: true });
      }
    }
    return steps;
  }

  const PRAYER_LIST = [
    { k: 'fajr', en: 'Fajr', rakahs: 2 },
    { k: 'dhuhr', en: 'Dhuhr', rakahs: 4 },
    { k: 'asr', en: 'Asr', rakahs: 4 },
    { k: 'maghrib', en: 'Maghrib', rakahs: 3 },
    { k: 'isha', en: 'Isha', rakahs: 4 },
  ];

  // ---------- Wudu ----------
  const WUDU = {
    verse: {
      title: 'Quran, Al-Ma‘idah 5:6',
      ar: 'يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓاْ إِذَا قُمۡتُمۡ إِلَى ٱلصَّلَوٰةِ فَٱغۡسِلُواْ وُجُوهَكُمۡ وَأَيۡدِيَكُمۡ إِلَى ٱلۡمَرَافِقِ وَٱمۡسَحُواْ بِرُءُوسِكُمۡ وَأَرۡجُلَكُمۡ إِلَى ٱلۡكَعۡبَيۡنِ',
      mean: 'O you who have believed, when you rise to [perform] prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles.',
      src: 'Sahih International translation',
    },
    before: [
      { title: 'Intention (niyyah)', mean: 'Intend in your heart that you are making wudu for Allah. You don’t need to say it out loud.' },
      { title: 'Say Bismillah', ar: 'بِسْمِ اللهِ', say: 'Bismil-laah', mean: 'In the name of Allah.',
        src: 'Sunnah according to most scholars. The Hanbali school holds it obligatory when you remember it.' },
    ],
    steps: [
      { t: 'Wash your hands', d: 'Wash both hands up to the wrists, between the fingers.', n: 3 },
      { t: 'Rinse your mouth', d: 'Take water into your mouth with your right hand, swirl it and spit it out.', n: 3 },
      { t: 'Clean your nose', d: 'Sniff water into your nose with your right hand, then blow it out with your left hand.', n: 3 },
      { t: 'Wash your face', d: 'From your hairline to your chin, and from ear to ear.', n: 3, fard: true },
      { t: 'Wash your arms', d: 'From the fingertips up to and including the elbows. Right arm first, then left.', n: 3, fard: true },
      { t: 'Wipe your head', d: 'With wet hands, wipe from the front of your head to the back, then back to the front.', n: 1, fard: true },
      { t: 'Wipe your ears', d: 'Index fingers inside the ears, thumbs behind them, using the water from wiping your head.', n: 1 },
      { t: 'Wash your feet', d: 'Up to and including the ankles, and between the toes. Right foot first, then left.', n: 3, fard: true },
    ],
    after: [
      { title: 'The testimony', ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        say: 'Ash-hadu an laa ilaaha illal-laahu wahdahu laa shareeka lah, wa ash-hadu anna Muhammadan ‘abduhu wa rasooluh',
        mean: 'I bear witness that there is no god but Allah alone, with no partner, and I bear witness that Muhammad is His servant and Messenger.',
        src: 'Sahih Muslim 234: the eight gates of Paradise are opened for whoever says this after doing wudu well.' },
      { title: 'Then add', ar: 'اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ، وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
        say: 'Allaahumma-j‘alnee minat-tawwaabeen, waj-‘alnee minal-mutatahhireen',
        mean: 'O Allah, make me among those who repent often, and make me among those who purify themselves.',
        src: 'Jami‘ at-Tirmidhi 55. Al-Albani graded it sahih; some scholars consider its chain weak.' },
    ],
    afterNote: 'You may see "waj‘alnee min ‘ibaadikas-saaliheen" added at the end. That line isn’t in these hadith, so it’s left out here.',
    breaks: [
      'Using the bathroom (urine or stool). Clean yourself, then redo wudu.',
      'Passing wind.',
      'Deep sleep.',
      'Madhy (the clear fluid that can come with arousal). Wash the area and redo wudu.',
    ],
    ghusl: [
      'After sexual intercourse, even without ejaculation.',
      'After any ejaculation of semen, including a wet dream.',
      'For women, when menstruation or post-childbirth bleeding ends.',
    ],
  };

  root.LEARN = { buildPrayer, PRAYER_LIST, WUDU };
})(this);
