/*Asistente virtual*/

const botBtn = document.querySelector("#bot-btn");
const botBox = document.querySelector("#bot-box");
const botClose = document.querySelector("#bot-close");

/*Abrir y cerrar el asistente*/

botBtn.addEventListener("click", () => {
    botBox.classList.toggle("activo");
})

botClose.addEventListener("click", () => {
    botBox.classList.toggle("activo");
})

/*Pregunta 1*/

const pregunta1 = document.querySelector("#pregunta1");
const respuesta1 = document.querySelector("#respuesta1");

pregunta1.addEventListener("click", () => {
    respuesta1.classList.toggle("activo");
})

/*Pregunta 2*/

const pregunta2 = document.querySelector("#pregunta2");
const respuesta2 = document.querySelector("#respuesta2");

pregunta2.addEventListener("click", () => {
    respuesta2.classList.toggle("activo");
})

/*Pregunta 3*/

const pregunta3 = document.querySelector("#pregunta3");
const respuesta3 = document.querySelector("#respuesta3");

pregunta3.addEventListener("click", () => {
    respuesta3.classList.toggle("activo");
})

/*Pregunta 4*/

const pregunta4 = document.querySelector("#pregunta4");
const respuesta4 = document.querySelector("#respuesta4");

pregunta4.addEventListener("click", () => {
    respuesta4.classList.toggle("activo");
})

/*Pregunta 5*/

const pregunta5 = document.querySelector("#pregunta5");
const respuesta5 = document.querySelector("#respuesta5");

pregunta5.addEventListener("click", () => {
    respuesta5.classList.toggle("activo");
})

/*Pregunta 6*/

const pregunta6 = document.querySelector("#pregunta6");
const respuesta6 = document.querySelector("#respuesta6");

pregunta6.addEventListener("click", () => {
    respuesta6.classList.toggle("activo");
})
