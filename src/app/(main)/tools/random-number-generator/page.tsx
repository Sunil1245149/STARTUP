'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Shuffle } from 'lucide-react';

export default function RandomNumberGeneratorPage() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [randomNumber, setRandomNumber] = useState<number | null>(null);

  const generateRandomNumber = () => {
    const minVal = Math.ceil(min);
    const maxVal = Math.floor(max);
    const result = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
    setRandomNumber(result);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Random Number Generator</h1>
        <p className="text-muted-foreground">Generate a random number within a specified range.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Generator</CardTitle>
            <CardDescription>Set the minimum and maximum values.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="space-y-2 flex-1">
                <Label htmlFor="min-val">Minimum</Label>
                <Input id="min-val" type="number" value={min} onChange={(e) => setMin(Number(e.target.value))} />
              </div>
              <div className="space-y-2 flex-1">
                <Label htmlFor="max-val">Maximum</Label>
                <Input id="max-val" type="number" value={max} onChange={(e) => setMax(Number(e.target.value))} />
              </div>
            </div>
            
            <Button onClick={generateRandomNumber} className="w-full">
              <Shuffle className="mr-2" />
              Generate
            </Button>

            {randomNumber !== null && (
              <div className="text-center pt-4 border-t">
                <p className="text-muted-foreground">Your random number is:</p>
                <p className="text-7xl font-bold text-primary mt-2">{randomNumber}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
