/**
 * typescript-eslint (7.x e 8.x) usa a API JS do compilador via require('typescript').
 * O pacote typescript 7 nao exporta essa API, so o tsc nativo. Este shim aponta apenas
 * o processo do ESLint para @typescript/typescript6; build, tsc e vite continuam no TS 7.
 *
 * Remover quando typescript-eslint suportar TS 7.
 */
const Module = require('node:module')

const resolveFilename = Module._resolveFilename

Module._resolveFilename = function (request, ...rest) {
  const target = request === 'typescript' ? '@typescript/typescript6' : request
  return resolveFilename.call(this, target, ...rest)
}
