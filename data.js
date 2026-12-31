/* ===========================================================
   WeiDrive 数据源 —— 直接修改这里即可，无需改动页面逻辑
   说明：占位笔记以「规划/示例」开头，正式素材可随时替换
   =========================================================== */

const SITE = {
  profile: {
    name: "WeiDrive",
    handle: "weidrive",
    intro: "AI 玩家 / 数码折腾党 / 独立开发者"
  },

  /* 收藏的链接：category 用于分类筛选，tags 用于搜索 */
  links: [
    /* AI 模型 */
    { title: "OpenAI", url: "https://openai.com/", desc: "GPT 系列模型与 API 文档，日常调用主力。", category: "AI 模型", tags: ["gpt", "api", "官方"], letter: "AI", hue: 45 },
    { title: "Anthropic Claude", url: "https://www.anthropic.com/", desc: "Claude 系列模型与提示工程最佳实践。", category: "AI 模型", tags: ["claude", "api"], letter: "A", hue: 46 },
    { title: "Google Gemini", url: "https://gemini.google.com/", desc: "Gemini 多模态模型与 Vertex AI 平台。", category: "AI 模型", tags: ["gemini", "多模态"], letter: "G", hue: 42 },
    { title: "DeepSeek", url: "https://www.deepseek.com/", desc: "开源权重与推理模型，性价比很高。", category: "AI 模型", tags: ["deepseek", "开源"], letter: "DS", hue: 25 },
    { title: "Kimi", url: "https://www.kimi.com/", desc: "月之暗面长上下文对话助手。", category: "AI 模型", tags: ["kimi", "长上下文"], letter: "K", hue: 38 },
    { title: "智谱 GLM", url: "https://chatglm.cn/", desc: "GLM 系列开源模型与开放平台。", category: "AI 模型", tags: ["glm", "开源", "chatglm"], letter: "GLM", hue: 15 },

    /* AI 技术分享 */
    { title: "Hugging Face", url: "https://huggingface.co/", desc: "模型、数据集与 Spaces 的主阵地。", category: "AI 技术分享", tags: ["模型", "开源", "community"], letter: "HF", hue: 46 },
    { title: "Lilian Weng", url: "https://lilianweng.github.io/", desc: "agent、RLHF、扩散模型等深度综述博客。", category: "AI 技术分享", tags: ["博客", "综述", "agent"], letter: "LW", hue: 20 },
    { title: "Papers with Code", url: "https://paperswithcode.com/", desc: "论文 + 代码 + 排行榜，追踪 SOTA。", category: "AI 技术分享", tags: ["论文", "榜单"], letter: "PC", hue: 44 },
    { title: "机器之心", url: "https://www.jiqizhixin.com/", desc: "中文 AI 资讯与解读，更新很快。", category: "AI 技术分享", tags: ["中文", "资讯"], letter: "机", hue: 22 },
    { title: "arXiv", url: "https://arxiv.org/list/cs.AI/recent", desc: "cs.AI 最新论文列表，前沿第一手。", category: "AI 技术分享", tags: ["论文", "预印本"], letter: "ar", hue: 30 },

    /* AI 技能 */
    { title: "DeepLearning.AI 短课程", url: "https://www.deeplearning.ai/short-courses/", desc: "吴恩达团队的提示工程、RAG、智能体课程。", category: "AI 技能", tags: ["课程", "prompt", "agent"], letter: "DL", hue: 38 },
    { title: "Learn Prompting", url: "https://learnprompting.org/", desc: "系统学提示工程的免费教程站。", category: "AI 技能", tags: ["prompt", "教程"], letter: "LP", hue: 28 },
    { title: "Datawhale", url: "https://github.com/datawhalechina", desc: "中文开源学习组织，动手学系列。", category: "AI 技能", tags: ["中文", "开源", "教程"], letter: "DW", hue: 50 },
    { title: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/zh", desc: "提示工程指南，中英双版方法论合集。", category: "AI 技能", tags: ["prompt", "方法论"], letter: "PG", hue: 48 },

    /* 工作流 / AI Agent（workbuddy） */
    { title: "n8n", url: "https://n8n.io/", desc: "可视化自动化工作流，可接几乎所有 API。", category: "工作流 / AI Agent", tags: ["自动化", "agent", "workflow"], letter: "n8", hue: 35 },
    { title: "Dify", url: "https://dify.ai/", desc: "开源 LLM 应用开发平台：RAG + 工作流。", category: "工作流 / AI Agent", tags: ["rag", "开源", "agent"], letter: "D", hue: 40 },
    { title: "Coze 扣子", url: "https://www.coze.com/", desc: "字节出品的智能体搭建与插件生态。", category: "工作流 / AI Agent", tags: ["bot", "插件", "中文"], letter: "Co", hue: 10 },
    { title: "ComfyUI", url: "https://comfy.org/", desc: "节点式图像生成工作流，玩法上限极高。", category: "工作流 / AI Agent", tags: ["图像", "节点", "工作流"], letter: "C", hue: 18 },
    { title: "Make", url: "https://www.make.com/", desc: "无代码自动化编排，模板很丰富。", category: "工作流 / AI Agent", tags: ["自动化", "no-code"], letter: "M", hue: 32 },

    /* 5G CPE */
    { title: "Qualcomm 5G 平台", url: "https://www.qualcomm.com/products/technology/5g", desc: "骁龙 5G 基带与 CPE 平台资料。", category: "5G CPE", tags: ["5g", "基带", "硬件"], letter: "Q", hue: 45 },
    { title: "Quectel 移远通信", url: "https://www.quectel.com/product/5g/", desc: "主流 5G 模组厂商，模块文档齐全。", category: "5G CPE", tags: ["模组", "硬件"], letter: "QC", hue: 20 },
    { title: "OpenWrt", url: "https://openwrt.org/", desc: "软路由 / CPE 固件折腾的起点。", category: "5G CPE", tags: ["固件", "路由", "openwrt"], letter: "OW", hue: 30 },
    { title: "5G CPE 折腾笔记", url: "https://weidrive.net/", desc: "站内笔记：选购、组网与故障排查（规划中）。", category: "5G CPE", tags: ["笔记", "组网"], letter: "5G", hue: 46 },

    /* 刷机与系统 */
    { title: "XDA Developers", url: "https://xdaforums.com/", desc: "刷机、Root、内核折腾的第一社区。", category: "刷机与系统", tags: ["root", "rom", "社区"], letter: "XD", hue: 22 },
    { title: "Magisk", url: "https://topjohnwu.github.io/Magisk/", desc: "主流 Root 方案，模块生态完善。", category: "刷机与系统", tags: ["root", "模块"], letter: "M", hue: 35 },
    { title: "LineageOS", url: "https://www.lineageos.org/", desc: "最活跃的开源 ROM 项目。", category: "刷机与系统", tags: ["rom", "开源"], letter: "L", hue: 48 },
    { title: "Android 开发者文档", url: "https://developer.android.com/", desc: "系统行为、兼容性与 AOSP 的权威文档。", category: "刷机与系统", tags: ["android", "文档", "aosp"], letter: "AD", hue: 42 },

    /* 手机 */
    { title: "GSMArena", url: "https://www.gsmarena.com/", desc: "机型参数、评测与图库数据库。", category: "手机", tags: ["评测", "数据库"], letter: "GS", hue: 46 },
    { title: "Notebookcheck", url: "https://www.notebookcheck.net/", desc: "性能释放与续航实测，数据很扎实。", category: "手机", tags: ["评测", "性能"], letter: "NB", hue: 44 },

    /* VPN 网络软件与配置 */
    { title: "WireGuard", url: "https://www.wireguard.com/", desc: "现代 VPN 协议，内核级实现，配置极简。", category: "VPN 网络软件与配置", tags: ["vpn", "wireguard", "协议"], letter: "WG", hue: 38 },
    { title: "OpenVPN", url: "https://openvpn.net/", desc: "老牌全平台 VPN 方案，兼容性好。", category: "VPN 网络软件与配置", tags: ["vpn", "openvpn"], letter: "OV", hue: 50 },
    { title: "mihomo（Clash Meta）", url: "https://wiki.metacubex.one/", desc: "Clash 内核：规则、策略组与订阅管理。", category: "VPN 网络软件与配置", tags: ["clash", "分流", "内核"], letter: "mi", hue: 25 },
    { title: "v2rayA", url: "https://v2raya.org/", desc: "图形化多协议客户端，前端友好。", category: "VPN 网络软件与配置", tags: ["v2ray", "gui"], letter: "v2", hue: 40 },
    { title: "Outline by Jigsaw", url: "https://getoutline.org/", desc: "一键部署的 Shadowsocks 服务端。", category: "VPN 网络软件与配置", tags: [" Shadowsocks", "部署"], letter: "OU", hue: 15 },
    { title: "我的 Clash 分流笔记", url: "https://weicloud.work/clash.html", desc: "旧站沉淀：两个开源配置仓库的用法说明。", category: "VPN 网络软件与配置", tags: ["clash", "笔记"], letter: "CV", hue: 10 }
  ],

  /* 公开笔记：link 可留空表示站内笔记 */
  notes: [
    {
      title: "规划：AI 技能路线图（示例占位）",
      excerpt: "想把自己真正用顺的 AI 技能按能力分层：基础（prompt、上下文设计）→ 应用（检索增强、工具调用）→ 工程（多智能体、评估）。每条配一段最小可运行示例，作为本站的长期更新主线。此条为占位笔记，等真实素材补齐后替换。",
      date: "2026-12-26",
      tags: ["AI", "规划", "占位"],
      link: ""
    },
    {
      title: "规划：用 workbuddy 搭一套日常 AI 工作流（示例占位）",
      excerpt: "记录我每天真实在用的自动化链路：邮件/日历触发 → LLM 摘要 → 写入笔记系统 → 推送提醒。工具选型（n8n / Dify / 扣子）与失败教训都会写在这里。此条为占位笔记。",
      date: "2026-12-26",
      tags: ["workbuddy", "自动化", "占位"],
      link: ""
    },
    {
      title: "规划：5G CPE 选购与组网笔记（示例占位）",
      excerpt: "从频段（n78/n79）、Sub-6 与毫米波、到 SIM 开通、固件更新与副路由组网，按「买之前看什么 / 装的时候做什么 / 出问题怎么查」三段写。此条为占位笔记。",
      date: "2026-12-26",
      tags: ["5gcpe", "组网", "占位"],
      link: ""
    },
    {
      title: "规划：刷机与系统折腾入门（示例占位）",
      excerpt: "收录常见机型（含 OPPO 等）的解锁 BL、Root 与刷机思路，以及开放系统（LineageOS 等）的折腾记录；顺带写清风险声明：此操作可能失去保修，动手前先备份。此条为占位笔记。",
      date: "2026-12-26",
      tags: ["刷机", "系统", "占位"],
      link: ""
    },
    {
      title: "规划：VPN 软件与配置速查（示例占位）",
      excerpt: "按协议分册：WireGuard 最省事、OpenVPN 最兼容、mihomo/Clash 玩分流；每个协议附一段最小可行配置与踩坑清单。此条为占位笔记。",
      date: "2026-12-26",
      tags: ["vpn", "clash", "占位"],
      link: ""
    },
    {
      title: "从 Google Domains 迁移到 Squarespace Domains 的记录",
      excerpt: "2026 年 Google Domains 并入 Squarespace，weidrive.net 跟着转过来：转移期间 DNS 保持解析、到期时间自动平移、迁移后确认 Squarespace 的 DNS 记录管理可用。域名、DNS、静态站点可分离管理这件事值得写下来。",
      date: "2026-12-26",
      tags: ["域名", "squarespace", "迁移"],
      link: ""
    }
  ],

  /* 开源项目（长期关注） */
  projects: [
    { title: "metacubex/mihomo", desc: "Clash 内核：规则引擎与策略组的核心。", url: "https://github.com/metacubex/mihomo", letter: "mi", hue: 25 },
    { title: "2dust/v2rayN", desc: "全平台多协议客户端，配置即开即用。", url: "https://github.com/2dust/v2rayN", letter: "v2", hue: 40 },
    { title: "topjohnwu/Magisk", desc: "Root 模块生态的事实标准。", url: "https://github.com/topjohnwu/Magisk", letter: "M", hue: 35 },
    { title: "lineageos", desc: "开源 ROM，维护多个机型的每日构建。", url: "https://github.com/lineageos", letter: "L", hue: 48 }
  ],

  /* 联系方式（不展示电子邮件地址） */
  contacts: [
    { type: "link", label: "GitHub", value: "github.com/xiaobingtang", url: "https://github.com/xiaobingtang", hint: "开源与代码", hue: 46 },
    { type: "link", label: "旧站", value: "weicloud.work", url: "https://weicloud.work", hint: "还在运营", hue: 45 },
    { type: "link", label: "RSS", value: "weidrive.net/feed.xml", url: "/feed.xml", hint: "订阅更新", hue: 38 }
  ],

  /* 技能标签 */
  skills: [
    "AI 模型调用与评测", "Prompt 工程", "RAG / 知识库", "AI Agent 编排",
    "n8n / Dify 工作流", "Clash 分流配置", "5G CPE 组网", "刷机与 Root",
    "WireGuard / VPN", "静态站点部署"
  ]
};
