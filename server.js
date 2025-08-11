import { fastify } from 'fastify'; 
import path from 'path'; 
import { fileURLToPath } from 'url'; 
import { Gamelogic } from './GameLogic.js';

const server = fastify(); 

const game = new Gamelogic();

const __filename = fileURLToPath(import.meta.url); 
const __dirname = path.dirname(__filename); 

const fastifyStatic = (await import('@fastify/static')).default; 

server.register(fastifyStatic, {
  root: path.join(__dirname, 'public'), 
  prefix: '/', 
});

server.get('/', async (req, reply) => {
  return reply.redirect('/tela_de_Inicio.html'); 
});
server.get('/start', async (req, reply) => {
  const newRound = game.startNewRound();
  return reply.send(newRound);
});
server.post('/check', async (req, reply) => {
  const { userInput } = req.body;
  if(!userInput) {
    return reply.status(400).send({ error: 'Entrada inválida.' });
  }
  return reply.send(game.checkAnswer(userInput));
});
server.get('/score', async (req, reply) => {
  return reply.send(game.getScore());
});
server.listen({ port: 3000 }); 
