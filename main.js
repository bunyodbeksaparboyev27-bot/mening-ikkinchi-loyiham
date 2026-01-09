let myForm = document.getElementById('my-form')

let inp = document.getElementById('inp')
let inp2 = document.getElementById('inp2')
let btn = document.getElementById('btn')
let ol = document.querySelector('ol')

console.log(ol);
let arr =[]
btn.addEventListener('click', (e)=>{
    e.preventDefault()
    let inpVal = inp.value.trim()
    let inpVal2 =inp2.value
    localStorage.setItem('ism',inpVal)
    let localIsm = localStorage.getItem('ism')
    arr.push(localIsm)
    ol.innerHTML = ''
    arr.forEach((item)=>{
     ol.innerHTML +=` <li>${item}</li>`
    })
})
