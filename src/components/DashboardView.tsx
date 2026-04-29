import { useState } from 'react';
import {
  Activity,
  ChevronRight,
  HelpCircle,
  MoreVertical,
  Plus,
} from 'lucide-react';
import { DEFAULT_SYSTEM_PROMPT, MODEL_OPTIONS } from '../data/mockData';
import { LogEntry, Scenario } from '../types';
import { StatusBadge } from './StatusBadge';

interface DashboardViewProps {
  campaignName: string;
  campaignDescription: string;
  hasPendingCampaignChanges: boolean;
  totalScenarioLibraryCount: number;
  scenarios: Scenario[];
  selectedModel: string;
  temperature: number;
  onCampaignDescriptionChange: (value: string) => void;
  onCampaignNameChange: (value: string) => void;
  onModelChange: (value: string) => void;
  onOpenScenarioEditor: () => void;
  onSaveCampaign: () => void;
  onTemperatureChange: (value: number) => void;
  onRunEvaluation: (scenarioId: string) => void;
  logs: LogEntry[];
}

export function DashboardView({
  campaignName,
  campaignDescription,
  hasPendingCampaignChanges,
  totalScenarioLibraryCount,
  scenarios,
  selectedModel,
  temperature,
  onCampaignDescriptionChange,
  onCampaignNameChange,
  onModelChange,
  onOpenScenarioEditor,
  onSaveCampaign,
  onTemperatureChange,
  onRunEvaluation,
  logs,
}: DashboardViewProps) {
  const [activeTab, setActiveTab] = useState<'config' | 'log'>('config');

  return (
    <>
      <section className="w-1/2 flex flex-col min-h-0 p-5 overflow-hidden">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-5">
            <div className="min-w-0">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Campaign</div>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{campaignName}</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                {scenarios.length} kịch bản đang áp dụng trong campaign này trên tổng {totalScenarioLibraryCount} kịch bản dùng chung.
              </p>
            </div>

            <div className="mt-4 grid max-w-2xl grid-cols-1 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400">
                  Tên campaign
                </label>
                <input
                  type="text"
                  value={campaignName}
                  onChange={(event) => onCampaignNameChange(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  placeholder="Nhập tên campaign"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400">
                  Mô tả campaign
                </label>
                <textarea
                  value={campaignDescription}
                  onChange={(event) => onCampaignDescriptionChange(event.target.value)}
                  rows={3}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm leading-5 text-slate-800 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-100 resize-none"
                  placeholder="Mô tả ngắn để người khác biết campaign này dùng làm gì"
                />
              </div>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {scenarios.length === 0 ? (
              <div className="px-6 py-10 text-center">
                <div className="text-sm font-semibold text-slate-700">Campaign này chưa có kịch bản nào được áp dụng</div>
                <p className="mt-2 text-sm text-slate-500">
                  Vào màn hình <span className="font-semibold text-slate-700">Chỉnh sửa kịch bản</span> để chọn các kịch bản dùng chung cho campaign này.
                </p>
              </div>
            ) : (
              <table className="w-full border-collapse">
                <thead className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur">
                  <tr className="border-b border-slate-200 text-left">
                    <th className="px-4 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Tên kịch bản (Scenario)
                    </th>
                    <th className="px-4 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Lần chạy cuối</th>
                    <th className="px-4 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Trạng thái</th>
                    <th className="px-4 py-3.5 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {scenarios.map((scenario) => (
                    <tr key={scenario.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-4 py-3.5">
                        <div className="flex flex-col">
                          <span
                            onClick={scenario.status !== 'IDLE' ? () => onRunEvaluation(scenario.id) : undefined}
                            className={`text-sm font-bold text-slate-800 transition-colors ${
                              scenario.status !== 'IDLE' ? 'cursor-pointer group-hover:text-blue-600 hover:underline' : ''
                            }`}
                          >
                            {scenario.name}
                          </span>
                          <span className="mt-0.5 text-xs text-slate-500">{scenario.details}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-sm font-medium text-slate-500">{scenario.lastRun}</td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={scenario.status} />
                      </td>
                      <td className="px-4 py-3.5">
                        <button className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="shrink-0 border-t border-slate-200 bg-slate-50/80 px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-medium text-slate-500">
                {hasPendingCampaignChanges ? 'Bạn có thay đổi campaign chưa lưu.' : 'Campaign đã được lưu.'}
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  onClick={onSaveCampaign}
                  disabled={!hasPendingCampaignChanges}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Lưu campaign
                </button>

                <button
                  onClick={onOpenScenarioEditor}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                >
                  <Plus className="h-3.5 w-3.5 shrink-0" />
                  <span className="whitespace-nowrap">Chỉnh sửa kịch bản</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <aside className="w-1/2 border-l border-slate-200 bg-white flex flex-col shrink-0">
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab('config')}
            className={`flex-1 py-3.5 text-sm font-bold border-b-2 transition-colors ${
              activeTab === 'config' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            Cấu hình Agent
          </button>
          <button
            onClick={() => setActiveTab('log')}
            className={`flex-1 py-3.5 text-sm font-bold border-b-2 transition-colors ${
              activeTab === 'log' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            Lịch sử hoạt động
          </button>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'config' ? (
            <>
              <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Cấu hình Agent</h2>
              <p className="text-xs font-medium text-slate-500 mt-1">{campaignName}</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 text-right">
              <span>Áp dụng cho campaign này</span>
              <HelpCircle className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-6 text-slate-800">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mô hình (Model)</label>
              <div className="relative">
                <select
                  value={selectedModel}
                  onChange={(event) => onModelChange(event.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 font-semibold"
                >
                  {MODEL_OPTIONS.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 rotate-90 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Temperature</label>
                <span className="text-xs font-bold text-blue-600">{temperature.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={temperature}
                onChange={(event) => onTemperatureChange(parseFloat(event.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                <span>Chính xác</span>
                <span>Sáng tạo</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Ghi đè System Prompt
                </label>
                <button className="text-xs font-bold text-blue-600 hover:underline px-2 py-1 bg-blue-50 rounded">
                  LƯU BẢN SỬA
                </button>
              </div>
              <div className="relative">
                <textarea
                  className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all resize-none leading-relaxed"
                  defaultValue={DEFAULT_SYSTEM_PROMPT}
                ></textarea>
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-blue-600 shadow-sm">
                  <Activity className="w-5 h-5 pointer-events-none" />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-900">Bật tính năng mở rộng tự động</p>
                  <p className="text-[11px] text-blue-700/70 font-medium">Tự động điều chỉnh số luồng hoạt động</p>
                </div>
              </div>
              <div className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </div>
            </div>
          </div>
            </>
          ) : (
            <div className="space-y-4">
              {logs.length === 0 ? (
                <div className="text-sm text-slate-500 text-center py-10">Chưa có lịch sử hoạt động</div>
              ) : (
                [...logs].reverse().map((log) => (
                  <div key={log.id} className="flex gap-4 text-sm items-start border-b border-slate-100 pb-3 last:border-0">
                    <span className="text-xs font-bold text-slate-400 mt-0.5 min-w-[60px]">{log.timestamp}</span>
                    <div className="flex-1">
                      <p className={`font-medium leading-relaxed ${
                        log.type === 'success' ? 'text-green-600' : 
                        log.type === 'error' ? 'text-red-600' : 
                        log.type === 'warning' ? 'text-amber-600' : 'text-slate-700'
                      }`}>
                        {log.content}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
