import * as anthropic from './anthropic.js';
import * as googlebackup from './googlebackup.js';
import * as ai from './ai.js';
import * as china from './china.js';
import * as media from './media.js';
import * as tailnet from './tailnet.js';
import * as apps from './apps.js';
import * as final from './final.js';
import * as synopsys from '../scenarios/synopsys.js';
import * as home from '../scenarios/home.js';
import * as region from '../scenarios/region.js';
import { enabled, FULL_FEATURES } from '../features.js';
const modules = { anthropic, googlebackup, ai, china, media, tailnet, apps, final };
export const blocks = Object.fromEntries(Object.entries(modules).map(([name, module]) => [name, module.default]));
export function buildRules(options = {}, features = FULL_FEATURES) {
  const active = Object.fromEntries(Object.entries(modules).map(([name, module]) => [name,
    enabled(module.requires, features) ? module.default.filter(rule => enabled(rule.requires, features)) : [],
  ]));
  // The registry controls ordering; capability ownership lives in each module.
  // 顺序：具体 WiFi 场景（SSID）→ 出口国家块（EGRESS-COUNTRY）→ 通用规则 → FINAL。
  // 公司/酒店 Wi-Fi 常自带透明出口（Synopsys 的 Wi-Fi 从日本出去），出口国家会被判错；
  // 而地区块以 `SUBNET,EGRESS-COUNTRY:xx,DIRECT` 兜底，排在前面就会把整段场景规则吞掉。
  // 物理上连着的网络比探测出来的国家更具体，所以所有 SSID 场景一律排在地区块之前。
  const registry = [
    { ...synopsys, derive: true, options: options.synopsys },
    { ...home, derive: true, options: options.home },
    { ...region, derive: true, options: options.region },
    { default: active.anthropic },
    { default: active.googlebackup },
    ...['tailnet', 'apps', 'china', 'ai', 'media', 'final'].map(name => ({ default: active[name] })),
  ];
  return registry.filter(module => enabled(module.requires, features))
    .flatMap(module => module.derive ? module.default(active, module.options) : module.default);
}
