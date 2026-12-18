#!/usr/bin/env python3
"""Python runner and input validator for ceo-sme-support-grant-programs."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
