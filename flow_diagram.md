# AgentTest Enterprise Flow Diagram

Dưới đây là sơ đồ luồng mô tả hoạt động của ứng dụng **AgentTest Enterprise**:

```mermaid
graph TD
    User([Người dùng]) --> |Truy cập App| AppInit[AgentTest Enterprise App]
    
    AppInit --> DashboardView[Dashboard View<br>Danh sách Chiến dịch & Kịch bản]
    
    DashboardView --> |Chọn Cấu hình Agent<br>Model, Temperature, Prompt| Config[Cấu hình Agent]
    
    Config --> |Chạy kiểm thử hàng loạt| RunBatch[Batch Run View<br>RUNNING]
    Config --> |Kiểm thử 1 Kịch bản| RunEval[Evaluation View<br>LOG_DETAILS]
    
    DashboardView --> |Chỉnh sửa Kịch bản| ScenarioEditor[Scenario Editor View<br>SCENARIO_EDITOR]
    
    ScenarioEditor --> |Định nghĩa dữ liệu Test<br>JSON Payload| DefinePayload[Lưu & Chạy]
    DefinePayload --> RunEval
    
    RunBatch --> |Chạy song song nhiều TC| ActiveAnalysis[Active Scenario Analysis<br>Real-time Logs]
    ActiveAnalysis --> |Hoàn thành| DashboardView
    
    RunEval --> |Thực thi Đánh giá Song song| ParallelEval{Parallel Agent Evaluations}
    
    ParallelEval --> Agent1[Reasoning Agent]
    ParallelEval --> Agent2[Creative Agent]
    ParallelEval --> Agent3[Precise Agent]
    
    Agent1 -.-> |Gọi API / Mock| Gemini[Gemini Service<br>genai API]
    Agent2 -.-> |Gọi API / Mock| Gemini
    Agent3 -.-> |Gọi API / Mock| Gemini
    
    Gemini -.-> |Trả về kết quả| Results[Kết quả Đánh giá<br>Text, Tokens, Cost, Latency]
    Results --> RunEval
    
    RunEval --> |Chấp nhận / Từ chối| Action[Quyết định]
    Action --> DashboardView
```

### Các Thành phần Chính:
1. **Views (Giao diện chính)**:
   - **Dashboard**: Quản lý các Campaigns và Scenarios, cấu hình Agent (Model, Temperature, Prompt).
   - **Scenario Editor**: Chỉnh sửa dữ liệu đầu vào (JSON payload, intent) của các Test Case.
   - **Running (Batch Run)**: Chạy kiểm thử hàng loạt với nhiều scenarios song song, theo dõi log phân tích (Security Audit, XSS filter...).
   - **Log Details (Evaluation)**: Xem chi tiết kết quả khi đánh giá 1 kịch bản.

2. **Parallel Agent Evaluations (Đánh giá song song)**:
   - Khi chạy kiểm thử, hệ thống sẽ thực thi đánh giá song song qua 3 Agent: **Reasoning** (Logic), **Creative** (Sáng tạo, Cảm xúc) và **Precise** (Ngắn gọn, Chính xác).
   - Mỗi Agent sẽ có *System Instruction* riêng biệt.

3. **Gemini Service**:
   - Chịu trách nhiệm giao tiếp với Google GenAI (`gemini-3-flash-preview` hoặc model tương ứng).
   - Trả về nội dung (Text), số lượng Tokens tiêu thụ, độ trễ (Latency) và chi phí ước tính. (Trong file UI hiện tại đang dùng Mock data để thay thế cho mục đích demo).
