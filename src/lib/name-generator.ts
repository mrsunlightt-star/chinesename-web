import { Surname, SURNAMES } from '../data/surnames';
import { GivenNameChar, GIVEN_NAME_CHARS } from '../data/given-names';
import { HistoricalFigure, HISTORICAL_FIGURES } from '../data/historical-figures';
import { getFullPinyin } from './pinyin';

export interface NameInput {
  englishName?: string;
  gender: 'male' | 'female' | 'neutral';
  categories: string[];
  count?: number;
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
    
    return true;
  });
  
  // If no matching chars found, fallback to all characters that match gender
  if (possibleChars.length === 0) {
    possibleChars = GIVEN_NAME_CHARS.filter(char => char.gender === 'neutral' || char.gender === input.gender);
  }

  for (let i = 0; i < count; i++) {
    // 1. Pick a surname randomly
    const surnameIndex = Math.floor(Math.random() * SURNAMES.length);
    const surname = SURNAMES[surnameIndex];
    
    // 2. Pick given name characters (mostly 2 characters, sometimes 1)
    const givenNameLen = Math.random() > 0.15 ? 2 : 1;
    const givenName: GivenNameChar[] = [];
    
    for (let j = 0; j < givenNameLen; j++) {
      const charIndex = Math.floor(Math.random() * possibleChars.length);
      givenName.push(possibleChars[charIndex]);
    }
    
    const fullName = surname.character + givenName.map(c => c.character).join('');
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
    });
  }
  
  return results;
}
