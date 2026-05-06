
type ChaiOrder = {
    type: string;
    sugar: number;
    milk: number;
}

function makeChai(order: ChaiOrder) {
    console.log(order);
}

function serverChai(order: ChaiOrder){
    console.log(order);
}

type TeaRecipe ={
    water: number;
    teaLeaves: number;
    milk: number;
    spices: string[];
}
class MasalaChai implements TeaRecipe{
    water = 200;
    teaLeaves = 10
    milk = 50;
    spices = ["cardamom", "cinnamon", "ginger"];
}


// interfaces with classes

interface cupSize {
    size:"small" | "medium" | "large";
}
class Chai implements cupSize{
    size: "small" | "medium" | "large" = "medium";
}

// union and intesection types and the  optionnal properties in the types
type carModelTypes = "sedan" | "suv" | "hatchback";
type carAdditionalInfo = {type: carModelTypes, brand: string, readonly year: number};
type carBasicInfo ={color?:string,model?:string, price: number};

type carInfo = carAdditionalInfo & carBasicInfo;

const car1: carInfo ={
    type: "hatchback",
    brand:"Toyota",
    year:2020,
    color:"red",
    price:25000
}
car1.color = "blue";
// car1.year = 2021; // Error: Cannot assign to 'year' because it is a read-only property.

const car2: carInfo ={
    type: "hatchback",
    brand:"Toyota",
    year:2020,
    color:"red",
    price:25000
}

console.log(car2);
console.log(car1);