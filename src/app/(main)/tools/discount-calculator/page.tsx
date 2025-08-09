'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Percent } from 'lucide-react';

export default function DiscountCalculatorPage() {
  const [originalPrice, setOriginalPrice] = useState(100);
  const [discount, setDiscount] = useState(25);

  const savedAmount = (originalPrice * discount) / 100;
  const finalPrice = originalPrice - savedAmount;

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Discount Calculator</h1>
        <p className="text-muted-foreground">Calculate the final price after a discount.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Calculator</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="original-price">Original Price ($)</Label>
              <Input id="original-price" type="number" value={originalPrice} onChange={(e) => setOriginalPrice(Number(e.target.value))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="discount">Discount (%)</Label>
              <Input id="discount" type="number" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} />
            </div>
            
            <div className="pt-6 border-t">
              <h3 className="font-semibold text-lg mb-4 text-center">Results</h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-secondary p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">You Save</p>
                  <p className="text-3xl font-bold text-green-600">${savedAmount.toFixed(2)}</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Final Price</p>
                  <p className="text-3xl font-bold text-primary">${finalPrice.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}