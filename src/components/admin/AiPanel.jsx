import React, { useState } from 'react';
import { Sparkles, Loader2, Wand2, Languages, Search, FileText, RefreshCw, HelpCircle, Tags, Image as ImageIcon, Copy, Check, ChevronDown, ChevronRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const ACTIONS = [
  { key: 'generate', label: 'Generate Content', icon: Wand2 },
  { key: 'arabic', label: 'Arabic Translation', icon: Languages },
  { key: 'seo', label: 'Improve SEO', icon: Search },
  { key: 'summarize', label: 'Summarize', icon: FileText },
  { key: 'rewrite', label: 'Rewrite', icon: RefreshCw },
  { key: 'faq', label: 'Generate FAQ', icon: HelpCircle },
  { key: 'metadata', label: 'Generate Metadata', icon: Tags },
  { key: 'alt', label: 'Generate ALT Text', icon: ImageIcon },
];

const buildPrompt = (action, ctx) => {
  const title = ctx.title || 'the topic';
  const content = ctx.content || '';
  switch (action) {
    case 'generate': return `Write a professional, SEO-optimized article about "${title}" for a data recovery company. ${content ? `Use these notes: ${content}` : ''} Return markdown.`;
    case 'arabic': return `Translate the following to Arabic, preserving markdown and a professional tone: ${content || title}`;
    case 'seo': return `Improve the SEO of this content (keywords, structure, clarity). Return the improved text only: ${content || title}`;
    case 'summarize': return `Summarize in 3 concise bullet points: ${content || title}`;
    case 'rewrite': return `Rewrite the following for clarity and professionalism: ${content || title}`;
    case 'faq': return `Generate 5 FAQ items (question + answer) about "${title}". Return as markdown.`;
    case 'alt': return `Generate a descriptive alt text (one short sentence) for an image related to "${title}". Return only the sentence.`;
    default: return '';
  }
};

export default function AiPanel({ context = {}, onApply }) {
  const [open, setOpen] = useState(true);
  const [busy, setBusy] = useState(null);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);

  const run = async (action) => {
    setBusy(action);
    setResult('');
    try {
      if (action === 'metadata') {
        const res = await base44.integrations.Core.InvokeLLM({
          prompt: `Generate SEO metadata for an article titled "${context.title || 'the topic'}". ${context.content ? `Content: ${context.content.slice(0, 500)}` : ''} Return JSON with: seo_title, meta_description, focus_keyword, keywords (array of strings).`,
          response_json_schema: {
            type: 'object',
            properties: {
              seo_title: { type: 'string' },
              meta_description: { type: 'string' },
              focus_keyword: { type: 'string' },
              keywords: { type: 'array', items: { type: 'string' } },
            },
          },
        });
        setResult(JSON.stringify(res, null, 2));
      } else {
        const res = await base44.integrations.Core.InvokeLLM({ prompt: buildPrompt(action, context) });
        setResult(typeof res === 'string' ? res : JSON.stringify(res, null, 2));
      }
    } catch (e) {
      setResult(`Error: ${e.message || 'Failed to generate'}`);
    }
    setBusy(null);
  };

  const copy = () => { navigator.clipboard?.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center gap-2 px-4 py-3 border-b border-slate-100 dark:border-slate-800">
        {open ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
        <Sparkles className="w-4 h-4 text-violet-500" />
        <span className="text-sm font-semibold text-slate-800 dark:text-white flex-1 text-left">AI Assistant</span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 font-medium">Beta</span>
      </button>
      {open && (
        <div className="p-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {ACTIONS.map((a) => (
              <button
                key={a.key}
                onClick={() => run(a.key)}
                disabled={!!busy}
                className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 transition-colors"
              >
                {busy === a.key ? <Loader2 className="w-3.5 h-3.5 animate-spin text-violet-500" /> : <a.icon className="w-3.5 h-3.5 text-violet-500" />}
                <span className="truncate">{a.label}</span>
              </button>
            ))}
          </div>
          {result && (
            <div className="mt-2">
              <div className="flex items-center justify-between mb-1">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Result</p>
                <div className="flex gap-1">
                  <button onClick={copy} className="text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-1">
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}{copied ? 'Copied' : 'Copy'}
                  </button>
                  {onApply && (
                    <button onClick={() => onApply(result)} className="text-[11px] px-2 py-0.5 rounded bg-blue-600 text-white hover:bg-blue-700">Apply</button>
                  )}
                </div>
              </div>
              <textarea value={result} onChange={(e) => setResult(e.target.value)} rows={6} className="w-full px-3 py-2 text-xs rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500/30 font-mono" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}