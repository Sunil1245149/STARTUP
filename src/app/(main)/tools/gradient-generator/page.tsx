'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Copy, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function GradientGeneratorPage() {
  const [color1, setColor1] = useState('#ff8a00');
  const [color2, setColor2] = useState('#e52e71');
  const [angle, setAngle] = useState(90);
  const [type, setType] = useState('linear');
  const { toast } = useToast();

  const gradient = type === 'linear' 
    ? `linear-gradient(${angle}deg, ${color1}, ${color2})`
    : `radial-gradient(circle, ${color1}, ${color2})`;

  const randomize = () => {
    setColor1('#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
    setColor2('#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
    setAngle(Math.floor(Math.random() * 360));
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`background: ${gradient};`);
    toast({ title: "Copied!", description: "CSS gradient copied to clipboard." });
  }

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Gradient Generator</h1>
        <p className="text-muted-foreground">Create beautiful CSS gradients.</p>
      </header>
      <main className="mt-6 grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Color 1</Label>
                <Input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="h-12"/>
                <Input value={color1} onChange={(e) => setColor1(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Color 2</Label>
                <Input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="h-12"/>
                <Input value={color2} onChange={(e) => setColor2(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Gradient Type</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger><SelectValue/></SelectTrigger>
                <SelectContent>
                  <SelectItem value="linear">Linear</SelectItem>
                  <SelectItem value="radial">Radial</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {type === 'linear' && (
              <div className="space-y-2">
                <Label>Angle ({angle}°)</Label>
                <Input type="range" min="0" max="360" value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
              </div>
            )}
            <Button onClick={randomize} className="w-full"><RefreshCw className="mr-2" />Randomize</Button>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-4">
          <div className="w-full h-64 rounded-lg" style={{ background: gradient }}></div>
          <div className="relative">
            <pre className="bg-muted p-4 rounded-lg text-sm font-code overflow-x-auto">
              <code>{`background: ${gradient};`}</code>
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
