import { MushroomIdea } from './types';

export function buildMushroomPrompt(mushroom: MushroomIdea): string {
  const prompt = `A beautiful watercolor painting of a ${mushroom.capSize.toLowerCase()} mushroom with a ${mushroom.capType.toLowerCase()} ${mushroom.capColor.toLowerCase()} cap and a ${mushroom.stockType.toLowerCase()} ${mushroom.stockColor.toLowerCase()} stem. The scene features ${mushroom.foregroundAccent.toLowerCase()} in the foreground and ${mushroom.backgroundAccent.toLowerCase()} in the background. The overall background color is ${mushroom.backgroundColor.toLowerCase()}. Painted in a soft, flowing watercolor style with gentle color bleeds and artistic brushstrokes. The composition should be vertical with a 2.5:3.5 aspect ratio, perfect for a collectible art card.`;

  return prompt;
}