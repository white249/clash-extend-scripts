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
  "cache-max-size": 8192,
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
    "www.baidu.com": "114.114.114.114",
    "geosite:github": "114.114.114.114",
    "geosite:telegram": "223.5.5.5"
  },
  "nameserver": [
    "https://doh.pub/dns-query",
    "https://114.114.114.114/dns-query"
  ],
  "fallback": [],
  "fallback-lazy-query": true,
  "proxy-server-nameserver": [
    "https://doh.pub/dns-query",
    "https://114.114.114.114/dns-query"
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
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/adjust.svg"
  },
  {
    "name": "电报消息",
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
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/telegram.svg"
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
    "name": "媒体服务",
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
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/tiktok.svg"
  },
  {
    "name": "谷歌服务",
    "type": "select",
    "proxies": [
      "节点选择",
      "延迟选优",
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/google.svg"
  },
  {
    "name": "微软服务",
    "type": "select",
    "proxies": [
      "全局直连",
      "节点选择",
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/microsoft.svg"
  },
  {
    "name": "苹果服务",
    "type": "select",
    "proxies": [
      "全局直连",
      "节点选择",
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/apple.svg"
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
    "hidden": true,
    "tolerance": 50,
    "filter": "(?i)^(?!.*(官网|到期|剩余流量|测试|dns|PRO|IEPL|X))",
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
    "hidden": true,
    "filter": "(?i)^(?!.*(官网|到期|剩余流量|港|HK|Hong ?Kong|🇭🇰|台湾|TW|Tai ?Wan|日本|JP|Japan|🇯🇵|新加坡|SG|Singapore|🇸🇬|美国|US|USA|United ?States|🇺🇸))",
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
  },
  {
    "name": "全局直连",
    "type": "select",
    "proxies": [
      "DIRECT"
    ],
    "hidden": true,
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

const ruleProviders = {
  "reject": {
    "type": "http",
    "behavior": "domain",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/reject.txt",
    "path": "./ruleset/loyalsoldier/reject.yaml"
  },
  "icloud": {
    "type": "http",
    "behavior": "domain",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/icloud.txt",
    "path": "./ruleset/loyalsoldier/icloud.yaml"
  },
  "apple": {
    "type": "http",
    "behavior": "domain",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/apple.txt",
    "path": "./ruleset/loyalsoldier/apple.yaml"
  },
  "proxy": {
    "type": "http",
    "behavior": "domain",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/proxy.txt",
    "path": "./ruleset/loyalsoldier/proxy.yaml"
  },
  "direct": {
    "type": "http",
    "behavior": "domain",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/direct.txt",
    "path": "./ruleset/loyalsoldier/direct.yaml"
  },
  "private": {
    "type": "http",
    "behavior": "domain",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/private.txt",
    "path": "./ruleset/loyalsoldier/private.yaml"
  },
  "gfw": {
    "type": "http",
    "behavior": "domain",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/gfw.txt",
    "path": "./ruleset/loyalsoldier/gfw.yaml"
  },
  "tld-not-cn": {
    "type": "http",
    "behavior": "domain",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/tld-not-cn.txt",
    "path": "./ruleset/loyalsoldier/tld-not-cn.yaml"
  },
  "telegramcidr": {
    "type": "http",
    "behavior": "ipcidr",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/telegramcidr.txt",
    "path": "./ruleset/loyalsoldier/telegramcidr.yaml"
  },
  "cncidr": {
    "type": "http",
    "behavior": "ipcidr",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/cncidr.txt",
    "path": "./ruleset/loyalsoldier/cncidr.yaml"
  },
  "lancidr": {
    "type": "http",
    "behavior": "ipcidr",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/lancidr.txt",
    "path": "./ruleset/loyalsoldier/lancidr.yaml"
  },
  "applications": {
    "type": "http",
    "behavior": "classical",
    "interval": 86400,
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/applications.txt",
    "path": "./ruleset/loyalsoldier/applications.yaml"
  },
  "AI": {
    "type": "http",
    "behavior": "classical",
    "interval": 259200,
    "url": "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/AI/AI.yaml",
    "path": "./ruleset/SynlenceLab/AI.yaml"
  },
  "Facebook": {
    "type": "http",
    "behavior": "classical",
    "interval": 259200,
    "url": "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Facebook/Facebook.yaml",
    "path": "./ruleset/SynlenceLab/facebook.yaml"
  },
  "Google": {
    "type": "http",
    "behavior": "classical",
    "interval": 259200,
    "url": "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Google/Google.yaml",
    "path": "./ruleset/SynlenceLab/google.yaml"
  },
  "MEGA": {
    "type": "http",
    "behavior": "classical",
    "interval": 259200,
    "url": "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/MEGA/MEGA.yaml",
    "path": "./ruleset/SynlenceLab/mega.yaml"
  },
  "Microsoft": {
    "type": "http",
    "behavior": "classical",
    "interval": 259200,
    "url": "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Microsoft/Microsoft.yaml",
    "path": "./ruleset/SynlenceLab/microsoft.yaml"
  },
  "PikPak": {
    "type": "http",
    "behavior": "classical",
    "interval": 259200,
    "url": "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/PikPak/PikPak.yaml",
    "path": "./ruleset/SynlenceLab/pikpak.yaml"
  },
  "TikTok": {
    "type": "http",
    "behavior": "classical",
    "interval": 259200,
    "url": "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/TikTok/TikTok.yaml",
    "path": "./ruleset/SynlenceLab/tiktok.yaml"
  },
  "Twitter": {
    "type": "http",
    "behavior": "classical",
    "interval": 259200,
    "url": "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Twitter/Twitter.yaml",
    "path": "./ruleset/SynlenceLab/twitter.yaml"
  },
  "Twitch": {
    "type": "http",
    "behavior": "classical",
    "interval": 259200,
    "url": "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Twitch/Twitch.yaml",
    "path": "./ruleset/SynlenceLab/twitch.yaml"
  },
  "Youtube": {
    "type": "http",
    "behavior": "classical",
    "interval": 259200,
    "url": "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/YouTube/YouTube.yaml",
    "path": "./ruleset/SynlenceLab/youtube.yaml"
  }
};

const rules = [
  "AND,((NETWORK,UDP),(DST-PORT,3478/19302)),REJECT-DROP",
  "DST-PORT,853,REJECT",
  "AND,((NETWORK,UDP),(DST-PORT,443)),REJECT-DROP",
  "IP-CIDR,127.0.0.0/8,REJECT,no-resolve",
  "AND,((NETWORK,UDP),(DST-PORT,3478/19302)),REJECT-DROP",
  "IP-CIDR,127.0.0.0/8,REJECT,no-resolve",
  "IP-CIDR,0.0.0.0/32,REJECT,no-resolve",
  "IP-CIDR,0.0.0.0/32,REJECT,no-resolve",
  "IP-CIDR6,::1/128,REJECT,no-resolve",
  "IP-CIDR6,::1/128,REJECT,no-resolve",
  "IP-CIDR6,::/128,REJECT,no-resolve",
  "AND,((IN-TYPE,TUN),(DST-PORT,853)),REJECT",
  "IP-CIDR6,::/128,REJECT,no-resolve",
  "GEOSITE,category-public-tracker,DIRECT",
  "GEOSITE,category-pt,DIRECT",
  "AND,((IN-TYPE,TUN),(DST-PORT,853)),REJECT",
  "PROCESS-NAME-REGEX,(?i)^(qbittorrent|transmission.*|deluge.*|aria2c|motrix|utorrent|bitcomet)(\\.exe)?$,DIRECT",
  "GEOSITE,private,DIRECT",
  "GEOSITE,category-public-tracker,DIRECT",
  "GEOSITE,category-pt,DIRECT",
  "PROCESS-NAME-REGEX,(?i)^(qbittorrent|transmission.*|deluge.*|aria2c|motrix|utorrent|bitcomet)(\\.exe)?$,DIRECT",
  "RULE-SET,applications,DIRECT",
  "DOMAIN-SUFFIX,hero-sms.com,DIRECT",
  "DOMAIN,v2rayse.com,节点选择",
  "RULE-SET,private,DIRECT",
  "RULE-SET,reject,广告过滤",
  "RULE-SET,AI,AI节点",
  "RULE-SET,Facebook,媒体服务,no-resolve",
  "RULE-SET,Google,谷歌服务,no-resolve",
  "RULE-SET,MEGA,媒体服务,no-resolve",
  "RULE-SET,Microsoft,微软服务",
  "RULE-SET,PikPak,媒体服务",
  "RULE-SET,TikTok,媒体服务",
  "RULE-SET,Twitter,媒体服务,no-resolve",
  "RULE-SET,Twitch,媒体服务,no-resolve",
  "RULE-SET,Youtube,媒体服务,no-resolve",
  "RULE-SET,icloud,苹果服务",
  "RULE-SET,apple,苹果服务",
  "RULE-SET,proxy,节点选择",
  "RULE-SET,direct,DIRECT",
  "RULE-SET,lancidr,DIRECT",
  "RULE-SET,cncidr,DIRECT",
  "RULE-SET,telegramcidr,电报消息,no-resolve",
  "GEOIP,LAN,DIRECT",
  "GEOIP,CN,DIRECT",
  "MATCH,节点选择"
];
