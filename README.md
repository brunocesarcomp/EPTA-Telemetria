# Telemetria de missão | EPTA

Dois painéis React compartilham o instante de uma missão fictícia de 60 segundos. A aba Trajetória mostra altitude, velocidade vertical, aceleração resultante, apogeu observado e as cinco fases. A aba Payload Twin mostra a orientação, os sensores ambientais, os eixos de movimento e a alimentação elétrica.

## Demonstração

Abra **Painel_EPTA.html** no navegador. O arquivo contém o React e funciona offline. A reprodução começa aos 24 s. A seta circular volta ao início. Pause, mude a velocidade ou arraste o controle de tempo. Escolher uma fase também pausa a simulação.

Selecione **Abertura do paraquedas**. Aos 27 s, a altitude é 1.434 m, a velocidade vertical é −40 m/s e o apogeu observado é 1.514 m. O apogeu é o maior valor do histórico exibido até aquele instante. Troque para **Payload Twin**. O relógio permanece em 27 s e a pressão é 783,5 hPa.

## Desenvolvimento

Na pasta onde está package.json, com Node.js 22 e npm, execute os comandos abaixo. A primeira instalação das dependências requer rede.

```sh
npm install
npm test
npm run dev
```

Abra o endereço local exibido pelo Vite. Para gerar a versão de produção e visualizá-la, execute `npm run build` e depois `npm run preview`. A compilação escreve em `dist/`. O HTML offline é uma cópia separada da demonstração e precisa ser regenerado após mudanças.

## Organização

| Arquivo em src | Responsabilidade |
| --- | --- |
| simulacao.js | Gera as 301 amostras simuladas de 0 a 60 s, a cada 0,2 s. |
| useReproducao.js | Mantém o índice da amostra, a pausa e o ritmo. O efeito remove o temporizador quando o estado muda. |
| main.jsx | Compartilha o relógio entre as duas abas e escolhe a visualização. |
| Trajetoria.jsx e Grafico.jsx | Calculam o máximo observado e desenham a série histórica e as fases com SVG. |
| Payload.jsx | Exibe a amostra atual e orienta o modelo com seis faces em CSS 3D. |
| Marca.jsx, Icone.jsx e estilo.css | Identidade visual em SVG e estilos responsivos em CSS. |

## Orientação e dados

A frente é a face com a marca EPTA. Adotam-se os eixos locais X para a frente, Y para a direita e Z para baixo. Uma rolagem positiva abaixa o lado direito, uma arfagem positiva levanta a frente e uma guinada positiva vira a frente para a direita do módulo. Na vista inicial, a câmera já está inclinada para mostrar três faces com ângulos nulos.

O simulador gera ângulos de Euler em graus, na ordem de rotação Z-Y-X. Converte as taxas de variação desses ângulos em velocidades angulares nos eixos locais do giroscópio em graus por segundo. Os testes verificam a conversão por diferenças finitas. O acelerômetro é uma leitura ilustrativa independente. A animação usa os ângulos simulados diretamente. Não há fusão de sensores nem previsão da dinâmica real do foguete.

Para usar uma gravação da equipe, adapte os dados ao formato de `amostra(t)`, ordene por tempo e forneça as amostras ao controle de reprodução. Ajuste a duração, as fases e escalas. Um fluxo ao vivo exigiria substituir o temporizador por uma fonte de amostras recebidas e definir como tratar atrasos, perdas e unidades.
