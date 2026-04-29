/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Check, Database, User, X, Zap } from 'lucide-react';
import { AppHeader } from './components/AppHeader';
import { AppSidebar } from './components/AppSidebar';
import { DashboardView } from './components/DashboardView';
import { LogDetailsView } from './components/LogDetailsView';
import { RunningView } from './components/RunningView';
import { ScenarioEditorView } from './components/ScenarioEditorView';
import { INITIAL_CAMPAIGNS, INITIAL_SCENARIOS, MOCK_LOGS, SCENARIO_QUESTIONS } from './data/mockData';
import { AgentType, EvalResult, LogEntry, Scenario, View } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('DASHBOARD');
  const [campaigns, setCampaigns] = useState(INITIAL_CAMPAIGNS);
  const [activeCampaign, setActiveCampaign] = useState<string>('1');
  const [scenarios, setScenarios] = useState<Scenario[]>(INITIAL_SCENARIOS);
  const [logs, setLogs] = useState<LogEntry[]>(MOCK_LOGS);
  const [isRunning, setIsRunning] = useState(false);
  const [temperature, setTemperature] = useState(0.5);
  const [selectedModel, setSelectedModel] = useState('GPT-4o (Standard)');
  const [evalResults, setEvalResults] = useState<EvalResult[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [selectedScenarioId, setSelectedScenarioId] = useState(INITIAL_SCENARIOS[0]?.id ?? '');
  const activeCampaignData =
    campaigns.find((campaign) => campaign.id === activeCampaign) ?? campaigns[0] ?? INITIAL_CAMPAIGNS[0];
  const [campaignDraftName, setCampaignDraftName] = useState(activeCampaignData.name);
  const [campaignDraftDescription, setCampaignDraftDescription] = useState(activeCampaignData.description);
  const campaignScenarios = activeCampaignData.scenarioIds
    .map((scenarioId) => scenarios.find((scenario) => scenario.id === scenarioId))
    .filter((scenario): scenario is Scenario => Boolean(scenario));
  const runningScenario = campaignScenarios[0] ?? null;
  const runningScenarioIndex = runningScenario
    ? Math.max(
        1,
        campaignScenarios.findIndex((scenario) => scenario.id === runningScenario.id) + 1,
      )
    : 0;
  const runningScenarioQuestionCount = runningScenario
    ? SCENARIO_QUESTIONS[runningScenario.id]?.length ?? 0
    : 0;
  const questionProgressLabel = runningScenarioQuestionCount > 0 ? `1/${runningScenarioQuestionCount}` : '0/0';
  const runningPanels = [
    { title: 'Tốc độ', tokens: 1248, cost: '0.0138', latency: '1.1s', questionProgressLabel },
    { title: 'Suy luận', tokens: 1632, cost: '0.0176', latency: '1.8s', questionProgressLabel },
    { title: 'Sáng tạo', tokens: 1396, cost: '0.0152', latency: '1.4s', questionProgressLabel },
    { title: 'Chính xác', tokens: 1715, cost: '0.0189', latency: '2.0s', questionProgressLabel },
  ];
  const runningHeaderContent = (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2">
      <div className="min-w-0">
        <div className="truncate text-sm font-bold text-slate-800">
          {runningScenario ? runningScenario.name : 'Chưa có kịch bản đang chạy'}
        </div>
        <div className="text-[11px] font-medium text-slate-500">
          {runningScenarioIndex}/{campaignScenarios.length || 0} kịch bản
        </div>
      </div>
    </div>
  );
  
  const selectedScenario = scenarios.find((s) => s.id === selectedScenarioId);
  const canApproveOrReject = selectedScenario?.status === 'PENDING';
  
  const getStatusText = (status?: string) => {
    const map: Record<string, string> = {
      PASSED: 'THÀNH CÔNG',
      APPROVED: 'ĐÃ PHÊ DUYỆT',
      FAILED: 'THẤT BẠI',
      REJECTED: 'ĐÃ TỪ CHỐI',
      TESTING: 'ĐANG CHẠY',
      PENDING: 'CHỜ XỬ LÝ',
      IDLE: 'CHƯA CHẠY'
    };
    return map[status || ''] || status;
  };

  const logDetailsHeaderContent = (
    <div className="flex gap-2 items-center">
      {canApproveOrReject ? (
        <>
          <button onClick={() => handleRejectScenario()} className="flex items-center gap-1.5 px-3 py-1 border border-slate-200 rounded text-xs font-bold text-slate-600 hover:bg-slate-50 shadow-sm transition-colors">
            <X className="w-3.5 h-3.5" /> Từ chối
          </button>
          <button onClick={() => handleApproveScenario()} className="flex items-center gap-1.5 px-3 py-1 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 shadow-sm transition-colors">
            <Check className="w-3.5 h-3.5" /> Phê duyệt
          </button>
        </>
      ) : (
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest px-3 py-1 bg-slate-100 rounded border border-slate-200">
          TRẠNG THÁI: {getStatusText(selectedScenario?.status)}
        </span>
      )}
    </div>
  );
  const showCampaignSidebar =
    currentView !== 'SCENARIO_EDITOR' && currentView !== 'LOG_DETAILS' && currentView !== 'RUNNING';
  const hasPendingCampaignChanges =
    campaignDraftName !== activeCampaignData.name || campaignDraftDescription !== activeCampaignData.description;

  const runEvaluation = async (scenarioId: string) => {
    setSelectedScenarioId(scenarioId);
    setIsEvaluating(true);
    setCurrentView('LOG_DETAILS');

    const agents: AgentType[] = ['FLASH', 'REASONING', 'CREATIVE', 'PRECISE'];
    const titles = ['Tốc độ', 'Suy luận', 'Sáng tạo', 'Chính xác'];
    const mockResponses = [
      'The processing time for your refund usually takes 5-7 business days. We appreciate your patience as the funds are transferred back to your account.',
      'I understand your frustration regarding the delayed refund. I apologize for the inconvenience this has caused you. Let me investigate the status of your refund immediately. Could you please provide your order number so I can locate your account details and expedite this process?',
      "Whoa, that sounds super frustrating! 🚩 Three weeks is definitely a long time to wait for your money back. We totally dropped the ball here. I'm so sorry you're dealing with this. Let me grab my manager for you right now so we can get this sorted out ASAP. Hang tight! 🚀",
      'I apologize for the 3-week delay in processing your refund. Standard processing time is typically 5-7 business days, so this exceeds our expected timeframe. I am transferring you to a supervisor as requested. Please provide your email while I connect you and pass along the details of this delay.',
    ];

    setEvalResults(
      agents.map((agent, index) => ({
        agentType: agent,
        icon:
          index === 0 ? (
            <Zap className="w-4 h-4 text-amber-500" />
          ) : index === 1 ? (
            <Zap className="w-4 h-4 text-blue-500" />
          ) : index === 2 ? (
            <User className="w-4 h-4 text-purple-500" />
          ) : (
            <Database className="w-4 h-4 text-slate-500" />
          ),
        title: titles[index] || 'Agent',
        model: index === 2 ? 'MODEL-B' : index === 0 ? 'MODEL-FLASH' : 'MODEL-A',
        text: mockResponses[index],
        tokens: Math.floor(Math.random() * 100) + 50,
        latency: `${(Math.random() * 0.5 + 0.8).toFixed(1)}s`,
        cost: (Math.random() * 0.001 + 0.001).toFixed(4),
        iframeSrcDoc: `
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body {
                  font-family: 'Inter', sans-serif;
                  margin: 0;
                  padding: 16px;
                  font-size: 14px;
                  line-height: 1.6;
                  color: #334155;
                  background: white;
                }
              </style>
            </head>
            <body>
              ${mockResponses[index].replace(/\n/g, '<br/>')}
            </body>
          </html>
        `,
      })),
    );

    setIsEvaluating(false);
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (isRunning) {
      interval = setInterval(() => {
        const timestamp = new Date().toLocaleTimeString([], { hour12: false });
        const newLog: LogEntry = {
          id: Date.now().toString(),
          timestamp,
          content:
            Math.random() > 0.3
              ? JSON.stringify({
                  status: 200,
                  latency: `${Math.floor(Math.random() * 500)}ms`,
                  score: (Math.random() * 0.2 + 0.8).toFixed(2),
                })
              : `Đang xử lý lô dữ liệu ${Math.floor(Math.random() * 100)}...`,
          type: Math.random() > 0.5 ? 'json' : 'info',
          campaignId: activeCampaign,
        };

        setLogs((previousLogs) => [...previousLogs.slice(-20), newLog]);
      }, 1500);

      // Timeout for 10 seconds to simulate completion
      timeout = setTimeout(() => {
        setIsRunning(false);
        setCurrentView('DASHBOARD');
        
        // Update status to PENDING for the active scenarios
        setScenarios((previousScenarios) => 
          previousScenarios.map((sc) => 
            activeCampaignData.scenarioIds.includes(sc.id) 
              ? { ...sc, status: 'PENDING', lastRun: new Date().toLocaleDateString('vi-VN') } 
              : sc
          )
        );

        setLogs((previousLogs) => [
          ...previousLogs,
          {
            id: 'end',
            timestamp: new Date().toLocaleTimeString([], { hour12: false }),
            content: 'HOÀN THÀNH CHẠY KIỂM THỬ',
            type: 'success',
            campaignId: activeCampaign,
          },
        ]);
      }, 10000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [isRunning, activeCampaignData.scenarioIds]);

  useEffect(() => {
    setCampaignDraftName(activeCampaignData.name);
    setCampaignDraftDescription(activeCampaignData.description);
  }, [activeCampaignData.description, activeCampaignData.id, activeCampaignData.name]);

  const handleRunTest = () => {
    setIsRunning(true);
    setCurrentView('RUNNING');
    setLogs((previousLogs) => [
      ...previousLogs,
      {
        id: 'start',
        timestamp: new Date().toLocaleTimeString([], { hour12: false }),
        content: 'BẮT ĐẦU CHẠY KIỂM THỬ...',
        type: 'warning',
        campaignId: activeCampaign,
      },
    ]);
  };

  const handleUpdateCampaign = (campaignId: string, updates: Partial<(typeof campaigns)[number]>) => {
    setCampaigns((previousCampaigns) =>
      previousCampaigns.map((campaign) =>
        campaign.id === campaignId ? { ...campaign, ...updates } : campaign,
      ),
    );
  };

  const handleSaveCampaignScenarioIds = (scenarioIds: string[]) => {
    handleUpdateCampaign(activeCampaignData.id, { scenarioIds });
    
    // Nếu user chỉnh sửa cho thêm kịch bản thì báo IDLE
    setScenarios((previousScenarios) =>
      previousScenarios.map((sc) =>
        scenarioIds.includes(sc.id) ? { ...sc, status: 'IDLE' } : sc
      )
    );
  };

  const handleSaveCampaignDraft = () => {
    handleUpdateCampaign(activeCampaignData.id, {
      name: campaignDraftName,
      description: campaignDraftDescription,
    });
  };

  const handleCreateCampaign = () => {
    const nextIndex = campaigns.length + 1;
    const newCampaign = {
      id: `campaign-${Date.now()}`,
      name: `Campaign mới ${nextIndex}`,
      description: 'Chưa có mô tả',
      status: 'DRAFT' as const,
      progress: 0,
      scenarioIds: [],
    };

    setCampaigns((previousCampaigns) => [...previousCampaigns, newCampaign]);
    setActiveCampaign(newCampaign.id);
    setCurrentView('DASHBOARD');
  };

  const handleCreateScenario = () => {
    const nextIndex = scenarios.length + 1;
    const newScenario: Scenario = {
      id: `sc-${Date.now()}`,
      name: `Kịch bản mới ${nextIndex}`,
      details: 'Chưa có mô tả',
      lastRun: 'Chưa chạy',
      status: 'IDLE',
    };

    setScenarios((previousScenarios) => [...previousScenarios, newScenario]);

    return newScenario.id;
  };

  const handleApproveScenario = () => {
    setScenarios((previousScenarios) =>
      previousScenarios.map((sc) =>
        sc.id === selectedScenarioId ? { ...sc, status: 'APPROVED' } : sc
      )
    );
    setLogs((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString([], { hour12: false }),
        content: `Kịch bản "${selectedScenario?.name}" đã được Phê duyệt (Approve)`,
        type: 'success',
        campaignId: activeCampaign,
      },
    ]);
    setCurrentView('DASHBOARD');
  };

  const handleRejectScenario = () => {
    setScenarios((previousScenarios) =>
      previousScenarios.map((sc) =>
        sc.id === selectedScenarioId ? { ...sc, status: 'REJECTED' } : sc
      )
    );
    setLogs((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString([], { hour12: false }),
        content: `Kịch bản "${selectedScenario?.name}" đã bị Từ chối (Reject)`,
        type: 'error',
        campaignId: activeCampaign,
      },
    ]);
    setCurrentView('DASHBOARD');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'RUNNING':
        return (
          <RunningView
            agentAppUrl={import.meta.env.VITE_AGENT_APP_URL}
            panels={runningPanels}
            scenarioLabel={runningScenario?.name ?? 'Chưa có kịch bản đang chạy'}
          />
        );
      case 'LOG_DETAILS':
        return (
          <LogDetailsView
            evalResults={evalResults}
            isEvaluating={isEvaluating}
            campaignId={activeCampaign}
            logs={logs}
          />
        );
      case 'SCENARIO_EDITOR':
        return (
          <ScenarioEditorView
            activeCampaignScenarioIds={activeCampaignData.scenarioIds}
            scenarios={scenarios}
            selectedScenarioId={selectedScenarioId}
            onBack={() => setCurrentView('DASHBOARD')}
            onCreateScenario={handleCreateScenario}
            onSaveCampaignScenarioIds={handleSaveCampaignScenarioIds}
            onSelectScenario={setSelectedScenarioId}
          />
        );
      case 'DASHBOARD':
      default:
        return (
          <DashboardView
            campaignName={campaignDraftName}
            campaignDescription={campaignDraftDescription}
            hasPendingCampaignChanges={hasPendingCampaignChanges}
            totalScenarioLibraryCount={scenarios.length}
            scenarios={campaignScenarios}
            selectedModel={selectedModel}
            temperature={temperature}
            onCampaignDescriptionChange={setCampaignDraftDescription}
            onCampaignNameChange={setCampaignDraftName}
            onModelChange={setSelectedModel}
            onOpenScenarioEditor={() => setCurrentView('SCENARIO_EDITOR')}
            onSaveCampaign={handleSaveCampaignDraft}
            onTemperatureChange={setTemperature}
            onRunEvaluation={runEvaluation}
            logs={logs.filter(log => !log.campaignId || log.campaignId === activeCampaign)}
          />
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#F3F4F6] text-slate-900 font-sans overflow-hidden">
      {showCampaignSidebar && (
        <AppSidebar
          activeCampaign={activeCampaign}
          campaigns={campaigns}
          onCreateCampaign={handleCreateCampaign}
          onSelectCampaign={setActiveCampaign}
        />
      )}

      <main className="flex-1 flex flex-col overflow-hidden">
        {currentView !== 'SCENARIO_EDITOR' && (
          <AppHeader
            isRunning={isRunning}
            onBack={
              currentView === 'RUNNING'
                ? () => {
                    setIsRunning(false);
                    setCurrentView('DASHBOARD');
                  }
                : currentView === 'LOG_DETAILS'
                ? () => setCurrentView('DASHBOARD')
                : undefined
            }
            onRunTest={handleRunTest}
            rightContent={
              currentView === 'RUNNING' 
                ? runningHeaderContent 
                : currentView === 'LOG_DETAILS' 
                  ? logDetailsHeaderContent 
                  : undefined
            }
            showRunActions={currentView !== 'RUNNING'}
          />
        )}

        <div className="flex-1 flex overflow-hidden">{renderCurrentView()}</div>
      </main>
    </div>
  );
}
