//import { Character} from "./Character";
//import {Trojan} from "./Trojan.js";
//Consts

const FPS = 60;
const WORLDWIDTH = 1080;
const WORLDHEIGHT = 720
const PLAYERWIDTH = 30;
const PLAYERHEIGHT = 30;
const DEFAULTSPEED = 5;
const VALIDWIDTH = WORLDWIDTH - PLAYERWIDTH;

const VALIDHEIGHT = WORLDHEIGHT - PLAYERHEIGHT;
const BOUNDWIDTH = PLAYERWIDTH / 2;
const BOUNDHEIGHT  = PLAYERHEIGHT / 2;
//init Vars
let playerXvalue = 0;
let playerYvalue = 0;
let speed = DEFAULTSPEED;
let diagonalSpeed = DEFAULTSPEED / 2;
let rotate = 0;
let keysPressed = {};
let canvasRect; 
var character;
var kilzya;
//init game
function startGame() {
    character = new trojan(PLAYERWIDTH, PLAYERHEIGHT, "red", 225, 225);
    world.start(); 
    canvasRect = world.canvas.getBoundingClientRect();
}
//create world
var world = {
    canvas: document.createElement("canvas"),
    
    start: function () {
        this.canvas.classList.add('world');
        this.canvas.width = WORLDWIDTH;
        this.canvas.height = WORLDHEIGHT;
        this.context = this.canvas.getContext("2d");
        document.body.appendChild(this.canvas);
        this.frameNo = 0;
        this.interval = setInterval(updateWorld, 20);
        //listeners
        this.canvas.addEventListener('click',handleWorldClick);
        window.addEventListener('keyup', handleKeyUp);
        window.addEventListener('keydown',handleKeyDown);
        this.canvas.addEventListener('contextmenu', handleWorldRightClick); 
        //this.canvas.addEventListener('mousemove',showCoords);       
    },  
    stop: function () {
        clearInterval(this.interval);
    },
    clear: function () {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },
}


function rangedAttackComponent (){
    this.type = type;
    this.width = width;
    this.height = height;
    this.speed = 0;
    this.x = x;
    this.y = y;
    this.targetX = null;
    this.targetY = null;
    this.update = function () {
        
        ctx = world.context;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.fillStyle = color;
        ctx.fillRect(this.width / -2, this.height / -2, this.width, this.height);

        ctx.restore();
    }
}
function trojan(width, height, color, x, y, type) {
    
    this.type = type;
    this.width = width;
    this.height = height;
    this.speed = 0;
    this.angle = 0;
    this.moveAngle = 0;
    this.x = x;
    this.y = y;
    this.targetX = null;
    this.targetY = null;
    this.update = function () {
        
        ctx = world.context;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.fillStyle = color;
        ctx.fillRect(this.width / -2, this.height / -2, this.width, this.height);

        ctx.restore();
    }
    this.move = function () {        
        this.x += this.speed;
        this.y -= this.speed;
    }
    this.attack = function() {
        ctx = world.context;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(this.x,this.y);
        ctx.lineTo(this.targetX, this.targetY);
        ctx.stroke();
        ctx.restore();
    }
    this.setTarget = function(xx, yy){
        this.targetX = xx;
        this.targetY = yy;
        console.log(`target is at x:${x}  y:${y}`);
    
    }
    this.clearTarget = function(){
        this.targetX = null;
        this.targety = null;
    }
}

function showCoords(event) {
    var x = event.clientX;
    var y = event.clientY;
    var coor = "X coords: " + x + ", Y coords: " + y;
    console.log(coor);
  }
function updateWorld(){
    world.clear();
    //character.moveAngle = 0;
    character.move();
    //character.attack();
    character.clearTarget();
    character.update();
    
}

function handleWorldRightClick(event){
    event.preventDefault();
    
    character.setTarget(event.clientX - canvasRect.left, event.clientY - canvasRect.top );
    character.attack();
    return false;
}
function handleWorldClick(event){
    if(keysPressed['control']){
        character.x = event.clientX - canvasRect.left;
        character.y = event.clientY - canvasRect.top;
    }
    
}
function handleKeyDown(event){
  //  console.log(`you pressed the "${event.key}" key`);
    // add key to the array of pressed keys
    event.preventDefault();
    var st = event.key;
    
    keysPressed[event.key.toLowerCase()] = true;
    console.log(keysPressed);
   // console.log(keysPressed);
    if(event.key.match(/[wasdWASD]/)){
        //console.log(`you pressed w a s or d!`);
        handleMovement(event);
    }else {
        handleOtherKeys(event);
    }
    
 
}
function handleKeyUp(event){
    
    delete keysPressed[event.key.toLowerCase()];
    //handleMovement(event);
}

function handleOtherKeys(key){
    console.log(`you didnt press an "action" key`);
}    

function handleMovement(key){   
    
    
  switch(true) {
        case (keysPressed['a'] && keysPressed['d']):
            break;
        case (keysPressed['d'] && keysPressed['s']):
            if(((character.y - speed)  >= BOUNDHEIGHT)&&((character.x + speed) <= (WORLDWIDTH - BOUNDWIDTH))){
                character.y += diagonalSpeed;
                character.x += diagonalSpeed;                
            }
            character.angle = (135 * Math.PI / 180);
            break;
        case (keysPressed['a'] && keysPressed['s']):
            if(((character.y - speed)  >= BOUNDHEIGHT)&&((character.x + speed) <= (WORLDWIDTH - BOUNDWIDTH))){
                character.y+= diagonalSpeed;
                character.x -= diagonalSpeed;                
            }
            character.angle = (225 * Math.PI / 180);
            break;
        case (keysPressed['w'] && keysPressed['a']):
            if(((character.y - speed)  >= BOUNDHEIGHT)&&((character.x + speed) <= (WORLDWIDTH - BOUNDWIDTH))){
                character.y-= diagonalSpeed;
                character.x -= diagonalSpeed;                
            }
            character.angle = (315 * Math.PI / 180);
            break;
        case (keysPressed['w'] && keysPressed['d']):
            if(((character.y - speed)  >= BOUNDHEIGHT)&&((character.x + speed) <= (WORLDWIDTH - BOUNDWIDTH))){
                character.y-= diagonalSpeed;
                character.x += diagonalSpeed;                
            }
            character.angle = (45 * Math.PI / 180);
            break;
        case (keysPressed['w'] ):                     
            if((character.y - speed)  >= BOUNDHEIGHT){
                character.y-= speed;                
            }else{
                character.y = BOUNDHEIGHT;
            }
            character.angle = 0;
            break;
        case (keysPressed['a']):              
            if((character.x - speed) >= BOUNDWIDTH){
                character.x-= speed;
            }
            character.angle = (270 * Math.PI / 180);
          break;
        case (keysPressed['s']):
            if((character.y + speed) <= WORLDHEIGHT - BOUNDHEIGHT){
               character.y += speed; 
            } else {
                character.y = WORLDHEIGHT - BOUNDHEIGHT;
            }
            character.angle = (180 * Math.PI / 180);                
          break;
        case (keysPressed['d']): 
            if((character.x + speed) <= (WORLDWIDTH - BOUNDWIDTH)){
                character.x += speed;
            } else{
                character.x = (WORLDWIDTH - BOUNDWIDTH);
            }
            character.angle = (90 * Math.PI / 180);
          break;
                 
        default:
         break;
      } 


}



    
