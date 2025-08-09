'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { RefreshCw, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ColorPaletteGeneratorPage() {
  const [colors, setColors] = useState<string[]>([]);
  const { toast } = useToast();

  const generatePalette = () => {
    const newColors = Array.from({ length: 5 }, () =>
      '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
    );
    setColors(newColors);
  };

  const copyColor = (color: string) => {
    navigator.clipboard.writeText(color);
    toast({ title: 'Copied!', description: `${color} copied to clipboard.` });
  };

  useState(() => {
    generatePalette();
  });

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Color Palette Generator</h1>
        <p className="text-muted-foreground">Create beautiful color palettes for your projects.</p>
      </header>

      <main className="mt-6 flex-1 flex flex-col items-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Your Palette</CardTitle>
            <CardDescription>Click a color to copy it. Hit the button to generate a new palette.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-64 w-full rounded-lg overflow-hidden border">
              {colors.map((color, index) => (
                <div
                  key={index}
                  className="flex-1 flex items-center justify-center text-white font-mono text-lg cursor-pointer transition-all duration-300 hover:flex-[2]"
                  style={{ backgroundColor: color }}
                  onClick={() => copyColor(color)}
                >
                  <span className="opacity-0 hover:opacity-100 transition-opacity bg-black/30 p-2 rounded">{color}</span>
                </div>
              ))}
            </div>
            <Button onClick={generatePalette} className="mt-4 w-full">
              <RefreshCw className="mr-2" />
              Generate New Palette
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}