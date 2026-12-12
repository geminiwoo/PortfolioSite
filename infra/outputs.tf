output "bucket_name" {
  description = "Set as the SITE_BUCKET repo variable."
  value       = aws_s3_bucket.site.bucket
}

output "distribution_id" {
  description = "Set as the DISTRIBUTION_ID repo variable."
  value       = aws_cloudfront_distribution.site.id
}

output "github_deploy_role_arn" {
  description = "Set as the AWS_DEPLOY_ROLE repo variable. Null until github_repo_subject is set."
  value       = one(aws_iam_role.github_deploy[*].arn)
}

output "site_url" {
  value = "https://${var.domain}"
}
