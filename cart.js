const products = [

{
id:1,
name:"Wooden Bed",
price:1200
},

{
id:2,
name:"Luxury Sofa",
price:1800
},

{
id:3,
name:"Smart TV",
price:1500
},

{
id:4,
name:"Refrigerator",
price:1700
},

{
id:5,
name:"Study Table",
price:800
},

{
id:6,
name:"Washing Machine",
price:1100
}

];

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

const cartItems =
document.getElementById("cartItems");

const totalBox =
document.getElementById("totalBox");

function renderCart(){

cartItems.innerHTML="";

let total=0;

cart.forEach((id,index)=>{

const product =
products.find(
p=>p.id===id
);

total += product.price;

cartItems.innerHTML += `

<div class="cart-item">

<h3>${product.name}</h3>

<p>
₹${product.price}/month
</p>

<button
onclick="removeItem(${index})">
Remove
</button>

</div>

`;

});

totalBox.innerHTML =
`Total Rent: ₹${total}/month`;

}

function removeItem(index){

cart.splice(index,1);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

renderCart();

}

renderCart();