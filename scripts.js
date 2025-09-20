particlesJS("particles-js", {
  "particles": {
    "number": {"value": 80},
    "color": { "value": "#fff"},
    "shape": { "value": 0.5},
    "opacity": { "value": 0.5},
    "size": { "value": 3},
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#ddd",
      "opacity": 0.4,
      "width": 1
    },
    "move": {
      "enable": true,
      "speed": 2
    }
  },
  "interactivity": {
    "events": {
      "onhover": {
        "enable": true,
        "mode": "grab"
      }
    }
  },
  "retina_detect": true
})

const texto = "Transformo ideias em sites modernos e responsivos."
const elementon =
document.getElementById("efeito-digitacao");
let i = 0

function digitar() {
  if (i < texto.length) {
    elementon.innerHTML =
    texto.substring(0, i + 1) + '<span class="cursor"></span>';
    i++;
    setTimeout(digitar, 80);
  } else {
    elementon.innerHTML = texto; 
  }
  }
    
    digitar();

document.getElementById("whatsappForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name =
  document.getElementById("name").value;
  let phone =
  document.getElementById("phone").value;
  let message =
  document.getElementById("message").value;
  
  let numeroWhatsApp =
  "559888802726";

  let texto = `*Nome:* ${name}
  \n*Telefone:* ${phone} \n*Mensagem:* ${message}`;

  let url =
  `https://wa.me/${559888802726}?text=${encodeURIComponent(texto)}`;

  window.open(url, "_blank");
})