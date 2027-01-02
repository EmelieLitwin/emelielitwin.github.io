import { readdirSync, readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

/** A token that does not exist fails without a word: the browser skips the whole line. */
test('every token that the styles use exists', () => {
  const code = readdirSync('src', { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(css|tsx?)$/.test(file))
    .map((file) => readFileSync(`src/${file}`, 'utf8'))
    .join('\n')
  const made = new Set([...code.matchAll(/(--[\w-]+)['"]?\]?:/g)].map(([, token]) => token))
  const used = new Set([...code.matchAll(/var\((--[\w-]+)\)/g)].map(([, token]) => token))

  expect([...used].filter((token) => !made.has(token))).toEqual([])
})
