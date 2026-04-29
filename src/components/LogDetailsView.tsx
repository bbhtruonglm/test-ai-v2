import {
  Activity,
  CircleDollarSign,
  Clock,
  Clock3,
  FileQuestion,
  History,
  Sparkles,
} from 'lucide-react';
import { EvalResult } from '../types';

interface LogDetailsViewProps {
  evalInput: string;
  evalResults: EvalResult[];
  isEvaluating: boolean;
}

export function LogDetailsView({
  evalInput,
  evalResults,
  isEvaluating,
}: LogDetailsViewProps) {
  return (
    <section className="flex-1 flex flex-col bg-white overflow-hidden">
      <div className="flex-1 overflow-y-auto p-3 bg-slate-50">
        <div className="grid min-h-full grid-cols-1 gap-3 xl:grid-cols-4">
          {isEvaluating
            ? [1, 2, 3, 4].map((index) => (
                <div
                  key={index}
                  className="flex min-h-[calc(100vh-150px)] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm gap-4"
                >
                  <Activity className="w-8 h-8 text-blue-500 animate-spin" />
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                    Evaluating Agent...
                  </p>
                </div>
              ))
            : evalResults.map((result, index) => (
                <div
                  key={result.agentType}
                  className="flex min-h-[calc(100vh-150px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        {result.icon || <Sparkles className="h-4 w-4" />}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">{result.title}</div>
                        <div className="text-[11px] font-medium text-slate-400">
                          Scenario • Agent {index + 1}
                        </div>
                      </div>
                    </div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-green-600">Completed</div>
                  </div>

                  <div className="flex-1 bg-slate-100">
                    <iframe
                      title={result.title}
                      srcDoc={result.iframeSrcDoc}
                      className="h-full w-full border-0 bg-white"
                      sandbox="allow-scripts"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 border-t border-slate-100 bg-white px-3 py-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                        <History className="h-3.5 w-3.5" />
                        Tokens
                      </div>
                      <div className="mt-1 text-sm font-semibold text-slate-900">
                        {result.tokens.toLocaleString()}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                        <CircleDollarSign className="h-3.5 w-3.5" />
                        Giá tiền
                      </div>
                      <div className="mt-1 text-sm font-semibold text-slate-900">${result.cost}</div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                        <Clock3 className="h-3.5 w-3.5" />
                        Latency
                      </div>
                      <div className="mt-1 text-sm font-semibold text-slate-900">{result.latency}</div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                        <FileQuestion className="h-3.5 w-3.5" />
                        Model
                      </div>
                      <div className="mt-1 text-sm font-semibold text-slate-900">
                        {result.model}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
