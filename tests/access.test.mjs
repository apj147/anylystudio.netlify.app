import assert from 'node:assert/strict'
import test from 'node:test'

for (const country of ['CA', 'JP', 'US', undefined]) {
  test(`homepage loads with ${country ?? 'no country header'}`, async () => {
    const response = await fetch('http://127.0.0.1:3000/', {
      headers: country ? { 'x-vercel-ip-country': country } : {},
      redirect: 'manual',
    })
    assert.equal(response.status, 200)
    assert.match(await response.text(), /<title>Anyly Studio/)
  })
}
