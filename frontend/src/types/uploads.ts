export interface UploadedFile {
  id: string;
  filename: string;
  status: 'uploaded' | 'scanning' | 'scanned';
  result: 'clean' | 'infected' | null;
  uploadedAt: Date;
  size: number;
}