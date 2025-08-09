'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Plus, X, Dumbbell } from 'lucide-react';

interface Exercise {
  id: number;
  name: string;
  sets: number;
  reps: number;
  weight: number;
}

export default function WorkoutLoggerPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [exerciseName, setExerciseName] = useState('');
  const [sets, setSets] = useState(3);
  const [reps, setReps] = useState(10);
  const [weight, setWeight] = useState(50);

  const addExercise = () => {
    if (!exerciseName) return;
    const newExercise: Exercise = {
      id: Date.now(),
      name: exerciseName,
      sets,
      reps,
      weight,
    };
    setExercises([...exercises, newExercise]);
    setExerciseName('');
  };
  
  const removeExercise = (id: number) => {
    setExercises(exercises.filter(ex => ex.id !== id));
  }

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Workout Logger</h1>
        <p className="text-muted-foreground">Track your exercises, sets, and reps.</p>
      </header>
      <main className="mt-6 flex justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Log Your Workout</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4 mb-4">
              <Input
                placeholder="Exercise Name"
                value={exerciseName}
                onChange={e => setExerciseName(e.target.value)}
                className="md:col-span-2"
              />
              <Input type="number" placeholder="Sets" value={sets} onChange={e => setSets(Number(e.target.value))} />
              <Input type="number" placeholder="Reps" value={reps} onChange={e => setReps(Number(e.target.value))} />
              <Input type="number" placeholder="Weight (kg)" value={weight} onChange={e => setWeight(Number(e.target.value))} className="md:col-start-2"/>
              <Button onClick={addExercise} className="md:col-span-2">
                <Plus className="mr-2" /> Add Exercise
              </Button>
            </div>
            
            <div className="space-y-2 mt-6">
              {exercises.length > 0 ? (
                exercises.map(ex => (
                  <div key={ex.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <div className="flex items-center gap-2">
                       <Dumbbell className="text-primary"/>
                       <p className="font-semibold">{ex.name}</p>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <p>{ex.sets} sets</p>
                      <p>{ex.reps} reps</p>
                      <p>{ex.weight} kg</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => removeExercise(ex.id)}>
                      <X className="w-4 h-4"/>
                    </Button>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground pt-8">No exercises logged yet.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
