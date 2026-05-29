/* =========================
DELTA X STORE JS
========================= */

/* SEARCH */

const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("keyup", function () {
    let filter = searchInput.value.toLowerCase();

    let sections = document.querySelectorAll(".section");

    sections.forEach(section => {
      let products = section.querySelectorAll(".product");
      let visibleProducts = 0;

      products.forEach(product => {
        let text = product.innerText.toLowerCase();

        if (text.includes(filter)) {
          product.style.display = "block";
          visibleProducts++;
        } else {
          product.style.display = "none";
        }
      });

      section.style.display = visibleProducts ? "block" : "none";
    });
  });
}

/* SIDEBAR */

function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("active");
}

/* MODAL */
function openModal(src) {

document.getElementById("imageModal").style.display = "block";
document.getElementById("modalImg").src = src;
}

function closeModal() {

document.getElementById("imageModal").style.display = "none";
}

/* ADVERT IMAGE SLIDER */

let advertSlides = document.querySelectorAll(".advert-slide");
let advertIndex = 0;

if (advertSlides.length > 0) {
  setInterval(() => {
    advertSlides[advertIndex].classList.remove("active");

    advertIndex++;
    if (advertIndex >= advertSlides.length) advertIndex = 0;

    advertSlides[advertIndex].classList.add("active");
  }, 10000);
}

/* ADVERT TEXT */

const advertTexts = [
  "BIG SALE TODAY",
  "NEW FASHION ARRIVALS",
  "FRIENDLY PRICES",
  "SHOP NOW AND SAVE",
  "QUALITY PRODUCTS AVAILABLE",
  "FAST DELIVERY AVAILABLE"
];

let advertTextIndex = 0;

setInterval(() => {
  const advertText = document.getElementById("advertText");

  if (!advertText) return;

  advertTextIndex++;

  if (advertTextIndex >= advertTexts.length) {
    advertTextIndex = 0;
  }

  advertText.innerText = advertTexts[advertTextIndex];

}, 3000);

/* =========================
PHONE
========================= */

const phone = "254748728750";

/* =========================
CREATE PRODUCT CARD
========================= */

function createProduct(product){

return `
<div class="product">

<img 
src="${product.image}"
onerror="this.src='https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80'"
onclick="openModal(this.src)">

<div class="product-info">

<h3>${product.name}</h3>

<p>${product.price}</p>

<p>${product.description}</p>

<p>Color: ${product.color}</p>

<p>Size: ${product.size}</p>

<p>Units Left: ${product.units}</p>

<div class="buttons">

<a class="whatsapp"
href="https://wa.me/${phone}?text=Hello%20I%20want%20${product.name}">
WhatsApp
</a>

<a class="facebook"
href="https://m.me/michaelwatila.ke"
target="_blank">
Facebook
</a>

</div>

</div>

</div>
`;
}

/* =========================
CATEGORY DATA
========================= */

const sneakers = [
{name:"Nike Air Force",price:"Price: Ksh 889",description:"Comfortable daily sneakers",color:"White",size:"42",units:"5",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800"},
{name:"Adidas Runner",price:"Price: Ksh 1500",description:"Lightweight running shoe",color:"Black",size:"41",units:"7",image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800"},
{name:"Jordan Mid",price:"Price: Ksh 1550",description:"Basketball street sneaker",color:"Red",size:"43",units:"4",image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800"},
{name:"Nike Air Force",price:"Price: Ksh 889",description:"Comfortable daily sneakers",color:"White",size:"42",units:"5",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800"},
{name:"Adidas Runner",price:"Price: Ksh 1500",description:"Lightweight running shoe",color:"Black",size:"41",units:"7",image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800"},
{name:"Jordan Mid",price:"Price: Ksh 1550",description:"Basketball street sneaker",color:"Red",size:"43",units:"4",image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800"},
{name:"Nike Air Force",price:"Price: Ksh 800",description:"Comfortable daily sneakers",color:"White",size:"42",units:"5",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800"},
{name:"Adidas Runner",price:"Price: Ksh 1500",description:"Lightweight running shoe",color:"Black",size:"41",units:"7",image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800"}
];

const jeans = [
{name:"Blue Jeans",price:"Price: Ksh 505",description:"Slim fit denim",color:"Blue",size:"32",units:"6",image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800"},
{name:"Black Jeans",price:"Price: Ksh 600",description:"Classic black jeans",color:"Black",size:"34",units:"5",image:"https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800"},
{name:"Ripped Jeans",price:"Price: Ksh 550",description:"Modern ripped style",color:"Dark Blue",size:"30",units:"4",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800"},
{name:"Blue Jeans",price:"Price: Ksh 505",description:"Slim fit denim",color:"Blue",size:"32",units:"6",image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800"},
{name:"Black Jeans",price:"Price: Ksh 600",description:"Classic black jeans",color:"Black",size:"34",units:"5",image:"https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800"},
{name:"Ripped Jeans",price:"Price: Ksh 550",description:"Modern ripped style",color:"Dark Blue",size:"30",units:"4",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800"},
{name:"Black Jeans",price:"Price: Ksh 700",description:"Classic black jeans",color:"Black",size:"34",units:"5",image:"https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800"},
{name:"Ripped Jeans",price:"Price: Ksh 550",description:"Modern ripped style",color:"Dark Blue",size:"30",units:"4",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800"}
];

const sweatpants = [

{
name: "Black Jogger Sweatpants",
price: "Price: Ksh 700",
description: "Soft cotton joggers for everyday comfort",
color: "Grey",
size: "XL",
units: "8",
image: "https://images.unsplash.com/photo-1518292309104-b0ee1cfba4cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fG1lbiUyMHN3ZWF0cGFudHN8ZW58MHx8MHx8fDA%3D"
},

{
name: "White Casual Joggers",
price: "Price: Ksh 500",
description: "Lightweight gym sweatpants for training",
color: "Black",
size: "L",
units: "6",
image: "https://images.unsplash.com/flagged/photo-1581450369518-7530f9433f40?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
},

{
name: "Navy Casual Joggers",
price: "Price: Ksh 550",
description: "Relaxed fit streetwear joggers",
color: "Navy",
size: "M",
units: "7",
image: "https://images.unsplash.com/photo-1559962493-86e9d4fc7fee?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
},

{
name: "Biege Sweatpants",
price: "Price: Ksh 555",
description: "Comfortable cotton lounge joggers",
color: "Charcoal",
size: "XL",
units: "5",
image: "https://images.unsplash.com/photo-1685464583257-66f61ea61380?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fGxhZGllcyUyMHN3ZWF0cGFudHMlMjBwaG90b3N8ZW58MHx8MHx8fDA%3D"
},

{
name: "White Casual Joggers",
price: "Price: Ksh 700",
description: "Lightweight gym sweatpants for training",
color: "Black",
size: "L",
units: "6",
image: "https://images.unsplash.com/flagged/photo-1581450369518-7530f9433f40?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
},

{
name: "Black Jogger Sweatpants",
price: "Price: Ksh 550",
description: "Soft cotton joggers for everyday comfort",
color: "Grey",
size: "XL",
units: "8",
image: "https://images.unsplash.com/photo-1518292309104-b0ee1cfba4cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fG1lbiUyMHN3ZWF0cGFudHN8ZW58MHx8MHx8fDA%3D"
},

{
name: "Biege Sweatpants",
price: "Price: Ksh 500",
description: "Comfortable cotton lounge joggers",
color: "Charcoal",
size: "XL",
units: "5",
image: "https://images.unsplash.com/photo-1685464583257-66f61ea61380?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fGxhZGllcyUyMHN3ZWF0cGFudHMlMjBwaG90b3N8ZW58MHx8MHx8fDA%3D"
},



{
name: "Navy Casual Joggers",
price: "Price: Ksh 550",
description: "Relaxed fit streetwear joggers",
color: "Navy",
size: "M",
units: "7",
image: "https://images.unsplash.com/photo-1559962493-86e9d4fc7fee?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
},

];

const perfumes = [
{name:"Luxury Oud",price:"Price: Ksh 2000",description:"Rich premium fragrance",color:"Gold",size:"50ml",units:"3",image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800"},
{name:"Fresh Mist",price:"Price: Ksh 2024",description:"Fresh daytime scent",color:"Silver",size:"50ml",units:"4",image:"https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800"},
{name:"Rose Bloom",price:"Price: Ksh 1899",description:"Sweet floral perfume",color:"Pink",size:"50ml",units:"6",image:"https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800"},
{name:"Luxury Oud",price:"Price: Ksh 2000",description:"Rich premium fragrance",color:"Gold",size:"50ml",units:"3",image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800"},
{name:"Fresh Mist",price:"Price: Ksh 2400",description:"Fresh daytime scent",color:"Silver",size:"50ml",units:"4",image:"https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800"},
{name:"Rose Bloom",price:"Price: Ksh 1899",description:"Sweet floral perfume",color:"Pink",size:"50ml",units:"6",image:"https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800"},
{name:"Luxury Oud",price:"Price: Ksh 3200",description:"Rich premium fragrance",color:"Gold",size:"50ml",units:"3",image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800"},
{name:"Luxury Oud",price:"Price: Ksh 3200",description:"Rich premium fragrance",color:"Gold",size:"50ml",units:"3",image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800"},
{name:"Fresh Mist",price:"Price: Ksh 2400",description:"Fresh daytime scent",color:"Silver",size:"50ml",units:"4",image:"https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800"},
{name:"Rose Bloom",price:"Price: Ksh 1999",description:"Sweet floral perfume",color:"Pink",size:"50ml",units:"6",image:"https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800"},
{name:"Fresh Mist",price:"Price: Ksh 2024",description:"Fresh daytime scent",color:"Silver",size:"50ml",units:"4",image:"https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800"},
{name:"Luxury Oud",price:"Price: Ksh 1800",description:"Rich premium fragrance",color:"Gold",size:"50ml",units:"3",image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800"}

];

const appliances = [
{name:"Microwave",price:"Price: Ksh 6999",description:"Fast heating microwave",color:"Black",size:"20L",units:"3",image:"https://images.unsplash.com/photo-1586208958839-06c17cacdf08?q=80&w=800"},
{name:"Blender",price:"Price: Ksh 1300",description:"Kitchen blender",color:"White",size:"2L",units:"4",image:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=800"},
{name:"Mini Fridge",price:"Price: Ksh 15304",description:"Compact fridge",color:"Silver",size:"90L",units:"2",image:"https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?q=80&w=800"},
{name:"Blender",price:"Price: Ksh 1300",description:"Kitchen blender",color:"White",size:"2L",units:"4",image:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=800"},
{name:"Blender",price:"Price: Ksh 1800",description:"Kitchen blender",color:"White",size:"2L",units:"4",image:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=800"},
{name:"Mini Fridge",price:"Price: Ksh 15304",description:"Compact fridge",color:"Silver",size:"90L",units:"2",image:"https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?q=80&w=800"},
{name:"Blender",price:"Price: Ksh 1300",description:"Kitchen blender",color:"White",size:"2L",units:"4",image:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=800"},
{name:"Blender",price:"Price: Ksh 1300",description:"Kitchen blender",color:"White",size:"2L",units:"4",image:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=800"},
{name:"Mini Fridge",price:"Price: Ksh 15304",description:"Compact fridge",color:"Silver",size:"90L",units:"2",image:"https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?q=80&w=800"},
{name:"Microwave",price:"Price: Ksh 6999",description:"Fast heating microwave",color:"Black",size:"20L",units:"3",image:"https://images.unsplash.com/photo-1586208958839-06c17cacdf08?q=80&w=800"},
{name:"Blender",price:"Price: Ksh 3200",description:"Kitchen blender",color:"White",size:"2L",units:"4",image:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=800"},
{name:"Mini Fridge",price:"Price: Ksh 15304",description:"Compact fridge",color:"Silver",size:"90L",units:"2",image:"https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?q=80&w=800"}

];

const electricals = [
{name:"Smart TV ",price:"Price: Ksh 10776",description:"Modern Smart TV",color:"Black",size:"42inch",units:"4",image:"https://images.unsplash.com/photo-1601944179066-29786cb9d32a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
{name:"Smart Phone",price:"Price: Ksh 15999",description:"Tecno brandnew phone",color:"Black",size:"Standard",units:"5",image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
{name:"Smart Watch",price:"Price: Ksh 1500",description:"Modern Smart Watch",color:"Black and White",size:"Standard",units:"7",image:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
{name:"Laptop",price:"Price: Ksh 10776",description:"Modern HP Laptop",color:"Black",size:"14inch",units:"4",image:"https://media.istockphoto.com/id/1394988455/photo/laptop-with-a-blank-screen-on-a-white-background.jpg?s=612x612&w=0&k=20&c=BXNMs3xZNXP__d22aVkeyfvgJ5T18r6HuUTEESYf_tE="}

];

const beddings = [
{name:"Duvet Set",price:"Price: Ksh 1500",description:"Warm duvet set",color:"White",size:"6x6",units:"5",image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800"},
{name:"Bedsheets",price:"Price: Ksh 1500",description:"Soft cotton bedsheets",color:"Blue",size:"5x6",units:"8",image:"https://images.unsplash.com/photo-1635594202056-9ea3b497e5c0?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
{name:"Blanket",price:"Price: Ksh 950",description:"Heavy warm blanket",color:"Grey",size:"Large",units:"4",image:"https://plus.unsplash.com/premium_photo-1684445035187-c4bc7c96bc5d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
{name:"Duvet Set",price:"Price: Ksh 1500",description:"Warm duvet set",color:"White",size:"6x6",units:"5",image:"https://media.istockphoto.com/id/504602106/photo/white-quilt.jpg?s=1024x1024&w=is&k=20&c=MQtxwug6xQ1eNPHBgas3wm1aWhKnWO-TvjU0MZmHrlc="},
{name:"Duvet Set",price:"Price: Ksh 1500",description:"Warm duvet set",color:"White",size:"6x6",units:"5",image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800"},
{name:"Bedsheets",price:"Price: Ksh 1500",description:"Soft cotton bedsheets",color:"Blue",size:"5x6",units:"8",image:"https://images.unsplash.com/photo-1635594202056-9ea3b497e5c0?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
{name:"Blanket",price:"Price: Ksh 950",description:"Heavy warm blanket",color:"Grey",size:"Large",units:"4",image:"https://plus.unsplash.com/premium_photo-1684445035187-c4bc7c96bc5d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
{name:"Duvet Set",price:"Price: Ksh 1500",description:"Warm duvet set",color:"White",size:"6x6",units:"5",image:"https://media.istockphoto.com/id/504602106/photo/white-quilt.jpg?s=1024x1024&w=is&k=20&c=MQtxwug6xQ1eNPHBgas3wm1aWhKnWO-TvjU0MZmHrlc="}

];

/* DISPLAY */

function displayProducts(sectionId, products){

const container = document.querySelector(`#${sectionId} .products`);

if(!container) return;

container.innerHTML = "";

products.forEach(product => {
container.innerHTML += createProduct(product);
});

}

displayProducts("sneakers", sneakers);
displayProducts("jeans", jeans);
displayProducts("sweatpants", sweatpants);
displayProducts("perfumes", perfumes);
displayProducts("appliances", appliances);
displayProducts("electricals", electricals);
displayProducts("beddings", beddings);

/* TRENDING */

const trendingProducts = [
...sneakers,
...jeans,
...sweatpants,
//...perfumes
];

const trendCards = document.querySelectorAll("#trending .product");

let trendIndex = 0;

let trendingInterval;

function startTrendingSlider(){

trendingInterval = setInterval(() => {

trendCards.forEach((card,index) => {

let product =
trendingProducts[(trendIndex + index) % trendingProducts.length];

let img = card.querySelector("img");
let h3 = card.querySelector("h3");
let p = card.querySelector("p");

if(img) img.src = product.image;
if(h3) h3.innerText = product.name;
if(p) p.innerText = product.price;

});

trendIndex++;

},10000);

}

function stopTrendingSlider(){
clearInterval(trendingInterval);
}

if(trendCards.length > 0){
startTrendingSlider();
}



/* =========================
BUTTON CLICK EFFECT + ALERT
========================= */

document.addEventListener("click", function(e){

const btn = e.target.closest(".whatsapp, .facebook");

if(!btn) return;

e.preventDefault();

/* BUTTON EFFECT */

btn.style.transform = "scale(1.05)";
btn.style.filter = "brightness(1.3)";
btn.style.boxShadow = "0 0 15px rgba(255,255,255,0.8)";
btn.style.transition = "0.3s";

/* ALERT MESSAGE */

/*alert(
"Please take a screenshot of the product you wish to buy and send it together with your message.\n\nThis helps us identify the exact product quickly."
);*/



});
/* =========================
CLEAN MODAL FLOW (FIXED ORDER)
========================= */

let selectedLink = "";

const modal = document.getElementById("actionModal");
const continueBtn = document.getElementById("continueBtn");
const cancelBtn = document.getElementById("cancelBtn");
const screenshotBtn = document.getElementById("screenshotBtn");

/* OPEN MODAL FIRST (NO ALERTS) */
document.addEventListener("click", function(e){

  const btn = e.target.closest(".whatsapp, .facebook");
  if(!btn) return;

  e.preventDefault();

  selectedLink = btn.href;

  // show modal FIRST
  modal.style.display = "flex";
});

/* CONTINUE → THEN OPEN WHATSAPP */
continueBtn.addEventListener("click", function(){

  modal.style.display = "none";

  // small delay ensures smooth UX
  setTimeout(() => {
    window.open(selectedLink, "_blank");
  }, 200);

});

/* CANCEL */
cancelBtn.addEventListener("click", function(){
  modal.style.display = "none";
});

/* SCREENSHOT OPTION */
screenshotBtn.addEventListener("click", function(){
  modal.style.display = "none";
});