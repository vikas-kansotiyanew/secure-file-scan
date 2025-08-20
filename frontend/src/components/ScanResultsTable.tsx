import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileText, Shield, ShieldAlert, Loader2, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BackendFile {
  _id: string;
  filename: string;
  path: string;
  status: 'pending' | 'scanned';
  result: 'clean' | 'infected' | null;
  uploadedAt: string;
  scannedAt: string | null;
  __v: number;
}

interface DisplayFile {
  id: string;
  filename: string;
  status: 'pending' | 'scanning' | 'scanned';
  result: 'clean' | 'infected' | null;
  uploadedAt: string;
  scannedAt: string | null;
}

export const ScanResultsTable: React.FC = () => {
  const [files, setFiles] = useState<DisplayFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [isAutoRefreshing, setIsAutoRefreshing] = useState(false);

  const fetchFiles = async () => {
    try {
      setIsAutoRefreshing(true);
      const res = await fetch('http://localhost:5000/api/files');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data: BackendFile[] = await res.json();
      
      const transformedFiles: DisplayFile[] = data.map((file) => ({
        id: file._id,
        filename: file.filename,
        status: file.status === 'pending' ? 'scanning' : 'scanned',
        result: file.result,
        uploadedAt: file.uploadedAt,
        scannedAt: file.scannedAt,
      }));

      setFiles(transformedFiles);
      setError('');
    } catch (err) {
      console.error('Error fetching scan results:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch files from server');
    } finally {
      setLoading(false);
      setIsAutoRefreshing(false);
    }
  };

  useEffect(() => {
    fetchFiles();

    // Auto-refresh every 5 seconds
    const intervalId = setInterval(fetchFiles, 5000);

    return () => clearInterval(intervalId);
  }, []);

  const getStatusIcon = (status: DisplayFile['status']) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'scanning': return <Loader2 className="h-4 w-4 animate-spin" />;
      case 'scanned': return <Shield className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: DisplayFile['status']) => {
    const config = {
      pending: { variant: 'secondary' as const, color: 'text-yellow-600' },
      scanning: { variant: 'default' as const, color: 'text-blue-600' },
      scanned: { variant: 'outline' as const, color: 'text-green-600' },
    };

    const { variant, color } = config[status];

    return (
      <Badge variant={variant} className={cn("flex items-center space-x-1", color)}>
        {getStatusIcon(status)}
        <span className="capitalize">{status}</span>
      </Badge>
    );
  };

  const getResultBadge = (result: DisplayFile['result']) => {
    if (!result) return <span className="text-muted-foreground">—</span>;

    return (
      <Badge
        variant={result === 'clean' ? 'default' : 'destructive'}
        className={cn(
          "flex items-center space-x-1",
          result === 'clean' && "bg-green-500 hover:bg-green-600 text-white"
        )}
      >
        {result === 'clean'
          ? <Shield className="h-3 w-3" />
          : <ShieldAlert className="h-3 w-3" />
        }
        <span className="capitalize">{result}</span>
      </Badge>
    );
  };

  const formatDate = (isoDate: string): string => {
    try {
      const date = new Date(isoDate);
      return new Intl.DateTimeFormat('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(date);
    } catch {
      return 'Invalid Date';
    }
  };

  if (loading) {
    return (
      <Card className="w-full p-12 text-center text-muted-foreground">
        <Loader2 className="h-6 w-6 mx-auto animate-spin mb-2" />
        Loading scan results...
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="w-full">
        <div className="p-12 text-center">
          <div className="text-destructive">
            <ShieldAlert className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">Error Loading Files</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      </Card>
    );
  }

  if (files.length === 0) {
    return (
      <Card className="w-full">
        <div className="p-12 text-center">
          <div className="text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No files uploaded yet</p>
            <p className="text-sm mt-1">Upload files above to see scan results here</p>
          </div>
        </div>
      </Card>
    );
  }

  const scanningCount = files.filter(f => f.status === 'scanning').length;
  const scannedCount = files.filter(f => f.status === 'scanned').length;
  const cleanCount = files.filter(f => f.result === 'clean').length;
  const infectedCount = files.filter(f => f.result === 'infected').length;

  return (
    <Card className="w-full overflow-hidden">
      <div className="p-6 border-b">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-foreground">Scan Results</h3>
          {isAutoRefreshing && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              <span>Updating...</span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
          <span>{files.length} total files</span>
          {scanningCount > 0 && <span className="text-yellow-600">{scanningCount} scanning</span>}
          {cleanCount > 0 && <span className="text-green-600">{cleanCount} clean</span>}
          {infectedCount > 0 && <span className="text-red-600">{infectedCount} infected</span>}
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Filename</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Result</TableHead>
              <TableHead>Uploaded At</TableHead>
              <TableHead>Scanned At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {files.map((file) => (
              <TableRow key={file.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="truncate max-w-xs" title={file.filename}>
                      {file.filename}
                    </span>
                  </div>
                </TableCell>
                <TableCell>{getStatusBadge(file.status)}</TableCell>
                <TableCell>{getResultBadge(file.result)}</TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(file.uploadedAt)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {file.scannedAt ? formatDate(file.scannedAt) : '—'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
};