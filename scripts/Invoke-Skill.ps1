<#
.SYNOPSIS
PowerShell runner for standalone skill repository ceo-sme-support-grant-programs.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ceo-sme-support-grant-programs'
)

$ErrorActionPreference = 'Stop'
$SkillId = '482'
$SkillSlug = 'ceo-sme-support-grant-programs'
$RepoUrl = 'https://github.com/vbc-official/ceo-sme-support-grant-programs.git'

$RequiredInputs = @(
    @{ Field = 'Báo cáo tài chính & Số lao động đóng BHXH'; Detail = 'Tổng nguồn vốn, tổng doanh thu năm trước liền kề và số lao động tham gia BHXH bình quân năm.' },
    @{ Field = 'Mã ngành nghề kinh doanh chính'; Detail = 'Xác định doanh nghiệp thuộc lĩnh vực Nông-Lâm-Ngư-Công nghiệp-Xây dựng hay Thương mại-Dịch vụ.' },
    @{ Field = 'Nhu cầu hỗ trợ cụ thể'; Detail = 'Gói đào tạo nhân sự, gói tư vấn/giải pháp chuyển đổi số, hỗ trợ mặt bằng hay vay vốn ưu đãi lãi suất.' },
    @{ Field = 'Hồ sơ dự án/Kế hoạch sử dụng hỗ trợ'; Detail = 'Báo giá nhà cung cấp, đề xuất dự án chuyển đổi số hoặc phương án vay vốn đầu tư.' }
)
$Checklist = @(
    'Tờ khai xác định quy mô DNNVV đã đối chiếu chuẩn số liệu BCTC và BHXH.',
    'Bảng tổng hợp các gói hỗ trợ phù hợp nhất (Đào tạo, CĐS, Lãi suất 2%, Xúc tiến thương mại).',
    'Bộ hồ sơ đề xuất nhu cầu hỗ trợ và dự toán kinh phí đối ứng.',
    'Checklist chứng từ thanh quyết toán (Hợp đồng, Hóa đơn GTGT, UNC, Biên bản nghiệm thu).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Tiếp cận chương trình hỗ trợ DNNVV (đào tạo, chuyển đổi số, lãi suất)'
            Category = 'Chiến lược CEO, Quản trị & Khởi nghiệp'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
