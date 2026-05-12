function obtenerLibros() {
  return JSON.parse(localStorage.getItem("libros")) || [];
}

function guardarLibros(libros) {
  localStorage.setItem("libros", JSON.stringify(libros));
}

let libros = obtenerLibros();



function mostrarLibros(libros) {

  const lista = document.getElementById("lista");

  lista.innerHTML = "";

  libros.forEach((libro, i) => {

    const li = document.createElement("li");

    li.innerHTML = `
      <div class="card">
        <div class="card-content">

          <span>${libro}</span>

          <div>
            <button class="edit" data-id="${i}">
              ݁ ˖Ი𐑼⋆
            </button>

            <button class="delete" data-id="${i}">
              .ᐟ.ᐟ
            </button>
          </div>

        </div>
      </div>
    `;

    lista.appendChild(li);
  });
}

// 

function mostrarMensaje(texto) {

  const mensaje = document.getElementById("mensaje");

  mensaje.textContent = texto;

  setTimeout(() => {
    mensaje.textContent = "";
  }, 2000);
}



document.getElementById("agregar").addEventListener("click", () => {

  const input = document.getElementById("titulo");

  if (input.value.trim() === "") {

    mostrarMensaje("Escribe algo ");

    return;
  }

  libros.push(input.value);

  guardarLibros(libros);

  mostrarLibros(libros);

  input.value = "";

  mostrarMensaje("Libro agregado ");
});



document.getElementById("lista").addEventListener("click", (e) => {

  // ELIMINAR
  if (e.target.classList.contains("delete")) {

    const id = e.target.getAttribute("data-id");

    libros.splice(id, 1);

    guardarLibros(libros);

    mostrarLibros(libros);

    mostrarMensaje("Libro eliminado ");
  }

  // EDITAR
  if (e.target.classList.contains("edit")) {

    const id = e.target.getAttribute("data-id");

    const nuevo = prompt("Editar libro:", libros[id]);

    if (nuevo !== null && nuevo.trim() !== "") {

      libros[id] = nuevo;

      guardarLibros(libros);

      mostrarLibros(libros);

      mostrarMensaje("Libro editado ");
    }
  }
});



document.getElementById("buscar").addEventListener("click", async () => {

  const input = document.getElementById("titulo").value;

  const resultados = document.getElementById("resultados");

  if (input.trim() === "") {

    mostrarMensaje("Escribe algo ");

    return;
  }

  resultados.innerHTML = "<li>Buscando... ⏳</li>";

  try {

    const respuesta = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${input}`
    );

    const data = await respuesta.json();

    resultados.innerHTML = "";

    if (!data.items) {

      resultados.innerHTML = `
        <li>No se encontraron libros </li>
      `;

      return;
    }

    data.items.forEach((item) => {

      const titulo = item.volumeInfo.title || "Sin título";

      const li = document.createElement("li");

      li.innerHTML = `
        <span>${titulo}</span>

        <button class="agregar-api">
          🩵
        </button>
      `;

      li.querySelector("button").onclick = () => {

        libros.push(titulo);

        guardarLibros(libros);

        mostrarLibros(libros);

        mostrarMensaje("Libro agregado ");
      };

      resultados.appendChild(li);
    });

  } catch (error) {

    resultados.innerHTML = `
      <li>Error al buscar </li>
    `;

    console.log(error);
  }
});



document.addEventListener("DOMContentLoaded", () => {

  mostrarLibros(libros);
});



setInterval(() => {

  const corazon = document.createElement("div");

  corazon.classList.add("corazon");

  corazon.innerText = "☁️";

  corazon.style.left = Math.random() * 100 + "vw";

  corazon.style.fontSize =
    Math.random() * 10 + 15 + "px";

  document.body.appendChild(corazon);

  setTimeout(() => {

    corazon.remove();

  }, 6000);

}, 500);