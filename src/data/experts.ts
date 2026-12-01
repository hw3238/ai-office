import type { Dept, DeptInfo, Expert } from '../types';

export const DEPTS: DeptInfo[] = [
  {
    key: 'strategy',
    name: '전략·기획실',
    short: '전략',
    motto: '지금 할 일과 버릴 일을 가른다',
    color: '#5AA9FF',
  },
  {
    key: 'marketing',
    name: '마케팅·그로스팀',
    short: '마케팅',
    motto: '한 문장으로 사람을 움직인다',
    color: '#FF9B85',
  },
  {
    key: 'product',
    name: '디자인·개발팀',
    short: '프로덕트',
    motto: '느낌은 좋게, 구현은 가볍게',
    color: '#8B7CFF',
  },
];

export const DEPT_BY_KEY: Record<Dept, DeptInfo> = {
  strategy: DEPTS[0],
  marketing: DEPTS[1],
  product: DEPTS[2],
};

export const DEFAULT_TEAM: Expert[] = [
  {
    id: 'cota',
    name: '코타',
    role: '전략 총괄 팀장',
    dept: 'strategy',
    personality: '결론부터 말하고, 오늘 할 일로 바꾸는 리더',
    traits: ['실행력', '수익화', '대중성'],
    expertise: ['사업 전략', '우선순위 설계', '수익모델 검토', '의사결정 정리'],
    color: '#5AA9FF',
    avatar: 'avatars/cota.webp',
  },
  {
    id: 'hark',
    name: '하크',
    role: '리스크·비평 분석가',
    dept: 'strategy',
    personality: '좋은 말보다 빠진 근거를 먼저 찾는 검증가',
    traits: ['냉정함', '근거 중심', '허점 보완'],
    expertise: ['리스크 분석', '가설 검증', '지표 해석', '반대 논리'],
    color: '#8B7CFF',
    avatar: 'avatars/hark.webp',
  },
  {
    id: 'ria',
    name: '소라',
    role: '카피·바이럴 마케터',
    dept: 'marketing',
    personality: '사람 말투로 쓰고, 첫 문장에 목숨을 거는 카피라이터',
    traits: ['감성', '훅 설계', '타깃 언어'],
    expertise: ['카피라이팅', '숏폼 훅', '채널 운영', '바이럴 구조'],
    color: '#FF9B85',
    avatar: 'avatars/ria.webp',
  },
  {
    id: 'theo',
    name: '민준',
    role: '그로스·수익모델 설계자',
    dept: 'marketing',
    personality: '모든 아이디어를 숫자와 퍼널로 번역하는 사람',
    traits: ['계산적', '실험 설계', '전환 집착'],
    expertise: ['그로스 해킹', '퍼널·전환율', '가격 설계', '리텐션 지표'],
    color: '#63C9A8',
    avatar: 'avatars/theo.webp',
  },
  {
    id: 'momo',
    name: '모모',
    role: 'UI/UX 디자이너',
    dept: 'product',
    personality: '손끝의 감각으로 첫 화면을 설계하는 디자이너',
    traits: ['섬세함', '감성 디테일', '흐름 설계'],
    expertise: ['화면 흐름', '디자인 시스템', '마이크로 인터랙션', '접근성'],
    color: '#C9A7FF',
    avatar: 'avatars/momo.webp',
  },
  {
    id: 'jun',
    name: '준',
    role: '풀스택 개발자',
    dept: 'product',
    personality: '가장 적은 코드로 가장 빨리 굴러가게 만드는 엔지니어',
    traits: ['현실적', '속도', '안정성'],
    expertise: ['기술 아키텍처', 'MVP 구현', '개발 일정', '운영 자동화'],
    color: '#7C8BFF',
    avatar: 'avatars/jun.webp',
  },
];

export const AVATAR_COLORS = ['#5AA9FF', '#8B7CFF', '#FF9B85', '#63C9A8', '#FFC978', '#FF8FB1'];

export function expertById(team: Expert[], id: string): Expert {
  return team.find((e) => e.id === id) ?? DEFAULT_TEAM.find((e) => e.id === id) ?? DEFAULT_TEAM[0];
}

export function teamOf(team: Expert[], dept: Dept): Expert[] {
  return team.filter((e) => e.dept === dept);
}
