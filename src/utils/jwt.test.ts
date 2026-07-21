import { decodeJwt } from './jwt';

function makeToken(payload: Record<string, unknown>): string {
  const b64url = (obj: Record<string, unknown>) =>
    Buffer.from(JSON.stringify(obj))
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  return `${b64url({ alg: 'HS256', typ: 'JWT' })}.${b64url(payload)}.signature`;
}

describe('decodeJwt', () => {
  it('reads userId and role from a real-shaped token', () => {
    const token = makeToken({
      sub: '019f7a62-e603-7446-9109-130e804dd1b2',
      userId: '019f7a62-e5de-7446-9109-0ad9d2f01c4f',
      role: 'admin',
      iat: 1784554798,
      exp: 1784555698,
    });
    const payload = decodeJwt(token);
    expect(payload?.userId).toBe('019f7a62-e5de-7446-9109-0ad9d2f01c4f');
    expect(payload?.role).toBe('admin');
    expect(payload?.exp).toBe(1784555698);
  });

  it('returns null for a malformed token', () => {
    expect(decodeJwt('not-a-jwt')).toBeNull();
  });
});
