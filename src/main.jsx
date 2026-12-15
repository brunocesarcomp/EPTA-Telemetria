import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import Trajetoria, { relogio } from './Trajetoria'
import Payload from './Payload'
import Marca from './Marca'
import Icone from './Icone'
import { gravacao, passo, duracao, fases } from './simulacao'
import { useReproducao } from './useReproducao'
import './estilo.css'

function App() {
  const [aba, setAba] = useState('Trajetória')
  const { dados, indice, fim, pausado, terminou, ritmo, setRitmo, navegar, alternar } = useReproducao(gravacao, passo)
  const atual = dados.at(-1)
  const estado = terminou ? 'concluída' : pausado ? 'pausada' : 'ativa'

  return <>
    <header><div className="largura barra">
      <Marca/>
      <nav aria-label="Painéis">{['Trajetória','Payload Twin'].map((nome,i) =>
        <button key={nome} aria-pressed={aba===nome} onClick={() => setAba(nome)}>
          <Icone nome={i ? 'cubo' : 'voo'}/>{nome}
        </button>)}</nav>
      <span className="estado" data-estado={estado}><i/>Simulação {estado}</span>
    </div></header>
    <main className="largura">
      <div className="missao">
        <div><span className="rotulo">MISSÃO 01 <b>/</b> TELEMETRIA</span>
          <h1>{aba === 'Trajetória' ? 'Trajetória de voo' : 'Payload Twin'}</h1>
        </div>
        <div className="controles">
          <time>T+ {relogio(atual.t)}</time>
          <select aria-label="Velocidade da simulação" value={ritmo} onChange={e=>setRitmo(Number(e.target.value))}>
            {[0.5,1,2,4].map(r=><option key={r} value={r}>{String(r).replace('.',',')}×</option>)}
          </select>
          <button className="reset" aria-label="Reiniciar" title="Reiniciar" onClick={()=>navegar(0,false)}><Icone nome="repetir"/></button>
          <button className="pausa" onClick={alternar}>
            <Icone nome={pausado || terminou ? 'play' : 'pausa'} tamanho={16}/>
            {terminou ? 'Repetir' : pausado ? 'Retomar' : 'Pausar'}
          </button>
        </div>
      </div>
      <input aria-label="Tempo da missão" aria-valuetext={atual.t + ' segundos'} type="range" min="0" max={fim}
        value={indice} style={{'--tempo': 100 * atual.t / duracao + '%'}}
        onChange={e => navegar(Number(e.target.value))}/>
      {aba === 'Trajetória' ? <Trajetoria dados={dados} fases={fases} irPara={t=>navegar(Math.round(t/passo))}/> : <Payload p={atual} intervalo={pausado || terminou ? 0 : 1000 * passo / ritmo}/>}
      <footer><Icone nome="sinal" tamanho={15}/>Dados simulados · {1/passo} Hz <span>EPTA / UFU</span></footer>
    </main>
  </>
}

createRoot(document.getElementById('root')).render(<App/>)