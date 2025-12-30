import type { Color, PieceSymbol, Square } from 'chess.js';
import React, { useState } from 'react'

function ChessBoard({chess ,socket ,board , setBoard} : {
    chess : any ;
    setBoard : any ;
    board : ({
        square: Square;
        type: PieceSymbol;
        color: Color;
    } | null)[][];
    socket : WebSocket ;
}) {
  const [from , setFrom] = useState<null | Square>(null);
  const [to , setTo] = useState<null | Square>(null);
  return (
    <div className='text-black'>
      {
        board.map((row,i)=>{
            return <div className='flex' key={i}>
                {
                    row.map((square,j)=>{
                      const squareRep = String.fromCharCode(97 + (j % 8)) + "" + (8 - i) as Square;
                      console.log(squareRep)
                        return <div onClick={()=>{
                          if(!from){
                            setFrom(squareRep)
                          }
                          else{
                            setTo(squareRep);
                            socket.send(JSON.stringify({
                              type : "move" ,
                              payload : {
                                move : {
                                  from : from ,
                                  to : squareRep
                                }
                              }
                            }))
                            setFrom(null)
                            chess.move({
                                from : from ,
                                to : squareRep
                            });
                            setBoard(chess.board());
                          }
                          console.log(from)
                          console.log(to);
                        }} key={j} className={`w-20 h-20 ${(i+j) % 2 == 0 ? 'bg-amber-700' : 'bg-amber-100'}`}>
                          <div className='w-full justify-center flex h-full'>
                            <div className='h-full justify-center flex flex-col '>
                              {square ? square.type : ""}
                            </div>
                          </div>
                        </div>
                    })
                }
            </div>
        })
      }
    </div>
  )
}

export default ChessBoard
