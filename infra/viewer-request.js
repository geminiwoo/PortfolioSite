// CloudFront Function (cloudfront-js-2.0), viewer request.
// 1. www.<domain> -> 301 to the apex, path and query kept.
// 2. Folder-style routes from `trailingSlash: true` -> their index.html:
//    /experience and /experience/ both become /experience/index.html.
function handler(event) {
  var request = event.request;
  var host = request.headers.host ? request.headers.host.value : "";

  if (host === "${www_fqdn}") {
    var query = [];
    for (var key in request.querystring) {
      var item = request.querystring[key];
      var values = item.multiValue ? item.multiValue : [item];
      for (var i = 0; i < values.length; i++) {
        query.push(key + (values[i].value ? "=" + values[i].value : ""));
      }
    }
    return {
      statusCode: 301,
      statusDescription: "Moved Permanently",
      headers: {
        location: {
          value: "https://${domain}" + request.uri + (query.length ? "?" + query.join("&") : ""),
        },
      },
    };
  }

  var uri = request.uri;
  if (uri.endsWith("/")) {
    request.uri = uri + "index.html";
  } else if (uri.split("/").pop().indexOf(".") === -1) {
    request.uri = uri + "/index.html";
  }
  return request;
}
