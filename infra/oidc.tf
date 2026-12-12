# An account holds one OIDC provider per URL, and expense-tracker-infra already
# created GitHub's. Reference it; creating a second one fails.
data "aws_iam_openid_connect_provider" "github" {
  url = "https://token.actions.githubusercontent.com"
}

# Created only once the GitHub repo exists and its subject is known.
data "aws_iam_policy_document" "github_assume" {
  count = var.github_repo_subject == null ? 0 : 1

  statement {
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [data.aws_iam_openid_connect_provider.github.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    # One branch of one repo, matched by numeric ids so a rename cannot hand
    # the role to whoever claims the freed-up name.
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["repo:${var.github_repo_subject}:ref:refs/heads/main"]
    }
  }
}

resource "aws_iam_role" "github_deploy" {
  count              = var.github_repo_subject == null ? 0 : 1
  name               = "portfolio-site-github-deploy"
  assume_role_policy = data.aws_iam_policy_document.github_assume[0].json
}

# Deploy only: sync the bundle and invalidate. It cannot change infrastructure,
# which stays with Terraform run by a human. Bucket and distribution ids reach
# the workflow as repo variables, so no account-wide list permission is needed.
data "aws_iam_policy_document" "github_deploy" {
  statement {
    sid       = "SyncSite"
    actions   = ["s3:PutObject", "s3:DeleteObject", "s3:ListBucket", "s3:GetObject"]
    resources = [aws_s3_bucket.site.arn, "${aws_s3_bucket.site.arn}/*"]
  }

  statement {
    sid       = "InvalidateCache"
    actions   = ["cloudfront:CreateInvalidation", "cloudfront:GetInvalidation"]
    resources = [aws_cloudfront_distribution.site.arn]
  }
}

resource "aws_iam_role_policy" "github_deploy" {
  count  = var.github_repo_subject == null ? 0 : 1
  name   = "portfolio-site-github-deploy"
  role   = aws_iam_role.github_deploy[0].id
  policy = data.aws_iam_policy_document.github_deploy.json
}
