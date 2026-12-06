import type { Reference } from '../types'

export function ctb(article?: string): Reference {
  return {
    label: article ? `Código de Trânsito Brasileiro · art. ${article}` : 'Código de Trânsito Brasileiro · texto compilado',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
  }
}

export const manuals = {
  regulamentacao: {
    label: 'Manual Brasileiro de Sinalização · Vol. I',
    url: 'https://www.gov.br/transportes/pt-br/assuntos/transito/arquivos-senatran/docs/copy_of___01___MBST_Vol._I___Sin._Vert._Regulamentacao_F.pdf/@@display-file/file',
  },
  advertencia: {
    label: 'Manual Brasileiro de Sinalização · Vol. II',
    url: 'https://www.gov.br/transportes/pt-br/assuntos/transito/arquivos-senatran/docs/copy_of___02___MBST_Vol._II___Sin._Vert._Advertencia.pdf/@@display-file/file',
  },
  indicacao: {
    label: 'Manual Brasileiro de Sinalização · Vol. III',
    url: 'https://www.gov.br/transportes/pt-br/assuntos/transito/arquivos-senatran/docs/copy_of___03___MBST_Vol._III___Sin._Vert._Indicacao.pdf/@@display-file/file',
  },
} satisfies Record<string, Reference>

export const contran = {
  label: 'SENATRAN · Resoluções CONTRAN e anexos de sinalização',
  url: 'https://www.gov.br/transportes/pt-br/pt-br/assuntos/transito/conteudo-Senatran/resolucoes-contran',
}
export const defensive = {
  label: 'Detran-PR · Direção defensiva',
  url: 'https://www.detraneduca.pr.gov.br/Pagina/Direcao-defensiva',
}
export const safeDriving = {
  label: 'DetranRS · Condução segura',
  url: 'https://escola.detran.rs.gov.br/wp-content/uploads/2025/03/3.-Conducao-Segura_2025.pdf',
}
export const vehicle = {
  label: 'DetranRS · Funcionamento do veículo',
  url: 'https://escola.detran.rs.gov.br/wp-content/uploads/2025/03/6.-Funcionamento-do-Veiculo_2025.pdf',
}
export const roadTrip = {
  label: 'PRF · Orientações de viagem',
  url: 'https://www.gov.br/prf/pt-br/seguranca-viaria/orientacoes-de-viagem',
}
export const rain = {
  label: 'PRF · Cuidados ao dirigir no período chuvoso',
  url: 'https://www.gov.br/prf/pt-br/noticias/estaduais/pernambuco/2022/agosto/prf-orienta-motoristas-sobre-cuidados-ao-dirigir-durante-periodo-chuvoso/',
}
export const samu = {
  label: 'Ministério da Saúde · SAMU 192',
  url: 'https://www.gov.br/saude/pt-br/composicao/saes/samu-192/samu-192',
}
export const firefighters = {
  label: 'CBMMS · Primeiros socorros no trânsito',
  url: 'https://www.bombeiros.ms.gov.br/primeiros-socorros-no-transito/',
}

export const references = [ctb(), contran, ...Object.values(manuals), defensive, safeDriving, vehicle, roadTrip, rain, samu, firefighters]
