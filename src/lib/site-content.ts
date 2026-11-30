import { Fingerprint, Heart, Leaf, Sprout, type LucideIcon } from "lucide-react";

export const navigation = [
  { label: "Sobre", to: "/sobre" },
  { label: "A Escuta", to: "/a-escuta" },
  { label: "Como Funciona", to: "/como-funciona" },
  { label: "Dúvidas", to: "/duvidas" },
] as const;

export type Demand = {
  slug: string;
  icon: LucideIcon;
  title: string;
  text: string;
  detail: string;
  topics: string[];
};

export const demands: Demand[] = [
  {
    slug: "o-peso-de-ser-sempre-forte",
    icon: Leaf,
    title: "O peso de ser sempre forte",
    text: "Para quem sente que carrega o mundo nos ombros e precisa de um espaço para descansar a armadura.",
    detail:
      "A exigência de dar conta de tudo pode deixar pouco espaço para perceber os próprios limites e necessidades. Na escuta, é possível nomear esse peso e construir uma relação mais cuidadosa consigo, sem respostas prontas ou cobranças.",
    topics: ["Autocobrança", "Esgotamento", "Limites e necessidades"],
  },
  {
    slug: "racismo-e-pressoes-no-trabalho",
    icon: Sprout,
    title: "Racismo e pressões no trabalho",
    text: "Acolhimento para atravessar ambientes desgastantes sem precisar explicar ou justificar suas dores.",
    detail:
      "Experiências de racismo, invalidação e pressão profissional atravessam a vida cotidiana e afetam a saúde mental. O espaço clínico acolhe essas vivências considerando seus contextos sociais, culturais e afetivos.",
    topics: ["Vivências raciais", "Ambiente profissional", "Reconhecimento e voz"],
  },
  {
    slug: "identidade-e-pertencimento",
    icon: Fingerprint,
    title: "Identidade e pertencimento",
    text: "Um olhar sensível à autoestima, às suas origens e à construção de suas próprias escolhas.",
    detail:
      "As histórias de origem, os afetos e os contextos nos quais vivemos participam da construção de quem somos. A psicoterapia oferece um lugar para elaborar conflitos, reconhecer desejos e fortalecer escolhas mais singulares.",
    topics: ["Autoestima", "Origens e história", "Escolhas e desejos"],
  },
  {
    slug: "vinculos-limites-e-ansiedade",
    icon: Heart,
    title: "Vínculos, limites e ansiedade",
    text: "Espaço para elaborar emoções, compreender relações e construir caminhos com mais autonomia.",
    detail:
      "Relações, perdas, mudanças e inseguranças podem mobilizar sentimentos difíceis de atravessar sozinha. A escuta psicanalítica permite aproximar-se dessas experiências no seu tempo e encontrar novas possibilidades de posicionamento.",
    topics: ["Relações afetivas", "Ansiedade", "Autonomia e posicionamento"],
  },
];

export const questions = [
  {
    title: "Como funciona a psicoterapia online? É realmente sigilosa?",
    answer:
      "Os encontros acontecem por videochamada, em um ambiente reservado. O atendimento segue os deveres de sigilo e as orientações éticas da Psicologia, com atenção aos limites previstos na legislação. Recomendo que você também escolha um local privado, com conexão estável e, se possível, fones de ouvido. Os detalhes da plataforma e os combinados são apresentados antes da primeira sessão.",
  },
  {
    title: "Nunca fiz terapia. Preciso saber o que falar na primeira sessão?",
    answer:
      "Não é preciso preparar um discurso nem saber por onde começar. Você pode trazer o que estiver sentindo, uma dúvida, uma situação recente ou até a dificuldade de falar. A primeira sessão é também um momento para conhecer a escuta e os combinados do acompanhamento, respeitando o seu tempo.",
  },
  {
    title: "O atendimento é exclusivo para mulheres negras?",
    answer:
      "Meu foco clínico e de pesquisa é a saúde mental da mulher negra, com atenção às vivências raciais, culturais e de gênero. O consultório também acolhe outras pessoas adultas que se identifiquem com essa abordagem e desejem iniciar um processo de escuta.",
  },
  {
    title: "Como funcionam convênios, atendimento social e AfroPsi?",
    answer:
      "As possibilidades incluem atendimento particular, convênios de saúde mediante consulta de disponibilidade, atendimento social e a plataforma AfroPsi. No primeiro contato, podemos conversar sobre a modalidade adequada à sua situação e verificar vagas, critérios e condições atuais.",
  },
  {
    title: "Qual é a duração das sessões? Como consultar horários e honorários?",
    answer:
      "A duração, a frequência e os demais combinados são esclarecidos no contato inicial e na primeira sessão, considerando a proposta clínica e a sua demanda. Para conhecer a disponibilidade de horários e os honorários, entre em contato diretamente. Essas informações são tratadas de forma individual e reservada.",
  },
];

export const steps = [
  {
    number: "01",
    title: "Primeiro contato",
    text: "Você envia uma mensagem para tirar dúvidas e conhecer a disponibilidade de horários. Esse primeiro contato não exige que você conte sua história.",
  },
  {
    number: "02",
    title: "Primeira sessão de escuta",
    text: "Um encontro inicial online, em ambiente sigiloso, para compreender sua demanda e apresentar a proposta do processo terapêutico.",
  },
  {
    number: "03",
    title: "Continuidade, no seu ritmo",
    text: "Definimos a frequência das sessões e os combinados do acompanhamento, respeitando seu ritmo, suas necessidades e sua rotina.",
  },
];
