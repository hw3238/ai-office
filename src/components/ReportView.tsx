import type { Dept, Expert, Meeting } from '../types';
import { DEPT_BY_KEY } from '../data/experts';
import { Avatar } from './Avatar';
import { Icon } from './Icons';
import { copyText, downloadDataUrl, downloadFile, formatDate, makeShareCard, reportToMarkdown } from '../lib/export';

interface ReportViewProps {
  meeting: Meeting;
  team: Expert[];
  onToggleCheck: (id: string) => void;
  onToast: (msg: string) => void;
}

const TONE_BY_DEPT: Record<Dept, string> = {
  strategy: 'sky',
  marketing: 'peach',
  product: 'mint',
};

const LEVEL_CLASS: Record<string, string> = {
  높음: 'level--high',
  보통: 'level--mid',
  낮음: 'level--low',
};

export function ReportView({ meeting, team, onToggleCheck, onToast }: ReportViewProps) {
  const r = meeting.report;
  const nameOf = (id: string) => team.find((e) => e.id === id)?.name ?? 'AI 직원';
  const expertOf = (id: string) => team.find((e) => e.id === id);
  const done = r.checklist.filter((c) => c.done).length;
  const total = r.checklist.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const leadId = meeting.participants.includes('cota')
    ? 'cota'
    : r.strategies[0]?.ownerId ?? meeting.participants[0];
  const secondId =
    r.strategies.find((s) => s.ownerId !== leadId)?.ownerId ??
    meeting.participants.find((p) => p !== leadId) ??
    leadId;

  const onCopy = async () => {
    const text = reportToMarkdown(meeting, team);
    const ok = await copyText(text);
    onToast(ok ? '보고서를 복사했어요. 어디든 붙여넣으세요.' : '복사가 막혀 있어요. 마크다운 저장을 이용해 주세요.');
  };

  const onMarkdown = () => {
    downloadFile(`AI오피스-회의보고서-${meeting.id}.md`, reportToMarkdown(meeting, team), 'text/markdown;charset=utf-8');
    onToast('마크다운 파일로 저장했어요.');
  };

  const onCard = async () => {
    try {
      const dataUrl = await makeShareCard(meeting, team);
      downloadDataUrl(`AI오피스-공유카드-${meeting.id}.png`, dataUrl);
      onToast('공유 카드를 저장했어요.');
    } catch {
      onToast('공유 카드를 만들지 못했어요. 잠시 후 다시 시도해 주세요.');
    }
  };

  return (
    <section className="report" data-testid="report-view">
      <div className="report-head">
        <div className="row-between">
          <h1 className="report-h1">
            회의 결과 <span aria-hidden="true">✨</span>
          </h1>
          <span className="pill pill--done">
            <Icon name="check" size={13} color="#24936f" strokeWidth={2.6} /> 완료
          </span>
        </div>
        <p className="report-sub">함께 만든 결과예요. 오늘 바로 실행할 수 있게 정리했습니다.</p>
      </div>

      <div className="lead-duo">
        {[leadId, secondId].map((id, i) => {
          const e = expertOf(id);
          if (!e) return null;
          return (
            <div key={id} className={`lead-card ${i === 0 ? 'lead-card--sky' : 'lead-card--lav'}`}>
              <Avatar expert={e} size={54} />
              <div style={{ minWidth: 0 }}>
                <div className="lead-name">{e.name}</div>
                <div className="lead-role">{e.role}</div>
                <div className="lead-desc">
                  {i === 0 ? '결론과 실행 순서를 정리했습니다' : `${DEPT_BY_KEY[e.dept].short} 관점에서 근거를 점검했습니다`}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card report-card">
        <div className="report-title-row">
          <div>
            <div className="row-between" style={{ justifyContent: 'flex-start', gap: 6 }}>
              <span className="eyebrow">
                <Icon name="sparkle" size={12} color="#5AA9FF" /> 최종 제안서
              </span>
              <span className="pill pill--peach">영향도 {r.impact}</span>
            </div>
            <h2 className="report-title" style={{ marginTop: 10 }}>
              {r.title}
            </h2>
            <div className="report-meta">
              {formatDate(meeting.createdAt)} · {r.minuted}분 회의 · {meeting.participants.length}명 참여
            </div>
          </div>
        </div>

        <div className="block" style={{ marginTop: 12 }}>
          <span className="block-icon block-icon--sky">
            <Icon name="edit" size={18} color="#3C86D6" />
          </span>
          <div className="block-body">
            <div className="block-title">요약</div>
            <p className="block-text">{r.headline}</p>
            <p className="block-text" style={{ marginTop: 8, color: '#6E6A5E', fontSize: 12.5 }}>
              {r.summary}
            </p>
            <div className="meta-chips" style={{ marginTop: 10 }}>
              <span className="pill pill--sky">{meeting.analysis.domainLabel}</span>
              <span className="pill">{meeting.analysis.audience.label}</span>
              <span className="pill pill--lav">{meeting.analysis.goal.label}</span>
              {meeting.analysis.budgetZero && <span className="pill pill--peach">예산 0원</span>}
            </div>
          </div>
        </div>

        <div className="block">
          <span className="block-icon block-icon--lav">
            <Icon name="target" size={18} color="#6A58E0" />
          </span>
          <div className="block-body">
            <div className="block-title">
              핵심 전략 <span className="pill pill--lav">3가지</span>
            </div>
            <div className="strategy-list">
              {r.strategies.map((s, i) => (
                <div key={s.title} className={`strategy strategy--${TONE_BY_DEPT[s.dept]}`}>
                  <div className="strategy-top">
                    <span className="strategy-num">{i + 1}</span>
                    <span className="pill" style={{ background: '#fff' }}>
                      {DEPT_BY_KEY[s.dept].short}
                    </span>
                    <span className="pill" style={{ background: '#fff', marginLeft: 'auto' }}>
                      {nameOf(s.ownerId)}
                    </span>
                  </div>
                  <div className="strategy-title">{s.title}</div>
                  <p className="strategy-desc" style={{ marginTop: 5 }}>
                    {s.desc}
                  </p>
                  <p className="strategy-why">
                    <Icon name="chart" size={13} color="#9C9485" /> {s.why}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="block">
          <span className="block-icon block-icon--mint">
            <Icon name="check" size={18} color="#2F9D7C" strokeWidth={2.4} />
          </span>
          <div className="block-body">
            <div className="block-title" style={{ marginBottom: 10 }}>
              실행 체크리스트
              <span className="progress-label" data-testid="check-progress">
                {done}/{total} 완료
              </span>
            </div>
            <div className="progress-row" style={{ marginBottom: 6 }}>
              <div className="progress">
                <i style={{ width: `${pct}%` }} />
              </div>
            </div>
            {(['strategy', 'marketing', 'product'] as const).map((dept) => {
              const items = r.checklist.filter((c) => c.dept === dept);
              if (!items.length) return null;
              return (
                <div key={dept} className="check-group">
                  <div className="check-group-label">
                    {DEPT_BY_KEY[dept].name} · {items.length}개
                  </div>
                  {items.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="check-item"
                      onClick={() => onToggleCheck(c.id)}
                      aria-pressed={c.done}
                      data-testid="check-item"
                    >
                      <span className={`check-box ${c.done ? 'check-box--on' : ''}`}>
                        <Icon name="check" size={13} color="#fff" strokeWidth={3} />
                      </span>
                      <span className={`check-text ${c.done ? 'check-text--on' : ''}`}>{c.text}</span>
                      <span className="check-owner">{nameOf(c.ownerId)}</span>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <div className="block">
          <span className="block-icon block-icon--peach">
            <Icon name="shield" size={18} color="#E0705A" />
          </span>
          <div className="block-body">
            <div className="block-title">
              예상 리스크 <span className="pill pill--peach">{r.risks.length}개</span>
            </div>
            {r.risks.map((x) => (
              <div key={x.title} className="risk-row">
                <div className="risk-top">
                  <span className="risk-title">{x.title}</span>
                  <span className={`level ${LEVEL_CLASS[x.level] ?? 'level--mid'}`}>{x.level}</span>
                </div>
                <p className="risk-fix">왜 — {x.why}</p>
                <p className="risk-fix" style={{ color: '#5F7B70' }}>
                  대응 — {x.fix}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="block">
          <span className="block-icon block-icon--sky">
            <Icon name="clock" size={18} color="#3C86D6" />
          </span>
          <div className="block-body">
            <div className="block-title">다음 단계</div>
            <div className="next-steps">
              {r.nextSteps.map((s) => (
                <div key={`${s.when}-${s.what}`} className="step-row">
                  <span className="step-when">{s.when}</span>
                  <span className="step-what">{s.what}</span>
                </div>
              ))}
            </div>
            <div className="kpi-row" style={{ marginTop: 10 }}>
              {r.kpis.map((k) => (
                <div key={k.name} className="kpi">
                  <div className="kpi-name">{k.name}</div>
                  <div className="kpi-target">{k.target}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="block" style={{ paddingBottom: 0 }}>
          <span className="block-icon block-icon--peach">
            <Icon name="download" size={18} color="#E0705A" />
          </span>
          <div className="block-body">
            <div className="block-title">내보내기</div>
            <div className="export-grid">
              <button type="button" className="export-btn" onClick={onCopy} data-testid="export-copy">
                <span className="export-ic" style={{ background: '#EEF6FF' }}>
                  <Icon name="copy" size={16} color="#3C86D6" />
                </span>
                <span>
                  <span className="export-label">바로 복사</span>
                  <span className="export-sub">메모·메신저에 붙여넣기</span>
                </span>
              </button>
              <button type="button" className="export-btn" onClick={onMarkdown} data-testid="export-md">
                <span className="export-ic" style={{ background: '#F0EDFF' }}>
                  <Icon name="download" size={16} color="#6A58E0" />
                </span>
                <span>
                  <span className="export-label">마크다운 저장</span>
                  <span className="export-sub">.md 파일로 내려받기</span>
                </span>
              </button>
              <button type="button" className="export-btn" onClick={onCard} data-testid="export-card">
                <span className="export-ic" style={{ background: '#FFF0EB' }}>
                  <Icon name="share" size={16} color="#E0705A" />
                </span>
                <span>
                  <span className="export-label">공유 카드 저장</span>
                  <span className="export-sub">이미지로 공유하기</span>
                </span>
              </button>
              <button type="button" className="export-btn" onClick={() => window.print()}>
                <span className="export-ic" style={{ background: '#E8F8F1' }}>
                  <Icon name="edit" size={16} color="#2F9D7C" />
                </span>
                <span>
                  <span className="export-label">인쇄·PDF</span>
                  <span className="export-sub">종이로 남기기</span>
                </span>
              </button>
            </div>
            {meeting.interventions.length > 0 && (
              <div style={{ marginTop: 12 }}>
                <div className="check-group-label">회의 중 반영한 요청</div>
                {meeting.interventions.map((it) => (
                  <div key={it.id} className="risk-fix" style={{ marginTop: 3 }}>
                    “{it.text}” → {it.effect}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ReportView;
