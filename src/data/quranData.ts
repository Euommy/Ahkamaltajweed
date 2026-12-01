// Sample Quran data - first few surahs with some ayahs
export interface Ayah {
  number: number;
  text: string;
  translation: string;
}

export interface Surah {
  number: number;
  name: string;
  nameArabic: string;
  englishName: string;
  ayahCount: number;
  revelationType: 'Meccan' | 'Medinan';
  ayahs: Ayah[];
}

export const surahs: Surah[] = [
  {
    number: 1,
    name: 'Al-Fatihah',
    nameArabic: 'الفاتحة',
    englishName: 'The Opening',
    ayahCount: 7,
    revelationType: 'Meccan',
    ayahs: [
      { number: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', translation: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.' },
      { number: 2, text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', translation: 'All praise is due to Allah, Lord of the worlds.' },
      { number: 3, text: 'الرَّحْمَٰنِ الرَّحِيمِ', translation: 'The Entirely Merciful, the Especially Merciful.' },
      { number: 4, text: 'مَالِكِ يَوْمِ الدِّينِ', translation: 'Sovereign of the Day of Recompense.' },
      { number: 5, text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', translation: 'It is You we worship and You we ask for help.' },
      { number: 6, text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', translation: 'Guide us to the straight path.' },
      { number: 7, text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', translation: 'The path of those upon whom You have bestowed favor, not of those who have evoked Your anger or of those who are astray.' },
    ],
  },
  {
    number: 2,
    name: 'Al-Baqarah',
    nameArabic: 'البقرة',
    englishName: 'The Cow',
    ayahCount: 286,
    revelationType: 'Medinan',
    ayahs: [
      { number: 1, text: 'الم', translation: 'Alif, Lam, Meem.' },
      { number: 2, text: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ', translation: 'This is the Book about which there is no doubt, a guidance for those conscious of Allah.' },
      { number: 3, text: 'الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ', translation: 'Who believe in the unseen, establish prayer, and spend out of what We have provided for them.' },
      { number: 255, text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ', translation: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep.' },
      { number: 256, text: 'لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ', translation: 'There shall be no compulsion in religion. The right course has become clear from the wrong.' },
    ],
  },
  {
    number: 3,
    name: 'Aal-Imran',
    nameArabic: 'آل عمران',
    englishName: 'Family of Imran',
    ayahCount: 200,
    revelationType: 'Medinan',
    ayahs: [
      { number: 1, text: 'الم', translation: 'Alif, Lam, Meem.' },
      { number: 2, text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ', translation: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence.' },
      { number: 3, text: 'نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ وَأَنزَلَ التَّوْرَاةَ وَالْإِنجِيلَ', translation: 'He has sent down upon you the Book in truth, confirming what was before it. And He revealed the Torah and the Gospel.' },
    ],
  },
  {
    number: 36,
    name: 'Ya-Sin',
    nameArabic: 'يس',
    englishName: 'Ya Sin',
    ayahCount: 83,
    revelationType: 'Meccan',
    ayahs: [
      { number: 1, text: 'يس', translation: 'Ya, Sin.' },
      { number: 2, text: 'وَالْقُرْآنِ الْحَكِيمِ', translation: 'By the wise Quran.' },
      { number: 3, text: 'إِنَّكَ لَمِنَ الْمُرْسَلِينَ', translation: 'Indeed you, are among the messengers.' },
      { number: 4, text: 'عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ', translation: 'On a straight path.' },
    ],
  },
  {
    number: 55,
    name: 'Ar-Rahman',
    nameArabic: 'الرحمن',
    englishName: 'The Beneficent',
    ayahCount: 78,
    revelationType: 'Medinan',
    ayahs: [
      { number: 1, text: 'الرَّحْمَٰنُ', translation: 'The Most Merciful.' },
      { number: 2, text: 'عَلَّمَ الْقُرْآنَ', translation: 'Taught the Quran.' },
      { number: 3, text: 'خَلَقَ الْإِنسَانَ', translation: 'Created man.' },
      { number: 4, text: 'عَلَّمَهُ الْبَيَانَ', translation: 'And taught him eloquence.' },
      { number: 13, text: 'فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ', translation: 'So which of the favors of your Lord would you deny?' },
    ],
  },
  {
    number: 112,
    name: 'Al-Ikhlas',
    nameArabic: 'الإخلاص',
    englishName: 'The Sincerity',
    ayahCount: 4,
    revelationType: 'Meccan',
    ayahs: [
      { number: 1, text: 'قُلْ هُوَ اللَّهُ أَحَدٌ', translation: 'Say, "He is Allah, the One.' },
      { number: 2, text: 'اللَّهُ الصَّمَدُ', translation: 'Allah, the Eternal Refuge.' },
      { number: 3, text: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', translation: 'He neither begets nor is born.' },
      { number: 4, text: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', translation: 'Nor is there to Him any equivalent."' },
    ],
  },
  {
    number: 113,
    name: 'Al-Falaq',
    nameArabic: 'الفلق',
    englishName: 'The Daybreak',
    ayahCount: 5,
    revelationType: 'Meccan',
    ayahs: [
      { number: 1, text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', translation: 'Say, "I seek refuge in the Lord of daybreak.' },
      { number: 2, text: 'مِن شَرِّ مَا خَلَقَ', translation: 'From the evil of that which He created.' },
      { number: 3, text: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', translation: 'And from the evil of darkness when it settles.' },
      { number: 4, text: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', translation: 'And from the evil of the blowers in knots.' },
      { number: 5, text: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', translation: 'And from the evil of an envier when he envies."' },
    ],
  },
  {
    number: 114,
    name: 'An-Nas',
    nameArabic: 'الناس',
    englishName: 'Mankind',
    ayahCount: 6,
    revelationType: 'Meccan',
    ayahs: [
      { number: 1, text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', translation: 'Say, "I seek refuge in the Lord of mankind.' },
      { number: 2, text: 'مَلِكِ النَّاسِ', translation: 'The Sovereign of mankind.' },
      { number: 3, text: 'إِلَٰهِ النَّاسِ', translation: 'The God of mankind.' },
      { number: 4, text: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', translation: 'From the evil of the retreating whisperer.' },
      { number: 5, text: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', translation: 'Who whispers in the breasts of mankind.' },
      { number: 6, text: 'مِنَ الْجِنَّةِ وَالنَّاسِ', translation: 'From among the jinn and mankind."' },
    ],
  },
];

export const getDailyVerse = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  const allAyahs: { surah: Surah; ayah: Ayah }[] = [];
  
  surahs.forEach(surah => {
    surah.ayahs.forEach(ayah => {
      allAyahs.push({ surah, ayah });
    });
  });
  
  const index = dayOfYear % allAyahs.length;
  return allAyahs[index];
};
