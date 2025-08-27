let products = [
  {
    nameProduct: "Mars rug",
    coin: 100,
    soni: 23,
    img: "image 10.png",
    imgCoin: "coin 1.svg"


  },
  {
    nameProduct: "Keyboard sticker",
    coin: 49,
    soni: 11,
    img: "image 22.png",
    imgCoin: "coin 1.svg"


  },
  {
    nameProduct: "Smart watch",
    coin: 899,
    soni: 4,
    img: "image 23.png",
    imgCoin: "coin 1.svg"


  },
  {
    nameProduct: "Wireless keyboard",
    coin: 350,
    soni: 2,
    img: "image 24.png",
    imgCoin: "coin 1.svg"


  },
  {
    nameProduct: "Wireless keyboard",
    coin: 150,
    soni: 3,
    img: "image 25.svg",
    imgCoin: "coin 1.svg"
  }

]


const userPassword = document.getElementById("password")
const userlogin = document.getElementById("login")


function checkPassword() {
  const correctPassword = "123456789";
  const correctLogin = "behruz";


  if (userPassword.value === correctPassword && userlogin.value === correctLogin) {
    // alert("Siz muvaffaqiyatli saytga kirdingiz!");
    window.location.href = "second.html"
  } else {
    alert("Parol noto‘g‘ri!");
  }
}



function changeEye() {
  console.log(userPassword.type);

  if (userPassword.type === "password") {
    userPassword.type = "text"
  } else {
    userPassword.type = "password"
  }
}


let row = document.querySelector('.row')
function renderData(filterData = products) {
row.innerHTML = ''

  filterData.forEach((item, index) => {
    let divCard = document.createElement('div')
    divCard.className = "card_product"

    divCard.innerHTML = `
     <img src="${item.img}" alt="">
                        <p>${item.nameProduct}</p>
                        <div class="product_coin">
                            <img src="${item.imgCoin}" alt="">
                            <span>${item.coin}</span>
                        </div>
                        <p>${item.soni}  dona mavjud</p>
                        `
    row.prepend(divCard)
  })
}

renderData()


let searchInput = document.querySelector('#search')
let click = document.querySelector('#click')

click.addEventListener('click', () =>  {
  let searchValue = searchInput.value
  let filterData = products.filter(item => )
})