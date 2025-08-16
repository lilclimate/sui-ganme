module rps::Rps {
    use sui::object::{Self, UID};
    use sui::tx_context::{Self, TxContext};

    const ROCK: u8 = 0;
    const PAPER: u8 = 1;
    const SCISSORS: u8 = 2;

    struct Game has key {
        id: UID,
        player1: address,
        player2: option<address>,
        move1: option<u8>,
        move2: option<u8>,
    }

    public fun start_game(move: u8, ctx: &mut TxContext): Game {
        Game {
            id: UID::new(ctx),
            player1: TxContext::sender(ctx),
            player2: option::none<address>(),
            move1: option::some(move),
            move2: option::none<u8>(),
        }
    }

    public fun join_and_play(game: &mut Game, move: u8, ctx: &TxContext) {
        assert!(game.player2.is_none(), 0);
        game.player2 = option::some(TxContext::sender(ctx));
        game.move2 = option::some(move);
    }

    public fun resolve(game: &Game): option<address> {
        if (game.move1.is_none() || game.move2.is_none()) {
            return option::none<address>();
        }
        let m1 = *option::borrow(&game.move1);
        let m2 = *option::borrow(&game.move2);
        if (m1 == m2) return option::none<address>();
        if ((m1 == ROCK && m2 == SCISSORS) ||
            (m1 == PAPER && m2 == ROCK) ||
            (m1 == SCISSORS && m2 == PAPER)) {
            option::some(game.player1)
        } else {
            option::some(option::borrow(&game.player2))
        }
    }
}
