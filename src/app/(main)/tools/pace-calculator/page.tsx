'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Timer, Route, Footprints } from 'lucide-react';

type CalculateMode = 'pace' | 'time' | 'distance';

export default function PaceCalculatorPage() {
  const [distance, setDistance] = useState(5);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [paceMinutes, setPaceMinutes] = useState(5);
  const [paceSeconds, setPaceSeconds] = useState(0);
  const [mode, setMode] = useState<CalculateMode>('pace');

  useEffect(() => {
    try {
      if (mode === 'pace') {
        const totalTimeSeconds = (hours * 3600) + (minutes * 60) + seconds;
        if (distance > 0 && totalTimeSeconds > 0) {
          const paceTotalSeconds = totalTimeSeconds / distance;
          setPaceMinutes(Math.floor(paceTotalSeconds / 60));
          setPaceSeconds(Math.round(paceTotalSeconds % 60));
        }
      } else if (mode === 'time') {
        const paceTotalSeconds = (paceMinutes * 60) + paceSeconds;
        if (distance > 0 && paceTotalSeconds > 0) {
            const totalTimeSeconds = paceTotalSeconds * distance;
            setHours(Math.floor(totalTimeSeconds / 3600));
            setMinutes(Math.floor((totalTimeSeconds % 3600) / 60));
            setSeconds(Math.round(totalTimeSeconds % 60));
        }
      } else if (mode === 'distance') {
        const totalTimeSeconds = (hours * 3600) + (minutes * 60) + seconds;
        const paceTotalSeconds = (paceMinutes * 60) + paceSeconds;
        if (totalTimeSeconds > 0 && paceTotalSeconds > 0) {
          setDistance(parseFloat((totalTimeSeconds / paceTotalSeconds).toFixed(2)));
        }
      }
    } catch (e) {
      console.error("Calculation error", e);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [distance, hours, minutes, seconds, paceMinutes, paceSeconds, mode]);

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Pace Calculator</h1>
        <p className="text-muted-foreground">Calculate your running pace, time, or distance.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>What would you like to calculate?</CardTitle>
            <div className="flex gap-2 pt-2">
                <Button variant={mode === 'pace' ? 'default' : 'outline'} onClick={() => setMode('pace')}>Pace</Button>
                <Button variant={mode === 'time' ? 'default' : 'outline'} onClick={() => setMode('time')}>Time</Button>
                <Button variant={mode === 'distance' ? 'default' : 'outline'} onClick={() => setMode('distance')}>Distance</Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Time */}
            <div className="space-y-2 p-4 border rounded-lg">
                <Label className="flex items-center gap-2"><Timer className="size-4"/>Time</Label>
                <div className="grid grid-cols-3 gap-2">
                    <Input type="number" placeholder="hr" value={hours} onChange={e => setHours(Number(e.target.value))} readOnly={mode === 'time'} />
                    <Input type="number" placeholder="min" value={minutes} onChange={e => setMinutes(Number(e.target.value))} readOnly={mode === 'time'} />
                    <Input type="number" placeholder="sec" value={seconds} onChange={e => setSeconds(Number(e.target.value))} readOnly={mode === 'time'} />
                </div>
            </div>

            {/* Distance */}
            <div className="space-y-2 p-4 border rounded-lg">
                <Label className="flex items-center gap-2"><Route className="size-4"/>Distance (km)</Label>
                <Input type="number" value={distance} onChange={e => setDistance(Number(e.target.value))} readOnly={mode === 'distance'}/>
            </div>

            {/* Pace */}
             <div className="space-y-2 p-4 border rounded-lg">
                <Label className="flex items-center gap-2"><Footprints className="size-4"/>Pace (per km)</Label>
                <div className="grid grid-cols-2 gap-2">
                    <Input type="number" placeholder="min" value={paceMinutes} onChange={e => setPaceMinutes(Number(e.target.value))} readOnly={mode === 'pace'}/>
                    <Input type="number" placeholder="sec" value={paceSeconds} onChange={e => setPaceSeconds(Number(e.target.value))} readOnly={mode === 'pace'}/>
                </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}