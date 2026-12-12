terraform {
  required_version = ">= 1.10"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }

    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }

  # Same state bucket as expense-tracker-infra, separate key (docs/adr/0001).
  backend "s3" {
    bucket                 = "shunikit-tfstate-967569086622"
    key                    = "portfolio/terraform.tfstate"
    region                 = "ap-east-2"
    profile                = "shunikit"
    encrypt                = true
    use_lockfile           = true
    skip_region_validation = true
  }
}
