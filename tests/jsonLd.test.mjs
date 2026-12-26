import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { toScriptJson } from '../src/lib/jsonLd.ts'

test('user text cannot break out of an inline script and round-trips intact', () => {
  const value = { name: '</script><script>x()</script><!-- & \u2028\u2029', list: ['a < b'] }
  const output = toScriptJson(value)
  assert.doesNotMatch(output, /[<>&\u2028\u2029]/)
  assert.deepEqual(JSON.parse(output), value)
})

test('the layout never inlines unescaped JSON', async () => {
  const layout = await readFile(new URL('../src/layouts/Layout.astro', import.meta.url), 'utf8')
  assert.match(layout, /set:html=\{toScriptJson\(jsonLd\)\}/)
  assert.doesNotMatch(layout, /set:html=\{JSON\.stringify/)
})
