import React from 'react';

export interface NavLink {
  name: string;
  path: string;
}

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  arabicName: string; // Keeping for display purposes if needed specially
  description: string;
  descriptionAr: string;
  category: 'Premium' | 'Organic' | 'Stuffed';
  categoryAr: string;
  image: string;
}

export interface ValueProp {
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  icon: React.ElementType;
}

export interface Stat {
  label: string;
  labelAr: string;
  value: string;
  valueAr: string;
}

export type Language = 'ar' | 'en';
export type Direction = 'rtl' | 'ltr';

export interface LanguageContextType {
  language: Language;
  direction: Direction;
  toggleLanguage: () => void;
  t: (key: string) => string;
}
