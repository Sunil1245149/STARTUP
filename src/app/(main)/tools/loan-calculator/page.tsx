'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calculator } from 'lucide-react';

interface CalculationResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
}

export default function LoanCalculatorPage() {
  const [amount, setAmount] = useState(10000);
  const [interestRate, setInterestRate] = useState(5);
  const [term, setTerm] = useState(5);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculateLoan = () => {
    const principal = amount;
    const monthlyInterestRate = interestRate / 100 / 12;
    const numberOfPayments = term * 12;

    const monthlyPayment =
      principal *
      (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);

    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - principal;

    setResult({
      monthlyPayment: isNaN(monthlyPayment) ? 0 : monthlyPayment,
      totalPayment: isNaN(totalPayment) ? 0 : totalPayment,
      totalInterest: isNaN(totalInterest) ? 0 : totalInterest,
    });
  };
  
  useState(() => {
    calculateLoan();
  });

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Loan Calculator</h1>
        <p className="text-muted-foreground">Calculate your loan payments and interest.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Loan Details</CardTitle>
            <CardDescription>Enter your loan information to see the calculation.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="amount">Loan Amount ($)</Label>
                <Input id="amount" type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
              </div>
              <div>
                <Label htmlFor="interest">Interest Rate (%)</Label>
                <Input id="interest" type="number" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
              </div>
              <div>
                <Label htmlFor="term">Loan Term (Years)</Label>
                <Input id="term" type="number" value={term} onChange={(e) => setTerm(Number(e.target.value))} />
              </div>
              <Button onClick={calculateLoan} className="w-full">
                <Calculator className="mr-2" />
                Calculate
              </Button>
            </div>
            {result && (
              <div className="mt-6 border-t pt-4">
                <h3 className="text-lg font-semibold mb-2">Results</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Monthly Payment:</span>
                    <span className="font-medium">${result.monthlyPayment.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Payment:</span>
                    <span className="font-medium">${result.totalPayment.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-destructive">
                    <span>Total Interest:</span>
                    <span className="font-medium">${result.totalInterest.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}