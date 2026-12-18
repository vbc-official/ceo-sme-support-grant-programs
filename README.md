# Tiếp cận chương trình hỗ trợ DNNVV (đào tạo, chuyển đổi số, lãi suất)

> **Nhóm chuyên môn:** Chiến lược CEO, Quản trị & Khởi nghiệp | **Kho độc lập:** `vbc-official/ceo-sme-support-grant-programs` | **Giấy phép:** MIT

Hệ thống hóa quy trình xác định quy mô Doanh nghiệp nhỏ và vừa (DNNVV), lựa chọn gói hỗ trợ phù hợp từ ngân sách nhà nước (đào tạo nhân lực, tư vấn chuyển đổi số, hỗ trợ lãi suất 2%, bảo lãnh tín dụng) và lập hồ sơ xin phê duyệt đúng thủ tục.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Tiếp cận chương trình hỗ trợ DNNVV (đào tạo, chuyển đổi số, lãi suất)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp có quy mô siêu nhỏ, nhỏ hoặc vừa muốn giảm chi phí đào tạo quản trị, thuê phần mềm chuyển đổi số hoặc tham gia chuỗi giá trị.
- Doanh nghiệp có dự án xanh, kinh tế tuần hoàn, chuyển đổi số hoặc sản xuất chế biến cần tiếp cận gói hỗ trợ lãi suất từ ngân sách.
- CEO cần rà soát các chính sách hỗ trợ địa phương từ Sở Tài chính / Sở Kế hoạch và Đầu tư / Trung tâm Xúc tiến đầu tư.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ceo-sme-support-grant-programs` để thực hiện: Tiếp cận chương trình hỗ trợ DNNVV (đào tạo, chuyển đổi số, lãi suất)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Tiếp cận chương trình hỗ trợ DNNVV (đào tạo, chuyển đổi số, lãi suất)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Tiếp cận chương trình hỗ trợ DNNVV (đào tạo, chuyển đổi số, lãi suất)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Hỗ trợ doanh nghiệp nhỏ và vừa năm 2017.
- Nghị định 80/2021/NĐ-CP quy định chi tiết và hướng dẫn thi hành một số điều của Luật Hỗ trợ DNNVV.
- Nghị quyết 198/2025/QH15 về cơ chế hỗ trợ doanh nghiệp tư nhân (hỗ trợ lãi suất 2%/năm cho dự án xanh, tuần hoàn, ESG; hỗ trợ đào tạo CEO và chuyển đổi số).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Báo cáo tài chính & Số lao động đóng BHXH** | Tổng nguồn vốn, tổng doanh thu năm trước liền kề và số lao động tham gia BHXH bình quân năm. |
| **Mã ngành nghề kinh doanh chính** | Xác định doanh nghiệp thuộc lĩnh vực Nông-Lâm-Ngư-Công nghiệp-Xây dựng hay Thương mại-Dịch vụ. |
| **Nhu cầu hỗ trợ cụ thể** | Gói đào tạo nhân sự, gói tư vấn/giải pháp chuyển đổi số, hỗ trợ mặt bằng hay vay vốn ưu đãi lãi suất. |
| **Hồ sơ dự án/Kế hoạch sử dụng hỗ trợ** | Báo giá nhà cung cấp, đề xuất dự án chuyển đổi số hoặc phương án vay vốn đầu tư. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Báo cáo tài chính & Số lao động đóng BHXH": "<Tổng nguồn vốn, tổng doanh thu năm trước liền kề>",
  "Mã ngành nghề kinh doanh chính": "<Xác định doanh nghiệp thuộc lĩnh vực Nông-Lâm-Ng>",
  "Nhu cầu hỗ trợ cụ thể": "<Gói đào tạo nhân sự, gói tư vấn/giải pháp chuyển>",
  "Hồ sơ dự án/Kế hoạch sử dụng hỗ trợ": "<Báo giá nhà cung cấp, đề xuất dự án chuyển đổi s>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Phân loại chính xác quy mô doanh nghiệp (Siêu nhỏ / Nhỏ / Vừa)
  - Đối chiếu số lao động tham gia BHXH bình quân năm với tổng doanh thu hoặc tổng nguồn vốn theo bảng tiêu chí tại Điều 5 Nghị định 80/2021/NĐ-CP.
  - Kiểm tra điều kiện ưu tiên bổ sung (DNNVV do phụ nữ làm chủ, DNNVV sử dụng nhiều lao động nữ, doanh nghiệp xã hội) để hưởng mức hỗ trợ cao hơn.

### Bước 2: Sàng lọc danh mục chương trình hỗ trợ đang mở tại địa phương và trung ương
  - Tra cứu cổng thông tin hỗ trợ DNNVV quốc gia (business.gov.vn), Sở Tài chính/KH&ĐT tỉnh và các tổ chức đầu mối (VCCI, Trung tâm Hỗ trợ DNNVV).
  - Xác định rõ tỷ lệ ngân sách nhà nước tài trợ tối đa cho từng hạng mục (ví dụ hỗ trợ 50%-100% chi phí tư vấn/đào tạo tùy quy mô) và phần vốn đối ứng doanh nghiệp phải tự chi.

### Bước 3: Chuẩn bị Tờ khai xác định DNNVV và Hồ sơ đề xuất hỗ trợ
  - Điền mẫu Tờ khai xác định doanh nghiệp siêu nhỏ, nhỏ, vừa theo phụ lục Nghị định 80/2021/NĐ-CP kèm bản sao BCTC và tờ khai BHXH.
  - Lập hồ sơ đề xuất nhu cầu hỗ trợ (chọn đơn vị tư vấn/đào tạo/nhà cung cấp giải pháp chuyển đổi số nằm trong mạng lưới tư vấn viên được công nhận nếu quy định yêu cầu).

### Bước 4: Nộp hồ sơ, ký hợp đồng ba bên và triển khai nghiệm thu
  - Nộp hồ sơ qua Cổng dịch vụ công hoặc cơ quan đầu mối; nhận quyết định phê duyệt mức hỗ trợ trước khi ký hợp đồng triển khai.
  - Thực hiện gói đào tạo/chuyển đổi số/dự án đúng tiến độ, lưu giữ đầy đủ hóa đơn, chứng từ thanh toán không dùng tiền mặt và biên bản nghiệm thu.

### Bước 5: Thanh quyết toán phần kinh phí hỗ trợ từ ngân sách
  - Nộp bộ chứng từ nghiệm thu, thanh toán phần đối ứng để cơ quan chức năng giải ngân phần ngân sách hỗ trợ theo quy định.
  - Báo cáo hiệu quả sử dụng gói hỗ trợ định kỳ nếu nằm trong điều khoản cam kết.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Nguyên tắc phân loại DNNVV: Đáp ứng điều kiện số lao động BHXH bình quân năm VÀ một trong hai tiêu chí (Tổng doanh thu năm HOẶC Tổng nguồn vốn).
- Quy tắc phê duyệt trước (Prior Approval): Không tự ý chi tiền thuê tư vấn/mua phần mềm trước khi có văn bản chấp thuận hỗ trợ, tránh bị từ chối thanh toán.
- Tỷ lệ hỗ trợ chuyển đổi số & tư vấn theo NĐ 80/2021: Doanh nghiệp siêu nhỏ được hỗ trợ cao nhất (lên tới 100% hoặc mức trần cao hơn doanh nghiệp nhỏ và vừa).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Kê khai sai quy mô doanh nghiệp do tính nhầm số lao động thời vụ không đóng BHXH hoặc lấy nhầm số liệu doanh thu chưa loại trừ giảm trừ.
- [!] Chọn nhà cung cấp giải pháp hoặc chuyên gia tư vấn không có trong danh sách/mạng lưới hợp lệ của chương trình hỗ trợ.
- [!] Thiếu chứng từ thanh toán qua ngân hàng hoặc nghiệm thu sơ sài dẫn đến không quyết toán được tiền hỗ trợ.

### Checklist đầu ra bắt buộc
- [ ] Tờ khai xác định quy mô DNNVV đã đối chiếu chuẩn số liệu BCTC và BHXH.
- [ ] Bảng tổng hợp các gói hỗ trợ phù hợp nhất (Đào tạo, CĐS, Lãi suất 2%, Xúc tiến thương mại).
- [ ] Bộ hồ sơ đề xuất nhu cầu hỗ trợ và dự toán kinh phí đối ứng.
- [ ] Checklist chứng từ thanh quyết toán (Hợp đồng, Hóa đơn GTGT, UNC, Biên bản nghiệm thu).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ceo-sme-support-grant-programs.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ceo-sme-support-grant-programs` (Windows) hoặc `~/.gemini/config/plugins/ceo-sme-support-grant-programs` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ceo-sme-support-grant-programs/` vào `.agents/skills/ceo-sme-support-grant-programs` hoặc `.claude/skills/ceo-sme-support-grant-programs`.

### Cấu trúc tệp trong Repository
```text
ceo-sme-support-grant-programs/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ceo-sme-support-grant-programs/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
