'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function CssShadowGeneratorPage() {
  const [offsetX, setOffsetX] = useState(10);
  const [offsetY, setOffsetY] = useState(10);
  const [blur, setBlur] = useState(5);
  const [spread, setSpread] = useState(0);
  const [color, setColor] = useState('#000000');
  const [opacity, setOpacity] = useState(0.5);
  const [inset, setInset] = useState(false);
  const { toast } = useToast();

  const shadowCss = `${inset ? 'inset ' : ''}${offsetX}px ${offsetY}px ${blur}px ${spread}px rgba(${parseInt(color.slice(1, 3), 16)}, ${parseInt(color.slice(3, 5), 16)}, ${parseInt(color.slice(5, 7), 16)}, ${opacity})`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`box-shadow: ${shadowCss};`);
    toast({ title: 'Copied!', description: 'CSS box-shadow copied to clipboard.' });
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">CSS Shadow Generator</h1>
        <p className="text-muted-foreground">Visually create and customize CSS box-shadows.</p>
      </header>
      <main className="mt-6 grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Offset X ({offsetX}px)</Label>
              <Slider value={[offsetX]} onValueChange={([val]) => setOffsetX(val)} min={-50} max={50} />
            </div>
            <div className="space-y-2">
              <Label>Offset Y ({offsetY}px)</Label>
              <Slider value={[offsetY]} onValueChange={([val]) => setOffsetY(val)} min={-50} max={50} />
            </div>
            <div className="space-y-2">
              <Label>Blur ({blur}px)</Label>
              <Slider value={[blur]} onValueChange={([val]) => setBlur(val)} min={0} max={100} />
            </div>
            <div className="space-y-2">
              <Label>Spread ({spread}px)</Label>
              <Slider value={[spread]} onValueChange={([val]) => setSpread(val)} min={-50} max={50} />
            </div>
            <div className="flex gap-4 items-center">
              <div className="space-y-2">
                <Label>Shadow Color</Label>
                <Input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-10" />
              </div>
               <div className="space-y-2 flex-1">
                <Label>Opacity ({Math.round(opacity * 100)}%)</Label>
                <Slider value={[opacity]} onValueChange={([val]) => setOpacity(val)} min={0} max={1} step={0.01} />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="inset-switch" checked={inset} onCheckedChange={setInset} />
              <Label htmlFor="inset-switch">Inset Shadow</Label>
            </div>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-4 items-center justify-center">
          <div className="w-64 h-64 bg-card rounded-lg flex items-center justify-center" style={{ boxShadow: shadowCss }}>
            <p className="text-muted-foreground">Preview</p>
          </div>
          <div className="relative w-full">
            <pre className="bg-muted p-4 rounded-lg text-sm font-code overflow-x-auto">
              <code>{`box-shadow: ${shadowCss};`}</code>
            </pre>
            <Button size="icon" variant="ghost" className="absolute top-2 right-2" onClick={copyToClipboard}>
              <Copy />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
