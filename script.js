var data =[
  {
    "productname": "Wireless Mouse",
    "price": 799
  },
  {
    "productname": "Bluetooth Headphones",
    "price": 2499
  },
  {
    "productname": "Mechanical Keyboard",
    "price": 3999
  },
  {
    "productname": "USB-C Fast Charger",
    "price": 1299
  },
  {
    "productname": "Smart Watch",
    "price": 5499
  },
  {
    "productname": "Laptop Stand",
    "price": 1599
  },
  {
    "productname": "Portable SSD 1TB",
    "price": 8999
  },
  {
    "productname": "Webcam HD",
    "price": 2199
  },
  {
    "productname": "Gaming Controller",
    "price": 3299
  },
  {
    "productname": "Noise Cancelling Earbuds",
    "price": 6999
  }
]

var listContainer=document.querySelector(".list-container")
var cartContainer=document.querySelector(".cart-container")
var cartnumb=document.querySelector(".cartnumb")
var save=document.querySelector(".savebtn")

var selectItem= JSON.parse(localStorage.getItem("buy")) || [];

function renderui(){
  listContainer.innerHTML="";
  data.forEach((elem, index)=>{
    listContainer.innerHTML+=`<div class="card">
            <h2>${elem.productname}</h2>
            <h4>$${elem.price}</h4>
            <button id="${index}" class="savebtn">Save to cart</button>
          </div>`
  })
}

renderui();


function renderuiCart(){
  cartContainer.innerHTML=""
  selectItem.forEach((elem,index)=>{
    cartContainer.innerHTML+=`<div class="card">
            <h2>${elem.productname}</h2>
            <h4>$${elem.price}</h4>
            <button id=${index} class="remove">Remove</button>
          </div>`
  })

  cartnumb.innerHTML=`Cart : ${selectItem.length}`
}

renderuiCart();

listContainer.addEventListener("click", (dets)=>{
  const product=data[dets.target.id]
  let already=false;
  selectItem.forEach((elem)=>{
    if(elem.productname=== product.productname)
    {
      already=true
    }
  })

  if(!already){
  selectItem.push(data[dets.target.id])
  localStorage.setItem("buy",JSON.stringify(selectItem))
  console.log(selectItem)
  renderuiCart();
  }
})

cartContainer.addEventListener("click",(dets)=>{
  console.log(dets.target.id)
  selectItem.splice(dets.target.id,1)
  localStorage.setItem("buy",JSON.stringify(selectItem))
  renderuiCart();
})
