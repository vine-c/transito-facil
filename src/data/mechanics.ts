import { BatteryCharging, CircleGauge, CircleStop, Disc3, Droplet, Gauge, ListChecks, Wrench } from 'lucide-react'
import { roadTrip, safeDriving, vehicle } from './references'

export const mechanics = [
  { id: 'pneus', title: 'Pneus', icon: Disc3, description: 'Observe o desgaste, os sulcos e a presença de danos visíveis. Inclua o estepe na inspeção, se houver.', reference: vehicle },
  { id: 'calibragem', title: 'Calibragem', icon: CircleGauge, description: 'Confira no manual ou na etiqueta do veículo a pressão indicada para a carga, seguindo a orientação sobre pneus frios.', reference: vehicle },
  { id: 'oleo', title: 'Óleo do motor', icon: Droplet, description: 'Siga o manual para verificar o nível e programar as trocas. Se o alerta de pressão acender, pare em segurança e busque orientação.', reference: safeDriving },
  { id: 'freios', title: 'Freios', icon: CircleStop, description: 'Mudança na resposta do pedal, ruído persistente ou alerta no painel pede avaliação profissional. Interrompa o uso com segurança se suspeitar de falha.', reference: safeDriving },
  { id: 'painel', title: 'Luzes do painel', icon: Gauge, description: 'Identifique o significado dos alertas no manual. Em caso de alerta crítico, pare em local seguro e siga a orientação do fabricante.', reference: safeDriving },
  { id: 'bateria', title: 'Bateria', icon: BatteryCharging, description: 'Falhas recorrentes de partida podem ter várias causas. Solicite avaliação do sistema elétrico em vez de intervir por conta própria.', reference: vehicle },
  { id: 'revisao', title: 'Revisão preventiva', icon: Wrench, description: 'Programe as revisões segundo os prazos e itens do fabricante. A inspeção periódica ajuda a descobrir problemas antes de uma viagem.', reference: vehicle },
  { id: 'checagem', title: 'Antes de dirigir', icon: ListChecks, description: 'Confira visibilidade, limpadores, faróis e lanternas. Antes de sair, ajuste banco e retrovisores e confirme que todos usam o cinto.', reference: roadTrip },
]
