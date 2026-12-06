import type { PracticalScenario } from '../types'
import { exercise } from './exercises'
import { ctb, defensive, firefighters, manuals, rain, safeDriving } from './references'

export const scenarios: PracticalScenario[] = [
  {
    title: 'Na faixa de pedestres',
    description: 'Em uma rua de bairro sem semáforo, uma pessoa já começou a atravessar pela faixa. Você tem espaço para reduzir sem frear de repente.',
    ...exercise('pratica-faixa', 'Como você deve agir?',
      ['Passar pela faixa do lado oposto', 'Reduzir e parar antes da faixa para dar passagem', 'Buzinar para que a pessoa recue', 'Manter a velocidade e esperar que a pessoa pare'], 1,
      'Quando não há semáforo, quem atravessa na faixa tem prioridade. Pare antes dela e aguarde a travessia com segurança.', ctb('70 e 214')),
  },
  {
    title: 'Chuva no caminho',
    description: 'Uma chuva forte reduz sua visibilidade. O carro à frente começa a frear com frequência e há água acumulada na pista.',
    ...exercise('pratica-chuva', 'Qual é a melhor resposta?',
      ['Aproximar-se para usar as lanternas do carro como guia', 'Acionar o farol alto para atravessar a chuva', 'Reduzir gradualmente, ampliar a distância e usar luz baixa', 'Manter o ritmo com o pisca-alerta ligado'], 2,
      'Menos velocidade e mais distância ampliam o tempo de reação. A luz baixa ajuda a ser visto. Se a visibilidade ficar insuficiente, procure um local seguro fora da pista.', rain),
  },
  {
    title: 'Conversão com ciclista',
    description: 'Você pretende virar à direita. Um ciclista segue em frente pelo seu lado direito, no caminho que o carro cruzaria durante a conversão.',
    ...exercise('pratica-ciclista', 'Quando é seguro completar a manobra?',
      ['Depois de sinalizar, ceder passagem e conferir o entorno', 'Assim que ligar a seta, pois ela dá prioridade', 'Depois de buzinar para que o ciclista pare', 'Assim que alcançar a frente da bicicleta'], 0,
      'Durante a mudança de direção, ceda passagem aos ciclistas e pedestres. Confira os pontos cegos e só converta quando o caminho estiver livre.', ctb('38, parágrafo único')),
  },
  {
    title: 'Uma porta pode abrir',
    description: 'Você passa por uma fileira de carros estacionados em uma rua movimentada. Há pessoas dentro de vários veículos.',
    ...exercise('pratica-porta', 'Qual é a atitude preventiva mais adequada?',
      ['Manter o ritmo para passar antes de abrirem as portas', 'Buzinar continuamente enquanto passa', 'Deslocar-se para a contramão sem conferir a pista', 'Reduzir e manter distância lateral compatível com a situação'], 3,
      'Antecipe a possibilidade de portas abrirem ou pessoas surgirem entre os veículos. Mantenha espaço lateral seguro e adapte o ritmo ao trecho.', ctb('28 e 29, II')),
  },
  {
    title: 'Semáforo ou agente?',
    description: 'Em um cruzamento movimentado, o semáforo indica verde para você. Um agente posicionado na via indica parada para sua faixa.',
    ...exercise('pratica-agente', 'O que você deve fazer?',
      ['Atender à ordem de parada do agente', 'Seguir porque o semáforo está verde', 'Acompanhar o carro à frente', 'Desviar para uma faixa sem agente'], 0,
      'As ordens do agente prevalecem sobre as indicações do semáforo. Reduza e pare de modo seguro conforme a orientação.', ctb('89')),
  },
  {
    title: 'Aderência perdida',
    description: 'Ao passar por água acumulada, você sente o volante leve e os pneus perdem o contato com a pista por instantes.',
    ...exercise('pratica-aderencia', 'Qual reação ajuda a recuperar o controle?',
      ['Pisar com força no freio', 'Virar o volante rapidamente até sentir resistência', 'Aliviar o acelerador e manter firme a direção, evitando manobras bruscas', 'Acelerar para que os pneus afastem a água'], 2,
      'Na aquaplanagem, aliviar o acelerador e manter a trajetória ajuda a recuperar aderência. Evite virar o volante ou frear bruscamente.', rain),
  },
  {
    title: 'Pane na via',
    description: 'Um veículo ficou imobilizado na pista após uma pane. Você se aproxima e percebe que outros condutores ainda não identificaram o obstáculo.',
    ...exercise('pratica-pane', 'Qual conduta reduz o risco para você e para quem vem atrás?',
      ['Desviar de imediato, mesmo sem verificar as outras faixas', 'Reduzir gradualmente e só desviar quando houver espaço seguro', 'Parar ao lado do veículo para falar com o motorista', 'Acelerar antes que o tráfego ao lado se aproxime'], 1,
      'Observe os retrovisores, reduza de forma previsível e verifique se há espaço para a manobra. Antecipar a reação diminui o risco de novo sinistro.', defensive),
  },
  {
    title: 'Sinistro com vítimas',
    description: 'Você vê uma colisão com uma pessoa ferida. Já está em local seguro e a equipe de emergência ainda não foi avisada.',
    ...exercise('pratica-socorro', 'Como ajudar neste momento?',
      ['Mover a vítima para um veículo particular', 'Aguardar alguém ligar antes de fazer qualquer coisa', 'Aproximar curiosos para obter ajuda', 'Acionar o atendimento, informar a localização e seguir as orientações'], 3,
      'Diga onde aconteceu, quantas vítimas você observa e se há riscos na cena. Preserve a própria segurança e siga as instruções do atendimento.', firefighters),
  },
  {
    title: 'A lombada está adiante',
    description: 'Uma placa amarela com um desenho de elevação avisa que há uma lombada no trecho. Um carro segue atrás de você.',
    ...exercise('pratica-lombada', 'Como se preparar para passar pelo trecho?',
      ['Reduzir com antecedência de forma gradual', 'Frear apenas quando as rodas chegarem à elevação', 'Acelerar para atravessar de uma vez', 'Mudar de faixa para contornar a elevação'], 0,
      'A placa A-18 antecipa o risco. Uma redução gradual dá tempo para o motorista de trás perceber a mudança de velocidade.', manuals.advertencia),
  },
  {
    title: 'Visão encoberta',
    description: 'O ônibus à frente se aproxima de um ponto e encobre parte da calçada. Há pessoas circulando dos dois lados da rua.',
    ...exercise('pratica-onibus', 'O que fazer enquanto você tem pouca visibilidade?',
      ['Ultrapassar assim que o ônibus começar a reduzir', 'Aproximar-se da traseira para enxergar a calçada', 'Reduzir, manter distância e esperar ter visão suficiente para decidir', 'Usar a buzina e manter a velocidade'], 2,
      'O ônibus pode ocultar pedestres que pretendem atravessar. Mais distância e menos velocidade permitem reagir ao que surgir.', safeDriving),
  },
]
