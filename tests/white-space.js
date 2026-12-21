import test from 'ava'
import sortPackageJson from '../index.js'

test('white space', (t) => {
  t.is(sortPackageJson('{}'), '{}')
  t.is(sortPackageJson('{}\n'), '{}\n')
  t.is(sortPackageJson('{}\r\n'), '{}\r\n')
  t.is(sortPackageJson('{"foo":"bar"}\n'), '{"foo":"bar"}\n')
  t.is(sortPackageJson('{\n  "foo": "bar"\n}\n'), '{\n  "foo": "bar"\n}\n')
  t.is(
    sortPackageJson('{\n     "name": "foo",\n "version": "1.0.0"\n}'),
    '{\n     "name": "foo",\n     "version": "1.0.0"\n}',
  )
  t.is(
    sortPackageJson('{\r\n  "foo": "bar"\r\n}\r\n'),
    '{\r\n  "foo": "bar"\r\n}\r\n',
  )
  t.is(sortPackageJson('{\r\n  "foo": "bar"\n}\n'), '{\n  "foo": "bar"\n}\n')
})

test('leading BOM', (t) => {
  t.is(sortPackageJson('\uFEFF{}'), '\uFEFF{}')
  t.is(
    sortPackageJson('\uFEFF{\n  "version": "1.0.0",\n  "name": "foo"\n}\n'),
    '\uFEFF{\n  "name": "foo",\n  "version": "1.0.0"\n}\n',
  )
  t.is(
    sortPackageJson(
      '\uFEFF{\r\n  "version": "1.0.0",\r\n  "name": "foo"\r\n}\r\n',
    ),
    '\uFEFF{\r\n  "name": "foo",\r\n  "version": "1.0.0"\r\n}\r\n',
  )
})
