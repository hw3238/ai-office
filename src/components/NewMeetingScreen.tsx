import { useState } from 'react';
import type { Expert } from '../types';
import { DEPTS, teamOf } from '../data/experts';
import { Avatar } from './Avatar';
import { Icon } from './Icons';
import { SUGGESTED_TOPICS } from '../engine/meeting';

interface NewMeetingScreenProps {
  team: Expert[];
  busy: boolean;
  onCreate: (topic: string, participants: string[]) => void;
}

const STEPS = [
  { n: '1', title: '팀 내부 소회의', desc: '같은 팀 직원끼리 전문 지식으로 먼저 부딪혀 초안을 만듭니다.' },
  { n: '2', title: '전체 합동 회의', desc: '팀 대표들이 서로 반박하고 보완하며 결론을 좁힙니다.' },
  { n: '3', title: '실행 보고서', desc: '요약·전략 3가지·체크리스트·리스크를 한 장으로 정리합니다.' },
];

const PRESETS = ['빠른 검증', '수익화 중심', '브랜드 톤', '실행 체크리스트'];

export function NewMeetingScreen({ team, busy, onCreate }: NewMeetingScreenProps) {
  const [topic, setTopic] = useState('');
  const [participants, setParticipants] = useState<string[]>(team.map((e) => e.id));
  const [preset, setPreset] = useState('빠른 검증');

  const toggle = (id: string) => {
    setParticipants((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  };

  const start = () => {
    const t = topic.trim() || SUGGESTED_TOPICS[0];
    const ids = participants.length ? participants : team.map((e) => e.id);
    onCreate(t, ids);
  };

  return (
    <div className="main" data-testid="new-meeting-screen">
      <header className="greeting">
        <h1>
          어떤 회의를<br />
          <span>열어볼까요?</span>
        </h1>
        <p>주제를 적으면 AI 직원들이 2단계 회의로 실행안을 만들어요.</p>
      </header>

      <div className="card">
        <div className="field" style={{ marginTop: 0 }}>
          <label className="field-label" htmlFor="topic-area">
            회의 주제
          </label>
          <textarea
            id="topic-area"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="예) 2030 직장인 타깃 구독형 앱 기획해줘 / 스레드 바이럴 전략 짜줘"
            data-testid="new-topic"
            style={{ minHeight: 86 }}
          />
        </div>
        <div className="chips" style={{ marginTop: 10 }}>
          {SUGGESTED_TOPICS.slice(0, 4).map((t) => (
            <button key={t} type="button" className={`chip ${topic === t ? 'chip--on' : ''}`} onClick={() => setTopic(t)}>
              {t}
            </button>
          ))}
        </div>
        <div className="chips" style={{ marginTop: 8 }}>
          {PRESETS.map((p) => (
            <button key={p} type="button" className={`chip ${preset === p ? 'chip--on' : ''}`} onClick={() => setPreset(p)}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="sec">
          <div className="sec-title">
            <Icon name="users" size={17} color="#5AA9FF" /> 참여 직원
          </div>
          <span className="pill pill--sky">
            {participants.length}/{team.length}명
          </span>
        </div>
        <div className="dept-group">
          {DEPTS.map((d) => {
            const members = teamOf(team, d.key);
            if (!members.length) return null;
            return (
              <div key={d.key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div className="dept-head">
                  <span className="dept-dot" style={{ background: d.color }} />
                  {d.name}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {members.map((e) => {
                    const on = participants.includes(e.id);
                    return (
                      <button
                        key={e.id}
                        type="button"
                        className="chip"
                        onClick={() => toggle(e.id)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          padding: '5px 11px 5px 5px',
                          borderColor: on ? `${e.color}66` : undefined,
                          background: on ? `${e.color}14` : '#fff',
                          opacity: on ? 1 : 0.55,
                        }}
                        aria-pressed={on}
                        data-testid={`pick-${e.id}`}
                      >
                        <Avatar expert={e} size={24} />
                        <span style={{ fontSize: 12.5, fontWeight: 900 }}>{e.name}</span>
                        {on && <Icon name="check" size={13} color={e.color} strokeWidth={3} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card card--tint">
        <div className="sec">
          <div className="sec-title">
            <Icon name="sparkle" size={17} color="#FF9B85" /> 이렇게 진행돼요
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {STEPS.map((s) => (
            <div key={s.n} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span className="stage-num" style={{ background: '#EEF6FF', color: '#3C86D6', width: 24, height: 24, flex: 'none' }}>
                {s.n}
              </span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 900 }}>{s.title}</div>
                <div className="hint" style={{ fontSize: 11.5, marginTop: 2 }}>
                  {s.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button type="button" className="btn btn--primary btn--block" onClick={start} disabled={busy} data-testid="start-meeting">
        {busy ? (
          <>
            <span className="spinner" style={{ borderTopColor: '#fff' }} /> 회의실을 준비하고 있어요…
          </>
        ) : (
          <>
            <Icon name="play" size={17} color="#fff" /> 회의 시작하기
          </>
        )}
      </button>
      <p className="hint" style={{ textAlign: 'center', paddingBottom: 8 }}>
        주제는 언제든 바꿀 수 있어요. 회의 중에도 한마디로 방향을 조정할 수 있습니다.
      </p>
    </div>
  );
}

export default NewMeetingScreen;
