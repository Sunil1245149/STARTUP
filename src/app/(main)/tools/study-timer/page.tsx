'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Play, Pause, RotateCcw } from 'lucide-react';

type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

export default function StudyTimerPage() {
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [time, setTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [pomodoros, setPomodoros] = useState(0);
  
  const timeSettings = {
    pomodoro: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime - 1);
      }, 1000);
    } else if (isActive && time === 0) {
      if(mode === 'pomodoro') {
          const newPomodoros = pomodoros + 1;
          setPomodoros(newPomodoros);
          if (newPomodoros % 4 === 0) {
              switchMode('longBreak');
          } else {
              switchMode('shortBreak');
          }
      } else {
          switchMode('pomodoro');
      }
      setIsActive(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, time]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTime(timeSettings[mode]);
  };
  
  const switchMode = (newMode: TimerMode) => {
    setMode(newMode);
    setTime(timeSettings[newMode]);
    setIsActive(false);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full items-center">
      <header className="pb-4 border-b text-center w-full">
        <h1 className="text-2xl font-bold font-headline">Study Timer</h1>
        <p className="text-muted-foreground">Use the Pomodoro technique to stay focused.</p>
      </header>
      <main className="mt-6 flex justify-center w-full">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="flex justify-center gap-2">
                <Button variant={mode === 'pomodoro' ? 'default' : 'outline'} onClick={() => switchMode('pomodoro')}>Pomodoro</Button>
                <Button variant={mode === 'shortBreak' ? 'default' : 'outline'} onClick={() => switchMode('shortBreak')}>Short Break</Button>
                <Button variant={mode === 'longBreak' ? 'default' : 'outline'} onClick={() => switchMode('longBreak')}>Long Break</Button>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="text-8xl font-bold font-mono my-8">
                {formatTime(time)}
            </div>
            <div className="flex gap-4">
                <Button onClick={toggleTimer} size="lg" className="w-32">
                    {isActive ? <Pause className="mr-2"/> : <Play className="mr-2"/>}
                    {isActive ? 'Pause' : 'Start'}
                </Button>
                <Button onClick={resetTimer} size="lg" variant="outline">
                    <RotateCcw/>
                </Button>
            </div>
            <p className="text-muted-foreground mt-8">Pomodoros completed: {pomodoros}</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}