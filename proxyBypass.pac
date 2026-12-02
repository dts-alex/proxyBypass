function FindProxyForURL(url, host) {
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
        "thdstatic.com",
        "aspirafocus.com",
        "southtampachamber.org",
        "homerelocationguides.com",
        "homeimprovementguides.com",
        "streamlinesolutionsusa.com",
        "soiledlinenbags.com"
    ];

    for (var i = 0; i < proxiedHosts.length; i++) {
        // dnsDomainIs matches the domain and all sub-levels
        if (dnsDomainIs(host, proxiedHosts[i])) {
            return "PROXY proxy02.datacorps.com:3128";
        }
    }

    return "DIRECT";
}
