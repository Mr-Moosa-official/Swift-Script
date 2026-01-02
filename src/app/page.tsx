'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { generateNotesAction } from '@/app/actions';

import PdfUploader from '@/components/app/pdf-uploader';
import NoteEditor from '@/components/app/note-editor';

export default function Home() {
  const [generatedNotes, setGeneratedNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateNotes = async (files: File[]) => {
    if (files.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No files selected',
        description: 'Please upload at least one PDF file to generate notes.',
      });
      return;
    }

    setIsLoading(true);
    setGeneratedNotes('');

    try {
      const fileToDataUri = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (event) => {
            if (event.target?.result) {
              resolve(event.target.result as string);
            } else {
              reject(new Error('Failed to read file.'));
            }
          };
          reader.onerror = (error) => {
            reject(error);
          };
          reader.readAsDataURL(file);
        });
      };

      const dataUris = await Promise.all(files.map(fileToDataUri));

      const result = await generateNotesAction({ pdfDataUris: dataUris });

      if (result.success && result.summary) {
        setGeneratedNotes(result.summary);
      } else {
        throw new Error(result.error || 'Failed to generate notes.');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        variant: 'destructive',
        title: 'Error Generating Notes',
        description: errorMessage,
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <PdfUploader onGenerate={handleGenerateNotes} isLoading={isLoading} />
        </div>
        <div className="flex flex-col">
          <NoteEditor notes={generatedNotes} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
