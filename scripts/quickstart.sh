#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="482"
SKILL_SLUG="ceo-sme-support-grant-programs"
REPO_URL="https://github.com/vbc-official/ceo-sme-support-grant-programs.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Báo cáo tài chính & Số lao động đóng BHXH" "Tổng nguồn vốn, tổng doanh thu năm trước liền kề và số lao động tham gia BHXH bình quân năm."
  printf '  - %s: %s\n' "Mã ngành nghề kinh doanh chính" "Xác định doanh nghiệp thuộc lĩnh vực Nông-Lâm-Ngư-Công nghiệp-Xây dựng hay Thương mại-Dịch vụ."
  printf '  - %s: %s\n' "Nhu cầu hỗ trợ cụ thể" "Gói đào tạo nhân sự, gói tư vấn/giải pháp chuyển đổi số, hỗ trợ mặt bằng hay vay vốn ưu đãi lãi suất."
  printf '  - %s: %s\n' "Hồ sơ dự án/Kế hoạch sử dụng hỗ trợ" "Báo giá nhà cung cấp, đề xuất dự án chuyển đổi số hoặc phương án vay vốn đầu tư."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Tờ khai xác định quy mô DNNVV đã đối chiếu chuẩn số liệu BCTC và BHXH."
  printf '%s\n' "2. [ ] Bảng tổng hợp các gói hỗ trợ phù hợp nhất (Đào tạo, CĐS, Lãi suất 2%, Xúc tiến thương mại)."
  printf '%s\n' "3. [ ] Bộ hồ sơ đề xuất nhu cầu hỗ trợ và dự toán kinh phí đối ứng."
  printf '%s\n' "4. [ ] Checklist chứng từ thanh quyết toán (Hợp đồng, Hóa đơn GTGT, UNC, Biên bản nghiệm thu)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
