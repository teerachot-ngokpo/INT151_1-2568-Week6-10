//1. สร้าง <li> element และ text เป็น Matcha และตั้ง attribute "special และทำให้ text เป็นสีเขียว" 
const divElement = document.getElementById("drink")
const pElement = document.createElement("li")
const idAttr = document.createAttribute("id")
idAttr.value = "special" 
pElement.setAttributeNode(idAttr)
pElement.setAttribute("style","color:green")
divElement.appendChild(pElement)
const pText=document.createTextNode('Matcha')
pElement.appendChild(pText)

// 2. แสดง attribute ทุกอันของ <li>Matcha<li>
for (let i=0; i < pElement.attributes.length; i++){
    console.log(`name:${pElement.attributes[i].name} value:${pElement.attributes[i].value}`)
}

// 3. แสดง previous element sibling ขอว <li>Matcha<li>
const Menu = document.querySelector("#drink")
const MatchaMenu = Menu.lastElementChild
const previousMemu = MatchaMenu.previousElementSibling
console.log(previousMemu.textContent)
