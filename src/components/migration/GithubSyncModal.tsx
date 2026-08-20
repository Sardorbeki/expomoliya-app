import React, { useState } from 'react';
import { Github, Rocket, CheckCircle2, AlertCircle, Loader2, KeyRound, ExternalLink, ShieldCheck, Copy, Check } from 'lucide-react';

interface GithubSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GithubSyncModal: React.FC<GithubSyncModalProps> = ({ isOpen, onClose }) => {
  const [githubToken, setGithubToken] = useState(() => {
    return localStorage.getItem('moliya_github_token') || '';
  });
  const [commitMessage, setCommitMessage] = useState('feat: update zero balance, AI 3.7 model and latest moliya improvements');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'pushing' | 'deploying' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resultData, setResultData] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePushAndDeploy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubToken.trim()) {
      setErrorMessage("Iltimos, GitHub Personal Access Token (PAT) kiriting.");
      return;
    }

    setIsLoading(true);
    setStatus('pushing');
    setErrorMessage(null);
    setResultData(null);

    // Save token locally for convenience
    localStorage.setItem('moliya_github_token', githubToken.trim());

    try {
      const res = await fetch('/api/deploy/github-and-render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          githubToken: githubToken.trim(),
          commitMessage: commitMessage.trim()
        })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'GitHub yoki Render deployda xatolik yuz berdi.');
      }

      setStatus('success');
      setResultData(data);
    } catch (err: any) {
      console.error('Deploy error:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Server bilan bog\'lanishda xatolik');
    } finally {
      setIsLoading(false);
    }
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
              <Github className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                GitHub Push & Render Deploy
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Avtomatlashtirilgan
                </span>
              </h2>
              <p className="text-xs text-slate-300">
                Yangilangan kodlarni GitHub-ga yuborish va Render-da jonli yangilash
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Target Repos Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-1">
                <Github className="w-4 h-4 text-slate-900" />
                <span>GitHub Repozitoriy</span>
              </div>
              <p className="text-xs text-slate-600 font-mono truncate">
                beki937Serdar/expomoliya-app
              </p>
            </div>

            <div className="p-3.5 bg-emerald-50/60 border border-emerald-200 rounded-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900 mb-1">
                <Rocket className="w-4 h-4 text-emerald-600" />
                <span>Render Web Service</span>
              </div>
              <p className="text-xs text-emerald-700 font-mono truncate">
                expomoliya-app.onrender.com
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handlePushAndDeploy} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-emerald-600" />
                  GitHub Personal Access Token (PAT)
                </span>
                <a
                  href="https://github.com/settings/tokens"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1 hover:underline"
                >
                  Token yaratish <ExternalLink className="w-3 h-3" />
                </a>
              </label>
              <input
                type="password"
                value={githubToken}
                onChange={(e) => setGithubToken(e.target.value)}
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-mono"
                required
              />
              <p className="text-[11px] text-slate-500 mt-1">
                GitHub akkauntingizdagi <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-700 font-mono text-[10px]">repo</code> huquqi berilgan tokeningizni kiriting.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Commit xabari (izohi)
              </label>
              <input
                type="text"
                value={commitMessage}
                onChange={(e) => setCommitMessage(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              />
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div className="flex-1 font-medium">{errorMessage}</div>
              </div>
            )}

            {/* Success Message */}
            {status === 'success' && resultData && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 font-bold text-xs text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Muvaffaqiyatli! GitHub-ga push qilindi va Render deploy boshlandi.</span>
                </div>
                <p className="text-xs text-emerald-700">
                  Render 1-2 daqiqa ichida yangi versiyani to'liq ishga tushiradi.
                </p>
                <div className="pt-2 flex items-center gap-2">
                  <a
                    href="https://expomoliya-app.onrender.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Rocket className="w-3.5 h-3.5" />
                    Jonli Saytni Ochish
                  </a>
                  <button
                    type="button"
                    onClick={() => copyUrl('https://expomoliya-app.onrender.com')}
                    className="px-3 py-1.5 bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>Havolani nusxalash</span>
                  </button>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Yopish
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{status === 'pushing' ? "GitHub-ga yuborilmoqda..." : "Render-ga deploy qilinmoqda..."}</span>
                  </>
                ) : (
                  <>
                    <Rocket className="w-4 h-4" />
                    <span>GitHub-ga Push & Render Deploy</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
