let nombre = "";


function continuar() {
  const inputNombre = document.getElementById('nombreEstudiante');
  nombre = inputNombre.value.trim();
  if (nombre === "") {
    alert("por favor, ingresá el nombre.");
    return;
  }
  document.querySelector('.seccion-usuario').style.display = 'none';
  document.querySelector('.seccion-notas').style.display = 'block';
}


function evaluar() {
  const inputs = document.querySelectorAll('#inputsNotas input');
  const notas = [];
  for (let input of inputs) {
    const valor = parseFloat(input.value);
    if (isNaN(valor) || valor < 1 || valor > 10) {
      alert("Ingresá todas las notas correctamente (entre 1 y 10).");
      return;
    }
    notas.push(valor);
  }

  const promedio = notas.reduce((a, b) => a + b, 0) / notas.length;
  const promedioFixed = promedio.toFixed(2);
  const estado = promedio >= 7 ? "aprobado" : "desaprobado";
  const mayorNota = Math.max(...notas);
  const menorNota = Math.min(...notas);
  const materiasAprobadas = notas.filter(n => n >= 7).length;

  
  let mensaje = "";
  if (promedio >= 9) mensaje = "¡PERFECTO, SEGUI ASI!";
  else if (promedio >= 7) mensaje = "¡MUY BIEN, VAS EN BUEN CAMINO!";
  else if (promedio >= 6) mensaje = "VAS BIEN, PONETE LAS PILAS.";
  else mensaje = "NO TE DESANIMES, ENFOCATE.";

 
  let listaNotas = "<ul>";
  notas.forEach((n, i) => {
    const est = n >= 7 ? "aprobado" : "desaprobado";
    const color = n >= 7 ? "green" : "red";
    listaNotas += `<li>Nota ${i + 1}: ${n} <span style="color:${color}">(${est})</span></li>`;
  });
  listaNotas += "</ul>";

  
  const resumenHTML = `
    <h3>Nombre: ${nombre}</h3>
    <div>
      <h4>Notas:</h4>
      ${listaNotas}
    </div>
    <div style="margin-top:10px; padding:10px; border:2px solid black; width: fit-content;">
      <strong>Promedio: ${promedioFixed}</strong>
    </div>
    <h2 style="color:${estado === 'aprobado' ? 'green' : 'red'}">${estado}</h2>
    <p>Nota mayor: ${mayorNota}</p>
    <p>Nota menor: ${menorNota}</p>
    <p>Aprobaste ${materiasAprobadas} de 5</p>
    <div style="margin-top:10px; font-style: italic;">
      ${mensaje}
    </div>
  `;


  document.querySelector('.seccion-notas').style.display = 'none';
  document.querySelector('.seccion-resumen').style.display = 'block';
  document.getElementById('resumen').innerHTML = resumenHTML;
}


function reiniciar() {
  document.querySelector('.seccion-resumen').style.display = 'none';
  document.querySelector('.seccion-usuario').style.display = 'block';
  document.getElementById('nombreEstudiante').value = "";
  document.querySelectorAll('#inputsNotas input').forEach(input => input.value = "");
  document.getElementById('resumen').innerHTML = "";
}