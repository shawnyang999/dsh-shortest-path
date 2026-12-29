window.__ModuleLoader__.load({
  id: '@local/shortest-path',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    function PanelIcon(props) {
      const size = props && props.size ? props.size : 20;
      const active = !!(props && props.active);
      return h('svg', {
        viewBox: '0 0 24 24', width: size, height: size, 'aria-hidden': true,
        style: { display: 'block' },
      }, h('path', {
        d: 'M13 2 L4.5 13.5 H10 L8.5 22 L19 9.5 H12.5 Z',
        fill: active ? 'var(--dsw-alias-text-primary, #247bbf)' : 'var(--dsw-alias-text-secondary, #8a8f98)',
      }));
    }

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
      '耗时：',
      '结果：（关键 stdout 末尾或最终产物路径）',
      '报错：（失败时才写，原始报错精简版）',
    ];

    function Panel() {
      return h('div', {
        style: {
          height: '100%', overflow: 'auto', padding: '32px 40px',
          color: 'var(--dsw-alias-text-primary, inherit)',
          background: 'var(--dsw-alias-bg-base, transparent)',
          fontSize: 14, lineHeight: 1.8,
        },
      },
        h('h1', { style: { fontSize: 22, margin: '0 0 4px' } }, '最短路径交付'),
        h('p', { style: { margin: '0 0 24px', color: 'var(--dsw-alias-text-secondary, #8a8f98)' } },
          '用最短路径完成任务并交付结果。'),
        h('h2', { style: { fontSize: 16, margin: '0 0 8px' } }, '执行规则'),
        h('ol', { style: { margin: '0 0 24px', paddingLeft: 22 } },
          RULES.map((t, i) => h('li', { key: i, style: { marginBottom: 6 } }, t))),
        h('h2', { style: { fontSize: 16, margin: '0 0 8px' } }, '输出格式（严格遵守）'),
        h('ul', { style: { margin: '0 0 24px', paddingLeft: 22, listStyle: 'none' } },
          FORMAT.map((t, i) => h('li', { key: i, style: { marginBottom: 4, fontFamily: 'monospace' } }, '- ' + t))),
        h('p', { style: { color: 'var(--dsw-alias-text-secondary, #8a8f98)' } },
          '除以上四项外不要输出其他内容。'));
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: 'shortest-path', order: 30, label: () => '最短路径',
        }, PanelIcon));
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: 'shortest-path',
        }, Panel));
      },
    };
  },
});
