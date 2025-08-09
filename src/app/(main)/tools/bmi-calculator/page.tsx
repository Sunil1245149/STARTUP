'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function BmiCalculatorPage() {
  const [units, setUnits] = useState('metric');
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [bmi, setBmi] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState('');

  const calculateBmi = () => {
    let calculatedBmi;
    if (units === 'metric') {
      // Weight in kg, Height in cm
      if (weight > 0 && height > 0) {
        calculatedBmi = weight / ((height / 100) ** 2);
      }
    } else {
      // Weight in lbs, Height in inches
      if (weight > 0 && height > 0) {
        calculatedBmi = (weight / (height ** 2)) * 703;
      }
    }

    if(calculatedBmi) {
        setBmi(calculatedBmi);
        if (calculatedBmi < 18.5) {
            setBmiCategory('Underweight');
        } else if (calculatedBmi < 25) {
            setBmiCategory('Normal weight');
        } else if (calculatedBmi < 30) {
            setBmiCategory('Overweight');
        } else {
            setBmiCategory('Obesity');
        }
    }
  };
  
  const handleUnitChange = (value: string) => {
    setUnits(value);
    setBmi(null);
    setBmiCategory('');
    if (value === 'metric') {
      setWeight(70);
      setHeight(175);
    } else {
      setWeight(154);
      setHeight(69);
    }
  }

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">BMI Calculator</h1>
        <p className="text-muted-foreground">Calculate your Body Mass Index.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>Enter your details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup defaultValue="metric" onValueChange={handleUnitChange} className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="metric" id="metric" />
                <Label htmlFor="metric">Metric (kg, cm)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="imperial" id="imperial" />
                <Label htmlFor="imperial">Imperial (lbs, inches)</Label>
              </div>
            </RadioGroup>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight ({units === 'metric' ? 'kg' : 'lbs'})</Label>
                <Input id="weight" type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height ({units === 'metric' ? 'cm' : 'inches'})</Label>
                <Input id="height" type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
              </div>
            </div>

            <Button onClick={calculateBmi} className="w-full">Calculate BMI</Button>

            {bmi !== null && (
              <div className="text-center pt-6 border-t">
                <p className="text-muted-foreground">Your BMI is</p>
                <p className="text-5xl font-bold text-primary my-2">{bmi.toFixed(1)}</p>
                <p className="text-lg font-semibold">{bmiCategory}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
