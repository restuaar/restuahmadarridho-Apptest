const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function base64Decode(input: string): string {
  const cleaned = input.replace(/[^A-Za-z0-9+/]/g, '');
  let output = '';
  for (let i = 0; i < cleaned.length; i += 4) {
    const e1 = B64.indexOf(cleaned[i]);
    const e2 = B64.indexOf(cleaned[i + 1]);
    const e3 = B64.indexOf(cleaned[i + 2]);
    const e4 = B64.indexOf(cleaned[i + 3]);
    output += String.fromCharCode((e1 << 2) | (e2 >> 4));
    if (e3 !== -1) output += String.fromCharCode(((e2 & 15) << 4) | (e3 >> 2));
    if (e4 !== -1) output += String.fromCharCode(((e3 & 3) << 6) | e4);
  }
  return output;
}

export interface JwtPayload {
  sub?: string;
  userId?: string;
  role?: 'admin' | 'user';
  iat?: number;
  exp?: number;
}

export function decodeJwt(token: string): JwtPayload | null {
  try {
    const part = token.split('.')[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(base64Decode(base64)) as JwtPayload;
  } catch {
    return null;
  }
}
