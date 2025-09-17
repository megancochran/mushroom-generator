'use client';

import { MushroomIdea } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Palette, TreePine, Sparkles, Mountain } from 'lucide-react';
import { getColorBackground, getContrastTextColor } from '@/lib/utils';

interface MushroomCardProps {
  mushroom: MushroomIdea;
  title?: string;
}

export function MushroomCard({ mushroom, title = "Mushroom Idea" }: MushroomCardProps) {
  // Use stored hex colors if available, otherwise generate them (for backward compatibility)
  const capBackground = mushroom.capColorHex || getColorBackground(mushroom.capColor);
  const stockBackground = mushroom.stockColorHex || getColorBackground(mushroom.stockColor);
  const environmentBackground = mushroom.backgroundColorHex || getColorBackground(mushroom.backgroundColor);

  const capTextColor = getContrastTextColor(capBackground);
  const stockTextColor = getContrastTextColor(stockBackground);
  const environmentTextColor = getContrastTextColor(environmentBackground);

  return (
    <Card className="w-full overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div
            className="p-6 space-y-3 rounded-tl-lg"
            style={{
              backgroundColor: capBackground,
              color: capTextColor
            }}
          >
            <h3 className="font-semibold text-sm uppercase tracking-wider opacity-80">Mushroom Cap</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Type:</span>
                <span className="text-sm">{mushroom.capType}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Size:</span>
                <span className="text-sm">{mushroom.capSize}</span>
              </div>
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4" />
                <span className="text-sm font-medium">Color:</span>
                <span className="text-sm font-semibold">{mushroom.capColor}</span>
              </div>
            </div>
          </div>

          <div
            className="p-6 space-y-3 rounded-tr-lg"
            style={{
              backgroundColor: stockBackground,
              color: stockTextColor
            }}
          >
            <h3 className="font-semibold text-sm uppercase tracking-wider opacity-80">Mushroom Stock</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Type:</span>
                <span className="text-sm">{mushroom.stockType}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Size:</span>
                <span className="text-sm">{mushroom.stockSize}</span>
              </div>
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4" />
                <span className="text-sm font-medium">Color:</span>
                <span className="text-sm font-semibold">{mushroom.stockColor}</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="p-6 space-y-3 rounded-b-lg border-t"
          style={{
            backgroundColor: environmentBackground,
            color: environmentTextColor,
            borderTopColor: environmentTextColor + '20'
          }}
        >
          <h3 className="font-semibold text-sm uppercase tracking-wider opacity-80">Environment</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TreePine className="w-4 h-4" />
              <span className="text-sm font-medium">Foreground:</span>
              <span className="text-sm">{mushroom.foregroundAccent}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mountain className="w-4 h-4" />
              <span className="text-sm font-medium">Background Accent:</span>
              <span className="text-sm">{mushroom.backgroundAccent}</span>
            </div>
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4" />
              <span className="text-sm font-medium">Background Color:</span>
              <span className="text-sm font-semibold">{mushroom.backgroundColor}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}