"use strict";

document.documentElement.classList.add("con-js");
document.addEventListener("DOMContentLoaded", () => {
  const comanda = document.querySelector(".comanda");
  const cantidad = document.querySelector("#cantidad");
  const total = document.querySelector("#total");
  const enviar = document.querySelector("#enviar");
  const menos = document.querySelector("#menos");
  const mas = document.querySelector("#mas");

  const platos = {
    repe: "Repe lojano", arveja: "Arveja con guineo", caldo: "Caldo de gallina",
    cecina: "Cecina", seco: "Seco de pollo", menestra: "Menestra de lenteja",
    horchata: "Horchata lojana", mora: "Jugo de mora", cafe: "Café filtrado"
  };

  function unidades(valor = cantidad.valueAsNumber) {
    return Math.min(10, Math.max(1, Math.trunc(valor) || 1));
  }

  function dinero(centavos) {
    const enteros = Math.floor(centavos / 100);
    return "USD " + enteros + "," + String(centavos % 100).padStart(2, "0");
  }

  function actualizar() {
    const { sopa, segundo, bebida, modo } = comanda.elements;
    const n = unidades();
    const precio = Number(comanda.querySelector('[name="segundo"]:checked').dataset.centavos);
    const importe = dinero(precio * n);
    const almuerzos = n === 1 ? "almuerzo" : "almuerzos";
    const destino = modo.value === "aqui" ? "para comer aquí" : "para llevar";
    const menu = [platos[sopa.value], platos[segundo.value], platos[bebida.value]];
    const mensaje = `Hola, quiero pedir ${n} ${almuerzos} ${destino}: ${menu[0]}, ${menu[1]} y ${menu[2]}. Total: ${importe}.`;

    if (total.textContent !== importe) total.textContent = importe;
    enviar.href = "https://wa.me/593989800199?text=" + encodeURIComponent(mensaje);
    // aria-disabled conserva el foco del teclado al llegar al límite.
    menos.setAttribute("aria-disabled", n === 1);
    mas.setAttribute("aria-disabled", n === 10);
  }

  function ajustar(paso = 0) {
    cantidad.value = unidades(unidades() + paso);
    actualizar();
  }

  for (const imagen of document.querySelectorAll(".pieza img")) {
    function mostrar() {
      imagen.classList.toggle("servido", imagen.naturalWidth > 0);
    }
    imagen.addEventListener("load", mostrar);
    imagen.addEventListener("error", mostrar);
    imagen.addEventListener("animationend", () => imagen.classList.remove("nuevo"));
    if (imagen.complete) mostrar();
  }

  function servir(opcion) {
    const imagen = document.getElementById(opcion.name);
    const ruta = "platos/" + opcion.value + ".svg";
    if (imagen.getAttribute("src") === ruta) return;
    imagen.classList.remove("servido");
    imagen.classList.add("nuevo");
    imagen.alt = opcion.nextElementSibling.textContent;
    imagen.src = ruta;
  }

  comanda.addEventListener("input", (evento) => {
    const opcion = evento.target;
    if (opcion.type === "radio" && opcion.name !== "modo") servir(opcion);
    actualizar();
  });
  comanda.addEventListener("submit", (evento) => evento.preventDefault());
  cantidad.addEventListener("blur", () => ajustar());
  menos.addEventListener("click", () => ajustar(-1));
  mas.addEventListener("click", () => ajustar(1));
  enviar.addEventListener("click", () => ajustar());

  function iniciar() {
    for (const opcion of comanda.querySelectorAll("input:checked")) {
      if (opcion.name !== "modo") servir(opcion);
    }
    ajustar();
  }

  iniciar();
  window.addEventListener("pageshow", iniciar);
});
