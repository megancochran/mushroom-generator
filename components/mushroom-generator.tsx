'use client';

import { useState } from 'react';
import { MushroomIdea } from '@/lib/types';
import { mushroomAttributes, getRandomElement } from '@/lib/mushroom-data';
import { getColorVariant } from '@/lib/utils';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { MushroomCard } from './mushroom-card';
import { SavedMushroomsList } from './saved-mushrooms-list';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Sparkles, Save, RefreshCw, Layers } from 'lucide-react';

export function MushroomGenerator() {
  const [currentMushroom, setCurrentMushroom] = useState<MushroomIdea | null>(null);
  const [savedMushrooms, setSavedMushrooms] = useLocalStorage<MushroomIdea[]>('saved-mushrooms', []);

  const createMushroomIdea = (idSuffix: number = 0): MushroomIdea => {
    const capColor = getRandomElement(mushroomAttributes.capColors);
    const stockColor = getRandomElement(mushroomAttributes.stockColors);
    const backgroundColor = getRandomElement(mushroomAttributes.backgroundColors);

    return {
      id: Date.now().toString() + (idSuffix > 0 ? `-${idSuffix}` : ''),
      capType: getRandomElement(mushroomAttributes.capTypes),
      capSize: getRandomElement(mushroomAttributes.capSizes),
      capColor: capColor,
      capColorHex: getColorVariant(capColor),
      stockType: getRandomElement(mushroomAttributes.stockTypes),
      stockSize: getRandomElement(mushroomAttributes.stockSizes),
      stockColor: stockColor,
      stockColorHex: getColorVariant(stockColor),
      foregroundAccent: getRandomElement(mushroomAttributes.foregroundAccents),
      backgroundAccent: getRandomElement(mushroomAttributes.backgroundAccents),
      backgroundColor: backgroundColor,
      backgroundColorHex: getColorVariant(backgroundColor),
      createdAt: new Date(),
    };
  };

  const generateMushroom = () => {
    const newMushroom = createMushroomIdea();
    setCurrentMushroom(newMushroom);
  };

  const generateAndSaveMultiple = () => {
    const newMushrooms: MushroomIdea[] = [];
    for (let i = 0; i < 10; i++) {
      newMushrooms.push(createMushroomIdea(i));
    }
    setSavedMushrooms([...savedMushrooms, ...newMushrooms]);
    // Set the last generated mushroom as the current one
    setCurrentMushroom(newMushrooms[newMushrooms.length - 1]);
  };

  const saveMushroom = () => {
    if (currentMushroom) {
      setSavedMushrooms([...savedMushrooms, currentMushroom]);
    }
  };

  const deleteMushroom = (id: string) => {
    setSavedMushrooms(savedMushrooms.filter(m => m.id !== id));
  };

  const generateImage = async (mushroom: MushroomIdea) => {
    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mushroom }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate image');
      }

      const data = await response.json();

      // Update the mushroom with the generated image
      const updatedMushrooms = savedMushrooms.map(m =>
        m.id === mushroom.id
          ? { ...m, generatedImageBase64: data.imageBase64 }
          : m
      );
      setSavedMushrooms(updatedMushrooms);

      // Also update current mushroom if it matches
      if (currentMushroom && currentMushroom.id === mushroom.id) {
        setCurrentMushroom({ ...currentMushroom, generatedImageBase64: data.imageBase64 });
      }
    } catch (error) {
      console.error('Error generating image:', error);
      alert('Failed to generate image. Please make sure your OpenAI API key is configured.');
    }
  };

  const isMushroomSaved = currentMushroom ?
    savedMushrooms.some(m => m.id === currentMushroom.id) : false;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Mushroom Painting Idea Generator</h1>
        <p className="text-muted-foreground">Generate random mushroom painting ideas for your artistic inspiration</p>
      </div>

      <div className="space-y-8">
        <div className="flex flex-col items-center space-y-6">
          {!currentMushroom ? (
            <div className="w-full max-w-2xl">
              <Card className="p-12">
                <div className="text-center space-y-4">
                  <Sparkles className="w-16 h-16 mx-auto text-muted-foreground" />
                  <h2 className="text-2xl font-semibold">Ready to Generate?</h2>
                  <p className="text-muted-foreground">Click the button below to generate your first mushroom painting idea!</p>
                </div>
              </Card>
            </div>
          ) : (
            <div className="w-full max-w-2xl">
              <MushroomCard mushroom={currentMushroom} title="Current Mushroom Idea" />
            </div>
          )}

          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              onClick={generateMushroom}
              className="gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              {currentMushroom ? 'Generate New' : 'Generate Mushroom Idea'}
            </Button>

            {currentMushroom && !isMushroomSaved && (
              <Button
                size="lg"
                variant="secondary"
                onClick={saveMushroom}
                className="gap-2"
              >
                <Save className="w-4 h-4" />
                Save This Idea
              </Button>
            )}

            {currentMushroom && isMushroomSaved && (
              <Button
                size="lg"
                variant="secondary"
                disabled
                className="gap-2"
              >
                <Save className="w-4 h-4" />
                Already Saved
              </Button>
            )}

            <Button
              size="lg"
              variant="outline"
              onClick={generateAndSaveMultiple}
              className="gap-2"
            >
              <Layers className="w-4 h-4" />
              Generate & Save 10
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Saved Mushroom Ideas</h2>
          <SavedMushroomsList
            mushrooms={savedMushrooms}
            onDelete={deleteMushroom}
            onGenerateImage={generateImage}
          />
        </div>
      </div>
    </div>
  );
}

import { Card } from '@/components/ui/card';