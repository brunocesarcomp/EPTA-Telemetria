import React from 'react'

import { Grafico, numero } from './Grafico'
import Icone from './Icone'

export function relogio(t) {
  return '00:' + String(Math.floor(t / 60)).padStart(2,'0') + ':' + String(Math.floor(t % 60)).padStart(2,'0')
}

export default function Trajetoria({ dados, fases, irPara }) {
  const atual = dados[dados.length - 1]
  const apogeu = Math.max(...dados.map(p => p.altitude))
  const indicador = <div className="apogeu">
    <span><Icone nome="pico" tamanho={16}/>Apogeu observado</span>
    <b>{numero(apogeu)} <small>m</small></b>
  </div>
  return <div className="grade">
    <Grafico dados={dados} campo="altitude" titulo="Altitude" unidade="m"
      cor="#3cdaff" limites={[0, 400, 800, 1200, 1600]} destaque={indicador}/>
    <section className="cartao etapas">
      <h2><Icone nome="fases"/>Fases da missão</h2>
      <ol>{fases.map((fase, i) => <li key={fase.nome}
        className={i < atual.fase ? 'passou' : i === atual.fase ? 'ativa' : ''}
        aria-current={i === atual.fase ? 'step' : undefined}>
        <button title={"Ir para " + fase.nome} onClick={() => irPara(fase.inicio)}>
          <i>{i < atual.fase ? <Icone nome="certo" tamanho={15}/> : i + 1}</i>
        <span>{fase.nome}</span><time>{relogio(fase.inicio).slice(3)}</time></button>
      </li>)}</ol>
    </section>
    <div className="dupla">
      <Grafico dados={dados} campo="velocidade" titulo="Velocidade vertical" unidade="m/s"
        cor="#809bff" limites={[-50,0,50,100,150]}/>
      <Grafico dados={dados} campo="aceleracao" titulo="Aceleração resultante" unidade="m/s²"
        cor="#55e0c0" limites={[0,8,16,24,32]}/>
    </div>
  </div>
}
