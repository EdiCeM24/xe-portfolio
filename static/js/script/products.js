
// //Array of products
// const products = [
//     {
//         id: 1,
//         name: "The best Library for one to be use to",
//         image: "/assets/vite.jpg",
//         price: 100,
//         description: "This is the first product",
//     },
//     {
//         id: 2,
//         name: "Vscode tool",
//         image: "/assets/vscode.png",
//         price: 200,
//         description: "This is the second product",
//     },
//     {
//         id: 3,
//         name: "git tool",
//         image: "/assets/git.png",
//         price: 300,
//         description: "This is the third product"
//     }
// ];


// const productsContainer = document.getElementById('products');

// //Function to display products
// function displayProducts() {
//     productsContainer.innerHTML = '';
//     products.forEach(product => {
//         const productCard = document.createElement('div');
//         productCard.classList.add('product-card');
//         productCard.innerHTML = `
//           <img src="img/${product.image}" alt="${product.name}">
//           <h3>${product.name}</h3>
//           <p>${product.description}</p>
//         `;
//         productsContainer.appendChild(productCard);
//     });
// }

// //Initial display of products
// displayProducts();




// Typing Animation
const containerText = document.querySelector('.textTyped');

const skills = ["Web developer", "Web designer", "Graphic Designer", "Freelancer", "Instructor"];
let index = 0;

let characterIndex = 0;

updataeText();

function updataeText() {
  containerText.innerHTML = `
  <h4> I am ${skills[index].slice(0, 1) === "I" ? "an" : "a"} ${skills[index].slice(0, characterIndex)}</h4>
  `;
  characterIndex++;
  if(characterIndex > skills[index].length) {
    characterIndex = 0;
    index++;
    if(index === skills.length) {
      index = 0;
    }
  }

  setTimeout(updataeText, 500);
}


