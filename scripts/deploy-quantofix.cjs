#!/usr/bin/env node
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function run(cmd, args, opts = {}) {
  const res = spawnSync(cmd, args, { stdio: 'inherit', shell: true, ...opts });
  if (res.error) {
    console.error(res.error);
    process.exit(res.status || 1);
  }
  if (res.status !== 0) process.exit(res.status);
}

const repoRoot = path.resolve(__dirname, '..');
const projectDir = process.argv[2] || 'artifacts/quantofix';
const projectPath = path.resolve(repoRoot, projectDir);

// parse optional --project <id>
let firebaseProject = '';
const projIdx = process.argv.indexOf('--project');
if (projIdx !== -1 && process.argv.length > projIdx + 1) firebaseProject = process.argv[projIdx + 1];
if (!firebaseProject) firebaseProject = process.env.FIREBASE_PROJECT || '';

if (!fs.existsSync(projectPath)) {
  console.error(`Project directory not found: ${projectPath}`);
  process.exit(1);
}

process.chdir(projectPath);
console.log(`Working in ${projectPath}`);

// prefer pnpm
let usePnpm = false;
try {
  const v = spawnSync('pnpm', ['--version'], { stdio: 'ignore', shell: true });
  usePnpm = v.status === 0;
} catch (e) {
  usePnpm = false;
}

if (usePnpm) {
  console.log('Using pnpm');
  // try frozen install, but don't exit process on failure here — fall back gracefully
  let res = spawnSync('pnpm', ['install', '--frozen-lockfile'], { stdio: 'inherit', shell: true });
  if (res.error || res.status !== 0) {
    console.log('pnpm --frozen-lockfile failed, trying pnpm install');
    res = spawnSync('pnpm', ['install'], { stdio: 'inherit', shell: true });
    if (res.error || res.status !== 0) {
      console.log('pnpm install failed, falling back to npm');
      usePnpm = false;
    }
  }
  if (usePnpm) run('pnpm', ['build']);
} else {
  console.log('pnpm not available, using npm');
  run('npm', ['install']);
  run('npm', ['run', 'build']);
}

// copy verification file if exists at repo root
const verificationName = 'googled234bbb90b9abf3a.html';
const verificationSrc = path.join(repoRoot, verificationName);
if (fs.existsSync(verificationSrc)) {
  const destDir = path.join(projectPath, 'dist', 'public');
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
  const dest = path.join(destDir, verificationName);
  console.log(`Copying verification file to ${dest}`);
  fs.copyFileSync(verificationSrc, dest);
}

// deploy via npx firebase-tools
process.chdir(repoRoot);
const deployArgs = ['firebase-tools', 'deploy', '--only', 'hosting'];
if (firebaseProject) deployArgs.push('--project', firebaseProject);
run('npx', deployArgs);

console.log('Deploy finished.');
