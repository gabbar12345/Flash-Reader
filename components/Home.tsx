import React, { useState } from 'react';
import FileUpload from './FileUpload';
import TextInput from './TextInput';

interface HomeProps {
  onStartReading: (text: string) => void;
}

const Home: React.FC<HomeProps> = ({ onStartReading }) => {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleTextExtracted = (extractedText: string) => {
    setIsLoading(false);
    setText(extractedText);
  };

  const handleTextInput = (inputText: string) => {
    setText(inputText);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-black mb-8 flex items-center gap-0">
        {/* Speed lines */}
        <span className="relative mr-2">
          <span className="absolute -left-8 top-1/2 -translate-y-1/2 text-red-500 text-2xl tracking-tighter">
            ━━━
          </span>
          <span className="absolute -left-12 top-1/3 text-red-500 text-xl tracking-tighter opacity-60">
            ━━
          </span>
        </span>

        {/* Flash text with red color */}
        <span className="text-red-400 tracking-widest" style={{ letterSpacing: '0.15em' }}>
          FLASH READER
        </span>
      </h1>
      <p className="text-slate-600 dark:text-slate-400 mb-8">
        Upload a file or paste your text to start rapid reading
      </p>

      <div className="space-y-6">
        {/* File Upload Section */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">
            Upload File
          </h2>
          <FileUpload onTextExtracted={handleTextExtracted} isLoading={isLoading} />
        </div>

        {/* Text Input Section */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">
            Or Paste Text
          </h2>
          <TextInput value={text} onChange={handleTextInput} />
        </div>

        {/* Start Button */}
        <button
          onClick={() => {
            if (text.trim()) {
              onStartReading(text);
            }
          }}
          disabled={!text.trim()}
          className="w-full py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white font-bold rounded-lg transition-colors"
        >
          Start Reading
        </button>
      </div>
    </div>
  );
};

export default Home;
