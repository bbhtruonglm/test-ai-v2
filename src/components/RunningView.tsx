import { CircleDollarSign, Clock3, FileQuestion, History, Sparkles } from 'lucide-react';

interface RunningAgentPanel {
  cost: string;
  latency: string;
  questionProgressLabel: string;
  title: string;
  tokens: number;
}

interface RunningViewProps {
  agentAppUrl?: string;
  panels: RunningAgentPanel[];
  scenarioLabel: string;
}

export function RunningView({
  agentAppUrl,
  panels,
  scenarioLabel,
}: RunningViewProps) {
  return (
    <section className="flex flex-1 flex-col overflow-hidden bg-slate-50">
      <div className="flex-1 overflow-y-auto p-3">
        <div className="grid min-h-full grid-cols-1 gap-3 xl:grid-cols-4">
          {panels.map((panel, index) => (
            <div
              key={panel.title}
              className="flex min-h-[calc(100vh-150px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{panel.title}</div>
                    <div className="text-[11px] font-medium text-slate-400">
                      {scenarioLabel} • Agent {index + 1}
                    </div>
                  </div>
                </div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">Đang chạy</div>
              </div>

              <div className="flex-1 bg-slate-100">
                {agentAppUrl ? (
                  <iframe
                    title={panel.title}
                    src={`${agentAppUrl}${agentAppUrl.includes('?') ? '&' : '?'}panel=${encodeURIComponent(panel.title)}`}
                    className="h-full w-full border-0 bg-white"
                  />
                ) : (
                  <iframe
                    title={panel.title}
                    srcDoc={`<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        margin: 0;
        padding: 12px;
        font-family: Inter, sans-serif;
        background: #f8fafc;
        color: #334155;
      }
      .card {
        height: calc(100vh - 24px);
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px dashed #cbd5e1;
        border-radius: 12px;
        background: white;
        text-align: center;
        line-height: 1.6;
      }
      strong {
        display: block;
        margin-bottom: 8px;
        color: #0f172a;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <div>
        <strong>${panel.title}</strong>
        Thiết lập biến <code>VITE_AGENT_APP_URL</code> để nhúng ứng dụng agent của bạn vào đây.
      </div>
    </div>
  </body>
</html>`}
                    className="h-full w-full border-0 bg-white"
                    sandbox="allow-scripts"
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-slate-100 bg-white px-3 py-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    <History className="h-3.5 w-3.5" />
                    Số Tokens
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">
                    {panel.tokens.toLocaleString()}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    <CircleDollarSign className="h-3.5 w-3.5" />
                    Chi phí
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">${panel.cost}</div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    <Clock3 className="h-3.5 w-3.5" />
                    Độ trễ
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">{panel.latency}</div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    <FileQuestion className="h-3.5 w-3.5" />
                    Câu hỏi
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">
                    {panel.questionProgressLabel}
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
