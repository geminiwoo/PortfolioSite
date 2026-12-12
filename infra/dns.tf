# The zone belongs to expense-tracker-infra; this project only adds records
# to it and never manages the zone itself (docs/adr/0002).
data "aws_route53_zone" "main" {
  name = var.domain
}

# Apex and www both point at the distribution; the viewer-request function
# turns www into a 301 to the apex.
resource "aws_route53_record" "site" {
  for_each = {
    for pair in setproduct([var.domain, local.www_fqdn], ["A", "AAAA"]) :
    "${pair[0]}-${pair[1]}" => { name = pair[0], type = pair[1] }
  }

  zone_id = data.aws_route53_zone.main.zone_id
  name    = each.value.name
  type    = each.value.type

  alias {
    name                   = aws_cloudfront_distribution.site.domain_name
    zone_id                = aws_cloudfront_distribution.site.hosted_zone_id
    evaluate_target_health = false
  }
}
