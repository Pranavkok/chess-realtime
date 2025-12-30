import { Game } from "./Game.js";
import { WebSocket } from "ws";

export class GameManager{
    private games : Game[];
    private pendingUsers : WebSocket | null;
    private users : WebSocket[] ;

    constructor(){
        this.games = [];
        this.pendingUsers = null ;
        this.users = [] ;
    }

    addUser(socket : import("ws").WebSocket){
        this.users.push(socket);
        this.handleMessages(socket);
    }

    removeUser(socket : WebSocket){
        this.games = this.games.filter(game => {
            let otherPlayer: WebSocket | null = null;
            if (game.player1 === socket) {
                otherPlayer = game.player2;
            } else if (game.player2 === socket) {
                otherPlayer = game.player1;
            }

            if (otherPlayer) {
                otherPlayer.send(JSON.stringify({
                    type: "game_over",
                    payload: {
                        winner: "opponent_disconnected",
                        message: "Your opponent disconnected. You win by forfeit!"
                    }
                }));
                return false; 
            }
            return true; 
        });

        this.users = this.users.filter(u => u !== socket);

        if (this.pendingUsers === socket) {
            this.pendingUsers = null;
        }
    }

    private handleMessages(socket : import("ws").WebSocket){
        socket.on("message",(data : any)=>{
            const msg = JSON.parse(data.toString());

            if(msg.type === "init_game"){
                if(this.pendingUsers){
                    const game = new Game(this.pendingUsers,socket);
                    this.games.push(game);
                    this.pendingUsers = null ;
                }
                else{
                    this.pendingUsers = socket
                }
            }

            if(msg.type === "move"){
                const game = this.games.find(g => g.player1 === socket || g.player2 === socket);
                if(game){
                    game.makeMove(socket,msg.payload.move);
                }
            }

        })
    }
}