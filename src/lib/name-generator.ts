import { Surname, SURNAMES } from '../data/surnames';
import { GivenNameChar, GIVEN_NAME_CHARS } from '../data/given-names';
import { HistoricalFigure, HISTORICAL_FIGURES } from '../data/historical-figures';
import { getFullPinyin } from './pinyin';

export interface NameInput {
  englishName?: string;
  gender: 'male' | 'female' | 'neutral';
  categories: string[];
  count?: number;
  // 会员专属高级筛选参数
  birthDate?: string;
  wuxingPreference?: 'wood' | 'fire' | 'earth' | 'metal' | 'water';
  yinyangPreference?: 'yin' | 'yang' | 'balanced' | 'none';
}

export interface GeneratedName {
  id: string;
  surname: Surname;
  givenName: GivenNameChar[];
  fullName: string;
  pinyin: string;
  meaning: string;
  culturalNote: string;
  historicalFigures?: HistoricalFigure[];
  birthDate?: string;
}

function calculateYangPercentage(fullName: string): number {
  const charCodes = [...fullName].map(c => c.charCodeAt(0));
  const strokeSum = charCodes.reduce((acc, code) => acc + (code % 12 + 3), 0);
  
  let yangPercentage = 40 + (strokeSum % 5) * 10;
  if (yangPercentage > 70) yangPercentage = 70;
  if (yangPercentage < 30) yangPercentage = 30;
  return yangPercentage;
}

export function generateNames(input: NameInput): GeneratedName[] {
  const count = input.count || 3;
  const results: GeneratedName[] = [];
  
  // Filter given names based on input criteria
  let possibleChars = GIVEN_NAME_CHARS.filter(char => {
    // Check gender
    if (char.gender !== 'neutral' && char.gender !== input.gender) return false;
    
    // Check categories
    if (input.categories.length > 0) {
      const hasMatchingCategory = input.categories.some(cat => char.categories.includes(cat));
      if (!hasMatchingCategory) return false;
    }

    // 会员高级筛选：五行期望属性
    if (input.wuxingPreference && input.wuxingPreference !== 'none' as any) {
      if (char.element !== input.wuxingPreference) return false;
    }
    
    return true;
  });
  
  // If no matching chars found (due to category + wuxing clash), fallback but preserve gender & wuxing
  if (possibleChars.length === 0) {
    possibleChars = GIVEN_NAME_CHARS.filter(char => {
      if (char.gender !== 'neutral' && char.gender !== input.gender) return false;
      if (input.wuxingPreference && input.wuxingPreference !== 'none' as any) {
        if (char.element !== input.wuxingPreference) return false;
      }
      return true;
    });
  }

  // Final fallback to gender only
  if (possibleChars.length === 0) {
    possibleChars = GIVEN_NAME_CHARS.filter(char => char.gender === 'neutral' || char.gender === input.gender);
  }
 
  for (let i = 0; i < count; i++) {
    // 1. Pick a surname randomly
    const surnameIndex = Math.floor(Math.random() * SURNAMES.length);
    const surname = SURNAMES[surnameIndex];
    
    // 2. Pick given name characters (apply retry loop for Yin-Yang balance if preferred)
    let givenName: GivenNameChar[] = [];
    let fullName = '';
    let yangPercentage = 50;
    let matchesYinyang = false;
    let attempts = 0;

    while (!matchesYinyang && attempts < 15) {
      givenName = [];
      const givenNameLen = Math.random() > 0.15 ? 2 : 1;
      
      for (let j = 0; j < givenNameLen; j++) {
        const charIndex = Math.floor(Math.random() * possibleChars.length);
        givenName.push(possibleChars[charIndex]);
      }
      
      fullName = surname.character + givenName.map(c => c.character).join('');
      yangPercentage = calculateYangPercentage(fullName);
      
      if (!input.yinyangPreference || input.yinyangPreference === 'none') {
        matchesYinyang = true;
      } else if (input.yinyangPreference === 'balanced') {
        matchesYinyang = (yangPercentage === 50);
      } else if (input.yinyangPreference === 'yang') {
        matchesYinyang = (yangPercentage > 50);
      } else if (input.yinyangPreference === 'yin') {
        matchesYinyang = (yangPercentage < 50);
      }
      
      attempts++;
    }
    
    const pinyin = getFullPinyin(fullName);
    
    // 3. Construct meaning
    const givenNameMeaning = givenName.map(c => c.meaning).join(' and ');
    const meaning = `${surname.meaning} (Family) + ${givenNameMeaning} (Given)`;
    
    // 4. Find related historical figures (at most 2: one surname match, one given name virtue match)
    const relatedFigures: HistoricalFigure[] = [];
    
    // 4a. Find one figure from the same family clan (Surname match)
    const surnameMatch = HISTORICAL_FIGURES.find(fig => fig.name.startsWith(surname.character));
    if (surnameMatch) {
      relatedFigures.push(surnameMatch);
    }
    
    // 4b. Find one figure matching the character virtues (Given name match)
    const givenNameMatch = HISTORICAL_FIGURES.find(fig => 
      (!surnameMatch || fig.name !== surnameMatch.name) &&
      givenName.some(char => fig.relatedChars.includes(char.character))
    );
    if (givenNameMatch) {
      relatedFigures.push(givenNameMatch);
    }
    
    // 5. Build cultural note
    const categoriesMention = Array.from(new Set(givenName.flatMap(c => c.categories))).join(', ');
    const culturalNote = `This name reflects values of ${categoriesMention}. The elements represented are ${givenName.map(c => c.element).join(' and ')}.`;
    
    // 6. Generate a stable URL-safe ID
    const id = Buffer.from(encodeURIComponent(fullName)).toString('base64').replace(/=/g, '');
    
    results.push({
      id,
      surname,
      givenName,
      fullName,
      pinyin,
      meaning,
      culturalNote,
      historicalFigures: relatedFigures.length > 0 ? relatedFigures : undefined,
      birthDate: input.birthDate,
    });
  }
  
  return results;
}
