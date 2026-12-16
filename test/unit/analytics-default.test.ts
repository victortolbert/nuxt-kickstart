import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

function read(file: string) {
  return readFileSync(fileURLToPath(new URL(`../../${file}`, import.meta.url)), 'utf8')
}

/**
 * A template must not report its copies' visitors to somebody else's account.
 * `nuxt-fathom` loads nothing while `siteId` is empty, so empty is the default
 * and each site sets its own through NUXT_PUBLIC_FATHOM_SITE_ID.
 */
describe('analytics are off until a site sets its own ID', () => {
  it('ships an empty Fathom site ID in nuxt.config', () => {
    const siteId = read('nuxt.config.ts').match(/fathom: \{[^}]*?siteId: '([^']*)'/)
    expect(siteId, 'could not find fathom.siteId in nuxt.config.ts').toBeTruthy()
    expect(siteId![1]).toBe('')
  })

  it.each(['.env.example', '.env.1password'])('ships no Fathom site ID in %s', (file) => {
    expect(read(file)).not.toMatch(/FATHOM_SITE_ID=\S/)
  })

  it('documents the variable that turns analytics on', () => {
    expect(read('.env.example')).toMatch(/^NUXT_PUBLIC_FATHOM_SITE_ID=$/m)
  })
})
