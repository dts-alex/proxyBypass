function FindProxyForURL(url, host) {
    // Define your proxied domains here
    var proxiedHosts = [
        "whatismyip.com",
        "homedepot.com",
        "lowes.com",
        "reddit.com",
        "spiceworks.com",
        "ridgewoodnj.net",
        "tranesupply.com",
        "princetonnj.gov",
        "mygreatrooms.com",
        "gaaclassiccars.com",
        "thdstatic.com"
    ];

    for (var i = 0; i < proxiedHosts.length; i++) {
        var domain = proxiedHosts[i];
        // Checks if host is exactly the domain OR ends with .domain
        if (localHostOrDomainIs(host, domain)) {
            return "PROXY proxy02.datacorps.com:3128";
        }
    }

    // Default: Go direct
    return "DIRECT";
}
