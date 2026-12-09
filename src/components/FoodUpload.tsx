import { useRef, useState } from 'react';
import { UploadCloud, X, Loader2, ImageIcon } from 'lucide-react';

interface Props {
  onAnalyze: (file: File) => void;
  loading: boolean;
  mode: 'demo' | 'gemini';
}

export default function FoodUpload({ onAnalyze, loading, mode }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];
  const MAX_MB = 8;

  const handleFile = (f: File | undefined) => {
    setError(null);
    if (!f) return;
    if (!ALLOWED.includes(f.type)) {
      setError('Please upload a JPG, PNG or WEBP image.');
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`Image is too large. Please keep it under ${MAX_MB} MB.`);
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const clear = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm ring-1 ring-neutral-200 p-6 sm:p-10">
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {!preview ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={`flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed px-6 py-14 sm:py-20 text-center cursor-pointer transition-all duration-200 ${
            dragOver
              ? 'border-green-600 bg-green-50 scale-[1.01]'
              : 'border-neutral-300 bg-neutral-50 hover:border-green-500 hover:bg-green-50/50'
          }`}
        >
          <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">
            <UploadCloud className="w-8 h-8 text-green-700" />
          </div>
          <div>
            <p className="font-semibold text-neutral-800 text-lg">Click to upload a photo of your food</p>
            <p className="text-sm text-neutral-500 mt-1">or drag &amp; drop — JPG, PNG or WEBP, up to {MAX_MB} MB</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-5">
          <div className="relative w-full max-w-md">
            <img
              src={preview}
              alt="Selected food preview"
              className="w-full h-72 sm:h-80 object-cover rounded-2xl ring-1 ring-neutral-200"
            />
            <button
              onClick={clear}
              aria-label="Remove image"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur shadow flex items-center justify-center text-neutral-600 hover:bg-white hover:text-red-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/90 backdrop-blur rounded-full px-3 py-1.5 text-xs font-medium text-neutral-700 shadow">
              <ImageIcon className="w-3.5 h-3.5" />
              {file?.name.slice(0, 28)}
            </div>
          </div>
          <button
            onClick={() => onAnalyze(file!)}
            disabled={loading}
            className="w-full max-w-md inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-600/25 hover:bg-green-700 hover:shadow-green-700/30 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-wait"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing your food...
              </>
            ) : (
              'Analyze My Food'
            )}
          </button>
        </div>
      )}

      {error && (
        <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-center">{error}</p>
      )}

      <p className="mt-5 text-xs text-center text-neutral-400">
        {mode === 'gemini'
          ? 'Powered by Google Gemini vision AI'
          : 'Demo mode: results come from built-in sample dishes, not live AI recognition.'}
      </p>
    </div>
  );
}
