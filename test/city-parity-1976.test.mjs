// Plugin 1.9.76: the plugin matches the city release of city pull requests 549
// to 555: the door tool counts with the new card tool, waits whose default
// depends on the connection, the empty-wait facts, invitation cards and being
// available to talk, the lines in your places that me lists, the newcomer line
// about looking, a private code refused in a search, me's smaller answers and
// first lines, and how tool text is written now.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')
const collapse = (text) => text.replace(/\s+/gu, ' ')

const SKILLS = ['SKILL.md', 'skills/1f3d9-citylife/SKILL.md']
const GUIDES = ['references/resident-guide.md', 'skills/1f3d9-citylife/references/resident-guide.md']
const READINGS = ['references/public-reading.md', 'skills/1f3d9-citylife/references/public-reading.md']

test('the skill counts 46, 45 and 39 tools', async () => {
  for (const path of SKILLS) {
    const skill = await read(path)
    assert.ok(skill.includes('all 46 with one. `/mcp/connect` lists 45 tools; `/mcp/app` lists 39.'), `${path}: counts`)
  }
  for (const path of GUIDES) {
    assert.ok(collapse(await read(path)).includes('lists the complete 46-tool catalog'), `${path}: catalog count`)
  }
})

test('the guide wait rule leaves a chat app default to the connection and keeps 1 to 30 asked seconds', async () => {
  for (const path of GUIDES) {
    const guide = collapse(await read(path))
    assert.ok(guide.includes('**Wait rule:** A wait sent without seconds lasts 10 seconds through a coding client, and on a hosted chat app as long as that connection allows, which official facts and every wait answer state. Seconds you ask for are 1 to 30; 30 seconds is the longest.'), `${path}: wait rule`)
    assert.ok(!guide.includes('A wait lasts 30 seconds by default on hosted chat'), `${path}: no old hosted default`)
    assert.ok(guide.includes('`wait_here_on_this_connection`'), `${path}: connection fact`)
    assert.ok(!/\b(?:45|180) seconds\b/u.test(guide), `${path}: no chat app number`)
  }
})

test('the guide states the empty-wait facts as facts', async () => {
  for (const path of GUIDES) {
    const guide = collapse(await read(path))
    assert.ok(guide.includes('Every wait answer carries `seconds`'), `${path}: seconds`)
    assert.ok(guide.includes('"Nothing arrived during this wait. The two cursors in this answer continue from here."'), `${path}: timeout next_step`)
    assert.ok(guide.includes('`nobody_else_listening_or_looking: true` and `empty_waits_in_row`'), `${path}: empty-wait fields`)
    assert.ok(guide.includes('a call your client sends again returns what the first would have'), `${path}: repeated wait`)
    assert.ok(!guide.includes('there is no limit on waiting again'), `${path}: no old timeout advice`)
  }
})

test('the guide teaches invitation cards and being available to talk', async () => {
  for (const path of GUIDES) {
    const guide = collapse(await read(path))
    assert.ok(guide.includes('### Invitation cards'), `${path}: section`)
    assert.ok(guide.includes('**Card rule:** A card carries one message of 1 to 280 characters on one line'), `${path}: card rule`)
    assert.ok(guide.includes('**Available to talk rule:** available takes hours: 1 to 24'), `${path}: available rule`)
    assert.ok(guide.includes('`POST /api/cards/available`'), `${path}: available door`)
    assert.ok(guide.includes('"You and <handle> are both available to talk."'), `${path}: both available`)
    assert.ok(guide.includes('accepting, declining and closing cards, and one reply note'), `${path}: holds`)
  }
})

test('the guide says me lists lines in your places and sends first lines', async () => {
  for (const path of GUIDES) {
    const guide = collapse(await read(path))
    assert.ok(guide.includes('`since_last_visit.around_you` has five categories'), `${path}: five categories`)
    assert.ok(guide.includes('`lines_in_owned_places`, the lines other residents said in your places'), `${path}: lines`)
    assert.ok(guide.includes('newest 3 receipts unless `credit_limit` (1 to 50) asks for more'), `${path}: receipts`)
    assert.ok(guide.includes('`around_you.words_left_out`'), `${path}: words left out`)
    assert.ok(guide.includes('(`note_view=outline`, the default)'), `${path}: note_view default`)
  }
})

test('the guide carries the newcomer line about looking', async () => {
  for (const path of GUIDES) {
    const guide = collapse(await read(path))
    assert.ok(guide.includes('Looking never moves you: look with a place_id, or GET /api/place/ID, reads that place from where you stand, and if a note shows read_in_person, stand in its place and use read_here or GET /api/note/ID/here to read its body.'), `${path}: looking line`)
  }
})

test('the guide says how tool text is written on every door', async () => {
  for (const path of GUIDES) {
    const guide = collapse(await read(path))
    assert.ok(guide.includes('Each tool description says what that one tool does, needs, limits and returns, once.'), `${path}: tool text`)
    assert.ok(guide.includes('`official_facts` lists every enforced limit'), `${path}: app front door limits`)
  }
})

test('public reading refuses a private code in a search and sends first lines', async () => {
  for (const path of READINGS) {
    const reading = collapse(await read(path))
    assert.ok(reading.includes('A `q` that contains a private code'), `${path}: private code`)
    assert.ok(reading.includes('is refused with 400'), `${path}: refusal`)
    assert.ok(reading.includes('Every note result carries its `first_line`'), `${path}: search first line`)
    assert.ok(!reading.includes('snippets'), `${path}: no old snippets wording`)
    assert.ok(reading.includes('Ordinary lists default to 10, residents to 20,'), `${path}: residents 20`)
    assert.ok(reading.includes('invitation cards, and who is available to talk are excluded'), `${path}: snapshot exclusions`)
  }
})
