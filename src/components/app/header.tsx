import { NotebookText } from 'lucide-react';

export default function AppHeader() {
  return (
    <header className="border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <NotebookText className="h-7 w-7 text-primary" />
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            PDF Notes AI
          </h1>
        </div>
      </div>
    </header>
  );
}
