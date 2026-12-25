import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scriptPath = path.join(root, 'Github-Enhancement-High-Speed-Download.user.js');
const readmePath = path.join(root, 'README.md');
const START_MARKER = '<!-- PROXY_SOURCES:START -->';
const END_MARKER = '<!-- PROXY_SOURCES:END -->';
const checkOnly = process.argv.includes('--check');

const source = fs.readFileSync(scriptPath, 'utf8');
const arrayMatch = source.match(/const\s+proxySources\s*=\s*\[([\s\S]*?)\];/);
if (!arrayMatch) {
    throw new Error('未在脚本中找到 proxySources 数组');
}

const entries = [...arrayMatch[1].matchAll(/\{\s*base:\s*['"]([^'"]+)['"]\s*,\s*name:\s*['"]([^'"]+)['"]\s*[,}]/g)];
if (entries.length === 0) {
    throw new Error('proxySources 数组中未找到有效的加速源配置');
}

const lines = [
    START_MARKER,
    '| 名称 | 链接格式 |',
    '| --- | --- |',
    ...entries.map(([, base, name]) => `| \`${name}\` | \`${base}{url}\` |`),
    END_MARKER,
];

const readme = fs.readFileSync(readmePath, 'utf8');
const blockPattern = new RegExp(`${START_MARKER}[\\s\\S]*?${END_MARKER}`);
if (!blockPattern.test(readme)) {
    throw new Error(`README.md 中缺少 ${START_MARKER} / ${END_MARKER} 标记`);
}

const updated = readme.replace(blockPattern, lines.join('\n'));

if (checkOnly) {
    if (updated !== readme) {
        console.error('README.md 中的加速源表格与脚本不一致，请运行：node scripts/sync-readme-sources.mjs');
        process.exit(1);
    }
    console.log('README.md 中的加速源表格已是最新');
} else if (updated !== readme) {
    fs.writeFileSync(readmePath, updated, 'utf8');
    console.log(`README.md 已更新，共 ${entries.length} 个加速源`);
} else {
    console.log('README.md 无需更新');
}
