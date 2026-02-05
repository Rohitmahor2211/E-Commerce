let images = [
  "https://eshopweb.store/uploads/media/2023/electronics_offer.jpg",
  "https://eshopweb.store/uploads/media/2023/mac_offer.jpg",
  "https://eshopweb.store/uploads/media/2023/cloth_offer.jpg",
  "https://eshopweb.store/uploads/media/2023/cloth_offer1.jpg",
  "https://eshopweb.store/uploads/media/2023/game_offer.jpg",
];

let slides = document.querySelectorAll(".slides");
images.forEach((img, i) => {
  slides[i].style.backgroundImage = `url(${img})`;
});

let count = 0;
let slider = document.querySelector("#slider");
let slideWidth = 100 / images.length;
setInterval(() => {
  count++;
  if (count >= images.length) {
    count = 0;
  }
  slider.style.transform = `translateX(-${count * slideWidth}%)`;
}, 5000);

let cart1 = document.querySelector("#cart1");
cart1Data.forEach((cartItem) => {
  let cartitem = document.createElement("div");
  cartitem.classList.add("cartitem");
  cartitem.innerHTML = `
        <img src="${cartItem.pic}" alt="" class="img">
        <p style="font-weight:600">${cartItem.product}</p>
    `;

  cart1.appendChild(cartitem);
});

let cart2 = document.querySelector("#cart2");
brands.forEach((brandItem) => {
  let branditem = document.createElement("div");
  branditem.classList.add("branditem");
  branditem.innerHTML = `
          <img src="${brandItem.brandLogo}" alt="" class="brandimg" >
          <p style="font-weight:600">${brandItem.brandName}</p>
      `;

  cart2.appendChild(branditem);
});

let shoeslider = document.querySelector("#shoeslider");
shoesData.forEach((shoe, i) => {
  let shoecard = document.createElement("div");
  shoecard.classList.add("shoecard");
  shoecard.classList.add("eitem");
  shoecard.setAttribute("id", shoe.id);
  shoecard.innerHTML = `
                        <div class="like" id="${shoe.id}">
                            <i class="fa-regular fa-heart likehaert"></i>
                        </div>
                        <div class="shoepic" style="background-image:url(${shoe.productPic})"> </div>
                        <div class="shoeinfo">
                            <p>${shoe.productInfo}</p>
                            <p style="font-size: 15px;">${shoe.productBrand}</p>
                            <p style="font-weight: 500;">$ ${shoe.price}</p>
                            <button class="shoebtn cartbtn" id=${shoe.id}>Add to Cart</button>
                        </div>
    `;
  shoeslider.appendChild(shoecard);
});

let shoeHolder = document.querySelector("#shoeholder");
let rightArrow = document.querySelector(".rightarrow");
shoeHolder.addEventListener("mouseenter", (e) => {
  // alert()
  rightArrow.style.transform = `translateX(0px)`;
  rightArrow.style.zIndex = "2";
});

shoeHolder.addEventListener("mouseleave", () => {
  rightArrow.style.transform = `translateX(-20px)`;
  rightArrow.style.zIndex = "0";
});

// =============== sliding =========================
let shoeSlideWidth = 20;
let shoeCount = 0;
let visibleCards = 5;
let maxIndex = shoesData.length - visibleCards;

// -------- RIGHT SLIDE ----------
function rightslide() {
  shoeCount++;

  if (shoeCount > maxIndex) {
    shoeCount = maxIndex;
  }

  shoeslider.style.transform = `translateX(-${shoeCount * shoeSlideWidth}%)`;
}

rightArrow.addEventListener("click", rightslide);

// -------- LEFT SLIDE ----------
let leftarrow = document.querySelector(".leftarrow");
function leftslide() {
  shoeCount--;

  if (shoeCount < 0) {
    shoeCount = 0;
  }

  shoeslider.style.transform = `translateX(-${shoeCount * shoeSlideWidth}%)`;
}

leftarrow.addEventListener("click", leftslide);

// ============== Sofas =================
let sofaholder = document.querySelector("#sofaholder");
sofaData.forEach((sofa) => {
  let sofacard = document.createElement("div");
  sofacard.classList.add("sofacard");
  sofacard.classList.add("eitem");
  sofacard.setAttribute("id", sofa.id);
  sofacard.innerHTML = `
                       <div class="like" id="${sofa.id}">
                            <i class="fa-regular fa-heart likehaert"></i>
                        </div>
                        <div class="sofapic" style="background-image:url(${sofa.productPic})"> </div>
                        <div class="sofainfo">
                            <p>${sofa.productInfo}</p>
                            <p style="font-size: 15px;">${sofa.productBrand}</p>
                            <p style="font-weight: 500;">$ ${sofa.price}</p>
                            <button class="shoebtn cartbtn" id=${sofa.id}>Add to Cart</button>
    `;
  sofaholder.appendChild(sofacard);
});

// ================= watches ===========================
let watchHolder = document.querySelector("#watchholder");
watchData.forEach((watch) => {
  let watchcard = document.createElement("div");
  watchcard.classList.add("watchcard");
  watchcard.setAttribute("id", watch.id);
  watchcard.innerHTML = `
       <div class="like" id=${watch.id}>
          <i class="fa-regular fa-heart likehaert"></i>
        </div>
        <div class="watchpic" style="background-image:url(${watch.productPic})"> </div>
        <div class="watchinfo">
              <p>${watch.productInfo}</p>
              <p style="font-size: 15px;">${watch.productBrand}</p>
              <p style="font-weight: 500;">$ ${watch.price}</p>
              <button class="shoebtn cartbtn" id="${watch.id}">Add to Cart</button>
         </div>
  `;
  watchHolder.appendChild(watchcard);
});

// ================== sidebar animation =====================
let shoppingCartIcon = document.querySelector("#shoppingcart");
let sidebar = document.querySelector("#sidebar");
shoppingCartIcon.addEventListener("click", () => {
  sidebar.style.transform = `translateX(0%)`;
});

let closeBtn = document.querySelector(".close");
closeBtn.addEventListener("click", () => {
  sidebar.style.transform = `translateX(100%)`;
});

// =================== add item ===============================
let eitems = document.querySelectorAll(".eitem");
let cartBtns = document.querySelectorAll(".cartbtn");
// console.log(cartBtns);

let cartProduct = JSON.parse(localStorage.getItem("products")) || [];
cartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let findProduct;
    // btn.innerHTML = "Remove Cart"
    if (btn.id >= 0 && btn.id <= 6) {
      findProduct = shoesData.find((item) => {
        return item.id == btn.id;
      });
      cartProduct.push(findProduct);
    } else if (btn.id >= 7 && btn.id <= 9) {
      findProduct = sofaData.find((item) => {
        return item.id == btn.id;
      });
      cartProduct.push(findProduct);
    } else if (btn.id >= 10 && btn.id <= 14) {
      findProduct = watchData.find((item) => {
        return item.id == btn.id;
      });
      cartProduct.push(findProduct);
    }
    productsOnLocalStorage();
    sibarItem();
    trash();
    cartItemNumber();
    addPrice();
  });
});

// =================== show cart count ====================
let productCount = document.querySelector(".count");
function cartItemNumber() {
  productCount.innerHTML = cartProduct.length;
}

// ======== show sidebar item ============
let sidebarmain = document.querySelector(".sidebarmain");

function sibarItem() {
  sidebarmain.innerHTML = "";
  cartProduct.forEach((item) => {
    let sidebarProduct = document.createElement("div");
    sidebarProduct.classList.add("productinfo");
    sidebarProduct.innerHTML = `
    <img src="${item.productPic}" alt="" class="cartimg">
                    <div class="sidebarproduct">
                        <p>${item.productBrand} ${item.id}</p>
                        <p>${item.productInfo} </p>
                        <div id="counter">
                            <div id="dec" class="pbtn"><i class="fa-solid fa-minus picon"></i></div>
                            <div id="count">0</div>
                            <div id="inc" class="pbtn"><i class="fa-solid fa-plus picon"></i></div>
                        </div>
                        <p style="font-size: 18px; color: green; padding-top: 4px;">$ ${item.price}</p>
                    </div>
                    <div class="trash" id="${item.id}">
                        <i class="fa-solid fa-trash"></i>
                        </div>
                        `;
    sidebarmain.appendChild(sidebarProduct);
  });
}

// ========================== remove from cart ======================
function trash() {
  let trashBtns = document.querySelectorAll(".trash");
  trashBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      cartBtns[btn.id].innerHTML = "Add Cart";
      cartProduct = cartProduct.filter((item) => {
        return item.id != btn.id;
      });
      productsOnLocalStorage();
      sibarItem();
      trash();
      cartItemNumber();
      addPrice();
    });
  });
}

// =================== final price ================
let finalprice = document.querySelector("#finalprice");
let price = 0;

function addPrice() {
  price = 0;
  cartProduct.forEach((item) => {
    price = price + item.price;
  });
  finalprice.innerHTML = `$ ${price}`;
}

cartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.innerText == "Add to Cart") {
      btn.innerHTML = "Remove Cart";
    } else {
      btn.innerHTML = "Add to Cart";
      productsOnLocalStorage();
      cartProduct = cartProduct.filter((item) => {
        return item.id != btn.id;
      });
      sibarItem();
      trash();
      cartItemNumber();
      addPrice();
    }
  });
});

// ================= languages ==========
let langBox = document.querySelector("#langbox");
languages.forEach((lang) => {
  let langPara = document.createElement("p");
  langPara.innerHTML = `${lang.subName} - ${lang.fullName}`;
  langBox.appendChild(langPara);
});

let langIcon = document.querySelector(".langicon");
let capArrow = document.querySelector(".capArrow");
langIcon.addEventListener("click", () => {
  langBox.classList.toggle("showLangBox");
  if (langBox.classList[0] == "showLangBox") {
    langBox.style.opacity = "1";
    langBox.style.transform = `translateY(0%)`;
    capArrow.style.transform = `rotate(180deg)`;
  } else {
    langBox.style.opacity = "0";
    langBox.style.transform = `translateY(-12px)`;
    capArrow.style.transform = `rotate(0deg)`;
  }
});

// ====================== liked products=============
let likeBtns = document.querySelectorAll(".like");
let likedProducts = [];

likeBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let likeProduct;
    if (btn.id >= 0 && btn.id <= 6) {
      likeProduct = shoesData.find((item) => {
        return item.id == btn.id;
      });
      likedProducts.push(likeProduct);
    } else if (btn.id >= 7 && btn.id <= 9) {
      likeProduct = sofaData.find((item) => {
        return item.id == btn.id;
      });
      likedProducts.push(likeProduct);
    }
    // console.log(btn.id >= 10 && btn.id <= 14)
    else if (btn.id >= 10 && btn.id <= 14) {
      likeProduct = watchData.find((item) => {
        return item.id == btn.id;
      });
      likedProducts.push(likeProduct);
    }
    heartItemsNumber();
  });
});

let heartCount = document.querySelector(".count2");
function heartItemsNumber() {
  heartCount.innerHTML = likedProducts.length;
}

// =========== remove like item ==================
likeBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (e.target.getAttribute("class") == "fa-solid fa-heart") {
      e.target.removeAttribute("class");
      e.target.setAttribute("class", "fa-regular fa-heart");
      e.target.style.color = "black";
      likedProducts = likedProducts.filter((item) => {
        return item.id != btn.id;
      });
      heartItemsNumber();
    } else {
      e.target.removeAttribute("class");
      e.target.setAttribute("class", "fa-solid fa-heart");
      e.target.style.color = "red";
    }
  });
});

// ======================== Local storage ==============================
function productsOnLocalStorage() {
  localStorage.setItem("products", JSON.stringify(cartProduct));
}
