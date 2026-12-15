import React, { useState } from 'react'
import { duracao } from './simulacao'
import Icone from './Icone'

export const numero = (valor, casas = 1) => valor.toLocaleString('pt-BR', {
  minimumFractionDigits: casas, maximumFractionDigits: casas
})

export function Grafico({ dados, campo, titulo, unidade, limites, cor, destaque }) {
  const [cursor, setCursor] = useState(null)
  const atual = dados[dados.length - 1]
  const minimo = limites[0]
  const maximo = limites[limites.length - 1]
  const x = p => 100 * p.t / duracao
  const y = p => 100 * (maximo - p[campo]) / (maximo - minimo)
  const linha = dados.map(p => x(p) + ',' + y(p)).join(' ')
  const ponto = cursor === null ? atual : dados[Math.min(cursor, dados.length - 1)]

  function examinar(evento) {
    const area = evento.currentTarget.getBoundingClientRect()
    const proporcao = (evento.clientX - area.left) / area.width
    if (proporcao < 0 || proporcao > x(atual) / 100) setCursor(null)
    else setCursor(Math.round(proporcao * (dados.length - 1) / (x(atual) / 100 || 1)))
  }

  return <section className={'cartao grafico ' + campo} style={{ '--cor': cor }}>
    <div className="cabecalho">
      <div>
        <h2><Icone nome={campo === 'altitude' ? 'altura' : campo}/>{titulo}</h2>
        <strong className="valor">{numero(atual[campo])} <small>{unidade}</small></strong>
      </div>
      {destaque}
    </div>
    <div className="plot" onPointerMove={examinar} onPointerLeave={() => setCursor(null)}>
      {limites.map(n => <div key={n} className={'horizontal ' + (n === 0 ? 'zero' : '')}
        style={{ bottom: 100 * (n - minimo) / (maximo - minimo) + '%' }}>
        <span>{numero(n, 0)}</span></div>)}
      {[0,10,20,30,40,50,60].map(s => <div key={s} className="vertical" style={{left: 100*s/duracao + '%'}}>
        <span>{s}s</span></div>)}
      <svg className="curva" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id={campo} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={cor} stopOpacity=".33"/><stop offset="1" stopColor={cor} stopOpacity=".015"/>
        </linearGradient></defs>
        <polygon points={'0,100 ' + linha + ' ' + x(atual) + ',100'} fill={'url(#' + campo + ')'}/>
        <polyline points={linha} fill="none" stroke={cor} strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round"/>
      </svg>
      <div className="ponto" style={{left:x(ponto)+'%',top:y(ponto)+'%'}}>
        {cursor !== null && <output style={{right:x(ponto)>50 ? 8 : 'auto', bottom:y(ponto)<24 ? 'auto' : 16, top:y(ponto)<24 ? 14 : 'auto'}}>
          {numero(ponto.t)} s · {numero(ponto[campo])} {unidade}
        </output>}
      </div>
    </div>
  </section>
}
