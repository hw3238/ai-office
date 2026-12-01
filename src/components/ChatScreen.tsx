import type { Expert } from '../types';
import type { LiveSession } from '../live/types';
import { phaseOfSession } from '../diorama/scene';
import { LiveChat } from './LiveChat';
import { Composer } from './Composer';
import { ClayFace } from '../diorama/Clay';
import { Icon } from './Icons';

interface Props {
  session: LiveSession | null;
  team: Expert[];
  onSend: (text: string) => void;
  onOpenAgent: (id: string) => void;
  onOpenMap: () => void;
  onOpenResults: () => void;
  onExpandArtifact: () => void;
  onToast: (m: string) => void;
  onSkip: () => void;
  onCopyLink: () => void;
  online: boolean;
  guests: { name: string; role: string }[];
}

const QUICK_START = ['랜딩페이지 만들어줘', '가계부 앱 만들어줘', '기억력 미니게임 만들어줘', '카페 예약 폼 만들어줘'];
const QUICK_LIVE = ['버튼 색을 민트색으로 바꿔', '여기에 로그인 추가해', '지금 몇 명이 일하고 있어?', '조금 더 귀엽게 다듬어줘'];

export function ChatScreen({
  session,
  team,
  onSend,
  onOpenAgent,
  onOpenMap,
  onOpenResults,
  onExpandArtifact,
  onToast,
  onSkip,
  onCopyLink,
  online,
  guests,
}: Props) {
  if (!session) {
    return (
      <div className="main chat-screen" data-testid="chat-screen">
        <header className="chat-head">
          <div>
            <span className="chat-eyebrow">실시간 대화</span>
            <h1>직원들과 지금 대화를 시작해요</h1>
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={onOpenMap}>
            오피스 맵
          </button>
        </header>
        <div className="chat-empty card">
          <div className="chat-empty-faces">
            {team.slice(0, 6).map((e) => (
              <span key={e.id} style={{ ['--c' as string]: e.color }}>
                <ClayFace name={e.name} color={e.color} size={40} id={e.id} />
              </span>
            ))}
          </div>
          <b>메시지를 보내면 회의가 시작됩니다</b>
          <p>
            오피스 맵에서 캐릭터들이 대회의실로 모여 이야기하고, 합의되면 각자 작업석에서 실제 결과물을 만들어
            이 대화창에 카드로 바로 전달합니다.
          </p>
        </div>
        <Composer onSend={onSend} chips={QUICK_START} hint="첫 메시지를 보내면 직원들이 움직입니다." />
      </div>
    );
  }

  const phase = phaseOfSession(session);
  const running = session.status === 'running';
  const participants = team.filter((e) => session.participants.includes(e.id));

  return (
    <div className="main chat-screen" data-testid="chat-screen">
      <header className="chat-head">
        <div className="chat-head-top">
          <button type="button" className="chat-back" onClick={onOpenMap} aria-label="오피스 맵으로">
            <Icon name="back" size={17} color="#4A4757" />
          </button>
          <span className="chat-eyebrow">실시간 대화</span>
          <span className={`pill ${session.status === 'done' ? 'pill--done' : 'pill--sky'}`} data-testid="chat-status">
            {session.status === 'done' ? '실행 완료' : session.status === 'paused' ? '잠시 멈춤' : phase === 'meet' ? '회의 중' : '작업 중'}
          </span>
          <button type="button" className="chat-back" onClick={onCopyLink} aria-label="초대 링크 복사" data-testid="chat-share">
            <Icon name="share" size={16} color="#4A4757" />
          </button>
        </div>
        <h1 data-testid="chat-title">{session.spec.title}</h1>
        <div className="chat-sub">
          <span className="pill">{session.spec.brand}</span>
          <span className="pill pill--lav">v{session.versions.length}</span>
          <span className="pill">{session.analysis.audience.label}</span>
          {guests.length > 0 && (
            <span className="pill pill--peach" data-testid="studio-guests">
              외부 {guests.length}명 함께
            </span>
          )}
        </div>
        <div className="chat-team">
          <div className="chat-team-faces">
            {participants.slice(0, 7).map((e) => (
              <button key={e.id} type="button" onClick={() => onOpenAgent(e.id)} aria-label={`${e.name}에게 지시`} data-testid={`chat-agent-${e.id}`}>
                <ClayFace name={e.name} color={e.color} size={26} id={e.id} />
              </button>
            ))}
            {guests.slice(0, 2).map((g) => (
              <ClayFace key={g.name} name={g.name} color="#F3C24B" guest size={26} id={`guest:${g.name}`} />
            ))}
          </div>
          <div className="chat-team-actions">
            {running && (
              <button type="button" className="btn btn--soft btn--sm" onClick={onSkip} data-testid="live-skip">
                빠르게 마무리
              </button>
            )}
            <button type="button" className="btn btn--ghost btn--sm" onClick={onOpenResults} data-testid="open-result">
              실행 결과
            </button>
          </div>
        </div>
      </header>

      <section className="card chat-card">
        <LiveChat
          session={session}
          team={team}
          running={running}
          autoScroll
          onExpandArtifact={onExpandArtifact}
          onToast={onToast}
        />
      </section>

      <Composer
        onSend={onSend}
        chips={QUICK_LIVE}
        placeholder="계속 말을 걸어보세요 (예: 버튼 색 민트로, 로그인 추가, 지금 몇 명이 일하고 있어?)"
        hint="답하는 즉시 코드와 미리보기가 갱신됩니다."
      />
      <span className="sr-only">{online ? '다른 기기와 실시간 연결됨' : '이 기기에서 진행 중'}</span>
    </div>
  );
}

export default ChatScreen;
