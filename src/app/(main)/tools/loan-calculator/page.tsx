'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function LoanCalculatorPage() {
  const [amount, setAmount] = useState(20000);
  const [interest, setInterest] = useState(5);
  const [term, setTerm] = useState(5);

  const { monthlyPayment, totalPayment, totalInterest, amortizationSchedule } = useMemo(() => {
    const principal = parseFloat(String(amount));
    const annualInterestRate = parseFloat(String(interest)) / 100;
    const years = parseInt(String(term), 10);

    if (principal > 0 && annualInterestRate > 0 && years > 0) {
      const monthlyInterestRate = annualInterestRate / 12;
      const numberOfPayments = years * 12;
      const monthlyPayment = (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
      
      const totalPayment = monthlyPayment * numberOfPayments;
      const totalInterest = totalPayment - principal;

      let balance = principal;
      const amortizationSchedule = [];
      for (let i = 1; i <= numberOfPayments; i++) {
        const interestPayment = balance * monthlyInterestRate;
        const principalPayment = monthlyPayment - interestPayment;
        balance -= principalPayment;
        amortizationSchedule.push({
          month: i,
          interest: interestPayment,
          principal: principalPayment,
          balance: balance > 0 ? balance : 0,
        });
      }

      return {
        monthlyPayment,
        totalPayment,
        totalInterest,
        amortizationSchedule,
      };
    }
    return { monthlyPayment: 0, totalPayment: 0, totalInterest: 0, amortizationSchedule: [] };
  }, [amount, interest, term]);

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Loan Calculator</h1>
        <p className="text-muted-foreground">Calculate monthly payments and see the amortization schedule.</p>
      </header>
      <main className="mt-6 grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Loan Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="amount">Loan Amount ($)</Label>
              <Input id="amount" type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
            </div>
            <div>
              <Label htmlFor="interest">Annual Interest Rate (%)</Label>
              <Input id="interest" type="number" value={interest} onChange={(e) => setInterest(Number(e.target.value))} />
            </div>
            <div>
              <Label htmlFor="term">Loan Term (Years)</Label>
              <Input id="term" type="number" value={term} onChange={(e) => setTerm(Number(e.target.value))} />
            </div>
            <div className="pt-4 border-t">
                <h3 className="font-semibold text-lg mb-2">Results</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-secondary p-3 rounded-lg">
                        <p className="text-sm text-muted-foreground">Monthly Payment</p>
                        <p className="text-2xl font-bold">${monthlyPayment.toFixed(2)}</p>
                    </div>
                     <div className="bg-secondary p-3 rounded-lg">
                        <p className="text-sm text-muted-foreground">Total Interest</p>
                        <p className="text-2xl font-bold">${totalInterest.toFixed(2)}</p>
                    </div>
                     <div className="bg-secondary p-3 rounded-lg col-span-2">
                        <p className="text-sm text-muted-foreground">Total Payment</p>
                        <p className="text-2xl font-bold">${totalPayment.toFixed(2)}</p>
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Amortization Schedule</CardTitle>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-96">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-1/4">Month</TableHead>
                                <TableHead className="w-1/4">Interest</TableHead>
                                <TableHead className="w-1/4">Principal</TableHead>
                                <TableHead className="w-1/4">Balance</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {amortizationSchedule.map(row => (
                                <TableRow key={row.month}>
                                    <TableCell>{row.month}</TableCell>
                                    <TableCell>${row.interest.toFixed(2)}</TableCell>
                                    <TableCell>${row.principal.toFixed(2)}</TableCell>
                                    <TableCell>${row.balance.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </ScrollArea>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}