
const CLIENT_ID = "61a5f990";
const LIMITE_CANCIONES = 10;

const player = document.getElementById("player");
const playlist = document.getElementById("playlist");
const estado = document.getElementById("estado");
let cola = [];
let indice = 0;

function cargarGenero(genero) {
  estado.textContent = "Cargando canciones...";
  playlist.innerHTML = "";
  cola = [];
  indice = 0;

  fetch(`https://api.jamendo.com/v3.0/tracks/?client_id=${CLIENT_ID}&format=json&limit=${LIMITE_CANCIONES}&tags=${genero}`)
    .then(res => res.json())
    .then(data => {
      if (!data.results.length) {
        estado.textContent = "No se encontraron canciones";
        return;
      }

      cola = data.results;
      estado.textContent = `Género: ${genero.toUpperCase()}`;

      cola.forEach((song, i) => {
        const li = document.createElement("li");
        li.textContent = `${i + 1}. ${song.name} - ${song.artist_name}`;
        li.onclick = () => reproducir(i);
        playlist.appendChild(li);
      });

      reproducir(0);
    })
    .catch(() => {
      estado.textContent = "Error al cargar canciones";
    });
}

// ===== REPRODUCIR CANCIÓN =====
function reproducir(i) {
  if (!cola[i]) return;

  indice = i;
  player.src = cola[i].audio;
  player.play();
  marcarActiva();
}

// ===== MARCAR CANCIÓN ACTIVA =====
function marcarActiva() {
  document.querySelectorAll("#playlist li").forEach((li, i) => {
    li.style.fontWeight = i === indice ? "bold" : "normal";
  });
}

// ===== AUTO SIGUIENTE =====
player.addEventListener("ended", () => {
  indice++;
  if (indice < cola.length) {
    reproducir(indice);
  }
});
