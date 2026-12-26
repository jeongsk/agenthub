/**
 * 도구·블로그 원본 Markdown의 마지막 내용 커밋 날짜를 src/data/lastmod.json 에 쓴다.
 * 날짜와 함께 원본 해시를 적는다. 해시가 다르면(기록 뒤에 고친 글) sitemap은 lastmod를 뺀다.
 * 전체 git 이력이 필요하다. Cloudflare Pages 빌드는 이력이 얕을 수 있어 결과를 커밋해 둔다.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { basename } from 'node:path';

const git = (...args) => execFileSync('git', args, { encoding: 'utf-8', maxBuffer: 64 * 1024 * 1024 });

if (git('rev-parse', '--is-shallow-repository').trim() === 'true') {
  console.error('얕은 clone에서는 날짜를 알 수 없습니다.');
  process.exit(1);
}

const log = git('log', '-M', '--name-status', '--format=@%cs', '--', 'src/content');
const result = {};
let date;
for (const line of log.split('\n')) {
  if (line.startsWith('@')) {
    date = line.slice(1);
    continue;
  }
  const [status, ...files] = line.split('\t');
  const file = files.at(-1);
  // 삭제와 내용 변화 없는 이동(R100)은 수정으로 치지 않는다.
  if (!file || status === 'D' || status === 'R100') continue;
  const match = /^src\/content\/(tools|blog)\/(.+)\.md$/.exec(file);
  if (!match || !existsSync(file)) continue;
  const path = `/${match[1]}/${basename(match[2]).toLowerCase()}/`;
  result[path] ??= [date, createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 12)];
}

const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
await writeFile('src/data/lastmod.json', `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`lastmod ${Object.keys(sorted).length}건`);
