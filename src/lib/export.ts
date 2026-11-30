import type { Expert, Meeting } from '../types';
import { DEPT_BY_KEY } from '../data/experts';

export function formatDate(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`;
}

export function formatTime(ts: number): string {
  const d = new Date(ts);
  const h = d.getHours();
  const m = d.getMinutes();
  const ampm = h < 12 ? '오전' : '오후';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${ampm} ${hh}:${String(m).padStart(2, '0')}`;
}

export function reportToMarkdown(meeting: Meeting, team: Expert[]): string {
  const r = meeting.report;
  const name = (id: string) => team.find((e) => e.id === id)?.name ?? 'AI 직원';
  const lines: string[] = [];
  lines.push(`# ${r.title}`);
  lines.push('');
  lines.push(`> ${r.headline}`);
  lines.push('');
  lines.push(`- 회의 주제: ${meeting.topic}`);
  lines.push(`- 생성일: ${formatDate(meeting.createdAt)} ${formatTime(meeting.createdAt)}`);
  lines.push(`- 참여: ${meeting.participants.map(name).join(', ')}`);
  lines.push(`- 회의 시간: ${r.minuted}분`);
  lines.push('');
  lines.push('## 요약');
  lines.push(r.summary);
  lines.push('');
  lines.push('## 핵심 전략');
  r.strategies.forEach((s, i) => {
    lines.push(`### ${i + 1}. ${s.title}`);
    lines.push(s.desc);
    lines.push('');
    lines.push(`근거: ${s.why}`);
    lines.push(`담당: ${name(s.ownerId)} · ${DEPT_BY_KEY[s.dept].name}`);
    lines.push('');
  });
  lines.push('## 실행 체크리스트');
  (['strategy', 'marketing', 'product'] as const).forEach((dept) => {
    const items = r.checklist.filter((c) => c.dept === dept);
    if (!items.length) return;
    lines.push(`### ${DEPT_BY_KEY[dept].name}`);
    items.forEach((c) => lines.push(`- [${c.done ? 'x' : ' '}] ${c.text} (${name(c.ownerId)})`));
    lines.push('');
  });
  lines.push('## 예상 리스크와 대응');
  r.risks.forEach((x) => {
    lines.push(`- **${x.title}** (${x.level})`);
    lines.push(`  - 왜: ${x.why}`);
    lines.push(`  - 대응: ${x.fix}`);
  });
  lines.push('');
  lines.push('## 다음 단계');
  r.nextSteps.forEach((s) => lines.push(`- ${s.when}: ${s.what} (${name(s.ownerId)})`));
  lines.push('');
  lines.push('## 확인할 지표');
  r.kpis.forEach((k) => lines.push(`- ${k.name}: ${k.target}`));
  lines.push('');
  lines.push('---');
  lines.push('AI 오피스에서 만든 회의 보고서 · https://hw3238.github.io/ai-office/');
  return lines.join('\n');
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* 아래 fallback 시도 */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function downloadFile(name: string, content: string, type: string): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const out: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      out.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) out.push(line);
  return out;
}

const FONT = '"Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif';

/** 공유 카드 PNG 생성 (1080×1350) */
export async function makeShareCard(meeting: Meeting, team: Expert[]): Promise<string> {
  const W = 1080;
  const H = 1350;
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      /* 폰트 로딩 실패해도 계속 진행 */
    }
  }
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('공유 카드를 만들 수 없습니다');

  const r = meeting.report;

  ctx.fillStyle = '#FAF7F2';
  ctx.fillRect(0, 0, W, H);

  const glow = (x: number, y: number, rad: number, color: string) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  };
  glow(90, 60, 380, 'rgba(90,169,255,0.22)');
  glow(1010, 180, 420, 'rgba(255,155,133,0.2)');
  glow(540, 1330, 460, 'rgba(139,124,255,0.18)');

  ctx.fillStyle = '#26242E';
  ctx.font = `900 34px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText('AI', 80, 108);
  const aiW = ctx.measureText('AI ').width;
  ctx.fillStyle = '#8B7CFF';
  ctx.fillText('오피스', 80 + aiW, 108);

  ctx.font = `700 26px ${FONT}`;
  ctx.fillStyle = '#9C9485';
  ctx.fillText('AI 회의 보고서', 80, 152);

  roundRect(ctx, 80, 196, W - 160, 470, 44);
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(80,64,44,0.14)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 16;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  ctx.fillStyle = '#8B7CFF';
  ctx.font = `900 24px ${FONT}`;
  ctx.fillText(meeting.analysis.domainLabel, 124, 260);

  ctx.fillStyle = '#26242E';
  ctx.font = `900 52px ${FONT}`;
  const titleLines = wrap(ctx, r.title, W - 248).slice(0, 2);
  titleLines.forEach((l, i) => ctx.fillText(l, 124, 336 + i * 66));

  ctx.fillStyle = '#4A4757';
  ctx.font = `600 28px ${FONT}`;
  const headLines = wrap(ctx, r.headline, W - 248).slice(0, 3);
  headLines.forEach((l, i) => ctx.fillText(l, 124, 336 + titleLines.length * 66 + 24 + i * 40));

  ctx.fillStyle = '#8E8A99';
  ctx.font = `700 24px ${FONT}`;
  const names = team
    .filter((t) => meeting.participants.includes(t.id))
    .map((t) => t.name)
    .slice(0, 4)
    .join(' · ');
  ctx.fillText(`${formatDate(meeting.createdAt)} · ${r.minuted}분 회의`, 124, 618);
  ctx.font = `600 22px ${FONT}`;
  ctx.fillStyle = '#A9A19A';
  ctx.fillText(names, 124, 652);

  const colors = ['#5AA9FF', '#FF9B85', '#63C9A8'];
  const bgs = ['#EEF6FF', '#FFF2EE', '#EDF9F3'];
  r.strategies.slice(0, 3).forEach((s, i) => {
    const y = 720 + i * 176;
    roundRect(ctx, 80, y, W - 160, 156, 32);
    ctx.fillStyle = bgs[i % bgs.length];
    ctx.fill();
    ctx.beginPath();
    ctx.arc(140, y + 78, 26, 0, Math.PI * 2);
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `900 26px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), 140, y + 87);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#26242E';
    ctx.font = `900 32px ${FONT}`;
    const tl = wrap(ctx, s.title, W - 330).slice(0, 1);
    ctx.fillText(tl[0] + (wrap(ctx, s.title, W - 330).length > 1 ? ' …' : ''), 190, y + 66);
    ctx.fillStyle = '#6E6A5E';
    ctx.font = `600 24px ${FONT}`;
    const dl = wrap(ctx, s.desc, W - 330).slice(0, 2);
    dl.forEach((l, k) => ctx.fillText(l, 190, y + 106 + k * 32));
  });

  ctx.fillStyle = '#9C9485';
  ctx.font = `700 24px ${FONT}`;
  ctx.fillText('ai-office · hw3238.github.io/ai-office', 80, H - 70);

  return canvas.toDataURL('image/png');
}

export function downloadDataUrl(name: string, dataUrl: string): void {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
