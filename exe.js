export class Phone{
    constructor(brand, model){
        this.brand = brand;
        this.model = model;
    };
    details(){
        console.log('phone:', this.brand, this.model);
        
    }
}

export class Rectangle{
    constructor(width, height){
        this.width = width;
        this.height = height;
    }
    area(){
        console.log(this.width*this.height);
        
    };
};

export class BandAccount{
    constructor(owner, balance){
        this.owner = owner; 
        this.balance = balance;
    };
    deposit(amount){
        this.balance+=amount;
    };
    withdraw(amount){
        if ((this.balance-amount)>=0){
            this.balance-=amount;
        }
        else{
            console.log('Nut enough monye');
            
        };
    };
    checkBalance(){
        console.log('Balance:', this.balance);
    };
};

export function Animal(name){
        this.name = name;
  
}

Animal.prototype.speak= function(){
    console.log(this.name, "makes a sound");
};

export function Dog(name){
    Animal.call(this)
    this.name = name;
}
Dog.prototype= Object.create(Animal.prototype);

Dog.prototype.bark = function(){
    console.log(this.name, "barks");
    
}

export function Vehicle(type){
    this.type = type;
};
Vehicle.prototype.describe = function(){
    console.log('this is a', this.type);
};
export function Car(type, brand){
    Vehicle.call(this, brand);
    this.type = type;
    this.brand = brand;
};

Car.prototype = Object.create(Vehicle.prototype);

Car.prototype.info = function(){
    console.log('This is a', this.brand, this.type);
    
}

export function Shape(){
    null;
};
 Shape.prototype.area = function(){
    return 0;
 };
export function Circle(radius){
    Shape.call(this);
    this.radius = radius;
}
Circle.prototype =Object.create(Shape.prototype);
Circle.prototype.area = function(){
    console.log(Math.PI *this.radius**2);
}

export function Square(side){
    Shape.call(this);
    this.side = side;
}
Square.prototype =Object.create(Shape.prototype);
Square.prototype.area = function(){
    console.log(this.side**2);
}

export class Book{
    constructor(title, author){
        this.title = title;
        this.author = author;
    };
    info(){
        console.log(this.title, 'by', this.author);
        
    };
};

export class Person{
    constructor(name){
        this.name = name;
    }
    greet(){
        console.log("Hello, i'm", this.name);
        
    };
};

export class Student extends Person{
    constructor(name, school){
        super(name);
        this.school = school;
    };
    study(){
        console.log(this.name,'is studying at', this.school);
        
    }
};

export class Employee{
    #salary
    constructor(salary){
        this.#salary = salary;
    }
    getSalary(){
        return this.#salary;
    }
    work(){
        console.log('Employee is working');
        
    }
}

export class Manager extends Employee{
    constructor(salary){
        super(salary);
    };
    work(){
        console.log('Manager is managing');
        
    };
};
