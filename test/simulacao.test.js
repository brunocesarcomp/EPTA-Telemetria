import test from 'node:test'
import assert from 'node:assert/strict'
import { gravacao, duracao, fases, passo } from '../src/simulacao.js'

test('a gravação cobre as cinco fases na ordem e no instante definido', () => {
  const mudancas = gravacao.filter((p,i) => p.fase !== gravacao[i-1]?.fase)
  assert.deepEqual(mudancas.map(p=>p.fase), [0,1,2,3,4])
  assert.deepEqual(mudancas.map(p=>p.t), fases.map(f=>f.inicio))
})

test('tempo, altitude máxima e retorno ao solo', () => {
  assert.equal(gravacao.length, duracao / passo + 1)
  assert.equal(Math.max(...gravacao.map(p=>p.altitude)), 1514)
  assert.equal(gravacao.at(-1).altitude, 0)
  assert.equal(gravacao.at(-1).velocidade, 0)
})

test('sensores têm dados válidos durante toda a simulação', () => {
  for (const p of gravacao) {
    assert.ok(Object.values(p).flat().every(Number.isFinite))
    assert.ok(p.aceleracao >= 0 && p.altitude >= 0)
    assert.ok(p.carga >= 0 && p.carga <= 100 && p.umidade >= 0 && p.umidade <= 100)
    assert.equal(p.giro.length, 3)
    assert.equal(p.acelerometro.length, 3)
  }
})
