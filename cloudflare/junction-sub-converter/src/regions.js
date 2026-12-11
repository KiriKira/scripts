// 按「设备所在地区」改路由。REGION 是 Junction 的地区判定，规则类型 `REGION,CN` 与
// SUBNET 表达式 `SUBNET,REGION:CN` 两种写法都支持（App 的「所在地区」页会直接给出这两个写法）。
// 它由多项证据投票得出：位置 / 各 SIM 当前注册的网络 / 时区 / 出口探测，所以单个信号出错
// （例如家里路由器的透明代理把出口 IP 带到日本）不会翻盘——实测家里是「中国 14 票 88%，
// 日本 2 票 13%」。
//
// 不用 EGRESS-COUNTRY 的原因：它只看直连出口 IP 一个信号，遇到网络侧透明代理就会误判成
// 节点所在国（历史事故：在家被判成 JP，地区块的 DIRECT 兜底把整段场景规则吞掉）。
//
// REGION 的判定在确认之前为未知，未知时规则跳过，配置退回国内基线。
// 每个地区的块都以 tailnet（回家）规则开头，其余例外按 keep 顺序排在兜底之前。
export const REGION_PREFIX = 'REGION';
export const REGIONS = [
  // 日本：除了回家继续走 Tailnet，其余一律直连
  { code: 'JP', keep: [] },
  // 香港：在日本的基础上，Anthropic 与 AI 规则按国内的方式走各自的组
  { code: 'HK', keep: ['anthropic', 'ai'] },
];
