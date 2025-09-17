export interface MushroomIdea {
  id: string;
  capType: string;
  capSize: string;
  capColor: string;
  capColorHex: string;
  stockType: string;
  stockSize: string;
  stockColor: string;
  stockColorHex: string;
  foregroundAccent: string;
  backgroundAccent: string;
  backgroundColor: string;
  backgroundColorHex: string;
  createdAt: Date;
}

export type MushroomAttribute = {
  capTypes: string[];
  capSizes: string[];
  capColors: string[];
  stockTypes: string[];
  stockSizes: string[];
  stockColors: string[];
  foregroundAccents: string[];
  backgroundAccents: string[];
  backgroundColors: string[];
};