import { ShopcartItem } from "./shop";
import { addToCart, calculateTotal, finishPurchase } from "./funcs";

let cart: ShopcartItem[] = [];

// CENARY A
cart.push(addToCart({id: 1, name: "Monitor 4K", price: 2000.0, category: "Eletronics", stock: 5}, 1));
cart.push(addToCart({id: 2, name: "Book Clean Code", price: 100.0, category: "Books", stock: 10, discount: 15.0}));
//! cart.push(addToCart({id: 3, name: "Mechanical Keyboard", price: 500.0, category: "Eletronics", stock: 0})); // this is CENARY B, by the way, and it causes an error
//! cart.push(addToCart({id: 4, name: "Burger", price: 50.0, category: "Foods", stock: 20})); this causes an error, lmao, there's no "Foods" category

// CENARY C
console.log(calculateTotal(cart)); // 2085

cart.push(addToCart({id: 1, name: "Monitor 4K", price: 2000.0, category: "Eletronics", stock: 5}, 2));
console.log(calculateTotal(cart)); // 6085

// CENARY D
let summary: string = finishPurchase(cart);

console.log(summary);

//! summary + 1; // error because summary is a string