import { Chess } from "chess.js";
import { WebSocket } from "ws";

export class Game {
    public player1 : WebSocket ;
    public player2 : WebSocket ;
    private board : Chess ;
    private startTime : Date ;

    private movecount = 0 ;

    constructor(player1 : WebSocket , player2 : WebSocket){
        this.player1 = player1 ;
        this.player2 = player2 ;
        this.board = new Chess() ;
        this.startTime = new Date() ;
        this.player1.send(JSON.stringify({
            type : "init_game" ,
            payload : {
                color : "white" 
            }
        }));
        this.player2.send(JSON.stringify({
            type : "init_game" ,
            payload : {
                color : "black" 
            }
        }))
    }
    
    makeMove(socket : WebSocket , move : {
        from : string ;
        to : string ;
    }){
        if (this.board.turn() === "w" && socket !== this.player1) {
            return;
        }
        if (this.board.turn() === "b" && socket !== this.player2) {
            return;
        }

        try {
            this.board.move (move);  
        } catch (error) {
            console.log(error);
            return ;
        }

        if (this.board.isGameOver()) {
            let message = "";
            let winner = "";
            if (this.board.isCheckmate()) {
                winner = this.board.turn() === "w" ? "Black" : "White";
                message = `Checkmate! ${winner} wins.`;
            } else if (this.board.isStalemate()) {
                message = "Stalemate! It's a draw.";
            } else if (this.board.isDraw()) {
                message = "Draw!";
            }
            
            const gameOverPayload = {
                type: "game_over",
                payload: {
                    winner: winner,
                    message: message,
                    reason: this.board.isCheckmate() ? "checkmate" : (this.board.isStalemate() ? "stalemate" : (this.board.isDraw() ? "draw" : "other"))                        
                }
             };

            this.player1.send(JSON.stringify(gameOverPayload));
            this.player2.send(JSON.stringify(gameOverPayload));
            return;
        }
        if (this.board.turn() === "w") { 
            this.player1.send(JSON.stringify({
                type: "move",
                payload: move
            }));
        } else {
            this.player2.send(JSON.stringify({
                type: "move",
                payload: move
            }));
        }

        this.movecount++;
    }
}