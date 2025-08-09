'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { User, Users } from 'lucide-react';

export default function TipCalculatorPage() {
  const [bill, setBill] = useState(50);
  const [tipPercent, setTipPercent] = useState(15);
  const [people, setPeople] = useState(1);

  const tipAmount = (bill * tipPercent) / 100;
  const totalAmount = bill + tipAmount;
  const perPersonAmount = totalAmount / people;

  const handleTipButtonClick = (percent: number) => {
    setTipPercent(percent);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Tip Calculator</h1>
        <p className="text-muted-foreground">Quickly calculate tips and split bills.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-xl">
          <CardHeader>
            <CardTitle>Calculator</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="bill">Bill Amount ($)</Label>
                <Input id="bill" type="number" value={bill} onChange={(e) => setBill(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Select Tip %</Label>
                <div className="grid grid-cols-3 gap-2">
                  {[5, 10, 15, 20, 25, 50].map(p => (
                    <Button key={p} variant={tipPercent === p ? 'default' : 'outline'} onClick={() => handleTipButtonClick(p)}>{p}%</Button>
                  ))}
                </div>
                 <Input type="number" placeholder="Custom Tip" value={tipPercent} onChange={(e) => setTipPercent(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="people">Number of People</Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="people" type="number" value={people} onChange={(e) => setPeople(Math.max(1, Number(e.target.value)))} className="pl-10" />
                </div>
              </div>
            </div>
            <div className="bg-primary text-primary-foreground rounded-lg p-6 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <p>Tip Amount</p>
                    <p className="text-sm opacity-80">/ person</p>
                  </div>
                  <p className="text-3xl font-bold">${(tipAmount / people).toFixed(2)}</p>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p>Total</p>
                    <p className="text-sm opacity-80">/ person</p>
                  </div>
                  <p className="text-3xl font-bold">${perPersonAmount.toFixed(2)}</p>
                </div>
              </div>
              <div className="text-center pt-4 border-t border-primary-foreground/20 mt-4">
                  <p className="text-sm opacity-80">Total Bill</p>
                  <p className="text-4xl font-bold">${totalAmount.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}