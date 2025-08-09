'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function PostSchedulerPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="pb-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Post Scheduler</h1>
        <p className="text-muted-foreground">Schedule your social media posts in advance.</p>
      </header>
      <main className="mt-6 flex-1 flex items-center justify-center">
        <Card className="w-full max-w-lg text-center">
          <CardHeader>
            <CardTitle>Coming Soon!</CardTitle>
            <CardDescription>This tool is under construction. Check back later to schedule your social media posts across different platforms.</CardDescription>
          </CardHeader>
          <CardContent>
            <svg
              className="mx-auto h-24 w-24 text-muted-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
             <Button disabled className="mt-6">Notify Me When It's Ready</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}