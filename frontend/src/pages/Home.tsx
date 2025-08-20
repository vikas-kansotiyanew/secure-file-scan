import { useState, useCallback } from 'react';
import { FileUpload } from '@/components/FileUpload';
import { UploadedFile } from '@/types/uploads';
import { ScanResultsTable } from '@/components/ScanResultsTable';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/header';

const Home = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const { toast } = useToast();

  // Mock scanning simulation
  const simulateScanning = useCallback((fileId: string) => {
    // Start scanning
    setTimeout(() => {
      setFiles(prev => prev.map(file => 
        file.id === fileId 
          ? { ...file, status: 'scanning' as const }
          : file
      ));
    }, 500);
    // Complete scanning with random result
    setTimeout(() => {
      const isClean = Math.random() > 0.3; // 70% chance of being clean
      let fileName = '';
      
      setFiles(prev => {
        const file = prev.find(f => f.id === fileId);
        fileName = file?.filename || '';
        return prev.map(file => 
          file.id === fileId 
            ? { 
                ...file, 
                status: 'scanned' as const, 
                result: isClean ? 'clean' as const : 'infected' as const 
              }
            : file
        );
      });

      // Show result toast
      toast({
        title: isClean ? "File is clean" : "Threat detected",
        description: isClean 
          ? `${fileName} passed security scan`
          : `${fileName} contains potential threats`,
        variant: isClean ? "default" : "destructive",
      });
    }, 2000 + Math.random() * 3000); // 2-5 seconds scanning time
  }, [toast]);

  const handleFileUpload = useCallback((uploadedFiles: File[]) => {
    const newFiles: UploadedFile[] = uploadedFiles.map(file => ({
      id: crypto.randomUUID(),
      filename: file.name,
      status: 'uploaded' as const,
      result: null,
      uploadedAt: new Date(),
      size: file.size,
    }));

    setFiles(prev => [...newFiles, ...prev]);

    // Show success toast
    toast({
      title: "Files uploaded successfully",
      description: `${uploadedFiles.length} file${uploadedFiles.length !== 1 ? 's' : ''} uploaded and queued for scanning`,
    });

    // Start scanning each file
    newFiles.forEach(file => {
      simulateScanning(file.id);
    });
  }, [simulateScanning, toast]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 py-8 space-y-8">
          <FileUpload onFileUpload={handleFileUpload} />
          <ScanResultsTable files={files} />
        </div>
      </main>
    </div>
  );
};

export default Home;