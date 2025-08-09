'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';

export default function SvgShapeGeneratorPage() {
  const [shape, setShape] = useState('circle');
  const [width, setWidth] = useState(100);
  const [height, setHeight] = useState(100);
  const [fillColor, setFillColor] = useState('#3b82f6');
  const [strokeColor, setStrokeColor] = useState('#1e40af');
  const [strokeWidth, setStrokeWidth] = useState(4);
  const { toast } = useToast();

  const svgCode = useMemo(() => {
    const halfStroke = strokeWidth / 2;
    let shapeElement;
    switch (shape) {
      case 'circle':
        shapeElement = `<circle cx="${width / 2}" cy="${height / 2}" r="${Math.min(width, height) / 2 - halfStroke}" fill="${fillColor}" stroke="${strokeColor}" stroke-width="${strokeWidth}" />`;
        break;
      case 'rectangle':
        shapeElement = `<rect x="${halfStroke}" y="${halfStroke}" width="${width - strokeWidth}" height="${height - strokeWidth}" fill="${fillColor}" stroke="${strokeColor}" stroke-width="${strokeWidth}" />`;
        break;
      case 'ellipse':
        shapeElement = `<ellipse cx="${width / 2}" cy="${height / 2}" rx="${width / 2 - halfStroke}" ry="${height / 2 - halfStroke}" fill="${fillColor}" stroke="${strokeColor}" stroke-width="${strokeWidth}" />`;
        break;
      case 'polygon':
        const points = `${width / 2},${halfStroke} ${width-halfStroke},${height-halfStroke} ${halfStroke},${height-halfStroke}`;
        shapeElement = `<polygon points="${points}" fill="${fillColor}" stroke="${strokeColor}" stroke-width="${strokeWidth}" />`;
        break;
    }
    return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${shapeElement}</svg>`;
  }, [shape, width, height, fillColor, strokeColor, strokeWidth]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(svgCode);
    toast({ title: 'Copied!', description: 'SVG code copied to clipboard.' });
  };
  
  const downloadSvg = () => {
    const blob = new Blob([svgCode], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${shape}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">SVG Shape Generator</h1>
        <p className="text-muted-foreground">Create and customize basic SVG shapes.</p>
      </header>
      <main className="mt-6 grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Shape</Label>
              <Select value={shape} onValueChange={setShape}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="rectangle">Rectangle</SelectItem>
                  <SelectItem value="circle">Circle</SelectItem>
                  <SelectItem value="ellipse">Ellipse</SelectItem>
                  <SelectItem value="polygon">Triangle</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Width ({width}px)</Label>
                <Slider value={[width]} onValueChange={([val]) => setWidth(val)} min={10} max={500} />
              </div>
              <div className="space-y-2">
                <Label>Height ({height}px)</Label>
                <Slider value={[height]} onValueChange={([val]) => setHeight(val)} min={10} max={500} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Fill Color</Label>
                <Input type="color" value={fillColor} onChange={e => setFillColor(e.target.value)} className="h-10" />
              </div>
              <div className="space-y-2">
                <Label>Stroke Color</Label>
                <Input type="color" value={strokeColor} onChange={e => setStrokeColor(e.target.value)} className="h-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Stroke Width ({strokeWidth}px)</Label>
              <Slider value={[strokeWidth]} onValueChange={([val]) => setStrokeWidth(val)} min={0} max={50} />
            </div>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-center bg-muted rounded-lg p-4 h-64">
            <div dangerouslySetInnerHTML={{ __html: svgCode }} />
          </div>
          <div className="relative">
            <pre className="bg-muted p-4 rounded-lg text-sm font-code overflow-x-auto">
              <code>{svgCode}</code>
            </pre>
            <div className="absolute top-2 right-2 flex gap-1">
                <Button size="icon" variant="ghost" onClick={copyToClipboard}><Copy /></Button>
                <Button size="icon" variant="ghost" onClick={downloadSvg}><Download /></Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
