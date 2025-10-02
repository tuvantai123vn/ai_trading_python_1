import fs from 'fs';
import path from 'path';
import url from 'url';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const localPath = path.join(__dirname, '..', 'config.local.json');
const samplePath = path.join(__dirname, '..', 'config.sample.json');

function loadJSON(p){
  return JSON.parse(fs.readFileSync(p, 'utf-8'));
}

let cfg = loadJSON(samplePath);
if (fs.existsSync(localPath)) {
  const local = loadJSON(localPath);
  cfg = { ...cfg, ...local };
  console.log('[config] loaded config.local.json');
} else {
  console.warn('[config] using config.sample.json (hãy tạo config.local.json để ghi đè)');
}

export default cfg;
