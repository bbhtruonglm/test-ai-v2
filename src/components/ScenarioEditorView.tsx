import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  Circle,
  CircleCheck,
  Code,
  History,
  MessageSquarePlus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { SAMPLE_CONVERSATION_MESSAGES, SCENARIO_QUESTIONS } from '../data/mockData';
import { ConversationMessage, Scenario, ScenarioQuestion } from '../types';

interface ScenarioEditorViewProps {
  activeCampaignScenarioIds: string[];
  scenarios: Scenario[];
  selectedScenarioId: string;
  onBack: () => void;
  onCreateScenario: () => string;
  onSaveCampaignScenarioIds: (scenarioIds: string[]) => void;
  onSelectScenario: (scenarioId: string) => void;
}

export function ScenarioEditorView({
  activeCampaignScenarioIds,
  scenarios,
  selectedScenarioId,
  onBack,
  onCreateScenario,
  onSaveCampaignScenarioIds,
  onSelectScenario,
}: ScenarioEditorViewProps) {
  const [scenarioQuestionsById, setScenarioQuestionsById] =
    useState<Record<string, ScenarioQuestion[]>>(SCENARIO_QUESTIONS);
  const [draftCampaignScenarioIds, setDraftCampaignScenarioIds] = useState(activeCampaignScenarioIds);
  const [questionMode, setQuestionMode] = useState<'ADD' | 'EDIT'>('ADD');
  const [addQuestionTab, setAddQuestionTab] = useState<'MANUAL' | 'CONVERSATION'>('MANUAL');
  const [selectedQuestionId, setSelectedQuestionId] = useState('');
  const [editedQuestionText, setEditedQuestionText] = useState('');
  const [manualQuestion, setManualQuestion] = useState('');
  const [conversationId, setConversationId] = useState('conv_8f92a1b3');
  const [fetchedMessages, setFetchedMessages] = useState<ConversationMessage[]>([]);
  const [selectedCustomerMessageIds, setSelectedCustomerMessageIds] = useState<string[]>([]);

  const selectedScenario =
    scenarios.find((scenario) => scenario.id === selectedScenarioId) ?? scenarios[0] ?? null;
  const orderedScenarios = useMemo(
    () =>
      [...scenarios].sort((left, right) => {
        const leftSelected = draftCampaignScenarioIds.includes(left.id) ? 1 : 0;
        const rightSelected = draftCampaignScenarioIds.includes(right.id) ? 1 : 0;

        if (leftSelected !== rightSelected) {
          return rightSelected - leftSelected;
        }

        return left.name.localeCompare(right.name);
      }),
    [draftCampaignScenarioIds, scenarios],
  );
  const scenarioQuestions = selectedScenario ? scenarioQuestionsById[selectedScenario.id] ?? [] : [];
  const selectedQuestion =
    scenarioQuestions.find((question) => question.id === selectedQuestionId) ?? null;
  const customerMessages = useMemo(
    () => fetchedMessages.filter((message) => message.speaker === 'customer'),
    [fetchedMessages],
  );
  const selectedCustomerMessages = customerMessages.filter((message) =>
    selectedCustomerMessageIds.includes(message.id),
  );
  const hasPendingScenarioSelectionChanges =
    [...draftCampaignScenarioIds].sort().join('|') !== [...activeCampaignScenarioIds].sort().join('|');

  useEffect(() => {
    if (!selectedScenarioId && scenarios[0]) {
      onSelectScenario(scenarios[0].id);
      return;
    }

    if (selectedScenarioId && !selectedScenario && scenarios[0]) {
      onSelectScenario(scenarios[0].id);
    }
  }, [onSelectScenario, scenarios, selectedScenario, selectedScenarioId]);

  useEffect(() => {
    if (!scenarioQuestions.length) {
      setSelectedQuestionId('');
      return;
    }

    if (selectedQuestionId && !scenarioQuestions.some((question) => question.id === selectedQuestionId)) {
      setSelectedQuestionId('');
    }
  }, [scenarioQuestions, selectedQuestionId]);

  useEffect(() => {
    setEditedQuestionText(selectedQuestion?.text ?? '');
  }, [selectedQuestion]);

  useEffect(() => {
    setDraftCampaignScenarioIds(activeCampaignScenarioIds);
  }, [activeCampaignScenarioIds]);

  const handleAddManualQuestion = () => {
    const nextQuestion = manualQuestion.trim();

    if (!selectedScenario || !nextQuestion) {
      return;
    }

    const newQuestion: ScenarioQuestion = {
      id: `manual-${Date.now()}`,
      text: nextQuestion,
      source: 'MANUAL',
    };

    setScenarioQuestionsById((previous) => ({
      ...previous,
      [selectedScenario.id]: [...(previous[selectedScenario.id] ?? []), newQuestion],
    }));
    setManualQuestion('');
  };

  const handleFetchConversation = () => {
    setFetchedMessages(SAMPLE_CONVERSATION_MESSAGES);
    setSelectedCustomerMessageIds([]);
  };

  const handleToggleCustomerMessage = (messageId: string) => {
    setSelectedCustomerMessageIds((previous) =>
      previous.includes(messageId)
        ? previous.filter((id) => id !== messageId)
        : [...previous, messageId],
    );
  };

  const handleSelectAllCustomerMessages = () => {
    if (selectedCustomerMessageIds.length === customerMessages.length) {
      setSelectedCustomerMessageIds([]);
      return;
    }

    setSelectedCustomerMessageIds(customerMessages.map((message) => message.id));
  };

  const handleImportSelectedMessages = () => {
    if (!selectedScenario || !selectedCustomerMessages.length) {
      return;
    }

    const importedQuestions = selectedCustomerMessages.map((message) => ({
      id: `msg-${message.id}`,
      text: message.text,
      source: 'CUSTOMER_MESSAGE' as const,
    }));

    setScenarioQuestionsById((previous) => ({
      ...previous,
      [selectedScenario.id]: [...(previous[selectedScenario.id] ?? []), ...importedQuestions],
    }));
    setSelectedCustomerMessageIds([]);
  };

  const handleSaveEditedQuestion = () => {
    const nextQuestion = editedQuestionText.trim();

    if (!selectedScenario || !selectedQuestion || !nextQuestion) {
      return;
    }

    setScenarioQuestionsById((previous) => ({
      ...previous,
      [selectedScenario.id]: (previous[selectedScenario.id] ?? []).map((question) =>
        question.id === selectedQuestion.id ? { ...question, text: nextQuestion } : question,
      ),
    }));
  };

  const handleDeleteSelectedQuestion = () => {
    if (!selectedScenario || !selectedQuestion) {
      return;
    }

    setScenarioQuestionsById((previous) => ({
      ...previous,
      [selectedScenario.id]: (previous[selectedScenario.id] ?? []).filter(
        (question) => question.id !== selectedQuestion.id,
      ),
    }));
    setSelectedQuestionId('');
    setEditedQuestionText('');
  };

  const handleToggleScenarioForCampaign = (scenarioId: string) => {
    setDraftCampaignScenarioIds((previous) =>
      previous.includes(scenarioId)
        ? previous.filter((id) => id !== scenarioId)
        : [...previous, scenarioId],
    );
  };

  const handleSaveCampaignSelection = () => {
    onSaveCampaignScenarioIds(draftCampaignScenarioIds);
  };

  const handleStartAddQuestion = () => {
    setQuestionMode('ADD');
    setSelectedQuestionId('');
  };

  const handleSelectQuestionForEdit = (questionId: string) => {
    setSelectedQuestionId(questionId);
    setQuestionMode('EDIT');
  };

  const handleCreateNewScenario = () => {
    const newScenarioId = onCreateScenario();
    onSelectScenario(newScenarioId);
    setQuestionMode('ADD');
    setAddQuestionTab('MANUAL');
    setSelectedQuestionId('');
    setEditedQuestionText('');
    setManualQuestion('');
    setSelectedCustomerMessageIds([]);
    setFetchedMessages([]);
  };

  return (
    <section className="flex-1 flex flex-col overflow-hidden">
      <div className="h-14 px-6 border-b border-slate-200 bg-white flex items-center shrink-0">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800"
        >
          <ChevronLeft className="w-4 h-4" />
          Quay lại tổng quan
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-72 border-r border-slate-200 bg-white flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between text-slate-800">
            <div>
              <h2 className="font-bold">Thư viện kịch bản</h2>
              <p className="mt-1 text-[11px] font-medium text-slate-500">
                Click vào item để chỉnh sửa, dùng nút check để gán hoặc bỏ gán cho campaign
              </p>
            </div>
            <button
              type="button"
              onClick={handleCreateNewScenario}
              className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-100"
            >
              <Plus className="h-3.5 w-3.5" />
              Thêm
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            {scenarios.length === 0 ? (
              <div className="p-4 text-sm text-slate-500">
                Chưa có kịch bản nào. Hãy tạo kịch bản mới để bắt đầu cấu hình câu hỏi test.
              </div>
            ) : (
              orderedScenarios.map((scenario) => (
              <button
                key={scenario.id}
                onClick={() => onSelectScenario(scenario.id)}
                className={`w-full text-left p-4 transition-colors border-b border-slate-100 ${
                  selectedScenario?.id === scenario.id
                    ? 'bg-blue-50/60'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-bold leading-tight ${
                        selectedScenario?.id === scenario.id ? 'text-blue-900' : 'text-slate-800'
                      }`}
                    >
                      {scenario.name}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">{scenario.details}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Shared Scenario
                      </span>
                      <span
                        className={`inline-flex min-h-7 items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-bold transition-colors ${
                          draftCampaignScenarioIds.includes(scenario.id)
                            ? 'border-green-100 bg-green-50 text-green-700'
                            : 'border-slate-200 bg-white text-slate-400'
                        }`}
                      >
                        {draftCampaignScenarioIds.includes(scenario.id) ? (
                          <CircleCheck className="h-3.5 w-3.5" />
                        ) : (
                          <Circle className="h-3.5 w-3.5" />
                        )}
                        {draftCampaignScenarioIds.includes(scenario.id)
                          ? 'Đã chọn cho campaign'
                          : 'Chưa chọn cho campaign'}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-start gap-2">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleToggleScenarioForCampaign(scenario.id);
                      }}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                        draftCampaignScenarioIds.includes(scenario.id)
                          ? 'border-green-200 bg-green-50 text-green-600 hover:border-green-300 hover:text-green-700'
                          : 'border-slate-200 bg-white text-slate-300 hover:border-slate-300 hover:text-slate-500'
                      }`}
                      aria-label={
                        draftCampaignScenarioIds.includes(scenario.id)
                          ? 'Bỏ chọn kịch bản cho campaign'
                          : 'Chọn kịch bản cho campaign'
                      }
                    >
                      {draftCampaignScenarioIds.includes(scenario.id) ? (
                        <CircleCheck className="h-5 w-5" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                    <div
                      className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full border transition-colors ${
                        selectedScenario?.id === scenario.id
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-transparent bg-transparent'
                      }`}
                    />
                  </div>
                </div>
              </button>
            ))
          )}
          </div>
          <div className="border-t border-slate-200 bg-white p-4">
            <div className="mb-3 text-[11px] font-medium text-slate-500">
              {hasPendingScenarioSelectionChanges
                ? 'Bạn có thay đổi chưa lưu cho campaign này.'
                : 'Danh sách kịch bản đã đồng bộ với campaign.'}
            </div>
            <button
              onClick={handleSaveCampaignSelection}
              disabled={!hasPendingScenarioSelectionChanges}
              className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Lưu áp dụng cho campaign
            </button>
          </div>
        </div>

        <div className="w-80 border-r border-slate-200 bg-slate-50/70 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-200 bg-white">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Câu hỏi kế tiếp
                </div>
                <h3 className="text-sm font-bold text-slate-800">
                  {selectedScenario ? selectedScenario.name : 'Chưa có kịch bản'}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {scenarioQuestions.length > 0
                    ? `${scenarioQuestions.length} câu hỏi có thể dùng để test`
                    : 'Kịch bản này chưa có câu hỏi nào'}
                </p>
                <p className="mt-2 text-[11px] font-medium text-slate-400">
                  Bấm vào câu hỏi để chỉnh sửa, hoặc thêm câu hỏi mới cho kịch bản này.
                </p>
              </div>
              <button
                type="button"
                onClick={handleStartAddQuestion}
                disabled={!selectedScenario}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                Thêm câu hỏi
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {!selectedScenario ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
                Chọn một kịch bản để xem danh sách câu hỏi.
              </div>
            ) : scenarioQuestions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
                Kịch bản này chưa có câu hỏi. Bạn có thể thêm câu hỏi thủ công hoặc import từ hội thoại.
              </div>
            ) : (
              scenarioQuestions.map((question, index) => (
                <button
                  key={question.id}
                  onClick={() => handleSelectQuestionForEdit(question.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-all ${
                    questionMode === 'EDIT' && selectedQuestion?.id === question.id
                      ? 'border-blue-200 bg-blue-50 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Question {index + 1}
                    </span>
                    <span className="text-[10px] px-2 py-1 rounded-full bg-slate-100 text-slate-600 font-bold">
                      {question.source}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800 leading-relaxed">{question.text}</p>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-white overflow-hidden">
          <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <div className="mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {questionMode === 'ADD' ? 'Thêm mới câu hỏi' : 'Chỉnh sửa câu hỏi'}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {questionMode === 'ADD'
                        ? 'Chọn cách thêm câu hỏi mới vào kịch bản đang chọn.'
                        : 'Chọn một câu hỏi ở cột bên trái rồi cập nhật lại nội dung của nó.'}
                    </p>
                  </div>
                </div>

                {questionMode === 'ADD' ? (
                  <>
                    <div className="mb-6 flex items-center gap-2 border-b border-slate-200">
                      <button
                        onClick={() => setAddQuestionTab('MANUAL')}
                        className={`border-b-2 px-1 py-3 text-sm font-semibold transition-colors ${
                          addQuestionTab === 'MANUAL'
                            ? 'border-blue-600 text-blue-600'
                            : 'border-transparent text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        Thêm thủ công
                      </button>
                      <button
                        onClick={() => setAddQuestionTab('CONVERSATION')}
                        className={`border-b-2 px-1 py-3 text-sm font-semibold transition-colors ${
                          addQuestionTab === 'CONVERSATION'
                            ? 'border-blue-600 text-blue-600'
                            : 'border-transparent text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        Import từ hội thoại
                      </button>
                    </div>

                    {addQuestionTab === 'MANUAL' ? (
                      <div>
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-4">
                          <MessageSquarePlus className="w-4 h-4" /> Thêm câu hỏi thủ công
                        </div>
                        <p className="text-xs text-slate-500 font-medium mb-4">
                          Soạn nhanh một câu hỏi mới rồi thêm thẳng vào kịch bản đang chọn để test.
                        </p>
                        <textarea
                          value={manualQuestion}
                          onChange={(event) => setManualQuestion(event.target.value)}
                          placeholder="Nhập câu hỏi thủ công của khách hàng..."
                          className="w-full min-h-28 p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 resize-none"
                        />
                        <div className="flex justify-end mt-4">
                          <button
                            onClick={handleAddManualQuestion}
                            disabled={!selectedScenario || !manualQuestion.trim()}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            <Plus className="w-4 h-4" /> Thêm vào kịch bản
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-4">
                          <History className="w-4 h-4" /> Import từ hội thoại
                        </div>
                        <p className="text-xs text-slate-500 font-medium mb-4">
                          Nạp lại hội thoại mẫu và chọn các câu hỏi của khách hàng để đưa vào kịch bản hiện tại.
                        </p>
                        <div className="flex gap-3">
                          <div className="flex-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                              Conversation ID
                            </label>
                            <input
                              type="text"
                              value={conversationId}
                              onChange={(event) => setConversationId(event.target.value)}
                              placeholder="e.g., conv_8f92a1b3..."
                              className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono"
                            />
                          </div>
                          <button
                            onClick={handleFetchConversation}
                            className="mt-auto flex items-center gap-2 px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-bold transition-all"
                          >
                            <RotateCcw className="w-4 h-4" /> Fetch
                          </button>
                        </div>

                        {fetchedMessages.length > 0 && (
                          <div className="mt-6 space-y-4">
                            <div className="flex items-center justify-between gap-4">
                              <div>
                                <div className="text-sm font-bold text-slate-800">Câu hỏi từ khách hàng</div>
                                <div className="text-xs text-slate-500 mt-1">
                                  Chỉ các message từ khách hàng mới được chọn để đưa vào kịch bản.
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={handleSelectAllCustomerMessages}
                                  className="px-3 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50"
                                >
                                  {selectedCustomerMessageIds.length === customerMessages.length ? 'Bo chon tat ca' : 'Chon tat ca'}
                                </button>
                                <button
                                  onClick={handleImportSelectedMessages}
                                  disabled={!selectedScenario || selectedCustomerMessageIds.length === 0}
                                  className="inline-flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  <CircleCheck className="w-4 h-4" /> Them cau hoi da chon
                                </button>
                              </div>
                            </div>

                            <div className="space-y-3">
                              {customerMessages.map((message) => (
                                <label
                                  key={message.id}
                                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedCustomerMessageIds.includes(message.id)}
                                    onChange={() => handleToggleCustomerMessage(message.id)}
                                    className="mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                  />
                                  <div className="min-w-0">
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                      Customer • {message.timestamp}
                                    </div>
                                    <p className="text-sm text-slate-700 leading-relaxed">{message.text}</p>
                                  </div>
                                </label>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <div>
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-4">
                      <Code className="w-4 h-4" /> Chỉnh sửa câu hỏi
                    </div>
                    {selectedQuestion ? (
                      <>
                        <p className="text-xs text-slate-500 font-medium mb-4">
                          Cập nhật lại nội dung câu hỏi đang chọn trong kịch bản này.
                        </p>
                        <textarea
                          value={editedQuestionText}
                          onChange={(event) => setEditedQuestionText(event.target.value)}
                          placeholder="Chọn một câu hỏi ở cột bên trái để chỉnh sửa..."
                          className="w-full min-h-28 p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 resize-none"
                        />
                        <div className="mt-4 flex justify-between gap-3">
                          <button
                            onClick={handleDeleteSelectedQuestion}
                            className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700 transition-colors hover:border-red-300 hover:bg-red-100"
                          >
                            Xóa câu hỏi
                          </button>
                          <button
                            onClick={handleSaveEditedQuestion}
                            disabled={!editedQuestionText.trim()}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            Lưu chỉnh sửa câu hỏi
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-500">
                        Chọn một câu hỏi ở cột bên trái để bắt đầu chỉnh sửa.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
