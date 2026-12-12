variable "region" {
  description = "Origin bucket region. Only cache misses reach it, so it matches expense-tracker-infra rather than chasing latency."
  type        = string
  default     = "ap-southeast-1"
}

variable "profile" {
  type    = string
  default = "shunikit"
}

variable "domain" {
  description = "The site is served at the apex; www redirects to it."
  type        = string
  default     = "shunikit.com"
}

variable "github_repo_subject" {
  description = <<-EOT
    The owner/name portion of GitHub's OIDC subject claim, including the
    embedded numeric ids. Read it once the repo exists with:
      gh api repos/OWNER/NAME/actions/oidc/customization/sub --jq .sub_claim_prefix
    Null skips the deploy role (the first apply ran before the repo existed).
  EOT
  type        = string
  default     = "geminiwoo@66002117/PortfolioSite@1493549930"

  validation {
    condition     = var.github_repo_subject == null || can(regex("^[^/]+@[0-9]+/[^/]+@[0-9]+$", var.github_repo_subject))
    error_message = "Expected owner@<user-id>/repo@<repo-id>; plain owner/name no longer matches the claim GitHub sends."
  }
}

locals {
  www_fqdn = "www.${var.domain}"
}

data "aws_caller_identity" "current" {}
