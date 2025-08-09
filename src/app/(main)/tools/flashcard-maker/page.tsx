'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Plus, X, ArrowLeft, ArrowRight } from 'lucide-react';

interface Flashcard {
  question: string;
  answer: string;
}

export default function FlashcardMakerPage() {
  const [cards, setCards] = useState<Flashcard[]>([
    { question: 'What is the capital of France?', answer: 'Paris' },
  ]);
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const addCard = () => {
    setCards([...cards, { question: '', answer: '' }]);
  };

  const updateCard = (index: number, field: keyof Flashcard, value: string) => {
    const newCards = [...cards];
    newCards[index][field] = value;
    setCards(newCards);
  };

  const removeCard = (index: number) => {
    setCards(cards.filter((_, i) => i !== index));
    if (currentCard >= cards.length - 1) {
      setCurrentCard(Math.max(0, cards.length - 2));
    }
  };

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentCard((prev) => (prev + 1) % cards.length);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentCard((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Flashcard Maker</h1>
        <p className="text-muted-foreground">Create and study with your own flashcards.</p>
      </header>
      <main className="grid md:grid-cols-2 gap-8 mt-6 flex-1">
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Card Deck</CardTitle>
              <CardDescription>Add, edit, and remove cards from your deck.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[60vh] overflow-y-auto">
              {cards.map((card, index) => (
                <div key={index} className="flex gap-2 items-start p-3 border rounded-lg">
                  <span className="font-bold text-lg">{index + 1}.</span>
                  <div className="flex-1 space-y-2">
                    <Input
                      placeholder="Question"
                      value={card.question}
                      onChange={(e) => updateCard(index, 'question', e.target.value)}
                    />
                    <Textarea
                      placeholder="Answer"
                      value={card.answer}
                      onChange={(e) => updateCard(index, 'answer', e.target.value)}
                      rows={2}
                    />
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeCard(index)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
               <Button onClick={addCard} className="w-full">
                <Plus className="mr-2" />
                Add Card
              </Button>
            </CardContent>
          </Card>
        </div>
        <div className="flex flex-col items-center justify-center">
            <h2 className="text-xl font-semibold mb-4">Study Mode</h2>
             {cards.length > 0 && cards[currentCard].question ? (
            <div className="w-full max-w-md h-64">
              <div
                className="relative w-full h-full cursor-pointer"
                onClick={() => setIsFlipped(!isFlipped)}
                style={{ perspective: '1000px' }}
              >
                <div
                  className="absolute w-full h-full transition-transform duration-500 flex items-center justify-center p-6 text-center text-lg rounded-lg shadow-lg border"
                  style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)', background: 'hsl(var(--card))', color: 'hsl(var(--card-foreground))' }}
                >
                  {cards[currentCard].question}
                </div>
                <div
                  className="absolute w-full h-full transition-transform duration-500 flex items-center justify-center p-6 text-center text-lg rounded-lg shadow-lg border"
                   style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden', transform: isFlipped ? 'rotateY(0deg)' : 'rotateY(-180deg)', background: 'hsl(var(--secondary))', color: 'hsl(var(--secondary-foreground))' }}
                >
                  {cards[currentCard].answer}
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-md h-64 flex items-center justify-center border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">Add some cards to start studying!</p>
            </div>
          )}
          {cards.length > 0 && (
            <div className="flex items-center gap-4 mt-4">
              <Button variant="outline" size="icon" onClick={prevCard} disabled={cards.length < 2}>
                <ArrowLeft />
              </Button>
              <span className="text-sm font-medium">{currentCard + 1} / {cards.length}</span>
              <Button variant="outline" size="icon" onClick={nextCard} disabled={cards.length < 2}>
                <ArrowRight />
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}