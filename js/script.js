const URL_API = "https://jsonplaceholder.typicode.com/users/1";

// Muestra el JSON en la consola con un título
function mostrarJson(titulo, datos) {
  console.log("--- " + titulo + " ---");
  console.log(JSON.stringify(datos, null, 2));
}

// CASO 1: método fetch (con promesas: then / catch)
function conFetch() {
  fetch(URL_API)
    .then(function (respuesta) {
      if (!respuesta.ok) {
        throw new Error("Error HTTP " + respuesta.status);
      }
      return respuesta.json();
    })
    .then(function (datos) {
      mostrarJson("CASO 1: fetch", datos);
    })
    .catch(function (error) {
      console.error(error);
    });
}

// CASO 2: async / await
async function conAsyncAwait() {
  try {
    const respuesta = await fetch(URL_API);
    if (!respuesta.ok) {
      throw new Error("Error HTTP " + respuesta.status);
    }
    const datos = await respuesta.json();
    mostrarJson("CASO 2: async / await", datos);
  } catch (error) {
    console.error(error);
  }
}

// CASO 3: callback clásico (XMLHttpRequest)
// La función recibe otra función (callback) y la llama cuando llega la respuesta
function pedirDatos(url, callback) {
  const peticion = new XMLHttpRequest();
  peticion.open("GET", url);

  peticion.onload = function () {
    if (peticion.status === 200) {
      callback(null, JSON.parse(peticion.responseText));
    } else {
      callback(new Error("Error HTTP " + peticion.status), null);
    }
  };

  peticion.onerror = function () {
    callback(new Error("Error de red"), null);
  };

  peticion.send();
}

function conCallback() {
  pedirDatos(URL_API, function (error, datos) {
    if (error) {
      console.error(error);
      return;
    }
    mostrarJson("CASO 3: callback clásico", datos);
  });
}

// Botones de la página
document.getElementById("btnFetch").addEventListener("click", conFetch);
document.getElementById("btnAsync").addEventListener("click", conAsyncAwait);
document.getElementById("btnCallback").addEventListener("click", conCallback);

// También se puede ejecutar un caso desde la URL: index.html#fetch, #async o #callback
const casos = { "#fetch": conFetch, "#async": conAsyncAwait, "#callback": conCallback };
if (casos[location.hash]) {
  casos[location.hash]();
}
