function main(config) {
  config["dns"] = dns;
  config["proxy-groups"] = proxyGroups;
  config["rule-providers"] = ruleProviders;
  config["rules"] = rules;

  return config;
}

const dns = {
  "enable": true,
  "listen": "0.0.0.0:1053",
  "ipv6": true,
  "respect-rules": true,
  "cache-algorithm": "arc",
  "cache-max-size": 2048,
  "enhanced-mode": "fake-ip",
  "fake-ip-range": "198.18.0.1/16",
  "fake-ip-range6": "2001:2::/48",
  "fake-ip-filter": [
    "+.lan",
    "+.local",
    "geosite:private",
    "geosite:connectivity-check",
    "geosite:cn",
    "localhost.ptlogin2.qq.com"
  ],
  "fake-ip-filter-mode": "blacklist",
  "default-nameserver": [
    "223.5.5.5",
    "119.29.29.29"
  ],
  "nameserver-policy": {
    "geosite:cn": "https://doh.pub/dns-query",
    "www.baidu.com": "114.114.114.114"
  },
  "nameserver": [
    "https://doh.pub/dns-query",
    "https://dns.alidns.com/dns-query"
  ],
  "fallback": [
    "tls://8.8.4.4",
    "tls://1.1.1.1"
  ],
  "fallback-lazy-query": true,
  "proxy-server-nameserver": [
    "https://doh.pub/dns-query",
    "https://cloudflare-dns.com/dns-query",
    "https://dns.google/dns-query",
    "https://1.1.1.1/dns-query"
  ],
  "fallback-filter": {
    "geoip": true,
    "geoip-code": "CN",
    "geosite": [
      "gfw"
    ],
    "ipcidr": [
      "240.0.0.0/4"
    ],
    "domain": [
      "+.google.com",
      "+.facebook.com",
      "+.youtube.com"
    ]
  }
};

const proxyGroups = [
  {
    "name": "节点选择",
    "type": "select",
    "proxies": [
      "🇭🇰香港节点",
      "🇺🇸美国节点",
      "🇯🇵日本节点",
      "🇸🇬狮城节点",
      "🇨🇳台湾节点",
      "🇭🇰香港IEPL",
      "🇺🇸美国IEPL",
      "🇸🇬狮城IEPL",
      "🇯🇵日本IEPL",
      "🇨🇳台湾IEPL",
      "延迟选优",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/adjust.svg"
  },
  {
    "name": "电报消息",
    "type": "select",
    "proxies": [
      "🇭🇰香港节点",
      "🇺🇸美国节点",
      "🇯🇵日本节点",
      "🇸🇬狮城节点",
      "🇨🇳台湾节点",
      "🇭🇰香港IEPL",
      "🇺🇸美国IEPL",
      "🇸🇬狮城IEPL",
      "🇯🇵日本IEPL",
      "🇨🇳台湾IEPL",
      "延迟选优",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/telegram.svg"
  },
  {
    "name": "媒体服务",
    "type": "select",
    "proxies": [
      "🇭🇰香港节点",
      "🇺🇸美国节点",
      "🇯🇵日本节点",
      "🇸🇬狮城节点",
      "🇨🇳台湾节点",
      "🇭🇰香港IEPL",
      "🇺🇸美国IEPL",
      "🇸🇬狮城IEPL",
      "🇯🇵日本IEPL",
      "🇨🇳台湾IEPL",
      "延迟选优",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/tiktok.svg"
  },
  {
    "name": "AI节点",
    "type": "select",
    "proxies": [
      "🇺🇸美国节点",
      "🇯🇵日本节点",
      "🇸🇬狮城节点",
      "🇨🇳台湾节点",
      "🇺🇸美国IEPL",
      "🇸🇬狮城IEPL",
      "🇯🇵日本IEPL",
      "🇨🇳台湾IEPL",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/claude.svg"
  },
  {
    "name": "谷歌服务",
    "type": "select",
    "proxies": [
      "节点选择",
      "延迟选优",
      "🇭🇰香港节点",
      "🇺🇸美国节点",
      "🇯🇵日本节点",
      "🇸🇬狮城节点",
      "🇨🇳台湾节点",
      "🇭🇰香港IEPL",
      "🇺🇸美国IEPL",
      "🇸🇬狮城IEPL",
      "🇯🇵日本IEPL",
      "🇨🇳台湾IEPL",
      "全局直连",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/google.svg"
  },
  {
    "name": "微软服务",
    "type": "select",
    "proxies": [
      "全局直连",
      "延迟选优",
      "节点选择",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/microsoft.svg"
  },
  {
    "name": "苹果服务",
    "type": "select",
    "proxies": [
      "全局直连",
      "延迟选优",
      "节点选择",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/apple.svg"
  },
  {
    "name": "漏网之鱼",
    "type": "select",
    "proxies": [
      "延迟选优",
      "节点选择",
      "🇭🇰香港节点",
      "🇺🇸美国节点",
      "🇯🇵日本节点",
      "🇸🇬狮城节点",
      "🇨🇳台湾节点",
      "🇭🇰香港IEPL",
      "🇺🇸美国IEPL",
      "🇸🇬狮城IEPL",
      "🇯🇵日本IEPL",
      "🇨🇳台湾IEPL",
      "故障转移",
      "负载均衡(散列)"
    ],
    "filter": "^(?!.*(官网|到期|剩余流量|测试|dns|PRO|IEPL|X)).*$",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/fish.svg"
  },
  {
    "name": "延迟选优",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "tolerance": 50,
    "filter": "(?i)^(?!.*(官网|到期|剩余流量|测试|dns|PRO|IEPL|X))",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/speed.svg"
  },
  {
    "name": "故障转移",
    "include-all": true,
    "type": "fallback",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "filter": "(?i)^(?!.*(官网|到期|剩余流量|港|HK|Hong ?Kong|🇭🇰|台湾|TW|Tai ?Wan|日本|JP|Japan|🇯🇵|新加坡|SG|Singapore|🇸🇬|美国|US|USA|United ?States|🇺🇸))",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/ambulance.svg"
  },
  {
    "name": "负载均衡(散列)",
    "include-all": true,
    "type": "load-balance",
    "strategy": "consistent-hashing",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "filter": "(?i)^(?!.*(官网|到期|剩余流量|测试|pro|IEPL|X))",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/merry_go.svg"
  },
  {
    "name": "负载均衡(轮询)",
    "include-all": true,
    "type": "load-balance",
    "strategy": "round-robin",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "filter": "(?i)^(?!.*(官网|到期|剩余流量|pro|IEPL|X))",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/merry_go.svg"
  },
  {
    "name": "🇭🇰香港节点",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)港|HK|Hong ?Kong|🇭🇰",
    "exclude-filter": "(?i)IEPL|PRO|X",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/hk.svg"
  },
  {
    "name": "🇭🇰香港IEPL",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)(港|HK|Hong ?Kong|🇭🇰).*(IEPL|PRO|X)",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/hk.svg"
  },
  {
    "name": "🇨🇳台湾节点",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)台|TW|Tai ?Wan",
    "exclude-filter": "(?i)IEPL|PRO|X",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/tw.svg"
  },
  {
    "name": "🇨🇳台湾IEPL",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)(台|TW|Tai ?Wan).*(IEPL|PRO|X)",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/tw.svg"
  },
  {
    "name": "🇯🇵日本节点",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)日本|JP|Japan|🇯🇵",
    "exclude-filter": "(?i)IEPL|PRO|X",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/jp.svg"
  },
  {
    "name": "🇯🇵日本IEPL",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)(日本|JP|Japan|🇯🇵).*(IEPL|PRO|X)",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/jp.svg"
  },
  {
    "name": "🇸🇬狮城节点",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)新加坡|SG|Singapore|🇸🇬",
    "exclude-filter": "(?i)IEPL|PRO|X",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/sg.svg"
  },
  {
    "name": "🇸🇬狮城IEPL",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)(新加坡|SG|Singapore|🇸🇬).*(IEPL|PRO)",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/sg.svg"
  },
  {
    "name": "🇺🇸美国节点",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)美国|US|USA|United ?States|🇺🇸",
    "exclude-filter": "(?i)IEPL|PRO|X",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/us.svg"
  },
  {
    "name": "🇺🇸美国IEPL",
    "include-all": true,
    "type": "url-test",
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)(美国|US|USA|United ?States|🇺🇸).*(IEPL|PRO)",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/us.svg"
  },
  {
    "name": "全局直连",
    "type": "select",
    "proxies": [
      "DIRECT"
    ],
    "hidden": true,
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/link.svg"
  },
  {
    "name": "广告过滤",
    "type": "select",
    "proxies": [
      "REJECT",
      "DIRECT"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/block.svg"
  }
];

const ruleProviderCommon = {
  "type": "http",
  "format": "yaml",
  "interval": 259200
};

const ruleProviders = {
  "icloud": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/icloud.txt",
    "path": "./ruleset/loyalsoldier/icloud.yaml"
  },
  "apple": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/apple.txt",
    "path": "./ruleset/loyalsoldier/apple.yaml"
  },
  "direct": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/direct.txt",
    "path": "./ruleset/loyalsoldier/direct.yaml"
  },
  "private": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/private.txt",
    "path": "./ruleset/loyalsoldier/private.yaml"
  },
  "cncidr": {
    ...ruleProviderCommon,
    "behavior": "ipcidr",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/cncidr.txt",
    "path": "./ruleset/loyalsoldier/cncidr.yaml"
  },
  "lancidr": {
    ...ruleProviderCommon,
    "behavior": "ipcidr",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/lancidr.txt",
    "path": "./ruleset/loyalsoldier/lancidr.yaml"
  },
  "applications": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/applications.txt",
    "path": "./ruleset/loyalsoldier/applications.yaml"
  },
  "proxy": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/proxy.txt",
    "path": "./ruleset/loyalsoldier/proxy.yaml"
  },
  "reject": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/reject.txt",
    "path": "./ruleset/loyalsoldier/reject.yaml"
  },
  "AI": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "format": "text",
    "url": "https://raw.githubusercontent.com/iab0x00/ProxyRules/main/Rule/AI.txt",
    "path": "./ruleset/iab0x00/AI.txt"
  },
  "Cloudflare_No_Resolve": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Cloudflare/Cloudflare_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/cloudflare_no_resolve.yaml"
  },
  "Facebook_No_Resolve": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Facebook/Facebook_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/facebook_no_resolve.yaml"
  },
  "Google_No_Resolve": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Google/Google_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/google_no_resolve.yaml"
  },
  "MEGA_No_Resolve": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/MEGA/MEGA_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/mega_no_resolve.yaml"
  },
  "Microsoft": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Microsoft/Microsoft.yaml",
    "path": "./ruleset/blackmatrix7/microsoft.yaml"
  },
  "Mozilla": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Mozilla/Mozilla.yaml",
    "path": "./ruleset/blackmatrix7/mozilla.yaml"
  },
  "PikPak": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/PikPak/PikPak.yaml",
    "path": "./ruleset/blackmatrix7/pikpak.yaml"
  },
  "TikTok": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/TikTok/TikTok.yaml",
    "path": "./ruleset/blackmatrix7/tiktok.yaml"
  },
  "telegramcidr": {
    ...ruleProviderCommon,
    "behavior": "ipcidr",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/telegramcidr.txt",
    "path": "./ruleset/loyalsoldier/telegramcidr.yaml"
  },
  "Telegram_No_Resolve": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Telegram/Telegram_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/telegram_no_resolve.yaml"
  },
  "Twitter_No_Resolve": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Twitter/Twitter_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/twitter_no_resolve.yaml"
  },
  "Twitch_No_Resolve": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Twitch/Twitch_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/twitch_no_resolve.yaml"
  },
  "Youtube_No_Resolve": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/YouTube/YouTube_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/youtube_no_resolve.yaml"
  }
};

const rules = [
  "DOMAIN-SUFFIX,hero-sms.com,DIRECT",
  "DOMAIN,v2rayse.com,节点选择",
  "RULE-SET,reject,广告过滤",
  "RULE-SET,applications,DIRECT",
  "RULE-SET,private,DIRECT",
  "RULE-SET,AI,AI节点",
  "RULE-SET,Cloudflare_No_Resolve,负载均衡(散列),no-resolve",
  "RULE-SET,Facebook_No_Resolve,媒体服务,no-resolve",
  "RULE-SET,Google_No_Resolve,谷歌服务,no-resolve",
  "RULE-SET,MEGA_No_Resolve,媒体服务,no-resolve",
  "RULE-SET,Microsoft,微软服务",
  "RULE-SET,Mozilla,负载均衡(散列)",
  "RULE-SET,PikPak,媒体服务",
  "RULE-SET,TikTok,媒体服务",
  "RULE-SET,Telegram_No_Resolve,电报消息,no-resolve",
  "RULE-SET,telegramcidr,电报消息,no-resolve",
  "RULE-SET,Twitter_No_Resolve,媒体服务,no-resolve",
  "RULE-SET,Twitch_No_Resolve,媒体服务,no-resolve",
  "RULE-SET,Youtube_No_Resolve,媒体服务,no-resolve",
  "RULE-SET,icloud,苹果服务",
  "RULE-SET,apple,苹果服务",
  "RULE-SET,proxy,节点选择",
  "RULE-SET,direct,DIRECT",
  "RULE-SET,lancidr,DIRECT",
  "RULE-SET,cncidr,DIRECT",
  "GEOIP,LAN,DIRECT,no-resolve",
  "GEOIP,CN,DIRECT,no-resolve",
  "MATCH,漏网之鱼"
];
