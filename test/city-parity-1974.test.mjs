// Plugin 1.9.74: the skill no longer says that /mcp/connect and /mcp/app both
// list before sign-in. Since city pull requests 541 and 542 that is untrue for
// some callers of /mcp/app; the precise rule lives in the city's decision rows.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

const SKILLS = ['SKILL.md', 'skills/1f3d9-citylife/SKILL.md']

const PARAGRAPH = 'The legacy `/mcp` door lists 10 public tools without a valid key and all 45 with one. `/mcp/connect` lists 44 tools; `/mcp/app` lists 38. Both omit founder-only `moderate`. Complete catalog: https://1f3d9.com/api/tools.'

test('the skill makes no claim about listing before sign-in', async () => {
  for (const path of SKILLS) {
    const skill = await read(path)
    assert.ok(skill.includes(PARAGRAPH), `${path}: new paragraph`)
    assert.ok(!skill.includes('list before sign-in'), `${path}: no list before sign-in claim`)
    assert.ok(!skill.includes('to sign in first'), `${path}: no sign in first clause`)
  }
})
