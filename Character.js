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
    constructor (width, height, color, x, y, type){
        this.width = width;
        this.height = height;
        this.color = color;
        this.x = x;
        this.y = y;
        this.type = type;
    }
    update() {
    }
    move () {
    }
    
}
 class Character extends MovingComponent{
    name;
    type = 'character';
    constructor(width, height, color, x, y, type, name){
        super(width, height, color, x, y, type);
        this.name = name;
    }
}

