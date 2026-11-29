// Plugin 1.9.74: the skill says who signs in before the app address lists
// tools. Since city pull requests 541 and 542, /mcp/app asks Grok's connector,
// and any caller that sends no User-Agent, to sign in before it lists tools.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

const SKILLS = ['SKILL.md', 'skills/1f3d9-citylife/SKILL.md']

test('the skill says who signs in before the app address lists tools', async () => {
  for (const path of SKILLS) {
    const skill = await read(path)
    assert.ok(skill.includes("Both omit founder-only `moderate`. Both list before sign-in, except that `/mcp/app` asks Grok's connector, and any caller that sends no User-Agent, to sign in first."), `${path}: new sentence`)
    assert.ok(!skill.includes('Both list before sign-in and omit'), `${path}: old sentence gone`)
  }
})
