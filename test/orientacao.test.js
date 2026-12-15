import test from 'node:test'
import assert from 'node:assert/strict'
import { amostra, gravacao, duracao } from '../src/simulacao.js'

// Vetores locais do módulo no referencial inicial. O produto escalar de um
// eixo com a derivada de outro permite conferir a leitura do giroscópio.
function eixos(t) {
  const [r, a, g] = amostra(t).angulos.map(x => x * Math.PI / 180)
  const [cr, ca, cg] = [r, a, g].map(Math.cos)
  const [sr, sa, sg] = [r, a, g].map(Math.sin)
  return [
    [cg*ca, sg*ca, -sa],
    [cg*sa*sr - sg*cr, sg*sa*sr + cg*cr, ca*sr],
    [cg*sa*cr + sg*sr, sg*sa*cr - cg*sr, ca*cr]
  ]
}

test('orientação e giro partem e terminam em repouso', () => {
  for (const t of [0, 1, duracao]) {
    const p = amostra(t)
    assert.ok([...p.angulos, ...p.giro].every(x => x === 0))
  }
})

test('giroscópio acompanha a rotação nos eixos locais', () => {
  const h = 0.00001
  for (const { t, giro } of gravacao.slice(1, -1)) {
    const antes = eixos(t-h), depois = eixos(t+h), atual = eixos(t)
    for (let i=0; i<3; i++) {
      const j=(i+1)%3, k=(i+2)%3
      const taxa = atual[k].reduce((s,x,n) => s + x*(depois[j][n]-antes[j][n])/(2*h), 0)
      assert.ok(Math.abs(giro[i] - taxa*180/Math.PI) < 0.001, 't=' + t + ', eixo ' + i)
    }
  }
})
