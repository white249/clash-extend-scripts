function main(config) {
  config["proxy-groups"] = proxyGroups;
  config["rule-providers"] = ruleProviders;
  config["rules"] = rules;

  return config;
}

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
      "全局直连",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/google.svg"
  },
  {
    "name": "微软服务",
    "type": "select",
    "proxies": [
      "延迟选优",
      "节点选择",
      "全局直连",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/microsoft.svg"
  },
  {
    "name": "苹果服务",
    "type": "select",
    "proxies": [
      "延迟选优",
      "节点选择",
      "全局直连",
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
      "故障转移",
      "负载均衡(散列)"
    ],
    "filter": "^(?!.*(官网|到期|剩余流量|测试|dns|PRO|IEPL|X)).*$",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/fish.svg"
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
  "gfw": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/gfw.txt",
    "path": "./ruleset/loyalsoldier/gfw.yaml"
  },
  "tld-not-cn": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/tld-not-cn.txt",
    "path": "./ruleset/loyalsoldier/tld-not-cn.yaml"
  },
  "advertisinglite": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/AdvertisingLite/AdvertisingLite_Classical_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/advertisinglite_classical_no_resolve.yaml"
  },
  "AI": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "format": "text",
    "url": "https://raw.githubusercontent.com/iab0x00/ProxyRules/main/Rule/AI.txt",
    "path": "./ruleset/iab0x00/AI.txt"
  },
  "cloudflare": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Cloudflare/Cloudflare_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/cloudflare_no_resolve.yaml"
  },
  "disqus": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Disqus/Disqus_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/disqus_no_resolve.yaml"
  },
  "duckduckgo": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Duckduckgo/Duckduckgo_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/duckduckgo_no_resolve.yaml"
  },
  "github": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://ghproxy.com/https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/GitHub/Github_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/github_no_resolve.yaml"
  },
  "google": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Google/Google_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/google_no_resolve.yaml"
  },
  "microsoft": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Microsoft/Microsoft_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/microsoft_no_resolve.yaml"
  },
  "mozilla": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Mozilla/Mozilla_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/mozilla_no_resolve.yaml"
  },
  "pikpak": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/PikPak/PikPak_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/pikpak_no_resolve.yaml"
  },
  "tiktok": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/TikTok/TikTok_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/tiktok_no_resolve.yaml"
  },
  "telegram": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Telegram/Telegram_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/telegram_no_resolve.yaml"
  },
  "twitter": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Twitter/Twitter_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/twitter_no_resolve.yaml"
  },
  "twitch": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Twitch/Twitch_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/twitch_no_resolve.yaml"
  },
  "jsdelivr": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Jsdelivr/Jsdelivr_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/jsdelivr_no_resolve.yaml"
  },
  "wikipedia": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Wikipedia/Wikipedia_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/wikipedia_no_resolve.yaml"
  },
  "yandex": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Yandex/Yandex_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/yandex_no_resolve.yaml"
  },
  "youtube": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/YouTube/YouTube_No_Resolve.yaml",
    "path": "./ruleset/blackmatrix7/youtube_no_resolve.yaml"
  }
};

const rules = [
  "DOMAIN-SUFFIX,xyz,DIRECT",
  "DOMAIN-SUFFIX,pro,DIRECT",
  "DOMAIN-SUFFIX,vip,DIRECT",
  "DOMAIN-SUFFIX,141ppv.com,负载均衡(轮询)",
  "DOMAIN-SUFFIX,bitwarden.com,负载均衡(散列)",
  "DOMAIN,dictionary.cambridge.org,负载均衡(散列)",
  "DOMAIN-KEYWORD,readest,DIRECT",
  "DOMAIN-SUFFIX,posthog.com,负载均衡(轮询)",
  "DOMAIN-SUFFIX,hero-sms.com,DIRECT",
  "DOMAIN,v2rayse.com,节点选择",
  "RULE-SET,advertisinglite,广告过滤",
  "RULE-SET,applications,DIRECT",
  "RULE-SET,private,DIRECT",
  "RULE-SET,direct,DIRECT",
  "RULE-SET,lancidr,DIRECT,no-resolve",
  "RULE-SET,cncidr,DIRECT,no-resolve",
  "RULE-SET,AI,AI节点",
  "RULE-SET,cloudflare,延迟选优,no-resolve",
  "RULE-SET,disqus,负载均衡(散列),no-resolve",
  "RULE-SET,duckduckgo,负载均衡(散列),no-resolve",
  "RULE-SET,github,负载均衡(散列),no-resolve",
  "RULE-SET,google,谷歌服务,no-resolve",
  "RULE-SET,microsoft,微软服务,no-resolve",
  "RULE-SET,mozilla,负载均衡(散列),no-resolve",
  "RULE-SET,jsdelivr,负载均衡(散列),no-resolve",
  "RULE-SET,pikpak,媒体服务,no-resolve",
  "RULE-SET,tiktok,媒体服务,no-resolve",
  "RULE-SET,telegram,电报消息,no-resolve",
  "RULE-SET,twitter,媒体服务,no-resolve",
  "RULE-SET,twitch,媒体服务,no-resolve",
  "RULE-SET,wikipedia,负载均衡(轮询),no-resolve",
  "RULE-SET,yandex,延迟选优,no-resolve",
  "RULE-SET,youtube,媒体服务,no-resolve",
  "RULE-SET,icloud,苹果服务",
  "RULE-SET,apple,苹果服务",
  "RULE-SET,proxy,节点选择",
  "RULE-SET,gfw,节点选择",
  "RULE-SET,tld-not-cn,节点选择",
  "GEOIP,LAN,DIRECT",
  "GEOIP,CN,DIRECT",
  "MATCH,漏网之鱼"
];
