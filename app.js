import { BandAccount, Book, Car, Circle, Dog, Employee, Manager, Phone, Rectangle, Square, Student } from "./exe.js";

const phone = new Phone("Samsung", "S22");
phone.details();

const rectangle = new Rectangle(5,4);
rectangle.area();

const acuont= new BandAccount("Yosef", 1000);
acuont.checkBalance();
acuont.deposit(500);
acuont.checkBalance();
acuont.withdraw(200);
acuont.checkBalance();

const dog =  new Dog("Rocky");
dog.bark();
dog.speak();

const car =new Car('car','BMV')
car.describe();
car.info();

const radius =new Circle(3);
radius.area();

const square = new Square(4);
square.area();

const book = new Book('The Hobbit', 'Tolkiem');
book.info();

const student = new Student('Alice', 'Oxford');
student.greet();
student.study();

const employee = new Employee(4000);
console.log(employee.getSalary());
employee.work();
const manager = new Manager(5000)
console.log(manager.getSalary());
manager.work();
