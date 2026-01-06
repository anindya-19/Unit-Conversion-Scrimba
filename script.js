/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")
const lengthSection = document.getElementById("length-text")
const volumeSection = document.getElementById("volume-text")
const massSection = document.getElementById("mass-text")



convertBtn.addEventListener("click",function() {
    console.log(typeof Number(inputEl.value))

    let value = Number(inputEl.value)

    // let meterToFeet = value * 3.281
    // let literToGallon = value * 0.264
    // let kgToPound = value * 2.204

    // console.log("feet ",meterToFeet)
    // console.log("Gallon ",literToGallon)
    // console.log("Pound ",kgToPound)
    // console.log("_______________________")
    // console.log("Feet to meters:",value/3.281)
    // console.log("Gallon to Liters: ",value * 3.785)
    // console.log("Pound to Kilos: ",value/2.205)

    lengthSection.textContent = `${value} meters = ${(value*3.281).toFixed(3)} feet | ${value} feet = ${(value/3.281).toFixed(3)} meters`

    volumeSection.textContent = `${value} liters = ${(value * 0.264).toFixed(3)} gallons | ${value} gallons = ${(value*3.785).toFixed(3)} liters`

    massSection.textContent = `${value} kilos = ${(value * 2.204).toFixed(3)} pounds | ${value} pounds = ${(value/2.205).toFixed(3)} kilos`
})