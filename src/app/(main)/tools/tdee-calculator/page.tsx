'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function TdeeCalculatorPage() {
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState(25);
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [activityLevel, setActivityLevel] = useState(1.375);
  const [tdee, setTdee] = useState<number | null>(null);

  const calculateTdee = () => {
    let bmr;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    const calculatedTdee = bmr * activityLevel;
    setTdee(calculatedTdee);
  };

  const activityLevels = [
    { value: 1.2, label: 'Sedentary (little or no exercise)' },
    { value: 1.375, label: 'Lightly active (light exercise/sports 1-3 days/week)' },
    { value: 1.55, label: 'Moderately active (moderate exercise/sports 3-5 days/week)' },
    { value: 1.725, label: 'Very active (hard exercise/sports 6-7 days a week)' },
    { value: 1.9, label: 'Extra active (very hard exercise/physical job)' },
  ];

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">TDEE Calculator</h1>
        <p className="text-muted-foreground">Estimate your Total Daily Energy Expenditure (TDEE).</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>Enter your details</CardTitle>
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input id="weight" type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input id="height" type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="activity-level">Activity Level</Label>
              <Select onValueChange={(v) => setActivityLevel(Number(v))} defaultValue={String(activityLevel)}>
                <SelectTrigger id="activity-level">
                  <SelectValue placeholder="Select your activity level" />
                </SelectTrigger>
                <SelectContent>
                  {activityLevels.map(level => (
                    <SelectItem key={level.value} value={String(level.value)}>{level.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={calculateTdee} className="w-full">Calculate TDEE</Button>

            {tdee !== null && (
              <div className="text-center pt-6 border-t">
                <p className="text-muted-foreground">Your estimated daily calorie need is</p>
                <p className="text-5xl font-bold text-primary my-2">{Math.round(tdee)}</p>
                <p className="text-lg font-semibold">calories/day</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
