const form = document.querySelector('form');
const createbutton = document.querySelector('button')
const display = document.querySelector('p')
const password = document.querySelector("#password")
const confirmpassword = document.querySelector("#confirm-password")
const username = document.querySelector("#username")
const email = document.querySelector("#email")

createbutton.addEventListener("click", (e) => {
    e.preventDefault();
    if(password.value !== confirmpassword.value) {
        display.style.color = "red"
        display.textContent = ("password and confirm do not match ,check again")
        return
    }
    else if(username.value.trim().length === 0 || email.value.trim().length === 0 || password.value.trim().length === 0 || confirmpassword.value.trim().length === 0){
        display.style.color = "red"
        display.textContent = ("missing some value ,please try again")
        return
    }
    else {     
        display.style.color = "green"
        display.textContent = ("your data complete")}
})
