export const database = {
  "hello": ["olá", "oi"],
  "goodbye": ["adeus", "tchau"],
  "computer": ["computador"],
  "house": ["casa", "lar"],
  "dog": ["cachorro", "cão"],
  "cat": ["gato"],
  "book": ["livro"],
  "water": ["água"],
  "food": ["comida", "alimento"],
  "friend": ["amigo", "amiga"],

  // Verbos Comuns
  "run": ["correr"],
  "eat": ["comer"],
  "drink": ["beber"],
  "sleep": ["dormir"],
  "read": ["ler"],
  "write": ["escrever"],
  "speak": ["falar"],
  "understand": ["entender", "compreender"],
  "learn": ["aprender"],
  "teach": ["ensinar"],

  // Adjetivos
  "happy": ["feliz"],
  "sad": ["triste"],
  "big": ["grande"],
  "small": ["pequeno", "pequena"],
  "fast": ["rápido", "rápida"],
  "slow": ["lento", "lenta"],
  "beautiful": ["bonito", "bonita", "belo", "bela"],
  "ugly": ["feio", "feia"],
  "smart": ["inteligente", "esperto", "esperta"],
  "dumb": ["burro", "burra"],

  // Objetos da Casa
  "table": ["mesa"],
  "chair": ["cadeira"],
  "bed": ["cama"],
  "window": ["janela"],
  "door": ["porta"],
  "lamp": ["lâmpada"],
  "mirror": ["espelho"],
  "sofa": ["sofá"],
  "clock": ["relógio"],
  "key": ["chave"],

  // Partes do Corpo
  "head": ["cabeça"],
  "eye": ["olho"],
  "nose": ["nariz"],
  "mouth": ["boca"],
  "ear": ["orelha"],
  "arm": ["braço"],
  "hand": ["mão"],
  "leg": ["perna"],
  "foot": ["pé"],
  "finger": ["dedo"],

  // Natureza
  "tree": ["árvore"],
  "flower": ["flor"],
  "sun": ["sol"],
  "moon": ["lua"],
  "star": ["estrela"],
  "sky": ["céu"],
  "cloud": ["nuvem"],
  "rain": ["chuva"],
  "wind": ["vento"],
  "earth": ["terra"],

  // Animais
  "bird": ["pássaro", "ave"],
  "fish": ["peixe"],
  "horse": ["cavalo"],
  "cow": ["vaca"],
  "pig": ["porco"],
  "rabbit": ["coelho"],
  "elephant": ["elefante"],
  "lion": ["leão"],
  "tiger": ["tigre"],
  "bear": ["urso"],

  // Comida
  "apple": ["maçã"],
  "banana": ["banana"],
  "bread": ["pão"],
  "cheese": ["queijo"],
  "meat": ["carne"],
  "rice": ["arroz"],
  "bean": ["feijão"],
  "egg": ["ovo"],
  "milk": ["leite"],
  "coffee": ["café"],

  // Profissões
  "doctor": ["médico", "médica"],
  "teacher": ["professor", "professora"],
  "engineer": ["engenheiro", "engenheira"],
  "cook": ["cozinheiro", "cozinheira"],
  "driver": ["motorista"],
  "artist": ["artista"],
  "writer": ["escritor", "escritora"],
  "nurse": ["enfermeiro", "enfermeira"],
  "lawyer": ["advogado", "advogada"],
  "police": ["policial"],

  // Lugares
  "city": ["cidade"],
  "country": ["país"],
  "street": ["rua"],
  "park": ["parque"],
  "school": ["escola"],
  "hospital": ["hospital"],
  "restaurant": ["restaurante"],
  "market": ["mercado"],
  "beach": ["praia"],
  "forest": ["floresta"],

  // Transportes
  "car": ["carro"],
  "bus": ["ônibus"],
  "train": ["trem"],
  "plane": ["avião"],
  "bicycle": ["bicicleta"],
  "boat": ["barco"],
  "motorcycle": ["motocicleta"],
  "truck": ["caminhão"],
  "subway": ["metrô"],
  "taxi": ["táxi"],

  // Tecnologia
  "phone": ["telefone"],
  "television": ["televisão", "TV"],
  "camera": ["câmera"],
  "internet": ["internet"],
  "email": ["e-mail"],
  "website": ["site", "sítio"],
  "software": ["software"],
  "hardware": ["hardware"],
  "robot": ["robô"],
  "screen": ["tela"],

  // Família
  "father": ["pai"],
  "mother": ["mãe"],
  "son": ["filho"],
  "daughter": ["filha"],
  "brother": ["irmão"],
  "sister": ["irmã"],
  "grandfather": ["avô"],
  "grandmother": ["avó"],
  "uncle": ["tio"],
  "aunt": ["tia"],

  // Sentimentos
  "love": ["amor"],
  "hate": ["ódio"],
  "fear": ["medo"],
  "anger": ["raiva"],
  "joy": ["alegria"],
  "pain": ["dor"],
  "hope": ["esperança"],
  "surprise": ["surpresa"],
  "shame": ["vergonha"],
  "pride": ["orgulho"],

  // Cores
  "red": ["vermelho", "vermelha"],
  "blue": ["azul"],
  "green": ["verde"],
  "yellow": ["amarelo", "amarela"],
  "black": ["preto", "preta"],
  "white": ["branco", "branca"],
  "gray": ["cinza"],
  "pink": ["rosa"],
  "orange": ["laranja"],
  "purple": ["roxo", "roxa"]
};
export function getRandomWord() {
  const words = Object.keys(database);
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
}

