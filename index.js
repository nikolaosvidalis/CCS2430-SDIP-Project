// Welcome to
// __________         __    __  .__                               __
// \______   \_____ _/  |__/  |_|  |   ____   ______ ____ _____  |  | __ ____
//  |    |  _/\__  \\   __\   __\  | _/ __ \ /  ___//    \\__  \ |  |/ // __ \
//  |    |   \ / __ \|  |  |  | |  |_\  ___/ \___ \|   |  \/ __ \|    <\  ___/
//  |________/(______/__|  |__| |____/\_____>______>___|__(______/__|__\\_____>
//
// This file can be a nice home for your Battlesnake logic and helper functions.
//
// To get you started we've included code to prevent your Battlesnake from moving backwards.
// For more info see docs.battlesnake.com

import runServer from './server.js';
import chalk from 'chalk';
// info is called when you create your Battlesnake on play.battlesnake.com
// and controls your Battlesnake's appearance
// TIP: If you open your Battlesnake URL in a browser you should see this data
function info() {
  console.log("INFO");

  return {
    apiversion: "1",
    author: "nikos",  
    color: "#3E338F",
    head: "all-seeing",
    tail: "rbc-necktie", 
  };
}

// start is called when your Battlesnake begins a game
function start(gameState) {
  console.log(chalk.blueBright("GAME START")); // added chalk
}

// end is called when your Battlesnake finishes a game
function end(gameState) {
  console.log(chalk.red("GAME OVER\n")); // added chalk
}

// move is called on every turn and returns your next move
// Valid moves are "up", "down", "left", or "right"
// See https://docs.battlesnake.com/api/example-move for available data
function move(gameState) {
  printBoard(gameState.board);  //printBoard helper

  let isMoveSafe = {
    up: true,
    down: true,
    left: true,
    right: true
  };

  // We've included code to prevent your Battlesnake from moving backwards
  const myHead = gameState.you.body[0];
  const myNeck = gameState.you.body[1];

  if (myNeck.x < myHead.x) {        // Neck is left of head, don't move left
    isMoveSafe.left = false;

  } else if (myNeck.x > myHead.x) { // Neck is right of head, don't move right
    isMoveSafe.right = false;

  } else if (myNeck.y < myHead.y) { // Neck is below head, don't move down
    isMoveSafe.down = false;

  } else if (myNeck.y > myHead.y) { // Neck is above head, don't move up
    isMoveSafe.up = false;
  }

  // Step 1 - Prevent your Battlesnake from moving out of bounds
  // boardWidth = gameState.board.width;
  // boardHeight = gameState.board.height;

  const boardWidth = gameState.board.width;
  const boardHeight = gameState.board.height;

  if (myHead.x === 0) {
    isMoveSafe.left = false;
  }
  if (myHead.x === boardWidth - 1) {
    isMoveSafe.right = false;
  }
  if (myHead.y === 0) {
    isMoveSafe.down = false;
  }
  if (myHead.y === boardHeight - 1){
    isMoveSafe.up = false;
  }
  
  // Step 2 - Prevent your Battlesnake from colliding with itself
  // myBody = gameState.you.body;

   const myBody = gameState.you.body;
  
   myBody.forEach(part => {
     if (part.x === myHead.x - 1 && part.y === myHead.y) {
       isMoveSafe.left = false;
     }
     if (part.x === myHead.x + 1 && part.y === myHead.y) {
       isMoveSafe.right = false;
     }
     if (part.x === myHead.x && part.y === myHead.y - 1) {
       isMoveSafe.down = false;
     }
     if (part.x === myHead.x && part.y === myHead.y + 1) {
       isMoveSafe.up = false;
   }});

  

  // Step 3 - Prevent your Battlesnake from colliding with other Battlesnakes
  // opponents = gameState.board.snakes;


  //avoids basic collision but can lose head to head
  const opponents = gameState.board.snakes;

  opponents.forEach(op=>{
    op.body.forEach(part => {
       if (part.x === myHead.x - 1 && part.y === myHead.y) {
         isMoveSafe.left = false;
       }
       if (part.x === myHead.x + 1 && part.y === myHead.y) {
         isMoveSafe.right = false;
       }
       if (part.x === myHead.x && part.y === myHead.y - 1) {
         isMoveSafe.down = false;
       }
       if (part.x === myHead.x && part.y === myHead.y + 1) {
         isMoveSafe.up = false;
     }});
    
  });

  

  

  

  // Are there any safe moves left?
  const safeMoves = Object.keys(isMoveSafe).filter(key => isMoveSafe[key]);
  if (safeMoves.length == 0) {
    console.log(`MOVE ${gameState.turn}: No safe moves detected! Moving down`);
    return { move: "down" };
  }

  // Choose a random move from the safe moves
  const nextMove = safeMoves[Math.floor(Math.random() * safeMoves.length)];

  // TODO: Step 4 - Move towards food instead of random, to regain health and survive longer
  // food = gameState.board.food;

  console.log(`MOVE ${gameState.turn}: ${nextMove}`)
  return { move: nextMove };
}

runServer({
  info: info,
  start: start,
  move: move,
  end: end
});


// function that prints a battlesnake game to the console as a board
// objects are displayed as: F for food, o for the snake body and H for the head of the snake
// the objects are given different colors on the console using chalk
// empty tiles are displayed as "."
function printBoard(b) {
  const height = b.height;
  const width = b.width;
  const bmap = new Map();
  

  b.food.forEach(f => {
    bmap.set(f.x + "," + f.y, chalk.yellow("F"));
  });

  b.snakes.forEach(s => {
    s.body.forEach(sb => {
      bmap.set(sb.x + "," + sb.y, chalk.green("o"));
    });
    bmap.set(s.head.x + "," + s.head.y, chalk.green("H"));
});

for (let y = height - 1; y >= 0; y--){
for (let x = 0; x < width; x++) {

  const symbol = bmap.get(x + "," + y) || ".";


  process.stdout.write(" " + symbol + " ");
}

  process.stdout.write('\n');
  
}
}
