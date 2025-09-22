// this = reference to the object where THIS is used
//        the object depends on the immediate context
//        person.name = this.name

// this = doesnt work with arrow function


const person1 ={
    name: "Spongebob",
    faveFood: "hamburgers",
    sayHello: function(){console.log(`Hi! Im ${this.name}`)},
    eat: function(){console.log(`${this.name} is eating ${this.faveFood}`)},
}
const person2 ={
    name: "Patrick",
    faveFood: "pizza",
    sayHello: function(){console.log(`Hi! Im ${this.name}`)},
    eat: function(){console.log(`${this.name} is eating ${this.faveFood}`)},
}

person1.sayHello();
person2.eat();

