import { popularTools } from '@/lib/tools';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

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

      <section>
        <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6">
          Most Popular Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularTools.map((tool) => (
            <Link href={tool.path} key={tool.name} className="group">
              <Card className="h-full transition-all duration-300 group-hover:shadow-xl group-hover:border-primary group-hover:-translate-y-2 group-hover:scale-[1.03]">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 p-3 rounded-full transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                        <tool.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="font-headline">{tool.name}</CardTitle>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <CardDescription className="pt-4">{tool.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
