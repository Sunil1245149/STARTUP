'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Heart } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"


const BMICategory = ({ bmi }: { bmi: number | null }) => {
  if (bmi === null) return null;

  let category = '';
  let color = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'text-blue-500';
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = 'Normal weight';
    color = 'text-green-500';
  } else if (bmi >= 25 && bmi < 29.9) {
    category = 'Overweight';
    color = 'text-yellow-500';
  } else {
    category = 'Obesity';
    color = 'text-red-500';
  }

  return (
    <p className={`text-2xl font-bold ${color}`}>
      {category}
    </p>
  );
};


export default function BMICalculatorPage() {
  const [unitSystem, setUnitSystem] = useState('metric');
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(9);
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBmi = () => {
    let calculatedBmi = 0;
    if (unitSystem === 'metric') {
      const heightInMeters = height / 100;
      calculatedBmi = weight / (heightInMeters * heightInMeters);
    } else {
      const totalHeightInInches = feet * 12 + inches;
      calculatedBmi = (weight / (totalHeightInInches * totalHeightInInches)) * 703;
    }
    setBmi(isNaN(calculatedBmi) || !isFinite(calculatedBmi) ? null : calculatedBmi);
  };

  useState(() => {
    calculateBmi();
  });

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">BMI Calculator</h1>
        <p className="text-muted-foreground">Calculate your Body Mass Index.</p>
      </header>
       <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-md">
           <Tabs value={unitSystem} onValueChange={setUnitSystem} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="metric">Metric</TabsTrigger>
                <TabsTrigger value="imperial">Imperial</TabsTrigger>
            </TabsList>
            <TabsContent value="metric">
                <CardHeader>
                    <CardTitle>Metric Units</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                    <Label htmlFor="weight-kg">Weight (kg)</Label>
                    <Input id="weight-kg" type="number" value={weight} onChange={e => setWeight(Number(e.target.value))} />
                    </div>
                    <div>
                    <Label htmlFor="height-cm">Height (cm)</Label>
                    <Input id="height-cm" type="number" value={height} onChange={e => setHeight(Number(e.target.value))} />
                    </div>
                </CardContent>
            </TabsContent>
            <TabsContent value="imperial">
                <CardHeader>
                    <CardTitle>Imperial Units</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                    <Label htmlFor="weight-lbs">Weight (lbs)</Label>
                    <Input id="weight-lbs" type="number" value={weight} onChange={e => setWeight(Number(e.target.value))} />
                    </div>
                    <div className="flex gap-4">
                      <div>
                        <Label htmlFor="height-ft">Height (ft)</Label>
                        <Input id="height-ft" type="number" value={feet} onChange={e => setFeet(Number(e.target.value))} />
                      </div>
                      <div>
                        <Label htmlFor="height-in">Height (in)</Label>
                        <Input id="height-in" type="number" value={inches} onChange={e => setInches(Number(e.target.value))} />
                      </div>
                    </div>
                </CardContent>
            </TabsContent>
          </Tabs>
          
          <CardContent>
             <Button onClick={calculateBmi} className="w-full">
                <Heart className="mr-2" />
                Calculate BMI
            </Button>
            {bmi !== null && (
              <div className="mt-6 text-center">
                <p className="text-lg">Your BMI is:</p>
                <p className="text-5xl font-bold my-2">{bmi.toFixed(1)}</p>
                <BMICategory bmi={bmi} />
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}