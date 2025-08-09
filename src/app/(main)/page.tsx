import { toolCategories } from '@/lib/tools';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="container mx-auto">
      <section className="text-center py-12 md:py-20">
        <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
          Welcome to MultiProTools
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Your all-in-one suite of 100+ powerful tools for productivity, design, development, and more.
        </p>
      </section>

      {toolCategories.map((category) => (
        <section key={category.name} className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <category.icon className="size-8 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold font-headline">
              {category.name}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.tools.length > 0 ? (
              category.tools.map((tool) => (
                <Link href={tool.path} key={tool.name} className="group">
                  <Card className="h-full transition-all duration-300 group-hover:shadow-xl group-hover:border-primary group-hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                          <tool.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="font-headline text-lg">{tool.name}</CardTitle>
                          <CardDescription className="text-sm mt-1">{tool.description}</CardDescription>
                        </div>
                      </div>
                       <div className="flex justify-end pt-2">
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          Go to tool <ArrowRight className="ml-2 size-4" />
                        </Button>
                      </div>
                    </CardHeader>
                  </Card>
                </Link>
              ))
            ) : (
                <p className="px-2 text-sm text-muted-foreground col-span-3">Coming soon...</p>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
