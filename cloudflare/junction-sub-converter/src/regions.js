// 按「直连出口所在国家」改路由。EGRESS-COUNTRY 是 Junction 的 SUBNET 表达式扩展键
// （extensions.md）：出口确认之前为未知，未知时规则跳过，配置退回国内基线。
// 每个地区的块都以 tailnet（回家）规则开头，其余例外按 keep 顺序排在兜底之前。
export const REGIONS = [
  // 日本：除了回家继续走 Tailnet，其余一律直连
  { code: 'JP', keep: [] },
  // 香港：在日本的基础上，Anthropic 与 AI 规则按国内的方式走各自的组
  { code: 'HK', keep: ['anthropic', 'ai'] },
];
