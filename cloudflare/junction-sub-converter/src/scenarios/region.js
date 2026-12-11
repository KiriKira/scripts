import { subnetRules } from '../emitter.js';
import { REGIONS, REGION_PREFIX } from '../regions.js';
export const requires = ['privateRules', 'tailnet'];
const ordered = rules => [...rules].sort((a, b) => (a.scenarioOrder ?? Infinity) - (b.scenarioOrder ?? Infinity));
// Travel blocks keyed on the device region, derived from the base rule modules.
export default function region(blocks, { regions = REGIONS, homePolicy = 'Tailnet', policy = 'DIRECT' } = {}) {
  return regions.flatMap(({ code, keep = [] }) => {
    const scope = `${REGION_PREFIX}:${code}`;
    return [
      ...subnetRules(ordered(blocks.tailnet), { scope, policy: homePolicy }),
      ...keep.flatMap(name => subnetRules(blocks[name] || [], { scope, fold: true })),
      { id: `${scope}:fallback`, kind: 'subnet', values: [scope], policy },
    ];
  });
}
