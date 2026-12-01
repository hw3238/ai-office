import { PALETTES, type AppSpec, type PaletteKey, type Stage } from './types';
import { detectAppKind, KIND_LABEL } from './classify';
import type { Roster } from './director';

export interface Reply {
  actor: string;
  text: string;
  stage: Stage;
  chip?: string;
}

export interface PatchResult {
  spec: AppSpec;
  changes: string[];
  replies: Reply[];
  rerun: boolean;
  understood: boolean;
  /** 실행만 요청한 경우 */
  runOnly?: boolean;
}

interface ColorRule {
  key: PaletteKey;
  words: string[];
}

const COLORS: ColorRule[] = [
  { key: 'mint', words: ['민트', '초록', '그린', '연두'] },
  { key: 'sky', words: ['파랑', '파란', '블루', '하늘', '하늘색'] },
  { key: 'lavender', words: ['보라', '라벤더', '퍼플'] },
  { key: 'peach', words: ['핑크', '분홍', '살구', '코랄', '피치'] },
  { key: 'cream', words: ['크림', '베이지', '아이보리', '따뜻'] },
  { key: 'night', words: ['까만', '검정', '다크', '어두운', '어둡'] },
];

const FEATURE_WORDS: { key: string; words: string[]; label: string; owner: 'momo' | 'jun' | 'theo' }[] = [
  { key: 'auth', words: ['로그인', '회원가입', '계정'], label: '로그인·계정 화면', owner: 'jun' },
  { key: 'search', words: ['검색'], label: '화면 검색', owner: 'jun' },
  { key: 'pricing', words: ['가격', '요금', '플랜', '구독료', '가격표'], label: '가격 안내', owner: 'theo' },
  { key: 'share', words: ['공유'], label: '공유 버튼', owner: 'jun' },
  { key: 'loading', words: ['로딩', '스피너', '애니메이션', '부드럽게'], label: '로딩 애니메이션', owner: 'momo' },
  { key: 'chart', words: ['차트', '그래프'], label: '차트', owner: 'jun' },
  { key: 'stats', words: ['통계', '지표', '숫자'], label: '지표 카드', owner: 'jun' },
];

const KIND_WORDS: { kind: string; words: string[] }[] = [
  { kind: 'landing', words: ['랜딩', '홈페이지', '소개 페이지'] },
  { kind: 'dashboard', words: ['대시보드'] },
  { kind: 'calculator', words: ['계산기'] },
  { kind: 'timer', words: ['타이머'] },
  { kind: 'todo', words: ['할 일 앱', '할일 앱', '투두'] },
  { kind: 'quiz', words: ['퀴즈'] },
  { kind: 'game', words: ['게임'] },
  { kind: 'form', words: ['신청서', '폼'] },
  { kind: 'shop', words: ['쇼핑몰', '스토어'] },
  { kind: 'budget', words: ['가계부'] },
];

function quoted(text: string): string | null {
  const m = text.match(/["'“”‘’「」]([^"'“”‘’「」]{2,40})["'“”‘’「」]/);
  if (m) return m[1].trim();
  const after = text.match(/(?:제목|문구|카피|헤드라인|문장)(?:을|를|은|는)?\s*(.+?)(?:으로|로)\s*(?:바꿔|변경|고쳐|해줘|해)/);
  if (after) return after[1].replace(/^["'“”‘’]|["'“”‘’]$/g, '').trim();
  return null;
}

/** 사용자 지시 한 줄 → 실제 설계 변경 + 동료들의 대답 */
export function applyInstruction(prev: AppSpec, text: string, roster: Roster): PatchResult {
  const t = text.toLowerCase();
  const spec: AppSpec = { ...prev, features: [...prev.features], items: [...prev.items], notes: [...prev.notes] };
  const changes: string[] = [];
  const replies: Reply[] = [];
  let rerun = false;
  let understood = false;

  const addFeature = (key: string, label: string) => {
    if (spec.features.includes(key)) return false;
    spec.features.push(key);
    changes.push(`${label} 추가`);
    return true;
  };

  /* 1. 색상 */
  const color = COLORS.find((c) => c.words.some((w) => t.includes(w)));
  if (color && (t.includes('색') || t.includes('컬러') || t.includes('톤') || t.includes('분위기') || t.includes('테마'))) {
    if (spec.palette !== color.key) {
      spec.palette = color.key;
      changes.push(`색상 → ${PALETTES[color.key].name}`);
      understood = true;
      rerun = true;
    }
  }

  /* 2. 다른 종류의 결과물로 변경 */
  if (!understood && /(바꿔|바꾸|변경|로 해|로 만들어|로 보여)/.test(t)) {
    const hit = KIND_WORDS.find((k) => k.words.some((w) => t.includes(w)));
    if (hit && hit.kind !== spec.kind) {
      const next = detectAppKind(hit.words[0]);
      spec.kind = next;
      const fresh = buildFeatureSet(next);
      spec.features = fresh.features;
      spec.items = fresh.items;
      spec.notes = [...spec.notes, `${KIND_LABEL[next]}로 전환`];
      changes.push(`${KIND_LABEL[next]}로 전환`);
      understood = true;
      rerun = true;
    }
  }

  /* 3. 기능 추가 — "로그인 대신 검색"처럼 '대신' 뒤의 기능을 우선한다 */
  if (!understood) {
    const instead = t.match(/(?:대신|말고|빼고)\s*(.+)$/);
    const focus = instead ? instead[1] : t;
    for (const f of FEATURE_WORDS) {
      if (!f.words.some((w) => focus.includes(w))) continue;
      if (t.includes('빼') || t.includes('지워') || t.includes('없애')) continue;
      if (addFeature(f.key, f.label)) {
        understood = true;
        rerun = true;
        replies.push({
          actor: f.owner === 'theo' ? roster.theo : f.owner === 'momo' ? roster.momo : roster.jun,
          text:
            f.key === 'auth'
              ? '로그인 버튼과 입력 폼을 넣었습니다. 이메일 형식·비밀번호 길이를 바로 검사하고, 성공하면 상단 버튼이 계정 이름으로 바뀝니다.'
              : f.key === 'search'
                ? '검색 버튼을 만들었습니다. 화면 제목을 기준으로 찾아서 누르면 그 위치로 이동합니다.'
                : f.key === 'pricing'
                  ? '가격 안내를 월간·연간으로 바꿔 볼 수 있게 넣었습니다. 숫자는 실제로 다시 계산됩니다.'
                  : f.key === 'loading'
                    ? '첫 화면이 나타날 때 짧은 로딩 애니메이션을 넣었습니다. 기다리는 느낌을 줄여줍니다.'
                    : f.key === 'chart'
                      ? '추이 차트를 넣었습니다. 기간을 바꾸면 선과 숫자가 함께 움직입니다.'
                      : f.key === 'stats'
                        ? '핵심 숫자 카드를 넣었습니다. 화면에 들어올 때 실제로 올라가는 값으로 보입니다.'
                        : '공유 버튼을 넣었습니다. 지원되는 기기에서는 바로 공유 창이 열립니다.',
          stage: 'work',
          chip: '💻 코드 반영 중',
        });
        break;
      } else if (spec.features.includes(f.key)) {
        understood = true;
        rerun = true;
        changes.push(`${f.label} 이미 있음 · 강조`);
        spec.notes.push(`${f.label} 강조`);
      }
    }
  }

  /* 4. 카피·제목 변경 */
  if (!understood && /(제목|문구|카피|헤드라인|문장|이름)/.test(t)) {
    const q = quoted(text);
    if (/이름/.test(t) && q) {
      spec.brand = q.slice(0, 12);
      spec.title = spec.title.replace(prev.brand, q.slice(0, 12));
      changes.push(`이름 → ${q.slice(0, 12)}`);
      understood = true;
      rerun = true;
    } else if (q) {
      spec.title = q.slice(0, 60);
      changes.push(`제목 → “${q.slice(0, 34)}”`);
      understood = true;
      rerun = true;
      replies.push({
        actor: roster.ria,
        text: `제목을 “${q.slice(0, 34)}”로 바꿨습니다. 첫 화면에서 이 문장이 가장 먼저 읽히도록 크기와 줄바꿈도 같이 맞췄어요.`,
        stage: 'work',
        chip: '✍️ 카피 수정 중',
      });
    } else if (/(짧게|줄여|간단)/.test(t)) {
      spec.title = spec.title.split(' ').slice(0, 4).join(' ');
      changes.push('제목을 짧게');
      understood = true;
      rerun = true;
    }
  }

  /* 5. 글자·여백·톤 */
  if (!understood && /(글씨|폰트|글자|크게|확대)/.test(t)) {
    spec.scale = Math.min(1.3, spec.scale + 0.1);
    changes.push('글자 크기 확대');
    understood = true;
    rerun = true;
    replies.push({ actor: roster.momo, text: '글자 크기를 한 단계 키우고, 줄 간격과 버튼 높이도 같이 맞췄습니다. 작은 화면에서 잘리지 않는지 확인했어요.', stage: 'work', chip: '🎨 시안 조정 중' });
  }
  if (!understood && /(작게|줄여)/.test(t) && /(글씨|폰트|글자|여백)/.test(t)) {
    spec.scale = Math.max(0.88, spec.scale - 0.08);
    changes.push('글자·여백 축소');
    understood = true;
    rerun = true;
  }
  if (!understood && /(둥글|귀엽|부드러|파스텔)/.test(t)) {
    spec.notes.push('둥근 모서리·파스텔 톤 강화');
    spec.scale = Math.min(1.12, spec.scale + 0.02);
    changes.push('둥글고 부드러운 톤 강화');
    understood = true;
    rerun = true;
  }

  /* 6. 기능 제거 */
  if (!understood && /(빼|지워|없애|제거)/.test(t)) {
    const target = FEATURE_WORDS.find((f) => f.words.some((w) => t.includes(w)));
    if (target && spec.features.includes(target.key)) {
      spec.features = spec.features.filter((k) => k !== target.key);
      changes.push(`${target.label} 제거`);
      understood = true;
      rerun = true;
      replies.push({ actor: roster.hark, text: `${target.label}를 뺐습니다. 대신 첫 화면에서 다음 행동이 바로 보이도록 순서를 다시 확인했어요.`, stage: 'review', chip: '🔍 검증 중' });
    } else if (/(가격|요금|플랜)/.test(t)) {
      spec.features = spec.features.filter((k) => k !== 'pricing');
      changes.push('가격 안내 제거');
      understood = true;
      rerun = true;
    }
  }

  /* 7. 실행만 */
  if (!understood && /(실행|미리보기|돌려|작동|눌러|확인해)/.test(t)) {
    understood = true;
    rerun = true;
    return {
      spec,
      changes: ['미리보기 재실행'],
      replies: [
        { actor: roster.jun, text: '지금 화면을 다시 실행했습니다. 버튼과 입력을 직접 눌러보세요. 문제가 있으면 그 자리에서 고칩니다.', stage: 'work', chip: '▶️ 미리보기 실행' },
      ],
      rerun: true,
      understood: true,
      runOnly: true,
    };
  }

  /* 8. 다운로드 안내 */
  if (!understood && /(다운로드|저장|파일)/.test(t)) {
    understood = true;
    changes.push('다운로드 안내');
    replies.push({
      actor: roster.jun,
      text: '오른쪽 위 ‘HTML 내려받기’를 누르면 지금 화면 그대로 파일이 저장됩니다. 다른 곳에서 열어도 똑같이 동작해요.',
      stage: 'work',
      chip: '📦 파일 정리',
    });
  }

  /* 9. 이해하지 못한 지시 */
  if (!understood) {
    replies.push({
      actor: roster.cota,
      text: `‘${text.slice(0, 40)}’ 요청은 어느 화면에 넣을지 확정하지 못했어요. 예를 들어 “로그인 폼 추가”, “버튼 색 민트로”, “가격 섹션 빼줘”처럼 말해주시면 바로 반영해 다시 실행합니다.`,
      stage: 'meet',
    });
    replies.push({
      actor: roster.momo,
      text: '지금 화면 기준으로는 첫 화면·기능·색·문구 중 하나를 고쳐드릴 수 있어요.',
      stage: 'meet',
    });
    return { spec: prev, changes: [], replies, rerun: false, understood: false };
  }

  /* 공통 응답 */
  const owner =
    color || /(둥글|귀엽|부드러|글씨|폰트)/.test(t)
      ? roster.momo
      : /(제목|문구|카피)/.test(t)
        ? roster.ria
        : roster.jun;
  if (!replies.length) {
    replies.push({ actor: owner, text: `${changes.join(', ')} 반영했습니다. 코드에 바로 적용했어요.`, stage: 'work', chip: '💻 코드 반영 중' });
  }
  replies.unshift({
    actor: roster.cota,
    text: `확인했습니다. ${changes.join(', ')} — 바로 반영해서 다시 실행할게요.`,
    stage: 'meet',
  });
  replies.push({
    actor: roster.jun,
    text: '다시 빌드하고 미리보기를 새로 열었습니다. 지금 화면에서 바로 확인하실 수 있어요.',
    stage: 'work',
    chip: '▶️ 다시 실행',
  });
  if (changes.length) spec.notes = [...spec.notes, ...changes].slice(-6);

  return { spec, changes, replies, rerun, understood: true };
}

function buildFeatureSet(kind: string): { features: string[]; items: string[] } {
  const map: Record<string, { features: string[]; items: string[] }> = {
    landing: {
      features: ['hero', 'stats', 'features', 'steps', 'pricing', 'signup', 'faq', 'footer'],
      items: ['3분이면 첫 결과물', '광고 없는 깔끔한 화면', '모바일에서도 그대로', '무료로 시작, 필요할 때만 결제'],
    },
    dashboard: { features: ['hero', 'kpi', 'chart', 'table', 'footer'], items: ['오늘의 핵심 지표', '7일 추이 그래프', '항목별 비중', '최근 활동 기록'] },
    calculator: { features: ['hero', 'calculator', 'history', 'footer'], items: ['기본 계산', '퍼센트 계산', '계산 기록', '키보드 입력 지원'] },
    timer: { features: ['hero', 'timer', 'sessions', 'footer'], items: ['25분 집중', '5분 휴식', '세션 기록', '알림 소리'] },
    todo: { features: ['hero', 'todo', 'footer'], items: ['오늘 할 일 추가', '완료 체크', '진행률 확인', '자동 저장'] },
    quiz: { features: ['hero', 'quiz', 'footer'], items: ['5문항 진단', '즉시 채점', '문항별 해설', '다시 도전'] },
    game: { features: ['hero', 'game', 'footer'], items: ['3분 미니게임', '최고 기록 저장', '난이도 선택', '모바일 터치 지원'] },
    form: { features: ['hero', 'form', 'footer'], items: ['3단계 입력', '입력값 검증', '제출 전 확인', '신청 완료 안내'] },
    shop: { features: ['hero', 'shop', 'footer'], items: ['상품 6종', '장바구니', '수량·합계 계산', '주문 완료 안내'] },
    budget: { features: ['hero', 'budget', 'footer'], items: ['지출 기록', '카테고리 합계', '이번 달 잔액', '자동 저장'] },
  };
  return map[kind] ?? map.landing;
}
