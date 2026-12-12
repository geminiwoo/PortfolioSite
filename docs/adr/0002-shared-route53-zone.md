---
status: accepted
date: 2026-12-11
---

# `shunikit.com` zone 由 expense-tracker-infra 擁有，本專案只引用

Route53 的 `shunikit.com` hosted zone 是 `expense-tracker-infra` 的 Terraform 資源
（`aws_route53_zone.main`）。本專案以唯讀的 `data "aws_route53_zone"` 引用它，只在
裡面新增自己的 record（apex、`www`、ACM 驗證），**不**擁有也不修改 zone 本身。
GitHub 的 OIDC provider 同理：每個帳號每個 URL 只能有一個，由 expense-tracker-infra
建立，本專案以 `data "aws_iam_openid_connect_provider"` 引用。

這延續既有做法：`course-matching-infra`（`course-demo.shunikit.com`）與
`assistant-pm-infra`（`pm.shunikit.com`）也以同樣方式引用 zone 與 OIDC provider。
本網站是共用這個 zone 的第四個服務。

為了避免在 expense-tracker-infra 執行 `terraform destroy` 或重構時連帶刪掉 zone、
讓所有服務的 DNS 一起消失，該 repo 的 zone 資源加上 `lifecycle { prevent_destroy = true }`。

## Considered Options

- **把 zone（與 OIDC provider）搬到獨立的 `shunikit-shared` state**，所有專案都改為
  引用：所有權最乾淨，但需要 `terraform state mv` 或 `import`，並動到 expense-tracker-infra
  的 state。
- **什麼都不做**：一次誤刪就會讓四個服務同時斷線。

## Consequences

- 本專案的 `terraform apply` 依賴該 zone 已存在；若 expense-tracker-infra 的 state
  被重建，本專案的 data source 會失敗，而不會悄悄建立第二個 zone。
- 共用資源的實際擁有者是一個應用專案的 repo，這不是理想的所有權邊界。若要淘汰
  ExpenseTracker，必須先把 zone 與 OIDC provider 移出它的 state。
