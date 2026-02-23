

// 1 Scope Example (var, let, const)
function scopeExample() {
  var a = "var variable";
  let b = "let variable";
  const c = "const variable";

  if (true) {
    var a = "var inside block";      // Function scoped (overwrites outer a)
    let b = "let inside block";      // Block scoped
    const c = "const inside block";  // Block scoped
    console.log("Inside block:", a, b, c);
  }

  console.log("Outside block:", a, b, c);
}

scopeExample();


// 2️⃣ Get Second Element from Array
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

function getSecondFruit(arr) {
  return arr[1];
}

console.log(getSecondFruit(fruits));


// 3️⃣ Modify Array (Push & Pop)
function modifyArray(arr) {
  arr.push("New Element");
  arr.pop();
  return arr;
}

console.log(modifyArray(["A", "B", "C"]));


// 4️⃣ Square Numbers using map()
function squareNumbers(arr) {
  return arr.map(num => num * num);
}

console.log(squareNumbers([1, 2, 3, 4]));


// 5️⃣ Get Odd Numbers using filter()
function getOddNumbers(arr) {
  return arr.filter(num => num % 2 !== 0);
}

console.log(getOddNumbers([1, 2, 3, 4, 5, 6]));


// 6️⃣ Object Example with Template Literal
const person = {
  name: "Yash",
  age: 20,
  occupation: "Student"
};

function greetPerson(obj) {
  console.log(
    `Hello, my name is ${obj.name}. I am ${obj.age} years old and work as a ${obj.occupation}.`
  );
}

greetPerson(person);


// 7️⃣ Calculate Area of Rectangle
function calculateArea(rectangle) {
  return rectangle.width * rectangle.height;
}

console.log(calculateArea({ width: 10, height: 5 }));


// 8️⃣ Get Object Keys
function getObjectKeys(obj) {
  return Object.keys(obj);
}

console.log(getObjectKeys({ a: 1, b: 2, c: 3 }));


// 9️⃣ Merge Two Objects
function mergeObjects(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}

console.log(mergeObjects({ a: 1 }, { b: 2 }));


// 🔟 Sum Array using reduce()
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

console.log(sumArray([1, 2, 3, 4, 5]));