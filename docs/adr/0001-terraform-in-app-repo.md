---
status: accepted
date: 2026-12-11
---

# Terraform 與網站放在同一個 repo

網站的基礎設施（S3、CloudFront、ACM、Route53 record、GitHub OIDC 部署角色）以
Terraform 寫在本 repo 的 `infra/`，**不**比照 ExpenseTracker 拆成獨立的 infra repo。
State 與 ExpenseTracker 共用同一個 bucket（`shunikit-tfstate-967569086622`），但使用
獨立的 key `portfolio/terraform.tfstate`，兩邊的 `apply` 互不影響。

這是靜態網站：沒有 API、沒有資料庫、沒有 secret。基礎設施小到拆成兩個 repo 只會多一份
維護成本；放在一起，一個 PR 就能同時改網站與它的部署方式。ExpenseTracker 拆 repo
的理由（後端 secret 進 state、多種資源、權限分離）在這裡都不存在。

## Considered Options

- **放進 `expense-tracker-infra`**：兩個不相關專案共用一份 state，任何一次 apply 的
  影響範圍都變大，也讓那個 repo 的 README 與 posture check 範圍變得模糊。
- **另開 `portfolio-infra` repo**：與 ExpenseTracker 一致，但對這個規模不划算。

## Consequences

- CI 部署角色仍只能 `s3 sync` 與 invalidate，**不能**改基礎設施；`terraform apply`
  由人執行。程式碼放在同一個 repo，不代表 CI 有權限動它。
- 本 repo 是 public：`infra/` 裡不可出現任何 secret，`*.tfplan` 必須列入 `.gitignore`
  （plan 檔內嵌完整 state）。
- 若日後加入 API 或任何需要 secret 的元件，應重新評估是否拆出 infra repo。
