const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { parse, compileTemplate } = require('@vue/compiler-sfc')

test('the application shell compiles with its router outlet', () => {
  const filename = path.resolve(__dirname, '../src/App.vue')
  const { descriptor, errors } = parse(fs.readFileSync(filename, 'utf8'), { filename })
  assert.deepEqual(errors, [])
  const source = descriptor.template.content
  assert.match(source, /<router-view[\s/>]/i)
  const result = compileTemplate({ filename, id: 'app', source, compilerOptions: { compatConfig: { MODE: 2 } } })
  assert.deepEqual(result.errors, [])
})
