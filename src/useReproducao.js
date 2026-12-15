import { useEffect, useState } from 'react'

// O mesmo relógio alimenta as duas abas. A fonte fornece amostras em ordem temporal.
export function useReproducao(amostras, intervalo) {
  const fim = amostras.length - 1
  const [indice, setIndice] = useState(Math.min(fim, Math.round(24 / intervalo)))
  const [pausado, setPausado] = useState(false)
  const [ritmo, setRitmo] = useState(1)
  const terminou = indice === fim

  useEffect(() => {
    if (pausado || terminou) return
    const timer = setInterval(() => setIndice(i => Math.min(i + 1, fim)), 1000 * intervalo / ritmo)
    return () => clearInterval(timer)
  }, [pausado, terminou, ritmo, intervalo, fim])

  function navegar(i, parar = true) {
    setPausado(parar)
    setIndice(Math.max(0, Math.min(i, fim)))
  }

  return {
    indice, fim, pausado, terminou, ritmo, setRitmo, navegar,
    alternar: () => terminou ? navegar(0, false) : setPausado(!pausado),
    dados: amostras.slice(0, indice + 1)
  }
}