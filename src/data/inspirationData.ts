// Daily Islamic Inspiration Database
export interface Inspiration {
  id: string;
  type: 'hadith' | 'verse' | 'quote';
  textArabic: string;
  textEnglish: string;
  source: string;
  sourceArabic: string;
}

export const inspirations: Inspiration[] = [
  {
    id: '1',
    type: 'hadith',
    textArabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    textEnglish: 'The best among you are those who learn the Quran and teach it.',
    source: 'Sahih Al-Bukhari',
    sourceArabic: 'صحيح البخاري',
  },
  {
    id: '2',
    type: 'verse',
    textArabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    textEnglish: 'Indeed, with hardship comes ease.',
    source: 'Surah Ash-Sharh 94:6',
    sourceArabic: 'سورة الشرح ٩٤:٦',
  },
  {
    id: '3',
    type: 'hadith',
    textArabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ',
    textEnglish: 'Whoever takes a path seeking knowledge, Allah makes easy for him the path to Paradise.',
    source: 'Sahih Muslim',
    sourceArabic: 'صحيح مسلم',
  },
  {
    id: '4',
    type: 'verse',
    textArabic: 'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ',
    textEnglish: 'And We have certainly made the Quran easy for remembrance, so is there any who will remember?',
    source: 'Surah Al-Qamar 54:17',
    sourceArabic: 'سورة القمر ٥٤:١٧',
  },
  {
    id: '5',
    type: 'hadith',
    textArabic: 'الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ',
    textEnglish: 'The one who is proficient in the Quran will be with the noble and righteous angels.',
    source: 'Sahih Al-Bukhari & Muslim',
    sourceArabic: 'صحيح البخاري ومسلم',
  },
  {
    id: '6',
    type: 'verse',
    textArabic: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
    textEnglish: 'Read in the name of your Lord who created.',
    source: 'Surah Al-Alaq 96:1',
    sourceArabic: 'سورة العلق ٩٦:١',
  },
  {
    id: '7',
    type: 'hadith',
    textArabic: 'إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ',
    textEnglish: 'When a person dies, their deeds end except for three: continuous charity, beneficial knowledge, or a righteous child who prays for them.',
    source: 'Sahih Muslim',
    sourceArabic: 'صحيح مسلم',
  },
  {
    id: '8',
    type: 'verse',
    textArabic: 'وَاتَّقُوا اللَّهَ وَيُعَلِّمُكُمُ اللَّهُ',
    textEnglish: 'And fear Allah, and Allah will teach you.',
    source: 'Surah Al-Baqarah 2:282',
    sourceArabic: 'سورة البقرة ٢:٢٨٢',
  },
  {
    id: '9',
    type: 'hadith',
    textArabic: 'اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ',
    textEnglish: 'Recite the Quran, for it will come as an intercessor for its companions on the Day of Resurrection.',
    source: 'Sahih Muslim',
    sourceArabic: 'صحيح مسلم',
  },
  {
    id: '10',
    type: 'verse',
    textArabic: 'رَبِّ زِدْنِي عِلْمًا',
    textEnglish: 'My Lord, increase me in knowledge.',
    source: 'Surah Ta-Ha 20:114',
    sourceArabic: 'سورة طه ٢٠:١١٤',
  },
  {
    id: '11',
    type: 'hadith',
    textArabic: 'الْقُرْآنُ شَافِعٌ مُشَفَّعٌ، وَمَاحِلٌ مُصَدَّقٌ',
    textEnglish: 'The Quran is an intercessor whose intercession is accepted and a credible witness.',
    source: 'Sahih Ibn Hibban',
    sourceArabic: 'صحيح ابن حبان',
  },
  {
    id: '12',
    type: 'verse',
    textArabic: 'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِلْمُؤْمِنِينَ',
    textEnglish: 'And We send down of the Quran that which is healing and mercy for the believers.',
    source: 'Surah Al-Isra 17:82',
    sourceArabic: 'سورة الإسراء ١٧:٨٢',
  },
  {
    id: '13',
    type: 'hadith',
    textArabic: 'تَعَلَّمُوا الْقُرْآنَ وَاقْرَءُوهُ',
    textEnglish: 'Learn the Quran and recite it.',
    source: 'Musnad Ahmad',
    sourceArabic: 'مسند أحمد',
  },
  {
    id: '14',
    type: 'verse',
    textArabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ',
    textEnglish: 'So remember Me; I will remember you.',
    source: 'Surah Al-Baqarah 2:152',
    sourceArabic: 'سورة البقرة ٢:١٥٢',
  },
  {
    id: '15',
    type: 'quote',
    textArabic: 'التجويد حلية التلاوة وزينة القراءة',
    textEnglish: 'Tajweed is the adornment of recitation and the beauty of reading.',
    source: 'Islamic Scholars',
    sourceArabic: 'علماء الإسلام',
  },
  {
    id: '16',
    type: 'hadith',
    textArabic: 'يُقَالُ لِصَاحِبِ الْقُرْآنِ: اقْرَأْ وَارْتَقِ وَرَتِّلْ كَمَا كُنْتَ تُرَتِّلُ فِي الدُّنْيَا',
    textEnglish: 'It will be said to the companion of the Quran: Read and ascend, reciting as you used to recite in the world.',
    source: 'Sunan Abu Dawud',
    sourceArabic: 'سنن أبو داود',
  },
  {
    id: '17',
    type: 'verse',
    textArabic: 'هَذَا بَيَانٌ لِلنَّاسِ وَهُدًى وَمَوْعِظَةٌ لِلْمُتَّقِينَ',
    textEnglish: 'This is a clear statement to the people and guidance and instruction for those conscious of Allah.',
    source: 'Surah Aal-Imran 3:138',
    sourceArabic: 'سورة آل عمران ٣:١٣٨',
  },
  {
    id: '18',
    type: 'hadith',
    textArabic: 'مَثَلُ الْمُؤْمِنِ الَّذِي يَقْرَأُ الْقُرْآنَ مَثَلُ الْأُتْرُجَّةِ رِيحُهَا طَيِّبٌ وَطَعْمُهَا طَيِّبٌ',
    textEnglish: 'The example of a believer who recites the Quran is like a citrus fruit whose fragrance is sweet and whose taste is sweet.',
    source: 'Sahih Al-Bukhari & Muslim',
    sourceArabic: 'صحيح البخاري ومسلم',
  },
  {
    id: '19',
    type: 'verse',
    textArabic: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',
    textEnglish: 'And recite the Quran with measured recitation.',
    source: 'Surah Al-Muzzammil 73:4',
    sourceArabic: 'سورة المزمل ٧٣:٤',
  },
  {
    id: '20',
    type: 'quote',
    textArabic: 'من أراد الدنيا فعليه بالعلم، ومن أراد الآخرة فعليه بالعلم',
    textEnglish: 'Whoever desires this world should seek knowledge, and whoever desires the Hereafter should seek knowledge.',
    source: 'Imam Al-Shafi\'i',
    sourceArabic: 'الإمام الشافعي',
  },
  {
    id: '21',
    type: 'verse',
    textArabic: 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ',
    textEnglish: 'Indeed, it is We who sent down the Quran and indeed, We will be its guardian.',
    source: 'Surah Al-Hijr 15:9',
    sourceArabic: 'سورة الحجر ١٥:٩',
  },
];

export const getDailyInspiration = (): Inspiration => {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  const index = dayOfYear % inspirations.length;
  return inspirations[index];
};
