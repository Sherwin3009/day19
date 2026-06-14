// scopping 


// spieces in small cup = let a

// cocunt oil  = const a 

 // batter = var a



//Literals = ${}


const name = "Sherwin";

const age = 21;

// normal method 

// console.log("My name is "+ name+ " He is age "+age);


//using literal
console.log(`My name is ${name} He is age ${age}`);

//Array destructing

const meal = ['rice', 'sambar', 'rasam', 'curd'];

// let main = meal[0];
// let side1 = meal[1];
// let side2 = meal[2];
// let dessert = meal[3];

const [main, side1, side2, dessert] = meal;

console.log(main, side1, side2, dessert);




//Object Destructuring
const dosa = {
    type: "masala",
    size: "large",
    spicy: true
};

// let type = dosa.type;
// let size = dosa.size;
// let spicy = dosa.spicy;

const { type, size, spicy } = dosa;

console.log(type, size, spicy);


//Spread Operator + Rest Parameters
const ingredients = ['rice', 'dal', 'salt'];

const allIngredients = ['coconut', 'chilles', ...ingredients];

console.log(allIngredients);

const makeMeal = (main, ...sideDishes) => {
    console.log(`Main item: ${main}`);
    console.log(`Side dishes: ${sideDishes}`);
};

makeMeal('dosa', 'sambar', 'chutney', 'potato curry');


