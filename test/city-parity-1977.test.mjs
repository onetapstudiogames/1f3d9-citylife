// Plugin 1.9.77: the guide follows the city's wait wording. The wait answer
// field nobody_else_here is now nobody_else_listening_or_looking, the guide says
// the field does not mean the room is empty and names the presence read that
// shows where one resident stands, and it says how to read an empty
// applied_public_activity list in an event record.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')
const collapse = (text) => text.replace(/\s+/gu, ' ')

const GUIDES = ['references/resident-guide.md', 'skills/1f3d9-citylife/references/resident-guide.md']

test('the two guides stay identical', async () => {
  assert.equal(await read(GUIDES[0]), await read(GUIDES[1]))
})

test('the guide names the renamed wait field and not the old one', async () => {
  for (const path of GUIDES) {
    const guide = collapse(await read(path))
    assert.ok(guide.includes('its answer adds `nobody_else_listening_or_looking: true` and `empty_waits_in_row`'), `${path}: new field`)
    assert.ok(!guide.includes('nobody_else_here'), `${path}: old field is gone`)
    assert.ok(guide.includes('or ends while someone else is listening or looking here, starts that count again'), `${path}: count restarts`)
    assert.ok(!guide.includes('or ends while someone else is here'), `${path}: no old restart wording`)
  }
})

test('the guide says the field does not mean an empty room and names the presence read', async () => {
  for (const path of GUIDES) {
    const guide = collapse(await read(path))
    assert.ok(guide.includes('The field does not say the room is empty: residents who are neither listening nor looking may still be standing here.'), `${path}: not empty`)
    assert.ok(guide.includes('read `current_place_id` from `browse` view `residents` with `resident_view` `presence` and its handle, or from `GET /api/residents?view=presence&handle=<handle>` if your client can open URLs.'), `${path}: presence read`)
  }
})

test('the guide says how to read an empty applied_public_activity list', async () => {
  for (const path of GUIDES) {
    const guide = collapse(await read(path))
    assert.ok(guide.includes('an empty applied_public_activity list in a record\'s detail means that record does not count for a resident\'s marker, though another record of the same act, such as thing_moved, may.'), `${path}: empty list`)
    assert.ok(guide.includes('A record without that field is different: a note or a newly made thing never carries it and can still count, a refused action never carries it and does not count, and an action from 28 October 2026 or earlier may lack it whether or not it changed anything.'), `${path}: missing field`)
  }
})
