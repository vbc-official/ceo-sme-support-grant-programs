import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "482",
  "slug": "ceo-sme-support-grant-programs",
  "title": "Tiếp cận chương trình hỗ trợ DNNVV (đào tạo, chuyển đổi số, lãi suất)",
  "description": "Hệ thống hóa quy trình xác định quy mô Doanh nghiệp nhỏ và vừa (DNNVV), lựa chọn gói hỗ trợ phù hợp từ ngân sách nhà nước (đào tạo nhân lực, tư vấn chuyển đổi số, hỗ trợ lãi suất 2%, bảo lãnh tín dụng) và lập hồ sơ xin phê duyệt đúng thủ tục.",
  "category": "Chiến lược CEO, Quản trị & Khởi nghiệp",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Báo cáo tài chính & Số lao động đóng BHXH",
      "detail": "Tổng nguồn vốn, tổng doanh thu năm trước liền kề và số lao động tham gia BHXH bình quân năm."
    },
    {
      "field": "Mã ngành nghề kinh doanh chính",
      "detail": "Xác định doanh nghiệp thuộc lĩnh vực Nông-Lâm-Ngư-Công nghiệp-Xây dựng hay Thương mại-Dịch vụ."
    },
    {
      "field": "Nhu cầu hỗ trợ cụ thể",
      "detail": "Gói đào tạo nhân sự, gói tư vấn/giải pháp chuyển đổi số, hỗ trợ mặt bằng hay vay vốn ưu đãi lãi suất."
    },
    {
      "field": "Hồ sơ dự án/Kế hoạch sử dụng hỗ trợ",
      "detail": "Báo giá nhà cung cấp, đề xuất dự án chuyển đổi số hoặc phương án vay vốn đầu tư."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân loại chính xác quy mô doanh nghiệp (Siêu nhỏ / Nhỏ / Vừa)",
      "actions": [
        "Đối chiếu số lao động tham gia BHXH bình quân năm với tổng doanh thu hoặc tổng nguồn vốn theo bảng tiêu chí tại Điều 5 Nghị định 80/2021/NĐ-CP.",
        "Kiểm tra điều kiện ưu tiên bổ sung (DNNVV do phụ nữ làm chủ, DNNVV sử dụng nhiều lao động nữ, doanh nghiệp xã hội) để hưởng mức hỗ trợ cao hơn."
      ]
    },
    {
      "stepTitle": "Sàng lọc danh mục chương trình hỗ trợ đang mở tại địa phương và trung ương",
      "actions": [
        "Tra cứu cổng thông tin hỗ trợ DNNVV quốc gia (business.gov.vn), Sở Tài chính/KH&ĐT tỉnh và các tổ chức đầu mối (VCCI, Trung tâm Hỗ trợ DNNVV).",
        "Xác định rõ tỷ lệ ngân sách nhà nước tài trợ tối đa cho từng hạng mục (ví dụ hỗ trợ 50%-100% chi phí tư vấn/đào tạo tùy quy mô) và phần vốn đối ứng doanh nghiệp phải tự chi."
      ]
    },
    {
      "stepTitle": "Chuẩn bị Tờ khai xác định DNNVV và Hồ sơ đề xuất hỗ trợ",
      "actions": [
        "Điền mẫu Tờ khai xác định doanh nghiệp siêu nhỏ, nhỏ, vừa theo phụ lục Nghị định 80/2021/NĐ-CP kèm bản sao BCTC và tờ khai BHXH.",
        "Lập hồ sơ đề xuất nhu cầu hỗ trợ (chọn đơn vị tư vấn/đào tạo/nhà cung cấp giải pháp chuyển đổi số nằm trong mạng lưới tư vấn viên được công nhận nếu quy định yêu cầu)."
      ]
    },
    {
      "stepTitle": "Nộp hồ sơ, ký hợp đồng ba bên và triển khai nghiệm thu",
      "actions": [
        "Nộp hồ sơ qua Cổng dịch vụ công hoặc cơ quan đầu mối; nhận quyết định phê duyệt mức hỗ trợ trước khi ký hợp đồng triển khai.",
        "Thực hiện gói đào tạo/chuyển đổi số/dự án đúng tiến độ, lưu giữ đầy đủ hóa đơn, chứng từ thanh toán không dùng tiền mặt và biên bản nghiệm thu."
      ]
    },
    {
      "stepTitle": "Thanh quyết toán phần kinh phí hỗ trợ từ ngân sách",
      "actions": [
        "Nộp bộ chứng từ nghiệm thu, thanh toán phần đối ứng để cơ quan chức năng giải ngân phần ngân sách hỗ trợ theo quy định.",
        "Báo cáo hiệu quả sử dụng gói hỗ trợ định kỳ nếu nằm trong điều khoản cam kết."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc phân loại DNNVV: Đáp ứng điều kiện số lao động BHXH bình quân năm VÀ một trong hai tiêu chí (Tổng doanh thu năm HOẶC Tổng nguồn vốn).",
    "Quy tắc phê duyệt trước (Prior Approval): Không tự ý chi tiền thuê tư vấn/mua phần mềm trước khi có văn bản chấp thuận hỗ trợ, tránh bị từ chối thanh toán.",
    "Tỷ lệ hỗ trợ chuyển đổi số & tư vấn theo NĐ 80/2021: Doanh nghiệp siêu nhỏ được hỗ trợ cao nhất (lên tới 100% hoặc mức trần cao hơn doanh nghiệp nhỏ và vừa)."
  ],
  "pitfalls": [
    "Kê khai sai quy mô doanh nghiệp do tính nhầm số lao động thời vụ không đóng BHXH hoặc lấy nhầm số liệu doanh thu chưa loại trừ giảm trừ.",
    "Chọn nhà cung cấp giải pháp hoặc chuyên gia tư vấn không có trong danh sách/mạng lưới hợp lệ của chương trình hỗ trợ.",
    "Thiếu chứng từ thanh toán qua ngân hàng hoặc nghiệm thu sơ sài dẫn đến không quyết toán được tiền hỗ trợ."
  ],
  "checklist": [
    "Tờ khai xác định quy mô DNNVV đã đối chiếu chuẩn số liệu BCTC và BHXH.",
    "Bảng tổng hợp các gói hỗ trợ phù hợp nhất (Đào tạo, CĐS, Lãi suất 2%, Xúc tiến thương mại).",
    "Bộ hồ sơ đề xuất nhu cầu hỗ trợ và dự toán kinh phí đối ứng.",
    "Checklist chứng từ thanh quyết toán (Hợp đồng, Hóa đơn GTGT, UNC, Biên bản nghiệm thu)."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
