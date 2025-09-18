'use client';

import { MushroomIdea } from '@/lib/types';
import { MushroomCard } from './mushroom-card';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

interface SavedMushroomsListProps {
  mushrooms: MushroomIdea[];
  onDelete: (id: string) => void;
  onGenerateImage: (mushroom: MushroomIdea) => Promise<void>;
}

export function SavedMushroomsList({ mushrooms, onDelete, onGenerateImage }: SavedMushroomsListProps) {
  if (mushrooms.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No saved mushroom ideas yet.</p>
        <p className="text-sm mt-2">Generate and save your first mushroom idea to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {mushrooms.map((mushroom) => (
        <div key={mushroom.id} className="relative group">
          <MushroomCard
            mushroom={mushroom}
            title={`Saved #${mushrooms.indexOf(mushroom) + 1}`}
            onGenerateImage={onGenerateImage}
            showGenerateButton={true}
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10"
            onClick={() => onDelete(mushroom.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ))}
    </div>
  );
}