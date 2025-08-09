'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Ruler, Weight } from 'lucide-react';

export default function BodyFatCalculatorPage() {
  const [gender, setGender] = useState('male');
  const [height, setHeight] = useState(175);
  const [neck, setNeck] = useState(38);
  const [waist, setWaist] = useState(85);
  const [hip, setHip] = useState(95);
  const [bodyFat, setBodyFat] = useState<number | null>(null);

  const calculateBodyFat = () => {
    let calculatedBf = 0;
    if (gender === 'male') {
      if (height > 0 && waist > 0 && neck > 0) {
        calculatedBf = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
      }
    } else {
      if (height > 0 && waist > 0 && neck > 0 && hip > 0) {
        calculatedBf = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height)) - 450;
      }
    }

    if (calculatedBf > 0) {
      setBodyFat(calculatedBf);
    } else {
      setBodyFat(0);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Body Fat Calculator</h1>
        <p className="text-muted-foreground">Estimate your body fat percentage using the U.S. Navy method.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>Enter your measurements (cm)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup defaultValue="male" onValueChange={setGender} className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male">Male</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female">Female</Label>
              </div>
            </RadioGroup>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="height">Height</Label>
                <Input id="height" type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="neck">Neck</Label>
                <Input id="neck" type="number" value={neck} onChange={(e) => setNeck(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="waist">Waist</Label>
                <Input id="waist" type="number" value={waist} onChange={(e) => setWaist(Number(e.target.value))} />
              </div>
              {gender === 'female' && (
                <div className="space-y-2">
                  <Label htmlFor="hip">Hip</Label>
                  <Input id="hip" type="number" value={hip} onChange={(e) => setHip(Number(e.target.value))} />
                </div>
              )}
            </div>

            <Button onClick={calculateBodyFat} className="w-full">Calculate Body Fat</Button>

            {bodyFat !== null && (
              <div className="text-center pt-6 border-t">
                <p className="text-muted-foreground">Estimated Body Fat</p>
                <p className="text-5xl font-bold text-primary my-2">{bodyFat.toFixed(1)}%</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}