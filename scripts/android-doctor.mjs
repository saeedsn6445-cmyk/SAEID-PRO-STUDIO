import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const checks = [];
const add = (name, ok, detail) => checks.push({ name, ok, detail });
const command = (bin, args = []) => spawnSync(bin, args, { encoding: 'utf8', windowsHide: true });
const nodeMajor = Number(process.versions.node.split('.')[0]);
add('Node.js', nodeMajor >= 22, `نسخه فعلی ${process.versions.node}؛ حداقل 22`);
const java = command('java', ['-version']);
const javaText = `${java.stderr || ''}${java.stdout || ''}`;
const javaMatch = javaText.match(/version "?(\d+)/) || javaText.match(/openjdk (\d+)/i);
const javaMajor = javaMatch ? Number(javaMatch[1]) : 0;
add('Java JDK', java.status === 0 && javaMajor >= 21, javaMajor ? `نسخه فعلی ${javaMajor}؛ حداقل 21` : 'Java قابل شناسایی نیست');

const sdkCandidates = [process.env.ANDROID_HOME, process.env.ANDROID_SDK_ROOT,
  path.join(process.env.HOME || '', 'Android', 'Sdk'),
  path.join(process.env.LOCALAPPDATA || '', 'Android', 'Sdk')].filter(Boolean);
const sdk = sdkCandidates.find(p => fs.existsSync(p));
add('Android SDK', Boolean(sdk), sdk ? `مسیر شناسایی‌شده: ${sdk}` : 'SDK پیدا نشد؛ Android Studio و Android SDK را نصب کنید و ANDROID_HOME را تنظیم کنید');
if (sdk) {
  const platformTools = path.join(sdk, 'platform-tools');
  const adb = path.join(platformTools, process.platform === 'win32' ? 'adb.exe' : 'adb');
  add('Android Platform Tools', fs.existsSync(adb), fs.existsSync(adb) ? 'ADB نصب شده' : 'platform-tools نصب نیست؛ از SDK Manager نصب کنید');
  const platforms = path.join(sdk, 'platforms');
  const apiDirs = fs.existsSync(platforms) ? fs.readdirSync(platforms).filter(x => /^android-\d+$/.test(x)) : [];
  add('Android SDK Platform', apiDirs.length > 0, apiDirs.length ? `پلتفرم‌های نصب‌شده: ${apiDirs.join(', ')}` : 'حداقل یک Android SDK Platform نصب کنید');
}

const androidDir = path.join(root, 'android');
const wrapper = path.join(androidDir, process.platform === 'win32' ? 'gradlew.bat' : 'gradlew');
const nativeReady = fs.existsSync(wrapper);
add('پروژه بومی Android', nativeReady, nativeReady ? 'پروژه و Gradle Wrapper پیدا شد' : 'پوشه android هنوز تولید نشده؛ npm install و سپس npm run cap:add:android');
if (nativeReady && process.platform !== 'win32') {
  try { fs.accessSync(wrapper, fs.constants.X_OK); add('مجوز اجرای Gradle', true, 'gradlew اجرایی است'); }
  catch { add('مجوز اجرای Gradle', false, 'اجازه اجرا ندارد؛ chmod +x android/gradlew را اجرا کنید'); }
}
for (const dep of ['@capacitor/cli', '@capacitor/core', '@capacitor/android']) {
  const installed = fs.existsSync(path.join(root, 'node_modules', dep, 'package.json'));
  add(dep, installed, installed ? 'وابستگی نصب شده' : 'نصب نشده؛ npm install را اجرا کنید');
}
const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');
if (nativeReady) {
  const manifest = fs.existsSync(manifestPath) ? fs.readFileSync(manifestPath, 'utf8') : '';
  add('مجوز میکروفون', /android\.permission\.RECORD_AUDIO/.test(manifest), manifest ? 'مجوز RECORD_AUDIO بررسی شد' : 'AndroidManifest.xml پیدا نشد؛ پس از تولید پروژه بررسی کنید');
}
console.log('\nSAEID PRO STUDIO — گزارش آمادگی ساخت Android\n');
for (const c of checks) console.log(`${c.ok ? 'PASS' : 'NEEDS SETUP'}  ${c.name}: ${c.detail}`);
const ready = checks.every(c => c.ok);
console.log(`\nنتیجه: ${ready ? 'پیش‌نیازها آماده‌اند؛ مرحله ساخت APK قابل اجراست.' : 'APK هنوز قابل ساخت تأیید نشده؛ موارد بالا را تکمیل کنید.'}`);
process.exitCode = ready ? 0 : 1;
