//Consts
const WORLDWIDTH = 1080;
const WORLDHEIGHT = 720
const PLAYERWIDTH = 30;
const PLAYERHEIGHT = 30;
const DEFAULTSPEED = 2;
const VALIDWIDTH = WORLDWIDTH - PLAYERWIDTH;
const VALIDHEIGHT = WORLDHEIGHT - PLAYERHEIGHT;
const BOUNDWIDTH = PLAYERWIDTH / 2;
const BOUNDHEIGHT  = PLAYERHEIGHT / 2;
//init Vars
let running = true;
let playerXvalue = 0;
let playerYvalue = 0;
let speed = DEFAULTSPEED;
let diagonalSpeed = DEFAULTSPEED / 2;
let rotate = 0;
let flipped = false;
let keysPressed = {};
var character;
//init game
function startGame() {
    character = new trojan(PLAYERWIDTH, PLAYERHEIGHT, "red", 225, 225);
    world.start();
    
}
//create world
var world = {
    canvas: document.createElement("canvas"),
   
    start: function () {
        this.canvas.classList.add('world');
        this.canvas.width = WORLDWIDTH;
        this.canvas.height = WORLDHEIGHT;
        this.context = this.canvas.getContext("2d");
        //document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        document.body.appendChild(this.canvas);
        this.frameNo = 0;
        this.interval = setInterval(updateWorld, 20);
        //listeners
        window.addEventListener('click',handleWorldClick);
        window.addEventListener('keyup', handleKeyUp);
        window.addEventListener('keydown',handleKeyDown);
        window.addEventListener('contextmenu', handleWorldRightClick);
        //this.addEventListener('click',handleWorldClick);
        //this.addEventListener('keyup',handleKeyUp );
       // this.addEventListener('keydown',handleKeyDown);
        
    },  
    stop: function () {
        clearInterval(this.interval);
    },
    clear: function () {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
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
        ctx.beginPath();
        ctx.moveTo(this.x,this.y);
        ctx.lineTo(this.targetX, this.targetY);
        ctx.stroke();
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


function updateWorld(){
    world.clear();
    character.moveAngle = 0;
    character.move();
    character.clearTarget();
    character.update();
}

function handleWorldRightClick(event){
    event.preventDefault();
    console.log('you right clicked');
    character.setTarget(event.clientX, event.clientY);
    character.attack();
    return false;
}
function handleWorldClick(event){
    
    //console.log('you clicked the world');
    //movement is only granted when you have focus on the world
    

    
}
function handleKeyDown(event){
  //  console.log(`you pressed the "${event.key}" key`);
    // add key to the array of pressed keys
    event.preventDefault();
    keysPressed[event.key] = true;
   // console.log(keysPressed);
    if(event.key.match(/[wasd]/)){
        //console.log(`you pressed w a s or d!`);
        handleMovement(event);
    }else {
        handleOtherKeys(event);
    }
    
 
}
function handleKeyUp(event){
    delete keysPressed[event.key];
    handleMovement(event);
}

function handleOtherKeys(key){
    console.log(`you didnt press an "action" key`);
}    

function handleMovement(key){   
    console.log(key);
    console.log(keysPressed);
    console.log(Object.keys(keysPressed).length);
    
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
            }    
            character.angle = (180 * Math.PI / 180);                
          break;
        case (keysPressed['d']): 
            if((character.x + speed) <= (WORLDWIDTH - BOUNDWIDTH)){
                character.x += speed;
            } 
            character.angle = (90 * Math.PI / 180);
          break;
                 
        default:
         break;
      } 


}



    
/*function handleMovement(key){   
    console.log('we here');
    switch(key.key) {
        case `w`:
            console.log('trying to go forward');
            character.speed = 1;
            if((playerYvalue - speed)  > 0){
                playerYvalue-= speed;
                
            }else{
                playerYvalue = 0;
            }
            break;
        case `a`:
            if((playerXvalue - speed) > 0){
                playerXvalue-= speed;
            }else{
                playerXvalue = 0;
            }          
          break;
        case `s`:
            if((playerYvalue + speed) < VALIDHEIGHT){
                playerYvalue+= speed;
            }else{
                playerYvalue = VALIDHEIGHT;
            }          
          break;
        case `d`: 
            if((playerXvalue + speed)< VALIDWIDTH){
                playerXvalue+= speed;
            }else{
                playerXvalue = VALIDWIDTH;
            }          
          break;
        
        default:
         break;
      } 


}*/