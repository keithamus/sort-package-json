import test from 'ava'
import { stripDebuggerDiagnostics } from './_helpers.js'

test('strip Node debugger diagnostics from CLI test stderr', (t) => {
  for (const newline of ['\n', '\r\n']) {
    const stderr = [
      'Debugger attached.',
      'Unknown option',
      "Try 'sort-package-json --help' for more information.",
      'Waiting for the debugger to disconnect...',
      '',
    ].join(newline)

    t.is(
      stripDebuggerDiagnostics(stderr),
      [
        'Unknown option',
        "Try 'sort-package-json --help' for more information.",
        '',
      ].join(newline),
    )
  }

  t.is(
    stripDebuggerDiagnostics(
      'Debugger attached.\nWaiting for the debugger to disconnect...',
    ),
    '',
  )
})

test('preserve stderr that is not a complete debugger diagnostic', (t) => {
  const stderr = [
    'Error: Debugger attached.',
    'Debugger attached...',
    'Waiting for the debugger to disconnect... failed',
    'Unknown option',
    '',
  ].join('\n')

  t.is(stripDebuggerDiagnostics(stderr), stderr)
  t.is(stripDebuggerDiagnostics(''), '')
})
