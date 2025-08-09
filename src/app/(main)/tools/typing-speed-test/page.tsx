'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RefreshCw } from 'lucide-react';

const sampleTexts = [
  "The quick brown fox jumps over the lazy dog.",
  "Pack my box with five dozen liquor jugs.",
  "How vexingly quick daft zebras jump!",
  "Mr. Jock, TV quiz PhD, bags few lynx.",
  "The five boxing wizards jump quickly.",
];

export default function TypingSpeedTestPage() {
  const [textToType, setTextToType] = useState('');
  const [typedText, setTypedText] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [isFinished, setIsFinished] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const startTest = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * sampleTexts.length);
    setTextToType(sampleTexts[randomIndex]);
    setTypedText('');
    setStartTime(null);
    setWpm(0);
    setAccuracy(100);
    setIsFinished(false);
    if (inputRef.current) {
        inputRef.current.focus();
    }
  }, []);
  
  useEffect(() => {
    startTest();
  }, [startTest]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (isFinished) return;

    if (!startTime) {
      setStartTime(Date.now());
    }

    setTypedText(value);

    let currentAccuracy = 100;
    if (value.length > 0) {
        let correctChars = 0;
        for (let i = 0; i < value.length; i++) {
            if (textToType[i] === value[i]) {
                correctChars++;
            }
        }
        currentAccuracy = (correctChars / value.length) * 100;
        setAccuracy(parseFloat(currentAccuracy.toFixed(2)));
    }


    if (value.length >= textToType.length) {
      const endTime = Date.now();
      const durationInMinutes = (endTime - (startTime || endTime)) / 60000;
      const wordsTyped = textToType.split(' ').length;
      const calculatedWpm = durationInMinutes > 0 ? Math.round(wordsTyped / durationInMinutes) : 0;
      
      setWpm(calculatedWpm);
      setIsFinished(true);
    }
  };

  const getCharClass = (char: string, index: number) => {
    if (index < typedText.length) {
      return char === typedText[index] ? 'text-primary' : 'text-destructive bg-destructive/20';
    }
    return 'text-muted-foreground';
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Typing Speed Test</h1>
        <p className="text-muted-foreground">Measure your typing speed and accuracy.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-3xl" onClick={() => inputRef.current?.focus()}>
          <CardHeader>
            <CardTitle>Test your speed</CardTitle>
            <CardDescription>Type the text below as quickly and accurately as you can.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-secondary rounded-lg mb-4 text-2xl font-code tracking-wider cursor-text">
              {textToType.split('').map((char, index) => (
                <span key={index} className={getCharClass(char, index)}>
                  {char}
                </span>
              ))}
            </div>
            
            <input
              ref={inputRef}
              type="text"
              value={typedText}
              onChange={handleInputChange}
              className="absolute w-0 h-0 p-0 m-0 border-0 outline-none"
              autoFocus
              onBlur={() => { if(!isFinished) inputRef.current?.focus() }}
            />

            <div className="flex justify-around items-center text-center p-4 border-t mt-4">
                <div>
                  <p className="text-lg font-semibold">Speed</p>
                  <p className="text-4xl font-bold text-primary">{wpm}</p>
                  <p className="text-muted-foreground">WPM</p>
                </div>
                <div>
                  <p className="text-lg font-semibold">Accuracy</p>
                  <p className="text-4xl font-bold text-primary">{accuracy}%</p>
                  <p className="text-muted-foreground">Correct</p>
                </div>
              </div>
            
            <Button onClick={startTest} className="w-full mt-4">
              <RefreshCw className="mr-2" />
              {isFinished ? 'Try Again' : 'Restart Test'}
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
