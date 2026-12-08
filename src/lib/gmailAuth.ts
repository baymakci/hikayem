import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export const SCOPES = ['https://www.googleapis.com/auth/gmail.send'];

const provider = new GoogleAuthProvider();
SCOPES.forEach((scope) => provider.addScope(scope));

let isSigningIn = false;
let cachedAccessToken: string | null = null;

export function initGmailAuth(
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      cachedAccessToken = null;
      onAuthFailure?.();
    }
  });
}

export async function signInWithGoogleForGmail(): Promise<{
  user: User;
  accessToken: string;
}> {
  isSigningIn = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Google erişim belirteci alınamadı.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export async function getGmailAccessToken(): Promise<string | null> {
  return cachedAccessToken;
}

export async function signOutGmail(): Promise<void> {
  await auth.signOut();
  cachedAccessToken = null;
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function encodeMimeHeader(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `=?UTF-8?B?${btoa(binary)}?=`;
}

export interface SendReaderLetterParams {
  to: string;
  senderName: string;
  replyToEmail?: string;
  messageBody: string;
  accessToken: string;
}

export async function sendReaderLetterEmail({
  to,
  senderName,
  replyToEmail,
  messageBody,
  accessToken,
}: SendReaderLetterParams): Promise<void> {
  const subjectText = `baymakci Web Sitesi — Okur Mektubu (${senderName})`;
  const headers = [
    `To: ${to}`,
    `Subject: ${encodeMimeHeader(subjectText)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
  ];

  if (replyToEmail && replyToEmail.trim()) {
    headers.push(`Reply-To: ${replyToEmail.trim()}`);
  }

  const fullBody = [
    `Gönderen: ${senderName}`,
    replyToEmail && replyToEmail.trim()
      ? `E-posta: ${replyToEmail.trim()}`
      : 'E-posta: Belirtilmedi',
    '',
    'Mesaj:',
    messageBody,
  ].join('\n');

  const rawMessage = `${headers.join('\r\n')}\r\n\r\n${fullBody}`;

  const response = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw: toBase64Url(rawMessage) }),
    }
  );

  if (!response.ok) {
    let detail = '';
    try {
      const errJson = await response.json();
      detail = errJson?.error?.message || '';
    } catch {
      // ignore json parse error
    }
    if (response.status === 401) {
      cachedAccessToken = null;
      throw new Error('Oturum süresi doldu. Lütfen Google ile tekrar giriş yapın.');
    }
    throw new Error(detail || 'E-posta gönderilemedi. Lütfen tekrar deneyin.');
  }
}
