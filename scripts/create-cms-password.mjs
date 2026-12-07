import { randomBytes, scryptSync } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = createInterface({ input: stdin, output: stdout });
try {
  const password = await rl.question('Enter a strong CMS administrator password (minimum 14 characters): ');
  if (password.length < 14 || password.length > 200) throw new Error('Password must be between 14 and 200 characters.');
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  console.log('\nCMS_ADMIN_PASSWORD_HASH=scrypt$' + salt + '$' + hash);
  console.log('Store this value in the server environment. Do not commit it to Git or expose it to the browser.');
} finally { rl.close(); }
