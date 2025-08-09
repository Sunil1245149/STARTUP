'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator } from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

interface CalculationResult {
  year: number;
  value: number;
}

export default function InvestmentCalculatorPage() {
  const [initialAmount, setInitialAmount] = useState(1000);
  const [monthlyContribution, setMonthlyContribution] = useState(100);
  const [interestRate, setInterestRate] = useState(7);
  const [term, setTerm] = useState(10);
  const [results, setResults] = useState<CalculationResult[]>([]);

  const calculateInvestment = () => {
    let futureValue = initialAmount;
    const annualInterestRate = interestRate / 100;
    const monthlyInterestRate = annualInterestRate / 12;
    const newResults: CalculationResult[] = [{ year: 0, value: initialAmount }];

    for (let year = 1; year <= term; year++) {
      let yearEndValue = futureValue;
      for (let month = 1; month <= 12; month++) {
        yearEndValue += monthlyContribution;
        yearEndValue *= (1 + monthlyInterestRate);
      }
      futureValue = yearEndValue;
      newResults.push({ year: year, value: Math.round(futureValue) });
    }
    setResults(newResults);
  };
  
  useEffect(() => {
    calculateInvestment();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialAmount, monthlyContribution, interestRate, term]);


  const handleCalculation = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    calculateInvestment();
  }

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Investment Calculator</h1>
        <p className="text-muted-foreground">Project your investment growth over time.</p>
      </header>
      <main className="mt-6 grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Investment Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
              <div>
                <Label htmlFor="initial-amount">Initial Amount ($)</Label>
                <Input id="initial-amount" type="number" value={initialAmount} onChange={(e) => setInitialAmount(Number(e.target.value) || 0)} />
              </div>
              <div>
                <Label htmlFor="monthly-contribution">Monthly Contribution ($)</Label>
                <Input id="monthly-contribution" type="number" value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value) || 0)} />
              </div>
              <div>
                <Label htmlFor="interest">Estimated Annual Interest Rate (%)</Label>
                <Input id="interest" type="number" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value) || 0)} />
              </div>
              <div>
                <Label htmlFor="term">Investment Term (Years)</Label>
                <Input id="term" type="number" value={term} onChange={(e) => setTerm(Number(e.target.value) || 0)} />
              </div>
              <Button onClick={handleCalculation} className="w-full">
                <Calculator className="mr-2" />
                Calculate
              </Button>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-center">Projected Growth</h2>
            {results.length > 0 && (
            <Card>
                <CardContent className="pt-6">
                <ChartContainer config={{}} className="h-80 w-full">
                    <BarChart accessibilityLayer data={results} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} name="Year"/>
                        <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `$${Number(value)/1000}k`} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                        <Bar dataKey="value" fill="hsl(var(--primary))" radius={4} />
                    </BarChart>
                </ChartContainer>
                </CardContent>
            </Card>
            )}
        </div>
      </main>
    </div>
  );
}
