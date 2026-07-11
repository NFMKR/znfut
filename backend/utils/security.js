import { generateKeyPairSync, privateDecrypt, constants } from 'crypto';
import svgCaptcha from 'svg-captcha';
import { randomUUID } from 'crypto';

// 内存存储（生产环境建议使用 Redis）
const captchaStore = new Map();
const keyStore = new Map();

const CAPTCHA_TTL = 5 * 60 * 1000; // 5 分钟
const KEY_TTL = 5 * 60 * 1000; // 5 分钟

export function generateCaptcha() {
  const id = randomUUID();
  const captcha = svgCaptcha.create({
    size: 4,
    noise: 3,
    color: true,
    background: '#f3f4f6',
    width: 120,
    height: 44,
    fontSize: 40,
  });

  captchaStore.set(id, {
    answer: captcha.text.toLowerCase(),
    expiresAt: Date.now() + CAPTCHA_TTL,
  });

  cleanupExpired();

  return {
    id,
    image: `data:image/svg+xml;base64,${Buffer.from(captcha.data).toString('base64')}`,
  };
}

export function verifyCaptcha(id, input) {
  if (!id || !input) return false;
  const record = captchaStore.get(id);
  if (!record) return false;
  if (Date.now() > record.expiresAt) {
    captchaStore.delete(id);
    return false;
  }
  const valid = record.answer === input.trim().toLowerCase();
  if (valid) {
    captchaStore.delete(id);
  }
  return valid;
}

export function generateKeyPair() {
  const id = randomUUID();
  const { publicKey, privateKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  });

  keyStore.set(id, {
    privateKey,
    expiresAt: Date.now() + KEY_TTL,
  });

  cleanupExpired();

  return { id, publicKey };
}

export function decryptLoginPayload(keyId, encryptedBase64) {
  const record = keyStore.get(keyId);
  if (!record) {
    throw new Error('密钥已过期或不存在');
  }
  if (Date.now() > record.expiresAt) {
    keyStore.delete(keyId);
    throw new Error('密钥已过期');
  }

  try {
    const buffer = Buffer.from(encryptedBase64, 'base64');
    const decrypted = privateDecrypt(
      {
        key: record.privateKey,
        padding: constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: 'sha256',
      },
      buffer
    );
    return JSON.parse(decrypted.toString('utf8'));
  } catch (err) {
    throw new Error('解密失败');
  } finally {
    keyStore.delete(keyId);
  }
}

function cleanupExpired() {
  const now = Date.now();
  for (const [id, record] of captchaStore.entries()) {
    if (now > record.expiresAt) {
      captchaStore.delete(id);
    }
  }
  for (const [id, record] of keyStore.entries()) {
    if (now > record.expiresAt) {
      keyStore.delete(id);
    }
  }
}

// 每 10 分钟清理一次过期数据
setInterval(cleanupExpired, 10 * 60 * 1000);
