import React from 'react'
import { numero } from './Grafico'
import Icone from './Icone'

function Modulo({ angulos, intervalo }) {
  const [rolagem, arfagem, guinada] = angulos
  // Eixos locais X (frente), Y (direita) e Z (baixo) correspondem a +Z, +X e +Y do CSS.
  // A câmera permanece fixa e a frente com a marca EPTA indica a direção.
  const rotacao = `rotateY(${guinada}deg) rotateX(${arfagem}deg) rotateZ(${rolagem}deg)`
  return <div className="modelo" role="img" aria-label="Orientação do módulo em três dimensões">
    <svg viewBox="0 0 340 268" aria-hidden="true">
      <g stroke="#2c547a" strokeDasharray="4 4" fill="none">
        <circle cx="170" cy="134" r="116"/><ellipse cx="170" cy="134" rx="156" ry="48"/>
        <path d="M170 4v260M8 134h324"/>
      </g>
    </svg>
    <div className="vista">
      <div className="modulo" style={{transform: rotacao, transitionProperty: intervalo ? 'transform' : 'none', transitionDuration: intervalo + 'ms'}}>
        <div className="face frente">
          <strong>EPTA</strong><span/><i/>
        </div>
        <div className="face traseira"/>
        <div className="face lateral direita"/>
        <div className="face lateral esquerda"/>
        <div className="face topo"/>
        <div className="face base"/>
        <div className="antena"/>
      </div>
    </div>
  </div>
}

function Leituras({titulo, icone, itens, children}) {
  return <section className="cartao leituras">
    <h2><Icone nome={icone}/>{titulo}</h2>
    <dl>{itens.map(([nome, valor, unidade, casas]) => <div key={nome}>
      <dt>{nome}</dt><dd>{numero(valor, casas)} <small>{unidade}</small></dd>
    </div>)}</dl>
    {children}
  </section>
}

export default function Payload({ p, intervalo }) {
  return <div className="sensores">
    <section className="cartao orientacao">
      <h2><Icone nome="cubo"/>Orientação do módulo</h2>
      <Modulo angulos={p.angulos} intervalo={intervalo}/>
      <div className="angulos">{['Rolagem','Arfagem','Guinada'].map((nome,i) =>
        <div key={nome}>{nome}<b>{numero(p.angulos[i])}°</b></div>)}</div>
    </section>
    <Leituras titulo="Ambiente" icone="clima" itens={[
      ['Pressão barométrica',p.pressao,'hPa'], ['Temperatura interna',p.interna,'°C'],
      ['Temperatura externa',p.externa,'°C'], ['Umidade relativa',p.umidade,'%']
    ]}/>
    <Leituras titulo="Alimentação" icone="energia" itens={[
      ['Tensão do barramento',p.tensao,'V',2],['Consumo',p.corrente,'mA',0],
      ['Potência',p.tensao*p.corrente/1000,'W',2],['Bateria · em uso',p.carga,'%',0]
    ]}><progress aria-label="Carga da bateria" value={p.carga} max="100"/></Leituras>
    <section className="cartao imu"><h2><Icone nome="eixos"/>Sensores de movimento</h2>
      <table><thead><tr><th>Sensor</th><th>X</th><th>Y</th><th>Z</th></tr></thead>
        <tbody>{[['Giroscópio', '°/s', p.giro],['Acelerômetro','m/s²',p.acelerometro]].map(([nome,u,serie]) =>
          <tr key={nome}><th>{nome} <small>({u})</small></th>
            {serie.map((v,i) => <td key={i}>{numero(v,2)}</td>)}</tr>)}</tbody>
      </table>
    </section>
  </div>
}
