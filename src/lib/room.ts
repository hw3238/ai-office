import { useCallback, useEffect, useRef, useState } from 'react';
import type { Meeting } from '../types';
import { DEPT_BY_KEY } from '../data/experts';

export const SUPABASE_URL = 'https://tqizfektekneuuoyxobp.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_S7P3QAMsvZxS5fFLURA0Tg_NrtptwWV';
export const OFFICE_WEB = 'https://hw3238.github.io/ai-office/';

export type RoomKind = 'host' | 'guest' | 'agent' | 'system';

export interface RoomMessage {
  id: string;
  roomId: string;
  senderId: string;
  senderName: string;
  senderRole?: string;
  kind: RoomKind;
  text: string;
  createdAt: number;
  remote?: boolean;
}

export interface RoomInfo {
  id: string;
  name: string;
  hostName?: string;
  topic?: string;
}

const CHANNEL = 'ai-office-shared-room-v1';
const LS_PREFIX = 'ai-office.room.';

function headers(): Record<string, string> {
  return {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json',
  };
}

export function makeRoomId(): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `ofc-${rand}`;
}

export function officeLink(roomId: string): string {
  const host = typeof window === 'undefined' ? '' : window.location.hostname;
  const base =
    host && /(^|\.)github\.io$/.test(host) ? `${window.location.origin}${window.location.pathname}` : OFFICE_WEB;
  const url = new URL(base);
  url.searchParams.set('room', roomId);
  return url.toString();
}

export function newMessageId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function lsKey(roomId: string): string {
  return `${LS_PREFIX}${roomId}.messages`;
}

export function readLocalMessages(roomId: string): RoomMessage[] {
  try {
    const raw = localStorage.getItem(lsKey(roomId));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as RoomMessage[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalMessages(roomId: string, messages: RoomMessage[]): void {
  try {
    localStorage.setItem(lsKey(roomId), JSON.stringify(messages.slice(-200)));
  } catch {
    /* 저장 공간이 없으면 넘어간다 */
  }
}

export function mergeMessages(list: RoomMessage[]): RoomMessage[] {
  const map = new Map<string, RoomMessage>();
  for (const m of list) {
    const prev = map.get(m.id);
    map.set(m.id, prev ? { ...prev, ...m } : m);
  }
  return Array.from(map.values()).sort((a, b) => a.createdAt - b.createdAt);
}

interface RemoteRow {
  id: string;
  room_id: string;
  sender_id: string;
  sender_name: string;
  sender_role?: string | null;
  kind?: string | null;
  text: string;
  created_at: string;
}

function fromRow(row: RemoteRow): RoomMessage {
  const kind = row.kind === 'agent' || row.kind === 'host' || row.kind === 'system' ? row.kind : 'guest';
  return {
    id: row.id,
    roomId: row.room_id,
    senderId: row.sender_id,
    senderName: row.sender_name,
    senderRole: row.sender_role ?? undefined,
    kind,
    text: row.text,
    createdAt: Date.parse(row.created_at) || Date.now(),
    remote: true,
  };
}

/** Supabase REST: 방이 있는지 확인하고 없으면 만든다 */
export async function ensureRoom(info: RoomInfo): Promise<boolean> {
  try {
    const row: Record<string, string> = { id: info.id, updated_at: new Date().toISOString() };
    if (info.name) row.name = info.name;
    if (info.hostName) row.host_name = info.hostName;
    if (info.topic) row.topic = info.topic;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/office_rooms`, {
      method: 'POST',
      headers: { ...headers(), Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify([row]),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function updateRoomTopic(roomId: string, topic: string): Promise<boolean> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/office_rooms`, {
      method: 'POST',
      headers: { ...headers(), Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify([{ id: roomId, topic, updated_at: new Date().toISOString() }]),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchRoomInfo(roomId: string): Promise<RoomInfo | null> {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/office_rooms?id=eq.${encodeURIComponent(roomId)}&select=id,name,host_name,topic&limit=1`,
      { headers: headers() },
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as { id: string; name: string; host_name?: string; topic?: string }[];
    if (!rows.length) return null;
    return { id: rows[0].id, name: rows[0].name, hostName: rows[0].host_name, topic: rows[0].topic };
  } catch {
    return null;
  }
}

export async function fetchRemoteMessages(roomId: string, limit = 200): Promise<RoomMessage[]> {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/office_messages?room_id=eq.${encodeURIComponent(roomId)}&select=*&order=created_at.asc&limit=${limit}`,
      { headers: headers() },
    );
    if (!res.ok) return [];
    const rows = (await res.json()) as RemoteRow[];
    return Array.isArray(rows) ? rows.map(fromRow) : [];
  } catch {
    return [];
  }
}

export async function postRemoteMessages(messages: RoomMessage[]): Promise<boolean> {
  if (!messages.length) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/office_messages`, {
      method: 'POST',
      headers: { ...headers(), Prefer: 'return=minimal' },
      body: JSON.stringify(
        messages.map((m) => ({
          id: m.id,
          room_id: m.roomId,
          sender_id: m.senderId,
          sender_name: m.senderName,
          sender_role: m.senderRole ?? null,
          kind: m.kind,
          text: m.text.slice(0, 2000),
        })),
      ),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** 방 하나를 구독한다: 이 기기(BroadcastChannel·localStorage) + 다른 기기(Supabase) */
export function useRoomSync(roomId: string | null, roomInfo?: { name: string; hostName: string; topic?: string }) {
  const [messages, setMessages] = useState<RoomMessage[]>([]);
  const [online, setOnline] = useState(false);
  const [room, setRoom] = useState<RoomInfo | null>(null);
  const onlineRef = useRef(false);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const infoRef = useRef(roomInfo);
  infoRef.current = roomInfo;

  const mergeInto = useCallback((incoming: RoomMessage[]) => {
    if (!incoming.length) return;
    setMessages((prev) => mergeMessages([...prev, ...incoming]));
  }, []);

  useEffect(() => {
    if (!roomId) return;
    let cancelled = false;
    let timer: number | undefined;
    setMessages(readLocalMessages(roomId));
    setRoom(null);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(CHANNEL);
      channelRef.current = channel;
      channel.onmessage = (event: MessageEvent) => {
        const data = event.data as { type?: string; roomId?: string; messages?: RoomMessage[] };
        if (data?.type === 'room-messages' && data.roomId === roomId && Array.isArray(data.messages)) {
          mergeInto(data.messages);
          writeLocalMessages(roomId, mergeMessages([...readLocalMessages(roomId), ...data.messages]));
        }
      };
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key !== lsKey(roomId) || !event.newValue) return;
      try {
        const parsed = JSON.parse(event.newValue) as RoomMessage[];
        if (Array.isArray(parsed)) mergeInto(parsed);
      } catch {
        /* 무시 */
      }
    };
    window.addEventListener('storage', onStorage);

    const poll = async () => {
      if (cancelled) return;
      const info: RoomInfo = {
        id: roomId,
        name: infoRef.current?.name ?? 'AI 오피스',
        hostName: infoRef.current?.hostName,
        topic: infoRef.current?.topic,
      };
      const created = await ensureRoom(info);
      if (cancelled) return;
      if (created) {
        const remote = await fetchRemoteMessages(roomId);
        if (cancelled) return;
        onlineRef.current = true;
        setOnline(true);
        mergeInto(remote);
        writeLocalMessages(roomId, mergeMessages([...readLocalMessages(roomId), ...remote]));
        const roomInfo = await fetchRoomInfo(roomId);
        if (!cancelled && roomInfo) setRoom(roomInfo);
        window.clearTimeout(timer);
        timer = window.setTimeout(poll, 2000);
        return;
      } else {
        onlineRef.current = false;
        setOnline(false);
      }
      timer = window.setTimeout(poll, 2000);
    };
    void poll();

    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
      window.removeEventListener('storage', onStorage);
      channel?.close();
      channelRef.current = null;
    };
  }, [roomId, mergeInto]);

  const send = useCallback(
    async (
      input: { senderId: string; senderName: string; senderRole?: string; kind: RoomKind; text: string }[],
    ): Promise<RoomMessage[]> => {
      if (!roomId || !input.length) return [];
      const now = Date.now();
      const created: RoomMessage[] = input.map((item, i) => ({
        id: newMessageId(),
        roomId,
        senderId: item.senderId,
        senderName: item.senderName,
        senderRole: item.senderRole,
        kind: item.kind,
        text: item.text,
        createdAt: now + i,
      }));
      mergeInto(created);
      writeLocalMessages(roomId, mergeMessages([...readLocalMessages(roomId), ...created]));
      channelRef.current?.postMessage({ type: 'room-messages', roomId, messages: created });
      if (onlineRef.current) void postRemoteMessages(created);
      return created;
    },
    [roomId, mergeInto],
  );

  const reload = useCallback(async () => {
    if (!roomId) return;
    const remote = await fetchRemoteMessages(roomId);
    if (remote.length) mergeInto(remote);
  }, [roomId, mergeInto]);

  return { messages, online, room, send, reload };
}

/** 회의 내용을 회의실 대화로 올린다 (외부 참여자가 읽을 수 있게) */
export function meetingToRoomMessages(meeting: Meeting, teamName: (id: string) => string): Omit<RoomMessage, 'id' | 'roomId' | 'createdAt'>[] {
  const out: Omit<RoomMessage, 'id' | 'roomId' | 'createdAt'>[] = [
    {
      senderId: 'host',
      senderName: '오피스',
      kind: 'system',
      text: `회의가 열렸습니다 · ${meeting.topic}`,
    },
  ];
  for (const s of meeting.speeches) {
    if (s.kind === 'user') {
      out.push({ senderId: 'you', senderName: '진행자', senderRole: '오피스 사용자', kind: 'host', text: s.text });
      continue;
    }
    const name = teamName(s.expertId);
    out.push({
      senderId: s.expertId,
      senderName: name,
      senderRole: DEPT_BY_KEY[s.dept ?? 'strategy'].name,
      kind: 'agent',
      text: s.text,
    });
  }
  const r = meeting.report;
  if (r?.strategies?.length) {
    out.push({
      senderId: 'host',
      senderName: '오피스',
      kind: 'system',
      text: `회의 결과 · ${r.title} / ${r.strategies.map((x, i) => `${i + 1}. ${x.title}`).join(' · ')}`,
    });
  }
  return out.slice(0, 60);
}
