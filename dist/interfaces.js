"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function makeChai(order) {
    console.log(order);
}
function serverChai(order) {
    console.log(order);
}
class MasalaChai {
    water = 200;
    teaLeaves = 10;
    milk = 50;
    spices = ["cardamom", "cinnamon", "ginger"];
}
class Chai {
    size = "medium";
}
const car1 = {
    type: "hatchback",
    brand: "Toyota",
    year: 2020,
    color: "red",
    price: 25000
};
car1.color = "blue";
// car1.year = 2021; // Error: Cannot assign to 'year' because it is a read-only property.
const car2 = {
    type: "hatchback",
    brand: "Toyota",
    year: 2020,
    color: "red",
    price: 25000
};
console.log(car2);
console.log(car1);
//# sourceMappingURL=interfaces.js.map