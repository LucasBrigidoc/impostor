export interface Category {
  id: string;
  name: string;
  icon: string;
  words: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: "geral",
    name: "Geral",
    icon: "globe",
    words: [
      "Elefante", "Guitarra", "Montanha", "Chocolate", "Bicicleta",
      "Telefone", "Computador", "Relógio", "Cadeira", "Livro",
      "Caneta", "Mesa", "Janela", "Porta", "Espelho",
      "Travesseiro", "Cobertor", "Geladeira", "Fogão", "Microondas",
      "Chuveiro", "Banheira", "Escova", "Toalha", "Sabonete",
      "Árvore", "Flor", "Grama", "Pedra", "Areia",
    ],
  },
  {
    id: "filmes",
    name: "Filmes & Séries",
    icon: "film",
    words: [
      "Matrix", "Titanic", "Avatar", "Vingadores", "Batman",
      "Senhor dos Anéis", "Harry Potter", "Star Wars", "Jurassic Park", "Indiana Jones",
      "Breaking Bad", "Game of Thrones", "Stranger Things", "Friends", "The Office",
      "Casa de Papel", "Narcos", "Peaky Blinders", "Sherlock", "The Crown",
      "Mandalorian", "WandaVision", "Loki", "Homem-Aranha", "Pantera Negra",
    ],
  },
  {
    id: "lugares",
    name: "Lugares",
    icon: "map-pin",
    words: [
      "Praia", "Shopping", "Hospital", "Escola", "Parque",
      "Aeroporto", "Estação", "Cinema", "Teatro", "Museu",
      "Biblioteca", "Restaurante", "Padaria", "Supermercado", "Farmácia",
      "Academia", "Piscina", "Estádio", "Igreja", "Cemitério",
      "Zoológico", "Aquário", "Circo", "Parque de diversões", "Cassino",
    ],
  },
  {
    id: "profissoes",
    name: "Profissões",
    icon: "briefcase",
    words: [
      "Médico", "Advogado", "Professor", "Engenheiro", "Arquiteto",
      "Dentista", "Enfermeiro", "Bombeiro", "Policial", "Piloto",
      "Chef", "Garçom", "Padeiro", "Açougueiro", "Pescador",
      "Fazendeiro", "Veterinário", "Jornalista", "Fotógrafo", "Músico",
      "Ator", "Diretor", "Escritor", "Pintor", "Escultor",
    ],
  },
  {
    id: "comidas",
    name: "Comidas",
    icon: "coffee",
    words: [
      "Pizza", "Hambúrguer", "Lasanha", "Sushi", "Feijoada",
      "Churrasco", "Tacos", "Paella", "Croissant", "Macarrão",
      "Risoto", "Ceviche", "Guacamole", "Fondue", "Ravioli",
      "Brownie", "Cheesecake", "Pudim", "Brigadeiro", "Pavê",
      "Açaí", "Coxinha", "Pastel", "Pão de queijo", "Tapioca",
    ],
  },
  {
    id: "adulto",
    name: "Adulto (18+)",
    icon: "alert-triangle",
    words: [
      "Ressaca", "Balada", "Cerveja", "Whisky", "Vinho",
      "Cassino", "Poker", "Sinuca", "Karaokê", "Bar",
      "Cigarro", "Tatuagem", "Piercing", "Moto", "Corrida",
      "Aposta", "Roleta", "Dados", "Cartas", "Fichas",
      "Boate", "DJ", "Pista", "VIP", "Camarote",
    ],
  },
];

export const QUESTIONS: Record<string, string[]> = {
  geral: [
    "Qual a cor predominante?",
    "Onde você normalmente encontra isso?",
    "Qual o tamanho aproximado?",
    "É algo que você usa diariamente?",
    "Faz barulho?",
    "É pesado ou leve?",
    "Você pode carregar no bolso?",
    "Existe há mais de 100 anos?",
    "É feito de que material principalmente?",
    "Crianças costumam gostar?",
    "Você encontra em casa?",
    "Precisa de eletricidade?",
    "É comestível?",
    "Tem partes móveis?",
    "Você já usou hoje?",
  ],
  filmes: [
    "É uma produção americana?",
    "Tem efeitos especiais?",
    "O protagonista é homem?",
    "Já ganhou Oscar?",
    "É uma franquia?",
    "Tem cenas de ação?",
    "Foi lançado depois de 2010?",
    "Tem romance na história?",
    "O vilão é memorável?",
    "Você recomendaria para crianças?",
    "Tem trilha sonora famosa?",
    "Foi adaptado de livro?",
    "Tem mais de 2 horas?",
    "O final é feliz?",
    "Você já assistiu mais de uma vez?",
  ],
  lugares: [
    "Você precisa pagar para entrar?",
    "É um lugar fechado?",
    "Tem muita gente normalmente?",
    "Você pode comer lá?",
    "Funciona 24 horas?",
    "Precisa de agendamento?",
    "É um lugar silencioso?",
    "Tem estacionamento?",
    "Você vai de roupa especial?",
    "É um lugar antigo?",
    "Você leva crianças?",
    "Tem ar condicionado?",
    "Você fica por mais de 1 hora?",
    "É perto de casa?",
    "Você foi no último mês?",
  ],
  profissoes: [
    "Precisa de diploma?",
    "Usa uniforme?",
    "Trabalha em escritório?",
    "O salário é alto?",
    "Trabalha com pessoas?",
    "É perigoso?",
    "Trabalha de noite?",
    "Precisa de força física?",
    "Usa computador?",
    "Viaja muito?",
    "Trabalha em equipe?",
    "É uma profissão antiga?",
    "Precisa falar outro idioma?",
    "Você já pensou em ser?",
    "Conhece alguém que é?",
  ],
  comidas: [
    "É doce?",
    "Come quente?",
    "É brasileiro?",
    "Leva carne?",
    "É saudável?",
    "Come com as mãos?",
    "Demora para fazer?",
    "É caro?",
    "Você sabe fazer?",
    "Come no café da manhã?",
    "Tem no restaurante?",
    "É cremoso?",
    "Tem queijo?",
    "Você comeu essa semana?",
    "Crianças gostam?",
  ],
  adulto: [
    "É legal no Brasil?",
    "Você já experimentou?",
    "Acontece de noite?",
    "Envolve dinheiro?",
    "Precisa ter 18 anos?",
    "É comum em festas?",
    "Pode viciar?",
    "É caro?",
    "Seus pais sabem?",
    "Acontece em grupo?",
    "Precisa de um lugar especial?",
    "Você faria de novo?",
    "É barulhento?",
    "Dura mais de 1 hora?",
    "Você indica para amigos?",
  ],
};

export function getRandomWord(categoryId: string): string {
  const category = CATEGORIES.find((c) => c.id === categoryId);
  if (!category) return "";
  const randomIndex = Math.floor(Math.random() * category.words.length);
  return category.words[randomIndex];
}

export function getRandomQuestions(categoryId: string, count: number): string[] {
  const questions = QUESTIONS[categoryId] || QUESTIONS.geral;
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getWordOptions(categoryId: string, correctWord: string): string[] {
  const category = CATEGORIES.find((c) => c.id === categoryId);
  if (!category) return [correctWord];

  const otherWords = category.words.filter((w) => w !== correctWord);
  const shuffled = [...otherWords].sort(() => Math.random() - 0.5);
  const options = [correctWord, ...shuffled.slice(0, 4)];
  return options.sort(() => Math.random() - 0.5);
}
