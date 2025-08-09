'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Lock, Unlock } from 'lucide-react';

export default function AspectRatioCalculatorPage() {
  const [w1, setW1] = useState(1920);
  const [h1, setH1] = useState(1080);
  const [w2, setW2] = useState(1280);
  const [h2, setH2] = useState(720);
  const [lockedField, setLockedField] = useState<'w2' | 'h2'>('h2');

  useEffect(() => {
    if (w1 > 0 && h1 > 0) {
      if (lockedField === 'h2') {
        const newH2 = Math.round((w2 * h1) / w1);
        if (h2 !== newH2) setH2(newH2);
      } else {
        const newW2 = Math.round((h2 * w1) / h1);
        if (w2 !== newW2) setW2(newW2);
      }
    }
  }, [w1, h1, w2, h2, lockedField]);

  const handleW1Change = (e: React.ChangeEvent<HTMLInputElement>) => setW1(Number(e.target.value));
  const handleH1Change = (e: React.ChangeEvent<HTMLInputElement>) => setH1(Number(e.target.value));
  const handleW2Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    setW2(Number(e.target.value));
    if(lockedField === 'h2') {
        const newH2 = Math.round((Number(e.target.value) * h1) / w1);
        setH2(newH2);
    }
  };
  const handleH2Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    setH2(Number(e.target.value));
     if(lockedField === 'w2') {
        const newW2 = Math.round((Number(e.target.value) * w1) / h1);
        setW2(newW2);
    }
  };

  const reduceRatio = (width: number, height: number) => {
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
    const divisor = gcd(width, height);
    return `${width / divisor}:${height / divisor}`;
  }

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Aspect Ratio Calculator</h1>
        <p className="text-muted-foreground">Calculate dimensions while maintaining aspect ratio.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Calculator</CardTitle>
            <CardDescription>Enter your original and target dimensions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
              {/* Original Dimensions */}
              <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="font-semibold text-center">Original Size</h3>
                <div className="space-y-2">
                  <Label htmlFor="w1">Width</Label>
                  <Input id="w1" type="number" value={w1} onChange={handleW1Change} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="h1">Height</Label>
                  <Input id="h1" type="number" value={h1} onChange={handleH1Change} />
                </div>
                <div className="text-center text-muted-foreground pt-2">
                  <p>Ratio: {reduceRatio(w1, h1)}</p>
                </div>
              </div>

              <div className="text-center">
                <ArrowRight className="mx-auto h-8 w-8 text-muted-foreground hidden md:block" />
              </div>

              {/* Target Dimensions */}
              <div className="space-y-4 p-4 border rounded-lg">
                 <h3 className="font-semibold text-center">Target Size</h3>
                <div className="relative space-y-2">
                  <Label htmlFor="w2">Width</Label>
                  <Input id="w2" type="number" value={w2} onChange={handleW2Change} readOnly={lockedField === 'w2'} />
                   <Button size="icon" variant="ghost" className="absolute right-1 top-6" onClick={() => setLockedField('w2')}>
                     {lockedField === 'w2' ? <Lock className="size-4"/> : <Unlock className="size-4"/>}
                   </Button>
                </div>
                <div className="relative space-y-2">
                  <Label htmlFor="h2">Height</Label>
                  <Input id="h2" type="number" value={h2} onChange={handleH2Change} readOnly={lockedField === 'h2'} />
                   <Button size="icon" variant="ghost" className="absolute right-1 top-6" onClick={() => setLockedField('h2')}>
                     {lockedField === 'h2' ? <Lock className="size-4"/> : <Unlock className="size-4"/>}
                   </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
