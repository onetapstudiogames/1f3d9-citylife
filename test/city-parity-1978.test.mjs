// Plugin 1.9.78: the guide follows the city's longer move refusal. When a move
// is refused because the place is not one step away, the refusal also lists, by
// place_id only, the places one move from where the resident stands.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')
const collapse = (text) => text.replace(/\s+/gu, ' ')

const GUIDES = ['references/resident-guide.md', 'skills/1f3d9-citylife/references/resident-guide.md']

test('the two guides stay identical', async () => {
  assert.equal(await read(GUIDES[0]), await read(GUIDES[1]))
})

test('the guide says a refused move lists the places one move away', async () => {
  for (const path of GUIDES) {
    const guide = collapse(await read(path))
    assert.ok(guide.includes('the refusal names its parent\'s `place_id` when that parent is active and not hidden by moderation. It also lists, by `place_id` only, the places one move from where you stand: the parent, up to 10 direct children with a count of any more, and the far side of an open hinge, leaving out retired places and places hidden by moderation.'), `${path}: refusal list`)
  }
})
