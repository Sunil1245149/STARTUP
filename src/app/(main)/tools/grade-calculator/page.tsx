'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Plus, X, Percent } from 'lucide-react';

interface GradeItem {
  id: number;
  name: string;
  weight: number;
  score: number;
}

export default function GradeCalculatorPage() {
  const [items, setItems] = useState<GradeItem[]>([]);
  const [itemName, setItemName] = useState('');
  const [itemWeight, setItemWeight] = useState('');
  const [itemScore, setItemScore] = useState('');
  const [finalGrade, setFinalGrade] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const addItem = () => {
    if (!itemName || !itemWeight || !itemScore) return;
    const newItem: GradeItem = {
      id: Date.now(),
      name: itemName,
      weight: parseFloat(itemWeight),
      score: parseFloat(itemScore),
    };
    setItems([...items, newItem]);
    setItemName('');
    setItemWeight('');
    setItemScore('');
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const calculateGrade = () => {
    const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
    if (totalWeight > 100) {
      setErrorMessage('Total weight cannot exceed 100%.');
      setFinalGrade(null);
      return;
    }
    setErrorMessage('');
    const weightedSum = items.reduce((sum, item) => sum + (item.score * (item.weight / 100)), 0);
    setFinalGrade(weightedSum);
  };
  
  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Grade Calculator</h1>
        <p className="text-muted-foreground">Calculate your final course grade based on weighted assignments.</p>
      </header>
      <main className="mt-6 grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Course Items</CardTitle>
            <CardDescription>Add your assignments, exams, etc.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2 mb-4">
              <Input placeholder="Item Name (e.g. Midterm)" value={itemName} onChange={e => setItemName(e.target.value)} />
              <Input type="number" placeholder="Weight (%)" value={itemWeight} onChange={e => setItemWeight(e.target.value)} />
              <Input type="number" placeholder="Score (%)" value={itemScore} onChange={e => setItemScore(e.target.value)} />
            </div>
            <Button onClick={addItem} className="w-full mb-4"><Plus className="mr-2"/> Add Item</Button>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.id} className="flex items-center justify-between p-2 bg-secondary rounded-md text-sm">
                  <span className="font-semibold w-2/5 truncate">{item.name}</span>
                  <span className="w-1/5 text-center">Wt: {item.weight}%</span>
                  <span className="w-1/5 text-center">Sc: {item.score}%</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeItem(item.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <div className="flex flex-col items-center">
            <h2 className="text-lg font-semibold mb-4">Final Grade</h2>
            <Card className="w-full max-w-sm">
                <CardContent className="p-6">
                    <Button onClick={calculateGrade} className="w-full mb-4">
                        <Percent className="mr-2"/>Calculate Final Grade
                    </Button>
                    {errorMessage && <p className="text-destructive text-center mb-4">{errorMessage}</p>}
                    {finalGrade !== null && (
                        <div className="text-center">
                            <p className="text-muted-foreground">Your calculated final grade is:</p>
                            <p className="text-5xl font-bold text-primary mt-2">{finalGrade.toFixed(2)}%</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}