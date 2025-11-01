import { BookOpen } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex h-full items-center justify-center bg-background">
      <div className="text-center">
        <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-primary/10 p-4">
                <BookOpen className="h-12 w-12 text-primary" />
            </div>
        </div>
        <h1 className="font-headline text-2xl font-bold">
          Welcome to SourceMind
        </h1>
        <p className="mt-2 text-muted-foreground">
          Select a notebook to start chatting with your documents,
          <br /> or create a new one to begin.
        </p>
      </div>
    </div>
  );
}
