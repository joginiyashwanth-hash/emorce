

/* PRODUCT DATA */

const products = [

{
id:1,
name:"Apple",
price:100,
category:"Fruits",
image:"https://via.placeholder.com/150"
},

{
id:2,
name:"Tomato",
price:40,
category:"Vegetables",
image:"https://via.placeholder.com/150"
},

{
id:3,
name:"Turmeric",
price:80,
category:"Spices",
image:"https://via.placeholder.com/150"
}

];


/* DISPLAY PRODUCTS */

function loadProducts(){

let container=document.getElementById("products");

if(!container) return;

container.innerHTML="";

products.forEach(p=>{

container.innerHTML+=`

<div class="card">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>₹${p.price}</p>

<button onclick="addCart(${p.id})">
Add Cart
</button>

<button onclick="addWishlist(${p.id})">
Wishlist
</button>

</div>

`;

});
}


/* CART */

function addCart(id){

let cart=JSON.parse(localStorage.getItem("cart"))||[];

cart.push(id);

localStorage.setItem("cart",JSON.stringify(cart));

alert("Added to Cart");

}



function showCart(){

let cart=JSON.parse(localStorage.getItem("cart"))||[];

let div=document.getElementById("cart");

if(!div) return;

let total=0;

div.innerHTML="";

cart.forEach(id=>{

let p=products.find(x=>x.id==id);

total+=p.price;

div.innerHTML+=`

<div class="cart-item">

${p.name} - ₹${p.price}

</div>

`;

});

div.innerHTML+=`

<h3>Total = ₹${total}</h3>

`;

}


/* WISHLIST */

function addWishlist(id){

let list=JSON.parse(localStorage.getItem("wish"))||[];

list.push(id);

localStorage.setItem("wish",JSON.stringify(list));

alert("Added to Wishlist");

}


function showWishlist(){

let list=JSON.parse(localStorage.getItem("wish"))||[];

let div=document.getElementById("wishlist");

if(!div) return;

div.innerHTML="";

list.forEach(id=>{

let p=products.find(x=>x.id==id);

div.innerHTML+=`

<div class="cart-item">

${p.name} - ₹${p.price}

</div>

`;

});

}


/* SIGNUP */

function signup(){

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

let pass=document.getElementById("pass").value;

let cpass=document.getElementById("cpass").value;

if(pass!=cpass){

alert("Password mismatch");

return;

}

localStorage.setItem("user",JSON.stringify({

name,email,pass

}));

alert("Signup Success");

location="login.html";

}


/* LOGIN */

function login(){

let email=document.getElementById("email").value;

let pass=document.getElementById("pass").value;

let user=JSON.parse(localStorage.getItem("user"));

if(user.email==email && user.pass==pass){

localStorage.setItem("login","true");

alert("Login Success");

location="index.html";

}

else{

alert("Invalid Login");

}

}


/* LOGOUT */

function logout(){

localStorage.removeItem("login");

location="index.html";

}