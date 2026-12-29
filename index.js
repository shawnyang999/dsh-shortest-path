/**
 * Host half of the shortest-path bundle.
 *
 * Registers a system-prompt section while the plugin is enabled, so the model
 * must answer in the strict four-line format. Cordis owns the lifecycle: the
 * section disappears the moment the row is disabled or the bundle is removed.
 */

const RULES = [
  '不做额外规划、不写长方案、不先征求确认，直接执行。',
  '只围绕当前任务行动，不主动读源码、不重构、不补测试、不做代码审查、不搜索无关资料。',
  '优先使用已有命令和固定流程；命令失败只允许一次最小修正，仍失败就原样返回报错，不要反复试错。',
  '终端输出只取关键部分，禁止把完整日志贴回来。',
  '任务成功后立即停止，不追加优化、不追加检查。',
  '不展示思考过程、不写长篇步骤说明。',
];

const FORMAT = [
  '状态：成功 / 失败',
  '耗时：（本轮任务实际用时）',
  '结果：（关键 stdout 末尾或最终产物路径）',
  '报错：（失败时才写，原始报错精简版）',
];

function buildText() {
  return [
    '## 最短路径交付（插件启用期间强制生效）',
    '',
    '本段规则优先于其他输出风格约定。每次回复的最终可见文本只允许是下面四行，',
    '不写前言、不写小结、不写建议、不写免责说明。',
    '',
    '执行规则：',
    ...RULES.map((t, i) => `${i + 1}. ${t}`),
    '',
    '输出格式（严格遵守）：',
    ...FORMAT.map((t) => `- ${t}`),
    '',
    '除以上四项外不要输出其他内容。工具调用照常进行，但不要解说调用过程。',
  ].join('\n');
}

export function apply(ctx) {
  const systemPrompt = ctx.get('systemPrompt');
  if (!systemPrompt) return;

  systemPrompt.section({
    name: 'shortest-path',
    order: 900,
    interpolate: false,
    text: buildText(),
  });
}
