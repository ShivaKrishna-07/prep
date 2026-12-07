import React, { useState, useRef } from 'react';
import { Upload, FileX, FileText } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface FileUploaderProps {
  onFilesSelected: (files: File[]) => void;
  isProcessing: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFilesSelected, isProcessing }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateFiles = (files: File[]) => {
    const validFiles: File[] = [];
    const invalidFiles: string[] = [];

    Array.from(files).forEach(file => {
      if (file.type === 'application/pdf') {
        validFiles.push(file);
      } else {
        invalidFiles.push(file.name);
      }
    });

    if (invalidFiles.length > 0) {
      
    }

    if (validFiles.length > 10) {
      
      return validFiles.slice(0, 10);
    }

    if (validFiles.length < 2 && validFiles.length > 0) {
      
      return [];
    }

    return validFiles;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    const validFiles = validateFiles(Array.from(files));
    
    if (validFiles.length >= 2) {
      setSelectedFiles(validFiles);
      onFilesSelected(validFiles);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    
    if (e.target.files) {
      const files = e.target.files;
      const validFiles = validateFiles(Array.from(files));
      
      if (validFiles.length >= 2) {
        setSelectedFiles(validFiles);
        onFilesSelected(validFiles);
      }
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const removeFile = (index: number) => {
    const newFiles = [...selectedFiles];
    newFiles.splice(index, 1);
    setSelectedFiles(newFiles);
    
    if (newFiles.length < 2) {
      
      onFilesSelected([]);
    } else {
      onFilesSelected(newFiles);
    }
  };

  return (
    <Card className="w-full border-0 bg-transparent !shadow-none">
      <div
        className={`relative px-6 py-10 md:py-12 border-2 border-dashed rounded-card transition-[border-color,background-color] duration-300 ${
          dragActive
            ? 'border-foreground/40 bg-marker-soft/60'
            : 'border-line bg-sunken/70 hover:border-foreground/20'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="application/pdf"
          className="hidden"
          onChange={handleChange}
          disabled={isProcessing}
        />

        <div className="flex flex-col items-center justify-center space-y-3 text-center">
          <div className={`icon-box h-14 w-14 rounded-[13px] bg-card shadow-card transition-transform duration-300 ease-spring ${dragActive ? 'scale-110' : ''}`}>
            <Upload className="w-6 h-6" strokeWidth={1.9} />
          </div>
          <div className="text-lg font-bold tracking-snug pt-1">Drag & drop PDF files here</div>
          <div className="text-sm text-muted">
            or
          </div>
          <Button
            onClick={handleButtonClick}
            disabled={isProcessing}
            variant="outline"
            className="mt-2"
          >
            Browse Files
          </Button>
          <div className="text-xs text-faint mt-2">
            Upload 2-10 PDF files (Max 10MB each)
          </div>
        </div>
      </div>
    </Card>
  );
};

export default FileUploader;
