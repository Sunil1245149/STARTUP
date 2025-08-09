'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Simple color manipulation functions
const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

const rgbToHex = (r: number, g: number, b: number) => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).padStart(6, '0');
};

const generatePalette = (baseColor: string) => {
  const baseRgb = hexToRgb(baseColor);
  if (!baseRgb) return [baseColor];

  const palette = [baseColor];
  
  // Analogous
  for (let i = 1; i <= 2; i++) {
    const angle = i * 30;
    const newR = Math.round(baseRgb.r + angle) % 255;
    const newG = Math.round(baseRgb.g - angle) % 255;
    const newB = Math.round(baseRgb.b) % 255;
    palette.push(rgbToHex(Math.abs(newR), Math.abs(newG), Math.abs(newB)));
  }

  // Complementary
  const compR = 255 - baseRgb.r;
  const compG = 255 - baseRgb.g;
  const compB = 255 - baseRgb.b;
  palette.push(rgbToHex(compR, compG, compB));

  // Triadic
  const triadR = baseRgb.g;
  const triadG = baseRgb.b;
  const triadB = baseRgb.r;
  palette.push(rgbToHex(triadR, triadG, triadB));

  return palette.slice(0, 5);
};


export default function ColorPaletteGeneratorPage() {
  const [baseColor, setBaseColor] = useState('#3b82f6');
  const { toast } = useToast();

  const palette = useMemo(() => generatePalette(baseColor), [baseColor]);

  const randomizeColor = () => {
    setBaseColor('#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
  };

  const copyToClipboard = (color: string) => {
    navigator.clipboard.writeText(color);
    toast({ title: 'Copied!', description: `${color} copied to clipboard.` });
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Color Palette Generator</h1>
        <p className="text-muted-foreground">Generate beautiful color palettes from a base color.</p>
      </header>
      <main className="mt-6 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Base Color</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="base-color">Color Picker</Label>
                <Input type="color" id="base-color" value={baseColor} onChange={(e) => setBaseColor(e.target.value)} className="h-12 w-full"/>
              </div>
               <div className="space-y-2">
                <Label htmlFor="hex-color">HEX Code</Label>
                <Input id="hex-color" value={baseColor} onChange={(e) => setBaseColor(e.target.value)} />
              </div>
              <Button onClick={randomizeColor} className="w-full">
                <RefreshCw className="mr-2" /> Randomize
              </Button>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-lg font-semibold mb-4">Generated Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {palette.map((color, index) => (
              <div key={index} className="flex flex-col items-center gap-2 group">
                <div 
                  className="w-full h-24 rounded-lg border-2 cursor-pointer"
                  style={{ backgroundColor: color }}
                  onClick={() => copyToClipboard(color)}
                >
                  <div className="flex items-center justify-center h-full w-full bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Copy className="text-white"/>
                  </div>
                </div>
                <span className="text-sm font-mono">{color}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
