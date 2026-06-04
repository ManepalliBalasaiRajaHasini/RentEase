const products = [

{
id:1,
name:"Wooden Bed",
price:1200,
image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600"
},

{
id:2,
name:"Luxury Sofa",
price:1800,
image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600"
},

{
id:3,
name:"Smart TV",
price:1500,
image:"https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600"
},

{
id:4,
name:"Refrigerator",
price:1700,
image:"https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600"
},

{
id:5,
name:"Study Table",
price:800,
image:"https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600"
},

{
id:6,
name:"Washing Machine",
price:1100,
image:"https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600"
}

];

let wishlist =
JSON.parse(
localStorage.getItem("wishlist")
) || [];

const container =
document.getElementById(
"wishlistItems"
);

if(wishlist.length===0){

container.innerHTML = `

<div class="empty-wishlist">

<h2>
💔 Wishlist is Empty
</h2>

<p>
Browse products and add your favorites.
</p>

<a href="products.html"
class="btn">
Browse Products
</a>

</div>

`;

}

else{

wishlist.forEach(id=>{

const product =
products.find(
p=>p.id===id
);

if(product){

container.innerHTML += `

<div class="wishlist-card">

<img
src="${product.image}"
alt="${product.name}">

<div class="wishlist-content">

<h2>
${product.name}
</h2>

<p>
Premium Rental Product
</p>

<h3>
₹${product.price}/month
</h3>

<div class="wishlist-buttons">

<button
onclick="moveToCart(${product.id})">

🛒 Move To Cart

</button>

<button
onclick="removeWishlist(${product.id})">

🗑 Remove

</button>

</div>

</div>

</div>

`;

}

});

}

function moveToCart(id){

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

cart.push(id);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Added To Cart");

}

function removeWishlist(id){

wishlist =
wishlist.filter(
item => item !== id
);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

location.reload();

}