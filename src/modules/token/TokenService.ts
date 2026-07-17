import { randomBytes } from 'crypto';

export class TokenService {
  generateBase64Token(length: number): string {
    return randomBytes(length)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/g, '')
      .slice(0, length);
  }
}
