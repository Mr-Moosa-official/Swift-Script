'use client';

import { useState, useCallback, useRef, DragEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UploadCloud, FileText, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PdfUploaderProps {
  onGenerate: (files: File[]) => void;
  isLoading: boolean;
}

export default function PdfUploader({ onGenerate, isLoading }: PdfUploaderProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((newFiles: FileList | null) => {
    if (newFiles) {
      const pdfFiles = Array.from(newFiles).filter(
        (file) => file.type === 'application/pdf'
      );
      setFiles((prevFiles) => {
        const uniqueNewFiles = pdfFiles.filter(
          (newFile) => !prevFiles.some((prevFile) => prevFile.name === newFile.name && prevFile.size === newFile.size)
        );
        return [...prevFiles, ...uniqueNewFiles];
      });
    }
  }, []);

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (fileName: string) => {
    setFiles(files.filter((file) => file.name !== fileName));
  };
  
  const triggerFileSelect = () => fileInputRef.current?.click();

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Upload Your PDFs</CardTitle>
        <CardDescription>
          Drag and drop files or click to upload one or more documents.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div
          className={cn(
            'flex w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center transition-colors',
            isDragging ? 'border-primary bg-accent/10' : 'border-border hover:border-primary/50'
          )}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={triggerFileSelect}
          role="button"
          aria-label="File upload drop zone"
        >
          <UploadCloud className="mb-4 h-10 w-10 text-muted-foreground" />
          <p className="font-semibold text-foreground">
            Click to upload or drag & drop
          </p>
          <p className="text-sm text-muted-foreground">PDF files only</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
            aria-hidden="true"
          />
        </div>

        {files.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-medium text-sm text-muted-foreground">Selected Files:</h3>
            <ul className="space-y-2">
              {files.map((file) => (
                <li
                  key={file.name}
                  className="flex animate-in fade-in-50 items-center justify-between rounded-md border bg-background p-2.5 shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <FileText className="h-5 w-5 shrink-0 text-primary" />
                    <span className="truncate text-sm font-medium">{file.name}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 shrink-0"
                    onClick={() => removeFile(file.name)}
                    aria-label={`Remove ${file.name}`}
                    disabled={isLoading}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        <Button
          onClick={() => onGenerate(files)}
          disabled={isLoading || files.length === 0}
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          size="lg"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : null}
          {isLoading ? 'Generating...' : `Generate Notes from ${files.length} File(s)`}
        </Button>
      </CardContent>
    </Card>
  );
}
