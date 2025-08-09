'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Plus, X, Dumbbell } from 'lucide-react';
import { Label } from '@/components/ui/label';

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
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');

  const addExercise = () => {
    if (!exerciseName || !sets || !reps || !weight) return;
    const newExercise: Exercise = {
      id: Date.now(),
      name: exerciseName,
      sets: Number(sets),
      reps: Number(reps),
      weight: Number(weight),
    };
    setExercises([...exercises, newExercise]);
    setExerciseName('');
    setSets('');
    setReps('');
    setWeight('');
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
            <CardDescription>Add the details of your exercise below.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="ex-name">Exercise Name</Label>
                <Input
                  id="ex-name"
                  placeholder="e.g. Bench Press"
                  value={exerciseName}
                  onChange={e => setExerciseName(e.target.value)}
                />
              </div>
               <div className="space-y-2">
                 <Label htmlFor="ex-sets">Sets</Label>
                <Input id="ex-sets" type="number" placeholder="3" value={sets} onChange={e => setSets(e.target.value)} />
               </div>
               <div className="space-y-2">
                <Label htmlFor="ex-reps">Reps</Label>
                <Input id="ex-reps" type="number" placeholder="10" value={reps} onChange={e => setReps(e.target.value)} />
                </div>
                 <div className="space-y-2">
                <Label htmlFor="ex-weight">Weight (kg)</Label>
                <Input id="ex-weight" type="number" placeholder="50" value={weight} onChange={e => setWeight(e.target.value)} />
              </div>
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
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <p><span className="font-medium text-foreground">{ex.sets}</span> sets</p>
                      <p><span className="font-medium text-foreground">{ex.reps}</span> reps</p>
                      <p><span className="font-medium text-foreground">{ex.weight}</span> kg</p>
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
