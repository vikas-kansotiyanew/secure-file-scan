import { useEffect, useState } from 'react';
import { getFiles } from '../api/api';

type FileEntry = {
  _id: string;
  filename: string;
  status: string;
  result: string;
};

const FileList = () => {
  const [files, setFiles] = useState<FileEntry[]>([]);

  const loadFiles = async () => {
    const res = await getFiles();
    setFiles(res.data);
  };

  useEffect(() => {
    const interval = setInterval(loadFiles, 3000); // refresh every 3s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-2">Scanned Files</h2>
      <ul className="space-y-2">
        {files.map((file) => (
          <li key={file._id} className="p-4 border rounded bg-white shadow">
            <div className="font-medium">{file.filename}</div>
            <div>Status: {file.status}</div>
            <div>Result: 
              <span className={`ml-2 font-semibold ${file.result === 'infected' ? 'text-red-600' : 'text-green-600'}`}>
                {file.result}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FileList;
