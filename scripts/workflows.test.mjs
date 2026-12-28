import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { parse } from 'yaml';

const workflow = async name => parse(await readFile('.github/workflows/' + name + '.yml', 'utf8'));
const ci = await workflow('ci');
const deploy = await workflow('publicar');

test('CI valida PR e push na main sem escrita nem publicação', () => {
  assert.deepEqual(ci.on, { pull_request: { branches: ['main'] }, push: { branches: ['main'] } });
  assert.deepEqual(Object.keys(ci.jobs), ['build']);
  assert.notEqual(ci.concurrency.group, deploy.concurrency.group);
  assert.equal(ci.concurrency['cancel-in-progress'], true);
  assert.equal(deploy.concurrency['cancel-in-progress'], false);
});

const pinnedAction = (repo) => new RegExp(`^${repo.replace('/', '\\/')}@[0-9a-f]{40}$`);

test('validação idêntica nos dois builds, com acesso apenas de leitura e Actions pinadas por SHA', () => {
  for (const flow of [ci, deploy]) {
    assert.deepEqual(flow.permissions, { contents: 'read' });
    assert.deepEqual(flow.jobs.build.permissions, { contents: 'read' });
    for (const job of Object.values(flow.jobs)) {
      for (const step of job.steps) {
        if (step.uses) assert.match(step.uses, /^[^@]+@[0-9a-f]{40}$/, 'Action sem SHA completo: ' + step.uses);
      }
    }
  }
  const steps = ci.jobs.build.steps;
  assert.deepEqual(deploy.jobs.build.steps.slice(0, -1), steps);
  assert.match(steps[0].uses, pinnedAction('actions/checkout'));
  assert.equal(steps[0].with['persist-credentials'], false);
  assert.match(steps[1].uses, pinnedAction('actions/setup-node'));
  assert.equal(steps[1].with['node-version'], '22');
  assert.deepEqual(steps.slice(2).map(step => step.run), [
    'npm ci', 'npm test', 'rm -rf -- dist && npm run build',
    'npm exec -- playwright install --with-deps chromium', 'npm run test:browser',
  ]);
});

test('publicação na main por push (ignorando documentação) ou disparo manual, com escrita isolada', () => {
  assert.deepEqual(deploy.on, {
    push: {
      branches: ['main'],
      'paths-ignore': ['docs/**', 'README.md'],
    },
    workflow_dispatch: null,
  });
  assert.deepEqual(Object.keys(deploy.jobs), ['build', 'publicar']);
  for (const job of Object.values(deploy.jobs)) assert.equal(job.if, "github.ref == 'refs/heads/main'");
  assert.equal(deploy.jobs.publicar.needs, 'build');
  assert.deepEqual(deploy.jobs.publicar.permissions, { contents: 'write' });
});

test('transfere arquivos ocultos e exige dist/.htaccess antes do rsync', () => {
  const upload = deploy.jobs.build.steps.at(-1);
  assert.match(upload.uses, pinnedAction('actions/upload-artifact'));
  assert.equal(upload.with['include-hidden-files'], true);
  assert.equal(upload.with.path, 'dist/');
  const [download, sync] = deploy.jobs.publicar.steps;
  assert.match(download.uses, pinnedAction('actions/download-artifact'));
  assert.equal(download.with.name, upload.with.name);
  assert.equal(download.with.path, 'dist/');
  assert.match(sync.run, /^test -s dist\/\.htaccess$[\s\S]*^rsync -a --checksum --delete --exclude \.git dist\//m);
  assert.match(sync.run, /^git push origin publicacao$/m);
  assert.doesNotMatch(sync.run, /--force|git push -f/);
});
