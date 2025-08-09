'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type PayFrequency = 'hourly' | 'weekly' | 'monthly' | 'annually';

const HOURS_PER_WEEK = 40;
const WEEKS_PER_YEAR = 52;
const MONTHS_PER_YEAR = 12;

export default function SalaryCalculatorPage() {
  const [amount, setAmount] = useState(50000);
  const [frequency, setFrequency] = useState<PayFrequency>('annually');
  const [salaries, setSalaries] = useState({
    hourly: 0,
    weekly: 0,
    monthly: 0,
    annually: 0,
  });

  useEffect(() => {
    let annualSalary = 0;
    const numAmount = Number(amount) || 0;

    switch (frequency) {
      case 'hourly':
        annualSalary = numAmount * HOURS_PER_WEEK * WEEKS_PER_YEAR;
        break;
      case 'weekly':
        annualSalary = numAmount * WEEKS_PER_YEAR;
        break;
      case 'monthly':
        annualSalary = numAmount * MONTHS_PER_YEAR;
        break;
      case 'annually':
        annualSalary = numAmount;
        break;
    }

    setSalaries({
      annually: annualSalary,
      monthly: annualSalary / MONTHS_PER_YEAR,
      weekly: annualSalary / WEEKS_PER_YEAR,
      hourly: annualSalary / WEEKS_PER_YEAR / HOURS_PER_WEEK,
    });
  }, [amount, frequency]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Salary Calculator</h1>
        <p className="text-muted-foreground">Convert your salary between different pay frequencies.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>Enter Your Pay</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-end gap-4">
              <div className="flex-grow space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                 <Label>Frequency</Label>
                <Select value={frequency} onValueChange={(v: PayFrequency) => setFrequency(v)}>
                  <SelectTrigger className="w-[120px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">Hourly</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="annually">Annually</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="pt-6 border-t">
              <h3 className="font-semibold text-lg mb-4">Equivalent Salaries</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                  <span className="font-medium">Annually</span>
                  <span className="font-mono text-primary font-semibold">{formatCurrency(salaries.annually)}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                  <span className="font-medium">Monthly</span>
                  <span className="font-mono text-primary font-semibold">{formatCurrency(salaries.monthly)}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                  <span className="font-medium">Weekly</span>
                  <span className="font-mono text-primary font-semibold">{formatCurrency(salaries.weekly)}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                  <span className="font-medium">Hourly</span>
                  <span className="font-mono text-primary font-semibold">{formatCurrency(salaries.hourly)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}