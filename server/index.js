const Koa = require('koa');
const Router = require('@koa/router');
const bodyParser = require('koa-bodyparser');
const mongoose = require('mongoose');
// Placeholder for Sui blockchain interaction
const { JsonRpcProvider, Connection } = require('@mysten/sui.js');

const app = new Koa();
const router = new Router();

mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/rps');

const gameSchema = new mongoose.Schema({
  player1: String,
  move1: Number,
  player2: String,
  move2: Number,
  winner: String
});

const Game = mongoose.model('Game', gameSchema);

router.post('/game/start', async (ctx) => {
  const { player, move } = ctx.request.body;
  const game = await Game.create({ player1: player, move1: move });
  ctx.body = { id: game._id };
});

router.post('/game/:id/join', async (ctx) => {
  const { player, move } = ctx.request.body;
  const game = await Game.findById(ctx.params.id);
  if (!game) {
    ctx.throw(404);
  }
  game.player2 = player;
  game.move2 = move;
  game.winner = computeWinner(game.move1, move, game.player1, player);
  await game.save();
  ctx.body = { winner: game.winner };
});

function computeWinner(m1, m2, p1, p2) {
  if (m1 === m2) return 'draw';
  if ((m1 === 0 && m2 === 2) || (m1 === 1 && m2 === 0) || (m1 === 2 && m2 === 1)) return p1;
  return p2;
}

app.use(bodyParser());
app.use(router.routes());

app.listen(3000, () => console.log('Server running on port 3000'));
