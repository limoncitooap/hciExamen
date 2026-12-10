document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. NAVEGACIÓN ENTRE LAS 3 VISTAS SIN RECARGAR LA PÁGINA
     ========================================================= */
  const tabButtons = document.querySelectorAll(".tab-btn");
  const viewSections = document.querySelectorAll(".view-section");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");

      // Actualizar estado activo de las pestañas
      tabButtons.forEach((tab) => {
        tab.classList.remove("active");
        tab.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      // Mostrar la vista seleccionada y ocultar las demás
      viewSections.forEach((section) => {
        if (section.id === targetId) {
          section.classList.add("active");
          section.hidden = false;
        } else {
          section.classList.remove("active");
          section.hidden = true;
        }
      });

      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* =========================================================
     2. PANTALLA 1: CORREDORES (RUTAS A PUNTOS NO HABITUALES)
     ========================================================= */
  const btnIniciarV1 = document.getElementById("btn-iniciar-v1");
  const msgVerdeV1 = document.getElementById("msg-verde-v1");

  // Botón principal: se deshabilita y muestra confirmación verde
  btnIniciarV1.addEventListener("click", () => {
    btnIniciarV1.disabled = true;
    btnIniciarV1.textContent = "✅ Ruta en curso";
    msgVerdeV1.classList.remove("hidden");
  });

  // Tarjeta "Sugerido por IA": Aceptar, Editar y Ver búsqueda manual
  const btnIaAceptar = document.getElementById("btn-ia-aceptar");
  const btnIaEditar = document.getElementById("btn-ia-editar");
  const btnIaManual = document.getElementById("btn-ia-manual");
  const v1IaFeedback = document.getElementById("v1-ia-feedback");
  const panelEditarV1 = document.getElementById("panel-editar-v1");
  const panelManualV1 = document.getElementById("panel-manual-v1");

  btnIaAceptar.addEventListener("click", () => {
    panelEditarV1.classList.add("hidden");
    panelManualV1.classList.add("hidden");
    v1IaFeedback.textContent = "✅ Sugerencia aceptada. Los datos de arriba ya están listos para iniciar.";
    v1IaFeedback.classList.remove("hidden");
  });

  btnIaEditar.addEventListener("click", () => {
    panelManualV1.classList.add("hidden");
    v1IaFeedback.classList.add("hidden");
    panelEditarV1.classList.toggle("hidden");
  });

  btnIaManual.addEventListener("click", () => {
    panelEditarV1.classList.add("hidden");
    v1IaFeedback.classList.add("hidden");
    panelManualV1.classList.toggle("hidden");
  });

  // Guardar cambios desde el formulario "Editar"
  const v1Tiempo = document.getElementById("v1-tiempo");
  const v1Distancia = document.getElementById("v1-distancia");
  const v1Agua = document.getElementById("v1-agua");
  const v1RutaNombre = document.getElementById("v1-ruta-nombre");
  const v1IaExplicacion = document.getElementById("v1-ia-explicacion");

  panelEditarV1.addEventListener("submit", (e) => {
    e.preventDefault();
    const nuevoNombre = document.getElementById("input-punto-v1").value.trim();
    const datosSelect = document.getElementById("select-distancia-v1").value.split("|");

    if (nuevoNombre) {
      v1RutaNombre.textContent = nuevoNombre;
    }
    v1Distancia.textContent = datosSelect[0];
    v1Tiempo.textContent = datosSelect[1];
    v1Agua.textContent = datosSelect[2];
    v1IaExplicacion.textContent = "Ruta personalizada según tu distancia elegida, priorizando caminos seguros sin cruces peligrosos.";

    panelEditarV1.classList.add("hidden");
    v1IaFeedback.textContent = "✅ Cambios guardados en tu ruta.";
    v1IaFeedback.classList.remove("hidden");
  });

  // Seleccionar una ruta desde "Ver búsqueda manual"
  const manualItems = document.querySelectorAll(".manual-item");
  manualItems.forEach((item) => {
    item.addEventListener("click", () => {
      v1RutaNombre.textContent = item.getAttribute("data-nombre");
      v1Tiempo.textContent = item.getAttribute("data-tiempo");
      v1Distancia.textContent = item.getAttribute("data-dist");
      v1Agua.textContent = item.getAttribute("data-agua");
      v1IaExplicacion.textContent = "Ruta seleccionada manualmente hacia un punto de entrenamiento sin dirección tradicional.";

      panelManualV1.classList.add("hidden");
      v1IaFeedback.textContent = "✅ Ruta manual cargada correctamente.";
      v1IaFeedback.classList.remove("hidden");
    });
  });

  /* =========================================================
     3. PANTALLA 2: COCHES DE BEBÉ Y EQUIPAJE GRANDE
     ========================================================= */
  const questionChips = document.querySelectorAll(".question-chip");
  const aiRespuestaV2 = document.getElementById("ai-respuesta-v2");

  // 2 preguntas rápidas clicables del Asistente IA
  questionChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      questionChips.forEach((c) => c.classList.remove("selected"));
      chip.classList.add("selected");

      const respuesta = chip.getAttribute("data-answer");
      aiRespuestaV2.innerHTML = `<strong>🤖 Respuesta:</strong> ${respuesta}`;
      aiRespuestaV2.classList.remove("hidden");
    });
  });

  // Confirmación manual antes de guardar
  const checkRestriccionV2 = document.getElementById("check-restriccion-v2");
  const errorCheckV2 = document.getElementById("error-check-v2");
  const btnGuardarV2 = document.getElementById("btn-guardar-v2");
  const msgGuardadoV2 = document.getElementById("msg-guardado-v2");

  btnGuardarV2.addEventListener("click", () => {
    if (!checkRestriccionV2.checked) {
      errorCheckV2.classList.remove("hidden");
      msgGuardadoV2.classList.add("hidden");
      checkRestriccionV2.focus();
      return;
    }

    errorCheckV2.classList.add("hidden");
    msgGuardadoV2.classList.remove("hidden");
    btnGuardarV2.disabled = true;
    btnGuardarV2.textContent = "✅ Ruta accesible guardada";
  });

  checkRestriccionV2.addEventListener("change", () => {
    if (checkRestriccionV2.checked) {
      errorCheckV2.classList.add("hidden");
    }
  });

  // Botón secundario: compartir enlace con aviso de que se copió
  const btnCompartirV2 = document.getElementById("btn-compartir-v2");
  const msgCopiadoV2 = document.getElementById("msg-copiado-v2");

  btnCompartirV2.addEventListener("click", () => {
    const enlaceSimulado = "https://rutafacil.app/ruta-accesible-norte";

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(enlaceSimulado).catch(() => {});
    }

    msgCopiadoV2.classList.remove("hidden");
  });

  /* =========================================================
     4. PANTALLA 3: ADULTOS MAYORES (VOZ + PASO 1 DE 2)
     ========================================================= */
  const indicadorPasoV3 = document.getElementById("indicador-paso-v3");
  const abuelosPaso1 = document.getElementById("abuelos-paso-1");
  const abuelosPaso2 = document.getElementById("abuelos-paso-2");

  const btnVozV3 = document.getElementById("btn-voz-v3");
  const vozChatBox = document.getElementById("voz-chat-box");
  const vozEscuchando = document.getElementById("voz-escuchando");
  const vozResultado = document.getElementById("voz-resultado");

  const textoReconocidoV3 = document.getElementById("texto-reconocido-v3");
  const respuestaVozV3 = document.getElementById("respuesta-voz-v3");

  const btnVozConfirmar = document.getElementById("btn-voz-confirmar");
  const btnVozCorregir = document.getElementById("btn-voz-corregir");
  const panelCorregirV3 = document.getElementById("panel-corregir-v3");

  const destinoFinalV3 = document.getElementById("destino-final-v3");
  const instruccionFinalV3 = document.getElementById("instruccion-final-v3");
  const msgEstadoV3 = document.getElementById("msg-estado-v3");

  const btnVolverV3 = document.getElementById("btn-volver-v3");
  const btnCancelarV3 = document.getElementById("btn-cancelar-v3");

  let destinoActual = "Centro de Salud San José";
  let detalleActual = "Bus directo que te deja frente a la entrada principal. Caminata de solo 40 metros sin gradas.";
  let temporizadorVoz = null;

  // Simular búsqueda por voz
  btnVozV3.addEventListener("click", () => {
    clearTimeout(temporizadorVoz);
    msgEstadoV3.classList.add("hidden");
    panelCorregirV3.classList.add("hidden");

    vozChatBox.classList.remove("hidden");
    vozEscuchando.classList.remove("hidden");
    vozResultado.classList.add("hidden");

    btnVozV3.disabled = true;
    btnVozV3.querySelector("span:last-child").textContent = "Escuchando...";

    temporizadorVoz = setTimeout(() => {
      vozEscuchando.classList.add("hidden");
      vozResultado.classList.remove("hidden");
      btnVozV3.disabled = false;
      btnVozV3.querySelector("span:last-child").textContent = "Volver a hablar";
    }, 1500);
  });

  // Confirmar destino reconocido -> pasa a Paso 2 de 2
  btnVozConfirmar.addEventListener("click", () => {
    msgEstadoV3.classList.add("hidden");
    destinoFinalV3.textContent = `Destino: ${destinoActual}`;
    instruccionFinalV3.textContent = detalleActual;

    abuelosPaso1.classList.add("hidden");
    abuelosPaso2.classList.remove("hidden");
    indicadorPasoV3.textContent = "Paso 2 de 2";
  });

  // Corregir destino -> muestra opciones grandes
  btnVozCorregir.addEventListener("click", () => {
    msgEstadoV3.classList.add("hidden");
    panelCorregirV3.classList.remove("hidden");
    panelCorregirV3.scrollIntoView({ behavior: "smooth" });
  });

  // Elegir un destino grande al corregir
  const destButtons = document.querySelectorAll(".btn-senior-dest");
  destButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      destinoActual = btn.getAttribute("data-destino");
      detalleActual = btn.getAttribute("data-detalle");

      textoReconocidoV3.textContent = `"Quiero ir a ${destinoActual}"`;
      respuestaVozV3.innerHTML = `Encontré el camino más fácil hacia <strong>${destinoActual}</strong>. ${detalleActual}`;

      panelCorregirV3.classList.add("hidden");
      vozChatBox.classList.remove("hidden");
      vozEscuchando.classList.add("hidden");
      vozResultado.classList.remove("hidden");
    });
  });

  // Botón siempre visible: Volver
  btnVolverV3.addEventListener("click", () => {
    msgEstadoV3.classList.add("hidden");

    if (!abuelosPaso2.classList.contains("hidden")) {
      // Si está en Paso 2, regresa al Paso 1
      abuelosPaso2.classList.add("hidden");
      abuelosPaso1.classList.remove("hidden");
      indicadorPasoV3.textContent = "Paso 1 de 2";
    } else if (!panelCorregirV3.classList.contains("hidden")) {
      // Si está corrigiendo, cierra el panel de corrección
      panelCorregirV3.classList.add("hidden");
    } else {
      msgEstadoV3.textContent = "ℹ️ Ya estás en el inicio (Paso 1 de 2). Toca el botón naranja para hablar.";
      msgEstadoV3.classList.remove("hidden");
    }
  });

  // Botón siempre visible: Cancelar (reinicia todo con seguridad)
  btnCancelarV3.addEventListener("click", () => {
    clearTimeout(temporizadorVoz);

    destinoActual = "Centro de Salud San José";
    detalleActual = "Bus directo que te deja frente a la entrada principal. Caminata de solo 40 metros sin gradas.";
    textoReconocidoV3.textContent = '"Quiero ir al Centro de Salud San José sin caminar mucho"';
    respuestaVozV3.innerHTML = 'Encontré un bus directo que te deja en la puerta del <strong>Centro de Salud San José</strong>. Solo caminas media cuadra plana.';

    abuelosPaso2.classList.add("hidden");
    abuelosPaso1.classList.remove("hidden");
    vozChatBox.classList.add("hidden");
    panelCorregirV3.classList.add("hidden");

    btnVozV3.disabled = false;
    btnVozV3.querySelector("span:last-child").textContent = "Buscar por voz";
    indicadorPasoV3.textContent = "Paso 1 de 2";

    msgEstadoV3.textContent = "✖️ Búsqueda cancelada. Puedes empezar de nuevo cuando quieras.";
    msgEstadoV3.classList.remove("hidden");
  });
});