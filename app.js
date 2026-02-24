// alert("Hello")
const myImages = document.querySelector(".images")
const leftBtn = document.querySelector(".left")
const rightBtn = document.querySelector(".right")




const imgData = ["./asset/1.jpg", "./asset/2.jpg", "./asset/3.jpg", "./asset/4.jpg"]

let count = 0

rightBtn.addEventListener("click", () => {
    count++

    if (count >= imgData.length) {
        count = 0;
    }
    myImages.innerHTML = `<img src="${imgData[count]}" alt="image">`

})
leftBtn.addEventListener("click", () => {
    count--
    if (count < 0) {
        count = 3
    }
    myImages.innerHTML = `<img src="${imgData[count]}" alt="image">`
})
