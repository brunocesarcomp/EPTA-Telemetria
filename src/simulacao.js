// Gravação fictícia para testar a interface. Os valores entre as marcas são interpolados.
export const fases = [
  { nome: 'Ignição', inicio: 0 },
  { nome: 'Queima ativa', inicio: 2 },
  { nome: 'Voo livre', inicio: 9 },
  { nome: 'Abertura do paraquedas', inicio: 27 },
  { nome: 'Recuperação', inicio: 60 }
]

export const duracao = 60
export const passo = 0.2

// tempo, altitude, velocidade vertical e módulo da aceleração
const marcas = [
  [0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 11], [3, 9, 18, 22],
  [4, 39, 42, 26], [5, 94, 68, 25], [6, 174, 92, 23],
  [7, 277, 114, 20], [8, 399, 130, 13], [9, 534, 140, 9],
  [11, 794, 120, 10], [13, 1014, 100, 9.8], [15, 1194, 80, 10],
  [17, 1334, 60, 9.7], [19, 1434, 40, 9.9], [21, 1494, 20, 9.8],
  [23, 1514, 0, 9.8], [25, 1494, -20, 9.8], [27, 1434, -40, 9.5],
  [28, 1392, -44, 1], [31, 1260, -44, 0.6], [39, 908, -44, 0.4],
  [47, 556, -44, 0.7], [55, 204, -44, 0.6], [59, 28, -44, 1],
  [59.8, 1, -10, 29], [60, 0, 0, 0]
]

// A orientação é simulada. O giroscópio representa a velocidade nos eixos
// locais do módulo, que mudam de direção à medida que o módulo gira.
function orientacao(t) {
  // Entrada e saída suaves para evitar saltos ao iniciar e encerrar o voo.
  const u = Math.max(0, Math.min(1, (t - 1) / 2, (duracao - t) / 2))
  const ganho = u * u * (3 - 2 * u)
  const taxaGanho = 3 * u * (1 - u) * (t < 3 ? 1 : -1)
  const amplitudes = [14, 10, 23]
  const frequencias = [0.6, 0.8, 0.36]
  const angulos = amplitudes.map((a,i) => a * ganho * Math.sin(frequencias[i] * t))
  const [dr, da, dg] = amplitudes.map((a,i) => {
    const w = frequencias[i]
    return a * (taxaGanho * Math.sin(w * t) + ganho * w * Math.cos(w * t))
  })
  // Conversão das taxas de Euler para o giroscópio (ordem Z-Y-X).
  const [r, a] = angulos.map(graus => graus * Math.PI / 180)
  const giro = [
    dr - dg * Math.sin(a),
    da * Math.cos(r) + dg * Math.sin(r) * Math.cos(a),
    -da * Math.sin(r) + dg * Math.cos(r) * Math.cos(a)
  ]
  return { angulos, giro }
}

export function amostra(t) {
  const b = marcas.findIndex(m => m[0] >= t)
  const anterior = marcas[Math.max(0, b - 1)]
  const proxima = marcas[b]
  const fracao = b === 0 ? 0 : (t - anterior[0]) / (proxima[0] - anterior[0])
  const valor = i => anterior[i] + fracao * (proxima[i] - anterior[i])
  const altitude = valor(1)
  const movimento = t > 1 && t < duracao ? 1 : 0
  const onda = x => movimento * Math.sin(x * t)
  const aceleracao = Math.max(0, valor(3) + 0.35 * onda(12))
  return {
    t, altitude, velocidade: valor(2), aceleracao,
    fase: fases.filter(f => f.inicio <= t).length - 1,
    pressao: 924 - altitude * 0.098,
    interna: 26.2 + 0.03 * t + onda(0.3) * 0.3,
    externa: 24.5 - altitude * 0.006,
    umidade: 56 + onda(0.2) * 3 - altitude * 0.005,
    tensao: 8.32 - t * 0.002 + 0.02 * onda(1.3),
    corrente: 345 + 46 * onda(0.9) + 20 * onda(7),
    carga: 96 - t / 60,
    ...orientacao(t),
    acelerometro: [0.13 * onda(2), 0.17 * onda(0.7), aceleracao + 0.2 * onda(3)]
  }
}

const amostrasPorSegundo = 1 / passo
export const gravacao = Array.from({ length: duracao * amostrasPorSegundo + 1 },
  (_, i) => amostra(i / amostrasPorSegundo))
