import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'O que é a VSX/AI?',
    a: 'A VSX/AI é uma consultoria especializada em Inteligência Artificial. Ajudamos empresas a colocar agentes, automações e IA Generativa em prática, da estratégia à implementação, com acompanhamento próximo em cada etapa.',
  },
  {
    q: 'Quais serviços vocês oferecem?',
    a: 'Atuamos em três frentes: Agentes de IA Conversacional (atendimento, agendamento, suporte e vendas 24h por dia), Assistente de Tecnologia e Soluções Digitais (apoio remoto para configurar ferramentas, usar IA e automatizar tarefas) e criação de Sistemas, Sites e Aplicativos personalizados.',
  },
  {
    q: 'Como faço para contratar ou tirar uma dúvida?',
    a: 'Escolha o serviço na seção "Fale Conosco" ou clique em "Falar com atendente" e converse diretamente com a nossa equipe pelo WhatsApp. Avaliamos a sua necessidade e indicamos a melhor solução para o seu caso.',
  },
  {
    q: 'Vocês atendem empresas de qual segmento?',
    a: 'Atendemos diversos tipos de negócio, como e-commerce e varejo, clínicas e saúde, imobiliárias, advocacia, restaurantes e delivery, indústrias, educação e finanças. Se o seu caso não estiver na lista, fale conosco: analisamos cada projeto individualmente.',
  },
  {
    q: 'Preciso ter conhecimento técnico para contratar?',
    a: 'Não. Cuidamos de toda a parte técnica, da configuração dos agentes à implementação das soluções. Se você precisa apenas de apoio para utilizar ferramentas e sistemas, o Assistente de Tecnologia e Soluções Digitais foi feito exatamente para isso.',
  },
  {
    q: 'Como funciona o acompanhamento depois da contratação?',
    a: 'Você tem contato direto com a nossa equipe pelo WhatsApp desde a primeira conversa, durante a implementação e também no dia a dia, para ajustes, dúvidas e novas necessidades que surgirem.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="relative py-24 bg-[#0c0c24]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-ai-purple text-sm font-semibold tracking-widest uppercase">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className="bg-ai-card border border-ai-border rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left text-white font-medium hover:bg-ai-border/20 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
                >
                  <p className="px-6 pb-4 text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
