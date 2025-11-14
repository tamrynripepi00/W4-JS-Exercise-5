// TODO: Create a multiline string using template literals
// TODO: Create a function that uses template literals for HTML generation
// TODO: Convert regular functions to arrow functions
// TODO: Use arrow functions with array methods

// TODO: Create a multiline string using template literals
let multilineString = `
This is line one.
This is line two.
This is line three.
`;

console.log(multilineString);

// TODO: Create a function that uses template literals for HTML generation
const generateDiv = (title, text) => {
  return `
    <div class="container">
      <h1>${title}</h1>
      <p>Paragraph</p>
    </div>
  `;
};

console.log(generateDiv("Welcome, This HTML was created using template literals!"));

// TODO: Convert regular functions to arrow functions
function greet(name) {
    return `Hello, ${name}!`;
}

console.log(greet("Tamryn"));

// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5,];
const doubled = numbers.map(number => number * 5);

console.log(doubled); 
