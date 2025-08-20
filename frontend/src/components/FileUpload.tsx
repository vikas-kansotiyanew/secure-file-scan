import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Upload, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onFileUpload: (file: { filename: string; status: string }) => void;
}

const ACCEPTED_FILE_TYPES = {
  'application/pdf': ['.pdf'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'image/png': ['.png'],
  'image/jpeg': ['.jpg', '.jpeg'],
};

export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload }) => {
  const [isUploading, setIsUploading] = useState(false);

  const uploadToServer = async (file: File) => {
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Upload failed');
      }

      const data = await res.json();
      onFileUpload(data.file);
    } catch (err) {
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      if (acceptedFiles.length > 0) {
        uploadToServer(acceptedFiles[0]);
      }
    },
    [onFileUpload]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: ACCEPTED_FILE_TYPES,
    maxSize: 5 * 1024 * 1024,
    noClick: true,
    multiple: false,
  });

  return (
    <Card className="w-full">
      <div className="p-6 text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Upload Files for Scanning</h2>
        <p className="text-muted-foreground">
          Drag and drop files here or click to browse. Supports PDF, DOCX, PNG, and JPG files (max 5MB).
        </p>
      </div>

      <div className="px-6 pb-6">
        <div
          {...getRootProps()}
          className={cn(
            'border-2 border-dashed rounded-lg p-12 cursor-pointer transition-all duration-200',
            isDragActive
              ? 'border-blue-300 bg-blue-50'
              : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50/50'
          )}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="p-4 rounded-full bg-blue-50">
              {isUploading ? (
                <Upload className="h-8 w-8 text-blue-500 animate-spin" />
              ) : isDragActive ? (
                <Upload className="h-8 w-8 text-blue-500 animate-bounce" />
              ) : (
                <FileText className="h-8 w-8 text-blue-500" />
              )}
            </div>

            <div className="text-center">
              <p className="text-lg font-medium text-foreground">
                {isUploading
                  ? 'Uploading...'
                  : isDragActive
                  ? 'Drop file here'
                  : 'Choose file or drag and drop'}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                PDF, DOCX, PNG, JPG (max 5MB)
              </p>
            </div>

            <Button
              variant="outline"
              size="lg"
              className="bg-white-50 hover:bg-blue-100 text-gray-800 hover:text-blue-600 border-gray-200"
              onClick={open}
              disabled={isUploading}
            >
              <Upload className="h-4 w-4 mr-2" />
              Browse Files
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};