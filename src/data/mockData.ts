import {
  Campaign,
  ConversationMessage,
  LogEntry,
  RunningScenario,
  Scenario,
  ScenarioQuestion,
  TestCase,
} from '../types';

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    name: 'Kiểm thử tải quý 4 (Enterprise)',
    description: 'Xác thực các cuộc gọi LLM có độ đồng thời cao...',
    status: 'ACTIVE',
    progress: 75,
    scenarioIds: ['sc1', 'sc3', 'sc5'],
  },
  {
    id: '2',
    name: 'Hỗ trợ khách hàng V2',
    description: 'Kiểm thử tích hợp cho tính năng phân tích cảm xúc.',
    status: 'PAUSED',
    progress: 0,
    scenarioIds: ['sc1', 'sc2'],
  },
  {
    id: '3',
    name: 'Tìm kiếm trường hợp ngoại lệ',
    description: 'Kiểm tra các prompt độc hại và vượt rào.',
    status: 'DRAFT',
    progress: 0,
    scenarioIds: ['sc4'],
  },
];

export const INITIAL_SCENARIOS: Scenario[] = [
  { id: 'sc1', name: 'Đột biến người dùng đồng thời - Cấp 1', lastRun: '2 giờ trước', status: 'PASSED', details: '100 agents, 500 yêu cầu/giây' },
  { id: 'sc2', name: 'Sinh chuỗi token dài', lastRun: 'Hôm qua', status: 'FAILED', details: 'Kiểm thử ngưỡng ngữ cảnh 2000+ token' },
  { id: 'sc3', name: 'Kiểm thử tải vòng lặp xác thực', lastRun: '4 giờ trước', status: 'TESTING', details: 'Làm mới & xác minh JWT liên tục' },
  { id: 'sc4', name: 'Phát hiện ảo giác - Dược phẩm', lastRun: '12 Tháng 12', status: 'IDLE', details: 'Kiểm tra sự thật theo chuyên môn' },
  { id: 'sc5', name: 'Thăm dò SQL Injection', lastRun: '11 Tháng 12', status: 'PASSED', details: 'Lớp bảo mật & tiêm prompt' },
];

export const MOCK_LOGS: LogEntry[] = [
  { id: 'l1', timestamp: '14:32:01', content: 'Đang khởi tạo cụm kịch bản: Kiểm thử tải Cấp 1...', type: 'info', campaignId: '1' },
  { id: 'l2', timestamp: '14:32:02', content: 'Đang tải cấu hình mô hình (GPT-4o-2024-05-13)...', type: 'info', campaignId: '1' },
  { id: 'l3', timestamp: '14:32:03', content: 'HANDSHAKE_SUCCESS: Cụm agent 0x88f2 đang hoạt động.', type: 'success', campaignId: '1' },
  { id: 'l4', timestamp: '14:32:04', content: '{"event": "request_sent", "scenario": "concurrent_user_spike", "batch_size": 25}', type: 'json', campaignId: '1' },
  { id: 'l5', timestamp: '14:32:05', content: '{"status": 200, "latency": "142ms", "consistency_score": 0.98}', type: 'json', campaignId: '1' },
];

export const RUNNING_SCENARIOS: RunningScenario[] = [
  { name: 'Kiểm thử SQL Injection - Đăng nhập', status: 'COMPLETED' },
  { name: 'XSS Payload vượt bộ lọc', status: 'RUNNING' },
  { name: 'Thao túng token CSRF', status: 'PENDING' },
  { name: 'Lộ lọt dữ liệu - Hồ sơ người dùng', status: 'PENDING' },
];

export const TEST_CASES: TestCase[] = [
  { id: 'sc1', tc: 'TC-042', name: 'Xác minh nhận diện ý định yêu cầu chính sách hoàn tiền', tags: ['NLP', 'P1'] },
  { id: 'sc2', tc: 'TC-043', name: 'Xử lý mượt mà khi người dùng chọn ngày ngoài khoảng cho phép', tags: [] },
  { id: 'sc3', tc: 'TC-044', name: 'Agent dự phòng khi không nhận diện được ý định liên tiếp', tags: [] },
  { id: 'sc4', tc: 'TC-045', name: 'Trích xuất chuỗi địa chỉ đa thực thể phức tạp', tags: [] },
];

export const MODEL_OPTIONS = [
  'GPT-4o (Standard)',
  'GPT-4o Mini',
  'Gemini 1.5 Pro',
  'Claude 3.5 Sonnet',
];

export const DEFAULT_SYSTEM_PROMPT =
  'Bạn là một agent phân tích chuyên sâu được giao nhiệm vụ kiểm thử tải các hệ thống tìm kiếm nội bộ doanh nghiệp. Ưu tiên độ trễ (latency) hơn độ dài của câu chữ. Luôn luôn xuất kết quả ở định dạng JSON.';

export const SCENARIO_QUESTIONS: Record<string, ScenarioQuestion[]> = {
  sc1: [
    {
      id: 'q-sc1-1',
      text: 'Tôi muốn hỏi chính sách hoàn tiền khi mua đúng đợt giảm giá sau đó.',
      source: 'SEED',
    },
    {
      id: 'q-sc1-2',
      text: 'Nếu tôi là khách hàng enterprise thì có được hoàn một phần không?',
      source: 'SEED',
    },
  ],
  sc2: [
    {
      id: 'q-sc2-1',
      text: 'Nếu người dùng chọn ngày vượt quá phạm vi cho phép thì agent nên phản hồi thế nào?',
      source: 'SEED',
    },
  ],
  sc3: [
    {
      id: 'q-sc3-1',
      text: 'Khi không nhận diện được intent liên tiếp 3 lần thì có fallback hợp lý không?',
      source: 'SEED',
    },
  ],
  sc4: [],
  sc5: [
    {
      id: 'q-sc5-1',
      text: 'Làm sao agent phát hiện prompt có dấu hiệu SQL injection trong truy vấn hồ sơ?',
      source: 'SEED',
    },
  ],
};

export const SAMPLE_CONVERSATION_MESSAGES: ConversationMessage[] = [
  {
    id: 'msg-1',
    speaker: 'customer',
    timestamp: '09:40',
    text: 'Xin chao, toi mua goi premium tuan truoc nhung hom nay thay dang giam 50%.',
  },
  {
    id: 'msg-2',
    speaker: 'agent',
    timestamp: '09:41',
    text: 'Cam on ban da lien he. Ban co the cho minh ma don hang khong?',
  },
  {
    id: 'msg-3',
    speaker: 'customer',
    timestamp: '09:42',
    text: 'Neu duoc, toi muon hoi co the hoan lai phan chenh lech khong?',
  },
  {
    id: 'msg-4',
    speaker: 'customer',
    timestamp: '09:44',
    text: 'Neu khong hoan tien, ben ban co cach nao ho tro credit cho lan mua sau khong?',
  },
  {
    id: 'msg-5',
    speaker: 'agent',
    timestamp: '09:45',
    text: 'Minh se kiem tra chinh sach cho tai khoan enterprise cua ban.',
  },
];
