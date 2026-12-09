import { useState } from 'react';
import type { AnalysisResult, Page } from './types';
import { analyzeFood } from './services/analyzeFood';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import FoodUpload from './components/FoodUpload';
import AnalysisResults from './components/AnalysisResults';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mode: 'demo' | 'gemini' = SUPABASE_URL ? 'gemini' : 'demo';

  const handleAnalyze = async (file: File) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await analyzeFood(file);
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? `Something went wrong while analyzing: ${err.message}`
          : 'Something went wrong while analyzing your photo. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#fafaf7] text-neutral-900">
      <Navbar page={page} onNavigate={(p) => {
        setPage(p);
        if (p !== 'analyze') reset();
        window.scrollTo({ top: 0 });
      }} />

      <main className="pb-20">
        {page === 'home' && <HomePage onAnalyze={() => setPage('analyze')} />}

        {page === 'analyze' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
            <div className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Analyze Food</h1>
              <p className="mt-2 text-neutral-500">
                Upload a photo of your dish and let Dish Decoder do the rest.
              </p>
            </div>
            {error && (
              <div className="mb-6 rounded-2xl bg-red-50 ring-1 ring-red-200 px-5 py-4 text-sm text-red-800 text-center">
                {error}
              </div>
            )}
            {result ? (
              <AnalysisResults result={result} onReset={reset} />
            ) : (
              <FoodUpload onAnalyze={handleAnalyze} loading={loading} mode={mode} />
            )}
          </div>
        )}

        {page === 'about' && <AboutPage mode={mode} />}
      </main>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400">
          <p>Dish Decoder — college prototype project</p>
          <p>Nutrition values are estimates, not laboratory measurements.</p>
        </div>
      </footer>
    </div>
  );
}
