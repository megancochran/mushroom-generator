import { MushroomAttribute } from './types';

export const mushroomAttributes: MushroomAttribute = {
  capTypes: ['Smooth', 'Bumpy'],
  capSizes: ['Wide & Flat', 'Narrow & Pointed', 'Wide & Pointed', 'Narrow & Flat'],
  capColors: ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Purple', 'Pink', 'Brown'],
  stockTypes: ['Tutu', 'Bumpy', 'Smooth'],
  stockSizes: ['Long & Thin', 'Short & Thick', 'Long & Thick', 'Short & Thin'],
  stockColors: ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Purple', 'Pink', 'Brown', 'Gray'],
  foregroundAccents: ['Cattails', 'Grass', 'Rocks', 'Moss', 'Ferns', 'Flowers', 'Puddle'],
  backgroundAccents: ['Tree', 'Bubbles', 'Stars', 'Vines', 'Clouds', 'Mountains', 'Sky'],
  backgroundColors: ['White', 'Black', 'Gray', 'Brown', 'Green', 'Blue', 'Purple', 'Pink', 'Orange', 'Yellow']
};

export const getRandomElement = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};