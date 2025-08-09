'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Plus, X, GraduationCap } from 'lucide-react';
import { Label } from '@/components/ui/label';

interface Course {
  id: number;
  name: string;
  credits: number;
  grade: string;
}

const gradePoints: { [key: string]: number } = {
  'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 
  'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0,
};

export default function GpaCalculatorPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [courseName, setCourseName] = useState('');
  const [credits, setCredits] = useState('');
  const [grade, setGrade] = useState('');
  const [gpa, setGpa] = useState<number | null>(null);

  const addCourse = () => {
    if (!courseName || !credits || !grade) return;
    const newCourse: Course = {
      id: Date.now(),
      name: courseName,
      credits: parseFloat(credits),
      grade: grade,
    };
    setCourses([...courses, newCourse]);
    setCourseName('');
    setCredits('');
    setGrade('');
  };

  const removeCourse = (id: number) => {
    setCourses(courses.filter(course => course.id !== id));
  };
  
  const calculateGpa = () => {
    const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
    if(totalCredits === 0) {
        setGpa(0);
        return;
    }
    const totalPoints = courses.reduce((sum, course) => sum + (gradePoints[course.grade] * course.credits), 0);
    setGpa(totalPoints / totalCredits);
  }

  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">GPA Calculator</h1>
        <p className="text-muted-foreground">Easily compute your Grade Point Average.</p>
      </header>
       <main className="mt-6 grid md:grid-cols-2 gap-8">
         <Card>
          <CardHeader>
            <CardTitle>Your Courses</CardTitle>
            <CardDescription>Add your courses, credits, and grades.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
                <Input placeholder="Course Name" value={courseName} onChange={e => setCourseName(e.target.value)} />
                <Input type="number" placeholder="Credits" value={credits} onChange={e => setCredits(e.target.value)} />
                <Select onValueChange={setGrade} value={grade}>
                  <SelectTrigger><SelectValue placeholder="Grade" /></SelectTrigger>
                  <SelectContent>
                    {Object.keys(gradePoints).map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                  </SelectContent>
                </Select>
            </div>
             <Button onClick={addCourse} className="w-full mb-4"><Plus className="mr-2"/> Add Course</Button>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {courses.map(course => (
                <div key={course.id} className="flex items-center justify-between p-2 bg-secondary rounded-md text-sm">
                  <span className="font-semibold w-2/5 truncate">{course.name}</span>
                  <span className="w-1/5 text-center">{course.credits} credits</span>
                  <span className="w-1/5 text-center">Grade: {course.grade}</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeCourse(course.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <div className="flex flex-col items-center">
            <h2 className="text-lg font-semibold mb-4">Your GPA</h2>
            <Card className="w-full max-w-sm">
                <CardContent className="p-6">
                    <Button onClick={calculateGpa} className="w-full mb-4">
                        <GraduationCap className="mr-2"/>Calculate GPA
                    </Button>
                    {gpa !== null && (
                        <div className="text-center">
                            <p className="text-muted-foreground">Your calculated GPA is:</p>
                            <p className="text-5xl font-bold text-primary mt-2">{gpa.toFixed(2)}</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}