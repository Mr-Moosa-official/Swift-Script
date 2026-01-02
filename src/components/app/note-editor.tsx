'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Download, Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface NoteEditorProps {
  notes: string;
  isLoading: boolean;
}

export default function NoteEditor({ notes, isLoading }: NoteEditorProps) {
  const [editedNotes, setEditedNotes] = useState(notes);

  useEffect(() => {
    setEditedNotes(notes);
  }, [notes]);

  const handleSave = () => {
    const blob = new Blob([editedNotes], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ai-notes.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-3 p-1">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      );
    }

    if (!notes && !isLoading) {
      return (
        <div className="flex h-[40vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-12 text-center">
          <Bot className="mb-4 h-12 w-12 text-muted-foreground" />
          <h3 className="text-lg font-semibold text-foreground">
            Your notes will appear here
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Upload some PDFs and click "Generate Notes" to get started.
          </p>
        </div>
      );
    }
    
    return (
      <div className="animate-in fade-in-50">
        <Textarea
          value={editedNotes}
          onChange={(e) => setEditedNotes(e.target.value)}
          placeholder="Your generated notes..."
          className="min-h-[40vh] text-base leading-relaxed"
          aria-label="Generated Notes Editor"
        />
      </div>
    );
  };

  return (
    <Card className="h-full shadow-lg">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
        <div>
            <CardTitle>Generated Notes</CardTitle>
            <CardDescription>Review, edit, and save your notes.</CardDescription>
        </div>
        <Button onClick={handleSave} disabled={!editedNotes || isLoading}>
          <Download className="mr-2 h-4 w-4" />
          Save as Markdown
        </Button>
      </CardHeader>
      <CardContent>
          {renderContent()}
      </CardContent>
    </Card>
  );
}
