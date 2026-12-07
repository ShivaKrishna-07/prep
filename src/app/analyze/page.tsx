"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import FileUploader from '@/components/FileUpload';
import dynamic from "next/dynamic";

const PDFTextExtractor = dynamic(() => import('@/components/PDFTextExtractor'), { ssr: false });

const Index = () => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFilesSelected = (files: File[]) => {
    setSelectedFiles(files);
    setIsProcessing(true);
  };

  const handleReset = () => {
    setSelectedFiles([]);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto py-10 md:py-16 px-5">
        <div className="max-w-4xl mx-auto">
          <header className="flex justify-between items-center mb-10 animate-rise">
            <div className="text-center flex-1">
              <h1 className="page-title md:text-5xl mb-3">PYQ Analyzer</h1>
              <p className="text-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                Upload previous year papers and let AI highlight the most important questions and topics
              </p>
            </div>
          </header>

          <Card className="shadow-lift rounded-panel border-line animate-rise [animation-delay:80ms]">
            <CardHeader className="p-6 md:p-8">
              <CardTitle >Upload Previous Year Papers (PDF)</CardTitle>
              <CardDescription className="leading-relaxed">
                Select 2-10 exam PDFs. Our AI will extract key questions, find patterns, and suggest important areas for smart preparation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 px-6 pb-6 md:px-8 md:pb-8">
              {selectedFiles.length < 2 ? (
                <FileUploader 
                  onFilesSelected={handleFilesSelected}
                  isProcessing={isProcessing}
                />
              ) : (
                <PDFTextExtractor 
                  files={selectedFiles} 
                  onReset={handleReset}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
