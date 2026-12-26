const menu = document.querySelector("menu")
const close_button = document.querySelector("#close-menu");

console.log(close_button)

close_button.addEventListener("click", (event) => {
    menu.classList.add("hidden-menu")
})


const toggle_button = document.querySelector("#toggle-menu");

toggle_button.addEventListener("click", (event) => {
    menu.classList.toggle("hidden-menu")
})