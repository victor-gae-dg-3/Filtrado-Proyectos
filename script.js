const boton = document.querySelectorAll('.boton');

const tarjetas = document.querySelectorAll('.tarjeta');

boton.forEach((boton) => {
  boton.addEventListener("click", (e) => {
    e.preventDefault();
    console.log(boton.dataset.filtro);

    const filtro = boton.dataset.filtro;

    tarjetas.forEach((tarjeta) => {
      if (filtro === "Todo" || tarjeta.dataset.categoria === filtro) {
        tarjeta.style.display = "block";
      } else {
        tarjeta.style.display = "none";
      }
    });
  });
  const botones = document.querySelectorAll(".boton");

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      botones.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");
    });
  });
});
