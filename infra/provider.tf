provider "aws" {
  region              = var.region
  profile             = var.profile
  allowed_account_ids = ["967569086622"]

  default_tags {
    tags = {
      Project   = "PortfolioSite"
      ManagedBy = "Terraform"
    }
  }
}

# CloudFront only accepts ACM certificates issued in us-east-1.
provider "aws" {
  alias               = "us_east_1"
  region              = "us-east-1"
  profile             = var.profile
  allowed_account_ids = ["967569086622"]

  default_tags {
    tags = {
      Project   = "PortfolioSite"
      ManagedBy = "Terraform"
    }
  }
}
