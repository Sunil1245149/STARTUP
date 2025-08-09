'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Plus, X, ArrowLeft, ArrowRight, Repeat } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface Flashcard {
  id: number;
  question: string;
  answer: string;
}

export default function FlashcardMakerPage() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    const storedCards = localStorage.getItem('flashcards');
    if (storedCards) {
      const parsedCards = JSON.parse(storedCards);
      if (parsedCards.length > 0) {
        setCards(parsedCards);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('flashcards', JSON.stringify(cards));
  }, [cards]);

  const addCard = () => {
    if (question.trim() === '' || answer.trim() === '') return;
    const newCard: Flashcard = {
      id: Date.now(),
      question,
      answer,
    };
    setCards([...cards, newCard]);
    setQuestion('');
    setAnswer('');
  };

  const removeCard = (id: number) => {
    setCards(cards.filter(card => card.id !== id));
    if (currentCardIndex >= cards.length - 1) {
      setCurrentCardIndex(Math.max(0, cards.length - 2));
    }
  };

  const navigateCard = (direction: 'next' | 'prev') => {
    setIsFlipped(false);
    if (direction === 'next') {
      setCurrentCardIndex((prev) => (prev + 1) % cards.length);
    } else {
      setCurrentCardIndex((prev) => (prev - 1 + cards.length) % cards.length);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Flashcard Maker</h1>
        <p className="text-muted-foreground">Create and study with your own custom flashcards.</p>
      </header>
      <main className="mt-6 grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Create Flashcards</CardTitle>
            <CardDescription>Add questions and answers to build your deck.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 mb-6">
              <Input
                value={question}
                onChange={e => setQuestion(e.target.value)}
                placeholder="Question or Term"
              />
              <Textarea
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                placeholder="Answer or Definition"
                rows={3}
              />
              <Button onClick={addCard} className="w-full"><Plus className="mr-2"/> Add Card</Button>
            </div>
            <h3 className="font-semibold mb-2">Your Deck ({cards.length})</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {cards.map(card => (
                <div key={card.id} className="flex items-center justify-between p-2 bg-secondary rounded-md text-sm">
                  <p className="truncate flex-1 pr-2">{card.question}</p>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeCard(card.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col items-center">
           <h2 className="text-lg font-semibold mb-4">Study Session</h2>
           <div className="w-full max-w-md h-64 [perspective:1000px]">
             {cards.length > 0 ? (
               <AnimatePresence>
                <motion.div
                    key={currentCardIndex}
                    className="relative w-full h-full cursor-pointer"
                    onClick={() => setIsFlipped(!isFlipped)}
                    style={{ transformStyle: 'preserve-3d' }}
                    initial={{ rotateY: 180 }}
                    animate={{ rotateY: 0 }}
                    exit={{ rotateY: -180 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="absolute w-full h-full p-6 flex items-center justify-center text-center rounded-lg bg-card border shadow-lg [backface-visibility:hidden]" style={{ transform: `rotateY(${isFlipped ? 180 : 0}deg)` }}>
                        <p className="text-xl">{cards[currentCardIndex]?.question}</p>
                    </div>
                    <div className="absolute w-full h-full p-6 flex items-center justify-center text-center rounded-lg bg-primary text-primary-foreground border shadow-lg [backface-visibility:hidden]" style={{ transform: `rotateY(${isFlipped ? 0 : -180}deg)` }}>
                        <p className="text-xl">{cards[currentCardIndex]?.answer}</p>
                    </div>
                </motion.div>
               </AnimatePresence>
             ) : (
                <div className="w-full h-full flex items-center justify-center text-center rounded-lg bg-muted border-2 border-dashed">
                    <p>Add some cards to start studying!</p>
                </div>
             )}
           </div>
           
           {cards.length > 0 && (
             <div className="mt-4 flex items-center gap-4">
                <Button variant="outline" size="icon" onClick={() => navigateCard('prev')}><ArrowLeft/></Button>
                <span className="text-sm font-medium">{currentCardIndex + 1} / {cards.length}</span>
                <Button variant="outline" size="icon" onClick={() => navigateCard('next')}><ArrowRight/></Button>
                <Button variant="outline" size="icon" onClick={() => setIsFlipped(!isFlipped)}><Repeat/></Button>
             </div>
           )}
        </div>
      </main>
    </div>
  );
}
