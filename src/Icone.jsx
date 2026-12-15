import React from 'react'

const desenhos = {
  voo: 'M3 20h18M4 16Q12 -6 21 13M16 13h5V8',
  cubo: 'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  repetir: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  pausa: 'M9 5v14M15 5v14',
  play: 'M6 4l13 8-13 8z',
  pico: 'M2 20 10 5l5 9 3-5 4 11ZM7 11l3 2 2-3',
  altura: 'M12 21V3M6 9l6-6 6 6M5 21h14',
  velocidade: 'M3 18a10 10 0 1 1 18 0ZM12 15l5-6M6 13h1M12 7v1',
  aceleracao: 'M2 12h5l3-8 4 16 3-8h5',
  fases: 'M5 3v18M5 4c6-4 9 4 15 0v10c-6 4-9-4-15 0',
  certo: 'M5 12l5 5 9-10',
  clima: 'M14 14V5a3 3 0 0 0-6 0v9a5 5 0 1 0 6 0M11 10v8M18 5h3M18 9h2',
  energia: 'M14 2 4 14h7l-1 8 10-13h-7z',
  eixos: 'M12 2v12l9 5M12 14l-9 5M8 6l4-4 4 4M3 14v5h5M21 14v5h-5',
  sinal: 'M4 19v-3M9 19v-7M14 19V8M19 19V4'
}

export default function Icone({ nome, tamanho = 18 }) {
  return <svg aria-hidden="true" width={tamanho} height={tamanho} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={nome === 'pausa' ? 3.5 : 1.8}
    strokeLinecap="round" strokeLinejoin="round"><path d={desenhos[nome]}/></svg>
}
