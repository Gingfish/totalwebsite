tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'sans-serif'
        ]
      },
      colors: {
        canvas: '#09090B',
        surface: '#111114',
        surfaceHover: '#151519',
        borderSubtle: '#27272A',
        borderHover: '#52525B'
      }
    }
  }
};

/*
========================================================================
  站点数据配置区 (SITE_CONFIG)
  说明：只需修改下方配置对象即可更新团队信息、成员博客与产品列表。
========================================================================
*/
const SITE_CONFIG = {
  // 1. 团队基础信息与右上角联系入口
  team: {
    name: "Whaleisland",
    tagline: "两名独立创作者，构建实用工具、游戏与个人写作。",
    contacts: [
      {
        label: "GitHub",
        url: "https://github.com/your-team",
        type: "github" // 支持 "github" | "email" | "x"
      },
      {
        label: "Email",
        url: "mailto:hello@example.com",
        type: "email"
      }
    ]
  },

  // 2. 团队成员配置（严格保持 2 人对称展示）
  // - avatarUrl 留空时自动使用 initials 作为极简首字母头像
  // - blogUrl 点击整张卡片将在新标签页打开
  members: [
    {
      name: "Gin",
      initials: "G",
      avatarUrl: "",
      bio: "维护个人博客 blog.codegin.top，记录技术实践与独立产品开发，主导开发股票行情网站等多个在线产品。",
      tags: ["全栈开发", "金融数据", "产品设计", "独立开发"],
      blogUrl: "https://blog.codegin.top",
      blogLabel: "Blog"
    },
    {
      name: "cat",
      initials: "C",
      avatarUrl: "",
      bio: "在个人博客 cat.codegin.top 分享日常思考与创作笔记，关注交互体验与轻量 Web 应用。",
      tags: ["个人写作", "前端交互", "日常思考", "独立开发"],
      blogUrl: "https://cat.codegin.top",
      blogLabel: "Blog"
    }
  ],

  // 3. 产品矩阵配置（可自由增删产品对象）
  // - status: "online" (在线绿点) | "building" (开发中琥珀点) | "planned" (预留/规划中灰点)
  // - url 留空 ("") 时卡片显示为预留占位状态，不可点击跳转
  products: [
    {
      name: "股票行情网站",
      status: "online",
      statusText: "在线",
      owner: "Gin 主导",
      description: "实时股票行情与盘面数据看板，提供个股走势、板块异动与多周期趋势对比，帮助快速掌握市场动态。",
      category: "金融数据 · 实用工具",
      url: "https://cash.codegin.top",
      ctaLabel: "访问网站"
    },
    {
      name: "小游戏网站",
      status: "online",
      statusText: "在线",
      owner: "Gin 主导",
      description: "面向浏览器即开即玩的轻量小游戏合集，注重手感反馈、极简规则与零门槛的碎片化娱乐体验。",
      category: "网页游戏 · 交互体验",
      url: "https://game.codegin.top",
      ctaLabel: "开始游玩"
    },
    {
      name: "低压配电工具网站",
      status: "online",
      statusText: "在线",
      owner: "Cat 主导",
      description: "低压配电工具站,面向选型等困难的用户",
      category: "配电工具 · 实用工具",
      url: "https://gingfish.github.io/Elcchoose",
      ctaLabel: "访问网站"
    }
  ]
};
