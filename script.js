"use strict";

/* ============================================
   Fuente única de datos.
   Cada palabra vive en un solo lugar: ya no hay
   dos diccionarios que se puedan desincronizar
   ni tildes inconsistentes entre modos.
   "en" puede ser un string o un array (verbos irregulares).
   "hint" es opcional y solo se muestra como aclaración
   en el modo Español→Inglés (no se usa al comparar).
   ============================================ */
const VOCAB = [
  { es: "Proteccionismo", en: "Protectionism" },
  { es: "Libre comercio", en: "Free trade" },
  { es: "Cuota", en: "Quota" },
  { es: "Aranceles", en: "Tariffs" },
  { es: "Agentes de aduanas", en: "Customs people" },
  { es: "Puerto libre", en: "Free port" },
  { es: "Desregular", en: "Deregulate" },
  { es: "Subvencionar dumping", en: "Subsidise dumping" },
  { es: "Dejar hacer", en: "Laissez-faire" },
  { es: "Cumplir con regulaciones", en: "To comply with regulations" },
  { es: "Recuperación económica", en: "Upturn" },
  { es: "Materias primas", en: "Commodities" },
  { es: "Exportar", en: "Export" },
  { es: "Importar", en: "Import" },
  { es: "Déficit", en: "Deficit" },
  { es: "Superávit", en: "Surplus" },
  { es: "Cazatalentos", en: "Head hunter" },
  { es: "Emprendimiento", en: "Entrepreneurship" },
  { es: "Mercado", en: "Market" },
  { es: "Inversión extranjera", en: "Foreign investment" },
  { es: "Ajuste al mercado", en: "Market fit" },
  { es: ["Horario", "Calendario"], en: "Schedule" },
  { es: "Ahorros", en: "Savings" },
  { es: "Negocio principal", en: "Core business" },
  { es: "Moneda", en: "Currency" },
  { es: "Accionista", en: "Shareholder" },
  { es: "Balance general", en: "Balance sheet" },
  { es: "Activo", en: "Asset" },
  { es: "Pasivo", en: "Liability" },
  { es: "Patrimonio", en: "Equity" },
  { es: "Ingresos", en: "Revenue" },
  { es: "Gastos", en: "Expense" },
  { es: "Presupuesto", en: "Budget" },
  { es: "Comercio", en: "Trade" },
  { es: "Bienes", en: "Goods" },
  { es: "Amortización", en: "Amortization" },
  { es: "Trato injusto", en: "Raw deal" },
  { es: ["Arreglo", "Acuerdo"], en: "Arrangement" },
  { es: ["Ganancia", "Beneficio"], en: "Profit" },
  { es: "Bono", en: "Bond" },
  { es: "Acción", en: "Stock" },
  { es: "Dividendo", en: "Dividend" },
  { es: "Pérdida", en: "Loss" },
  { es: "Inversión", en: "Investment" },
  { es: "Tasa de interés", en: "Interest rate" },
  { es: "Cobertura", en: "Hedge" },
  { es: "Portafolio", en: "Portfolio" },
  { es: "Rendimiento", en: "Yield" },
  { es: "Tipo de cambio", en: "Exchange rate" },
  { es: "Producto interior bruto", en: "Gross Domestic Product" },
  { es: "Capital", en: "Capital" },
  { es: "Flujo de caja", en: "Cash flow" },
  { es: "Liquidez", en: "Liquidity" },
  { es: "Depreciación", en: "Depreciation" },
  { es: "Valor de mercado", en: "Market value" },
  { es: "Patrimonio neto", en: "Net worth" },
  { es: "Estado financiero", en: "Financial statement" },
  { es: "Riesgo", en: "Risk" },
  { es: "Crédito", en: "Credit" },
  { es: "Deuda", en: "Debt" },
  { es: ["Objetivo", "Meta"], en: "Target" },
  { es: "Hipoteca", en: "Mortgage" },
  { es: "Impuesto", en: "Tax" },
  { es: "Key Performance Indicators", en: "KPI" },
  { es: "Fusión", en: "Merger" },
  { es: "Adquisición", en: "Acquisition" },
  { es: ["Interesado", "Parte interesada"], en: "Stakeholder" },
  { es: "Pronóstico", en: "Forecast" },
  { es: ["Return on Investment", "Retorno de la Inversión"], en: "ROI" },
  { es: "Gastos generales", en: "Overhead" },
  { es: "Punto de equilibrio", en: "Break-even point" },
  { es: "Apalancamiento", en: "Leverage" },
  { es: ["Oferta pública inicial", "Inicial Public Offering"], en: "IPO" },
  { es: "Reducción de personal", en: "Downsizing" },
  { es: "Franquicia", en: "Franchise" },
  { es: "Reconocimiento de marca", en: "Brand awareness" },
  { es: "Cadena de suministro", en: "Supply chain" },
  { es: "Modelo de negocio", en: "Business model" },
  { es: "Establecer contactos", en: "Networking" },
  { es: "Gestión de marca", en: "Branding" },
  { es: "Presentación de propuesta", en: "Pitch" },
  { es: "Cliente potencial", en: "Lead" },
  { es: ["Empresa sólida", "Empresa estable"], en: "blue chip" },
  { es: "Inversor ángel", en: "Angel investor" },
  { es: "Capital de riesgo", en: "Venture capital" },
  { es: "Fuente de ingresos", en: "Revenue stream" },
  { es: "Propuesta de valor", en: "Value proposition" },
  { es: "Hito", en: "Milestone" },
  { es: "Asociación", en: "Partnership" },
  { es: "Delegación", en: "Delegation" },
  { es: "Escalabilidad", en: "Scalability" },
  { es: "Best Alternative to a Negotiated Agreement", en: "BATNA" },
  { es: "Environmental, Social and Governance", en: "ESG" },
];

/* ============================================
   Utilidades
   ============================================ */

// Compara ignorando tildes, mayúsculas, espacios extra
// y variantes de apóstrofo. Así "propósito" y "proposito"
// se consideran la misma respuesta, sin importar en qué
// dirección se haya escrito la palabra en el examen.
function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['']/g, "'")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function coincide(respuestaUsuario, respuestaCorrecta) {
  return normalizar(respuestaUsuario) === normalizar(respuestaCorrecta);
}

// Fisher-Yates: shuffle uniforme de verdad,
// a diferencia de sort(() => Math.random() - 0.5)
function barajar(array) {
  const copia = array.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function textoEn(en) {
  return Array.isArray(en) ? en.join(", ") : en;
}

function textoEs(es) {
  return Array.isArray(es) ? es.join(" / ") : es;
}

function coincideConAlguna(valorUsuario, opcionesCorrectas) {
  const opciones = Array.isArray(opcionesCorrectas) ? opcionesCorrectas : [opcionesCorrectas];
  return opciones.some((op) => coincide(valorUsuario, op));
}

/* ============================================
   Estado
   ============================================ */
let modo = "en-es"; // "en-es" = Inglés→Español | "es-en" = Español→Inglés
let mazo = [];
let indice = 0;
let puntaje = 0;
let historial = [];

/* ============================================
   Elementos del DOM
   ============================================ */
const el = {
  pantallaJuego: document.getElementById("pantallaJuego"),
  pantallaResultado: document.getElementById("pantallaResultado"),
  pantallaRepaso: document.getElementById("pantallaRepaso"),

  contador: document.getElementById("contador"),
  progressFill: document.getElementById("progressFill"),
  progressBar: document.querySelector(".progress"),
  puntajeMini: document.getElementById("puntajeMini"),

  tarjeta: document.getElementById("tarjeta"),
  stamp: document.getElementById("stamp"),
  cardEyebrow: document.getElementById("cardEyebrow"),
  pregunta: document.getElementById("pregunta"),

  form: document.getElementById("formRespuesta"),
  respuestasContainer: document.getElementById("respuestasContainer"),
  enviar: document.getElementById("enviar"),
  feedback: document.getElementById("feedback"),
  continuar: document.getElementById("continuar"),

  resultadoNumero: document.getElementById("resultadoNumero"),
  resultadoMensaje: document.getElementById("resultadoMensaje"),
  reiniciar: document.getElementById("reiniciar"),
  verPalabras: document.getElementById("verPalabras"),
  verPalabrasFooter: document.getElementById("verPalabrasFooter"),
  cerrarRepaso: document.getElementById("cerrarRepaso"),
  retroalimentacion: document.getElementById("retroalimentacion"),
  listaRepaso: document.getElementById("listaRepaso"),

  cambiarModo: document.getElementById("cambiarModo"),
  selectFuente: document.getElementById("selectFuente"),
};

/* ============================================
   Arranque del examen
   ============================================ */
function iniciarJuego() {
  mazo = barajar(VOCAB);
  indice = 0;
  puntaje = 0;
  historial = [];

  el.pantallaResultado.hidden = true;
  el.pantallaRepaso.hidden = true;
  el.pantallaJuego.hidden = false;

  actualizarBotonModo();
  mostrarPregunta();
}

function actualizarBotonModo() {
  el.cambiarModo.textContent = modo === "en-es" ? "EN → ES" : "ES → EN";
  el.cambiarModo.setAttribute(
    "aria-label",
    modo === "en-es" ? "Cambiar a Español → Inglés" : "Cambiar a Inglés → Español"
  );
}

/* ============================================
   Mostrar una pregunta
   ============================================ */
function mostrarPregunta() {
  if (indice >= mazo.length) {
    mostrarResultado();
    return;
  }

  const entrada = mazo[indice];
  const preguntaTexto =
    modo === "en-es"
      ? textoEn(entrada.en)
      : textoEs(entrada.es) + (entrada.hint ? ` (${entrada.hint})` : "");

  el.cardEyebrow.textContent = modo === "en-es" ? "Traduce al español" : "Traduce al inglés";
  el.pregunta.textContent = preguntaTexto;
  el.contador.textContent = `${indice + 1} / ${mazo.length}`;
  el.puntajeMini.textContent = `${puntaje} acierto${puntaje === 1 ? "" : "s"}`;

  const pct = Math.round((indice / mazo.length) * 100);
  el.progressFill.style.width = pct + "%";
  el.progressBar.setAttribute("aria-valuenow", String(pct));

  el.respuestasContainer.innerHTML = "";

  const esperaVarias = modo === "es-en" && Array.isArray(entrada.en);

  if (esperaVarias) {
    entrada.en.forEach((_, i) => {
      const input = document.createElement("input");
      input.type = "text";
      input.id = `respuesta-${i}`;
      input.placeholder = `Forma ${i + 1} de ${entrada.en.length}`;
      input.autocomplete = "off";
      input.autocapitalize = "off";
      input.autocorrect = "off";
      input.spellcheck = false;
      el.respuestasContainer.appendChild(input);
    });
  } else {
    const input = document.createElement("input");
    input.type = "text";
    input.id = "respuesta";
    input.placeholder = "Escribe tu respuesta aquí";
    input.autocomplete = "off";
    input.autocapitalize = "off";
    input.autocorrect = "off";
    input.spellcheck = false;
    el.respuestasContainer.appendChild(input);
  }

  el.form.hidden = false;
  el.enviar.hidden = false;
  el.continuar.hidden = true;
  el.feedback.innerHTML = "";
  el.stamp.className = "stamp";

  const primerInput = el.respuestasContainer.querySelector("input");
  if (primerInput) primerInput.focus();
}

/* ============================================
   Comprobar respuesta
   ============================================ */
function comprobarRespuesta(eventoSubmit) {
  if (eventoSubmit) eventoSubmit.preventDefault();

  const entrada = mazo[indice];
  const esperaVarias = modo === "es-en" && Array.isArray(entrada.en);

  let esCorrecta;
  let respuestaMostrada;

  if (esperaVarias) {
    const valores = entrada.en.map((_, i) =>
      document.getElementById(`respuesta-${i}`).value
    );
    esCorrecta =
      valores.length === entrada.en.length &&
      valores.every((v, i) => coincide(v, entrada.en[i]));
    respuestaMostrada = entrada.en.join(", ");
  } else {
    const valorUsuario = document.getElementById("respuesta").value;
    const correctaSingular = modo === "en-es" ? entrada.es : textoEn(entrada.en);
    esCorrecta = coincideConAlguna(valorUsuario, correctaSingular);
    respuestaMostrada = textoEs(correctaSingular);
  }

  if (esCorrecta) puntaje++;

  historial.push({
    pregunta:
      modo === "en-es"
        ? textoEn(entrada.en)
        : textoEs(entrada.es) + (entrada.hint ? ` (${entrada.hint})` : ""),
    respuesta: respuestaMostrada,
    correcto: esCorrecta,
  });

  el.feedback.innerHTML = esCorrecta
    ? "¡Correcto!"
    : `Incorrecto. La respuesta correcta es: <strong>${respuestaMostrada}</strong>`;

  el.stamp.textContent = esCorrecta ? "¡Correcto!" : "Incorrecto";
  el.stamp.className = "stamp " + (esCorrecta ? "correcto" : "incorrecto");
  requestAnimationFrame(() => el.stamp.classList.add("show"));

  el.puntajeMini.textContent = `${puntaje} acierto${puntaje === 1 ? "" : "s"}`;
  el.enviar.hidden = true;
  el.continuar.hidden = false;
  el.continuar.focus();
}

function continuarJuego() {
  indice++;
  mostrarPregunta();
}

/* ============================================
   Resultado final
   ============================================ */
function mensajeSegunPuntaje(pct) {
  if (pct === 100) return "Perfecto. Te las sabes todas.";
  if (pct >= 80) return "Muy bien. Solo repasa un par de palabras.";
  if (pct >= 50) return "Vas bien, pero conviene repasar.";
  return "Toca repasar con calma antes del próximo intento.";
}

function mostrarResultado() {
  el.pantallaJuego.hidden = true;
  el.pantallaResultado.hidden = false;

  const pct = Math.round((puntaje / mazo.length) * 100);
  el.resultadoNumero.textContent = `${puntaje} / ${mazo.length}`;
  el.resultadoMensaje.textContent = `${mensajeSegunPuntaje(pct)} (${pct}%)`;

  el.retroalimentacion.innerHTML = "";
  historial.forEach(({ pregunta, respuesta, correcto }) => {
    el.retroalimentacion.appendChild(crearFilaItem(pregunta, respuesta, correcto));
  });

  el.verPalabras.textContent = "Ver palabras de repaso";
}

function crearFilaItem(izquierda, derecha, correcto) {
  const div = document.createElement("div");
  div.className = "item " + (correcto === true ? "correcto" : correcto === false ? "incorrecto" : "");
  const spanEs = document.createElement("span");
  spanEs.className = "item-es";
  spanEs.textContent = izquierda;
  const spanEn = document.createElement("span");
  spanEn.className = "item-en";
  spanEn.textContent = derecha;
  div.append(spanEs, spanEn);
  return div;
}

/* ============================================
   Palabras de repaso (lista completa)
   ============================================ */
function mostrarListaCompleta() {
  el.pantallaJuego.hidden = true;
  el.pantallaResultado.hidden = true;
  el.pantallaRepaso.hidden = false;

  el.listaRepaso.innerHTML = "";
  VOCAB.forEach((entrada) => {
    el.listaRepaso.appendChild(crearFilaItem(textoEs(entrada.es), textoEn(entrada.en)));
  });
}

function cerrarRepaso() {
  el.pantallaRepaso.hidden = true;
  if (indice >= mazo.length) {
    el.pantallaResultado.hidden = false;
  } else {
    el.pantallaJuego.hidden = false;
  }
}

/* ============================================
   Reiniciar / cambiar modo
   ============================================ */
function reiniciarJuego() {
  iniciarJuego();
}

function cambiarModo() {
  modo = modo === "en-es" ? "es-en" : "en-es";
  iniciarJuego();
}

/* ============================================
   Fuente
   ============================================ */
function aplicarFuente(valor) {
  document.body.classList.remove("font-caveat", "font-mono");
  if (valor === "caveat") document.body.classList.add("font-caveat");
  if (valor === "mono") document.body.classList.add("font-mono");
}

/* ============================================
   Eventos
   ============================================ */
el.form.addEventListener("submit", comprobarRespuesta);
el.continuar.addEventListener("click", continuarJuego);
el.reiniciar.addEventListener("click", reiniciarJuego);
el.cambiarModo.addEventListener("click", cambiarModo);
el.verPalabras.addEventListener("click", mostrarListaCompleta);
el.verPalabrasFooter.addEventListener("click", mostrarListaCompleta);
el.cerrarRepaso.addEventListener("click", cerrarRepaso);
el.selectFuente.addEventListener("change", (e) => aplicarFuente(e.target.value));

iniciarJuego();
