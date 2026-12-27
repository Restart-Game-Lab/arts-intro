/**
 * 站点导航与业务链接配置
 *
 * 规则：
 * - 只有提供 href 且未标记 disabled 的条目可点击。
 * - disabled 条目会渲染为不可点击的「规划中」占位符。
 * - 业务服务链接统一使用 HTTPS，并默认在新标签页打开。
 */

export const ACCOUNT_CENTER_URL = 'https://pass.restart.org.cn'

export interface SiteLink {
  label: string
  href?: string
  description?: string
  /** 展示在链接下方的一行小字，例如实际域名 */
  note?: string
  external?: boolean
  disabled?: boolean
}

export interface MenuColumn {
  title: string
  links: SiteLink[]
}

export interface NavMenu {
  columns: MenuColumn[]
  info: {
    eyebrow: string
    title: string
    description: string
  }
}

export interface NavItem extends SiteLink {
  menu?: NavMenu
}

const artsCcin: SiteLink = {
  label: 'ARTS CCIN',
  href: 'https://ccin.restart.org.cn/admin',
  external: true,
  note: 'ccin.restart.org.cn',
}

const artsProxy: SiteLink = {
  label: 'ARTS Proxy',
  href: 'https://proxy.restart.org.cn',
  external: true,
  note: 'proxy.restart.org.cn',
}

const artsDmail: SiteLink = {
  label: 'ARTS D-mail',
  href: 'https://d-mail.restart.org.cn/webmail',
  external: true,
  note: 'd-mail.restart.org.cn',
}

const linguist: SiteLink = {
  label: 'Linguist',
  href: 'https://linguist.restart.org.cn',
  external: true,
  note: 'linguist.restart.org.cn',
}

const zeroTrustLinks = (): SiteLink[] => [
  artsCcin,
  artsProxy,
  artsDmail,
  { label: 'ARTS PKI', disabled: true },
  { label: 'ARTS DNS', disabled: true },
]

const aiNativeLinks = (): SiteLink[] => [
  linguist,
  { label: 'ARTS Amadeus', disabled: true },
  { label: '模型网关', disabled: true },
  { label: '语料与知识库', disabled: true },
  { label: '多语言工作台', disabled: true },
  { label: '调用分析', disabled: true },
]

export const primaryNavigation: NavItem[] = [
  {
    label: '解决方案',
    menu: {
      columns: [
        {
          title: 'Zero Trust',
          links: zeroTrustLinks(),
        },
        {
          title: 'AI Native',
          links: aiNativeLinks(),
        },
      ],
      info: {
        eyebrow: 'SOLUTIONS',
        title: 'Zero Trust 与 AI Native。',
        description: '从身份、代理到 AI 语言服务，都跑在同一张边缘网络上。',
      },
    },
  },
  {
    label: '作品',
    href: '/gadgets/',
  },
  {
    label: '成员',
    href: '/labmems/',
  },
  {
    label: '关于',
    href: '/about/',
  },
]

/**
 * 底栏浮窗栏目：参考大公司站点的 footer 信息架构，按「产品 / 实验室 / 资源 / 即将推出」重组，
 * 不再照搬顶部导航的 Zero Trust / AI Native 分类。
 */
export const footerColumns: { title: string; links: SiteLink[] }[] = [
  {
    title: '产品与服务',
    links: [artsCcin, artsProxy, artsDmail, linguist],
  },
  {
    title: '实验室',
    links: [
      { label: '项目', href: '/projects/' },
      { label: '应用', href: '/gadgets/' },
      { label: '成员', href: '/labmems/' },
      { label: '关于', href: '/about/' },
    ],
  },
  {
    title: '资源与支持',
    links: [
      { label: '文档中心', disabled: true },
      { label: 'API 参考', disabled: true },
      { label: '变更日志', disabled: true },
      { label: '服务状态', disabled: true },
    ],
  },
  {
    title: '即将推出',
    links: [
      { label: 'ARTS PKI', disabled: true },
      { label: 'ARTS DNS', disabled: true },
      { label: 'ARTS Amadeus', disabled: true },
      { label: '模型网关', disabled: true },
      { label: '语料与知识库', disabled: true },
    ],
  },
]

/** 部署与基础设施状态（底栏胶囊展示） */
export const infrastructure = {
  server: {
    label: '部署服务器',
    value: 'CN-PKX-01',
    subtitle: '阿里云',
    detail: 'Beijing · Edge Node',
  },
  cdn: {
    label: '使用CDN',
    subtitle: '腾讯云EO',
    traceUrl: 'https://www.restart.org.cn/cdn-cgi/trace',
    detail: 'EdgeOne · Global Acceleration',
  },
}
