---
status: accepted
date: 2026-12-11
---

# `shunikit.com` zone 由 expense-tracker-infra 擁有，本專案只引用

Route53 的 `shunikit.com` hosted zone 是 `expense-tracker-infra` 的 Terraform 資源
（`aws_route53_zone.main`）。本專案以唯讀的 `data "aws_route53_zone"` 引用它，只在
裡面新增自己的 record（apex、`www`、ACM 驗證），**不**擁有也不修改 zone 本身。

為了避免在 expense-tracker-infra 執行 `terraform destroy` 或重構時連帶刪掉 zone、
讓本網站的 DNS 一起消失，該 repo 的 zone 資源加上 `lifecycle { prevent_destroy = true }`。

## Considered Options

- **把 zone 搬到獨立的 `shunikit-dns` state**，兩個專案都改為引用：所有權最乾淨，但
  需要 `terraform state mv` 或 `import`，對目前只有兩個服務的規模不划算。
- **什麼都不做**：一次誤刪就會讓兩個服務同時斷線。

## Consequences

- 本專案的 `terraform apply` 依賴該 zone 已存在；若 expense-tracker-infra 的 state
  被重建，本專案的 data source 會失敗，而不會悄悄建立第二個 zone。
- 新增第三個使用 `shunikit.com` 的服務時，應重新評估是否改為獨立的 DNS state。
