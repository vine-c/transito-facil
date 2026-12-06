import type { TrafficSign } from '../types'
import { manuals } from './references'

function sign(
  id: string,
  category: TrafficSign['category'],
  name: string,
  meaning: string,
  description: string,
  alt: string,
): TrafficSign {
  return { id, category, name, meaning, description, image: { src: `/placas/${id.toLowerCase()}.svg`, alt }, reference: manuals[category] }
}

export const signs = [
  sign('R-1', 'regulamentacao', 'Parada obrigatória', 'Exige parar completamente o veículo.',
    'Pare no local indicado. Observe a circulação e prossiga somente quando for seguro.',
    'Octógono vermelho com a palavra PARE em branco'),
  sign('R-2', 'regulamentacao', 'Dê a preferência', 'Exige ceder a passagem na via preferencial.',
    'Reduza ao se aproximar. Se necessário, pare para dar passagem aos veículos da outra via.',
    'Triângulo branco com borda vermelha e ponta para baixo'),
  sign('R-6a', 'regulamentacao', 'Proibido estacionar', 'Proíbe estacionar no trecho sinalizado.',
    'A parada estritamente necessária para embarque ou desembarque pode ocorrer se for segura e não houver outra restrição.',
    'Disco branco de borda vermelha com um E preto e uma faixa vermelha diagonal'),
  sign('R-6c', 'regulamentacao', 'Proibido parar e estacionar', 'Proíbe tanto parar quanto estacionar.',
    'A proibição também abrange a parada para embarque e desembarque.',
    'Disco branco de borda vermelha com um E preto marcado por um X vermelho'),
  sign('R-19', 'regulamentacao', 'Velocidade máxima permitida', 'Define o limite de velocidade em quilômetros por hora.',
    'Neste exemplo o limite é 40 km/h. Circule mais devagar quando a visibilidade, a via ou o tráfego exigirem.',
    'Disco branco de borda vermelha com a inscrição preta 40 km/h'),
  sign('A-1a', 'advertencia', 'Curva acentuada à esquerda', 'Adverte sobre uma curva acentuada à esquerda.',
    'Ajuste a velocidade antes da curva e mantenha-se na sua faixa.',
    'Losango amarelo com uma seta preta dobrada em direção à esquerda'),
  sign('A-6', 'advertencia', 'Cruzamento de vias', 'Alerta para cruzamento de vias adiante.',
    'Aproxime-se com prudência e observe os sinais que definem a circulação e a preferência.',
    'Losango amarelo com uma cruz preta de braços perpendiculares'),
  sign('A-8', 'advertencia', 'Interseção em T', 'Alerta para uma interseção em formato de T.',
    'Reduza na aproximação e confira a sinalização antes de converter.',
    'Losango amarelo com símbolo preto em forma de T'),
  sign('A-14', 'advertencia', 'Semáforo à frente', 'Alerta para a presença de um semáforo adiante.',
    'Observe a indicação luminosa e prepare-se para reduzir ou parar.',
    'Losango amarelo com um semáforo vertical de três luzes, vermelha, amarela e verde'),
  sign('A-18', 'advertencia', 'Saliência ou lombada', 'Alerta para uma elevação transversal na pista.',
    'Reduza com antecedência e acompanhe a sinalização que indica o local da elevação.',
    'Losango amarelo com traço preto horizontal que forma uma elevação arredondada ao centro'),
  sign('SAU-10', 'indicacao', 'Pronto-socorro', 'Indica serviço de atendimento de urgência.',
    'O pictograma pode aparecer em placas acompanhadas de setas ou distâncias para orientar o acesso.',
    'Painel azul com campo branco e cruz vermelha ao centro'),
  sign('SAU-26', 'indicacao', 'Ponto de parada', 'Indica ponto de parada de transporte coletivo.',
    'Observe a sinalização do trecho e preserve o espaço de embarque e desembarque.',
    'Painel azul com campo branco e silhueta preta de ônibus'),
] satisfies TrafficSign[]
