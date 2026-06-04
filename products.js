const products = [

{
id:1,
name:"Wooden Bed",
category:"Furniture",
price:1200,
image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500"
},

{
id:2,
name:"Luxury Sofa",
category:"Furniture",
price:1800,
image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500"
},

{
id:3,
name:"Smart TV",
category:"Appliance",
price:1500,
image:"https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500"
},

{
id:4,
name:"Refrigerator",
category:"Appliance",
price:1700,
image:"https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500"
},

{
id:5,
name:"Study Table",
category:"Furniture",
price:800,
image:"https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500"
},

{
id:6,
name:"Washing Machine",
category:"Appliance",
price:1100,
image:"https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500"
}

];

const productContainer =
document.getElementById("productContainer");

function displayProducts(items){

productContainer.innerHTML = "";

items.forEach(product => {

productContainer.innerHTML += `

<div class="product-card">

<img src="${product.image}" alt="${product.name}">

<h2>${product.name}</h2>

<p>${product.category}</p>

<h3>₹${product.price}/month</h3>

<button onclick="addToCart(${product.id})">
🛒 Add To Cart
</button>

<button onclick="addToWishlist(${product.id})">
❤️ Wishlist
</button>

<button onclick="viewDetails('${product.name}',${product.price})">
👁 View Details
</button>

</div>

`;

});

}

displayProducts(products);

function addToCart(id){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

cart.push(id);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("🛒 Product Added To Cart");

}

function addToWishlist(id){

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

if(!wishlist.includes(id)){

wishlist.push(id);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

alert("❤️ Added To Wishlist");

}else{

alert("Already In Wishlist");

}

}

function viewDetails(name,price){

alert(

`Product: ${name}

Rent: ₹${price}/month

Available for Monthly Rental`

);

}

document
.getElementById("searchInput")
.addEventListener("keyup", function(){

let value =
this.value.toLowerCase();

let filtered =
products.filter(product =>

product.name
.toLowerCase()
.includes(value)

);

displayProducts(filtered);

});

document
.getElementById("categoryFilter")
.addEventListener("change", function(){

let category = this.value;

if(category === "all"){

displayProducts(products);
return;

}

let filtered =
products.filter(product =>

product.category === category

);

displayProducts(filtered);

});
