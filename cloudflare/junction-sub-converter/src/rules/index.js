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
  // SSID 场景必须排在最前：公司 Wi-Fi 常常自带透明出口（Synopsys 的 Wi-Fi 从日本出去），
  // 若 EGRESS-COUNTRY 块在前，它的 DIRECT 兜底会把整段 Synopsys 规则吞掉。
  // 物理上连着的网络比探测出来的出口国家更具体、更确定，所以 SSID 优先。
  const registry = [
    { ...synopsys, derive: true, options: options.synopsys },
    { ...region, derive: true, options: options.region },
    { default: active.anthropic },
    { default: active.googlebackup },
    { ...home, derive: true, options: options.home },
    ...['tailnet', 'apps', 'china', 'ai', 'media', 'final'].map(name => ({ default: active[name] })),
  ];
  return registry.filter(module => enabled(module.requires, features))
    .flatMap(module => module.derive ? module.default(active, module.options) : module.default);
}
