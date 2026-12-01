// Quran API Service - Fetches data from Quran.com API
import { surahsMeta, SurahMeta } from '@/data/fullQuranData';

export interface AyahData {
  number: number;
  text: string;
  translation: string;
}

export interface SurahData extends SurahMeta {
  ayahs: AyahData[];
}

const QURAN_API_BASE = 'https://api.quran.com/api/v4';

// Get all surah metadata (from local data for speed)
export const getAllSurahs = (): SurahMeta[] => {
  return surahsMeta;
};

// Fetch ayahs for a specific surah from Quran.com API
export const fetchSurahAyahs = async (surahNumber: number): Promise<AyahData[]> => {
  try {
    // Fetch Arabic text (Uthmani script)
    const arabicResponse = await fetch(
      `${QURAN_API_BASE}/quran/verses/uthmani?chapter_number=${surahNumber}`
    );
    const arabicData = await arabicResponse.json();
    
    // Fetch English translation (Sahih International - translation_id 131)
    const translationResponse = await fetch(
      `${QURAN_API_BASE}/quran/translations/131?chapter_number=${surahNumber}`
    );
    const translationData = await translationResponse.json();

    const ayahs: AyahData[] = arabicData.verses.map((verse: any, index: number) => ({
      number: index + 1,
      text: verse.text_uthmani,
      translation: translationData.translations[index]?.text?.replace(/<[^>]*>/g, '') || '',
    }));

    return ayahs;
  } catch (error) {
    console.error('Error fetching surah ayahs:', error);
    return [];
  }
};

// Audio reciters configuration
export interface Reciter {
  id: string;
  name: string;
  nameArabic: string;
  style: string;
  audioBaseUrl: string;
}

export const reciters: Reciter[] = [
  {
    id: 'mishari',
    name: 'Mishary Rashid Alafasy',
    nameArabic: 'مشاري راشد العفاسي',
    style: 'Murattal',
    audioBaseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy',
  },
  {
    id: 'abdulbasit',
    name: 'Abdul Basit Abdul Samad',
    nameArabic: 'عبد الباسط عبد الصمد',
    style: 'Murattal',
    audioBaseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.abdulbasitmurattal',
  },
  {
    id: 'sudais',
    name: 'Abdur-Rahman As-Sudais',
    nameArabic: 'عبد الرحمن السديس',
    style: 'Murattal',
    audioBaseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.abdurrahmaansudais',
  },
  {
    id: 'shuraim',
    name: 'Saud Al-Shuraim',
    nameArabic: 'سعود الشريم',
    style: 'Murattal',
    audioBaseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.saaborshuraim',
  },
  {
    id: 'husary',
    name: 'Mahmoud Khalil Al-Husary',
    nameArabic: 'محمود خليل الحصري',
    style: 'Murattal',
    audioBaseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.husary',
  },
];

// Get ayah audio URL
export const getAyahAudioUrl = (reciterId: string, ayahNumberGlobal: number): string => {
  const reciter = reciters.find(r => r.id === reciterId) || reciters[0];
  return `${reciter.audioBaseUrl}/${ayahNumberGlobal}.mp3`;
};

// Calculate global ayah number (1-6236)
export const calculateGlobalAyahNumber = (surahNumber: number, ayahNumber: number): number => {
  let globalNumber = 0;
  for (let i = 0; i < surahNumber - 1; i++) {
    globalNumber += surahsMeta[i].ayahCount;
  }
  return globalNumber + ayahNumber;
};
