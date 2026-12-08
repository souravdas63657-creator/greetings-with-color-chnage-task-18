const greetingsName = document.getElementById("greeting");
const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const boxes = document.querySelectorAll(".box");

greetBtn.addEventListener("click", () =>{
    const name = nameInput.value.trim();
    if(name !== ""){
        greetingsName.textContent = `Hello, ${name}`
    }else {
        greetingsName.textContent = "Hello";
    }
});

boxes.forEach((box) => {
    box.addEventListener("click", () =>{
        const color = box.getAttribute("data-color");
        box.style.backgroundColor = color;
        box.style.color = color === "yellow" ? "#000" : "#fff"
        box.style.borderColor = color;

    });
});
