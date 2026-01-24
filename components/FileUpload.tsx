import React, { useRef } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import { extractTextFromFile } from '../utils/fileProcessor';

interface FileUploadProps {
  onTextExtracted: (text: string) => void;
  isLoading: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onTextExtracted, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = React.useState<string>('');

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError('');
    try {
      const text = await extractTextFromFile(file);
      onTextExtracted(text);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process file');
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.txt"
        onChange={handleFileSelect}
        className="hidden"
        disabled={isLoading}
      />
      
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={isLoading}
        className="w-full p-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-all disabled:opacity-50 flex flex-col items-center gap-2"
      >
        <Upload size={24} className={isLoading ? 'animate-spin' : ''} />
        <span className="font-medium">
          {isLoading ? 'Processing...' : 'Upload PDF or Text File'}
        </span>
        <span className="text-xs opacity-50">Max 10MB</span>
      </button>

      {error && (
        <div className="mt-3 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg flex gap-2 text-red-700 dark:text-red-300 text-sm">
          <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default FileUpload;