// lib1.js

// Extrae parámetros n y d de la URL
const params = new URLSearchParams(window.location.search);
const n = params.get('n');
const d = params.get('d');

// Clase para generar gráficas con Quickchart
class Quickchart {
  constructor(d) {
    this.d = d;
  }

  crearCadunos() {
    let cadunos = "";
    for (var i = 0; i < this.d; i++) {
      cadunos += "1,";
    }
    cadunos = cadunos.slice(0, -1);
    return cadunos;
  }

  generarSrcImg() {
    let url = "https://quickchart.io/chart?cht=p3&chd=t:" +
      this.crearCadunos() + "&chs=500x250&chl=" + "1/" + this.d;
    return url;
  }
}

// Instancia y agrega imagen al div "contenido"
let q = new Quickchart(d);
document.getElementById("contenido").innerHTML = '<img src="' + q.generarSrcImg() + '" />';
