import fs from 'node:fs';

const manifestPath = 'android/app/src/main/AndroidManifest.xml';
if (!fs.existsSync(manifestPath)) {
  console.error(`AndroidManifest.xml پیدا نشد: ${manifestPath}`);
  process.exit(1);
}
let xml = fs.readFileSync(manifestPath, 'utf8');
const permission = '<uses-permission android:name="android.permission.RECORD_AUDIO" />';
if (!xml.includes('android.permission.RECORD_AUDIO')) {
  xml = xml.replace(/<manifest\b[^>]*>/, match => `${match}\n    ${permission}`);
  fs.writeFileSync(manifestPath, xml);
}
if (!xml.includes('android.permission.RECORD_AUDIO')) {
  console.error('افزودن مجوز میکروفون ناموفق بود.');
  process.exit(1);
}
console.log('مجوز RECORD_AUDIO در AndroidManifest.xml ثبت شد.');
