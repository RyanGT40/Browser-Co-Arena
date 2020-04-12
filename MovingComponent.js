class MovingComponent {  
    width;
    height;
    color; 
    x;
    y;
    type;
    imgSrc;
    speed = 0;
    angle = 0;
    moveAngle = 0;
    x;
    y;
    constructer = function (width, height, color, x, y, type){
        this.width = width;
        this.height = height;
        this.color = color;
        this.x = x;
        this.y = y;
        this.type = type;
    }
    //getters
    get width(){return this.width;}
    get height(){return this.height;}
    get color(){return this.color;}
    
}
export {MovingComponent};


//exports.MovingComponent = MovingComponent;

   /* update = function () {
        
        ctx = world.context;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.fillStyle = color;
        ctx.fillRect(this.width / -2, this.height / -2, this.width, this.height);

        ctx.restore();
    }
    move = function () {        
        this.x += this.speed;
        this.y -= this.speed;
    }
    attack = function() {
        ctx = world.context;
        ctx.beginPath();
        ctx.moveTo(this.x,this.y);
        ctx.lineTo(this.targetX, this.targetY);
        ctx.stroke();
    }
    setTarget = function(xx, yy){
        this.targetX = xx;
        this.targetY = yy;
        console.log(`target is at x:${x}  y:${y}`);
    
    }
    clearTarget = function(){
        this.targetX = null;
        this.targety = null;
    }
}*/

