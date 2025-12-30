import React, { useEffect, useState } from 'react'
import ChessBoard from '../components/ChessBoard'
import useSocket from '../hooks/useSocket'
import { Chess } from 'chess.js';

function Game() {
  const socket = useSocket();
  const [chess,setChess] = useState(new Chess());
  const [board,setBoard] = useState(chess.board());
  const [started,setStarted] = useState(false)

  useEffect(()=>{
    if(!socket){
      return ;
    }
    socket.onmessage = (event)=>{
      const message = JSON.parse(event.data);
      console.log(message);
      switch(message.type){
        case "init_game" : 
          // setChess(new Chess());
          setBoard(chess.board());
          setStarted(true);
          alert("game started !");
          break ;
        case "move" : 
          const move = message.payload;
          chess.move(move);
          setBoard(chess.board());
          console.log("move made ");
          break ;
        case "game_over" : 
          console.log("game over ") ;
          break ;
      }
    }
  },[socket]);

  if(!socket){
    return (
      <div>connecting !</div>
    )
  }
  return (
    <div className='min-h-screen bg-slate-900 flex justify-center'>
      <div className='max-w-screen-lg w-full pt-8'>
        <div className='grid grid-cols-6 gap-4 w-full'>
          <div className='col-span-4 w-full'>
            <ChessBoard chess={chess} setBoard={setBoard} socket={socket} board={board}/>
          </div>
          <div className='col-span-2 w-full bg-slate-800 rounded-lg p-4'>
            <h2 className="text-xl font-bold text-white mb-4">Actions</h2>
            {!started && <button onClick={()=>{
              socket.send(JSON.stringify({
                type: "init_game"
              }))
            }} className="w-full rounded-lg bg-emerald-500 px-8 py-4 text-xl font-semibold text-white shadow-lg transition-all hover:bg-emerald-600 active:scale-95">
              New Game
            </button>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Game
