document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. GENERACIÓN DINÁMICA DE LA ENCUESTA (CONOCIMIENTO DE MODA)
  // ==========================================

  const surveyData = [
    // Historia de la Alta Costura
    { id: "p01", type: "radio", text: "P01. ¿Quién es considerado el 'padre de la alta costura'?", options: ["Charles Frederick Worth", "Cristóbal Balenciaga", "Christian Dior", "Paul Poiret"], required: true },
    { id: "p02", type: "select", text: "P02. ¿En qué año presentó Christian Dior su icónica colección 'New Look'?", options: ["Selecciona un año", "1947", "1955", "1939", "1960"], required: true },
    { id: "p03", type: "radio", text: "P03. ¿Qué diseñadora liberó a la mujer del corsé?", options: ["Coco Chanel", "Jeanne Lanvin", "Elsa Schiaparelli", "Madeleine Vionnet"], required: false },
    { id: "p04", type: "checkbox", text: "P04. Identifica las casas de moda que nacieron en Italia:", options: ["Valentino", "Prada", "Givenchy", "Gucci", "Lanvin"], required: false },
    { id: "p05", type: "radio", text: "P05. ¿Quién inventó el corte al bies (bias cut)?", options: ["Madeleine Vionnet", "Madame Grès", "Cristóbal Balenciaga"], required: false },
    { id: "p06", type: "text", text: "P06. ¿Qué diseñador japonés revolucionó París en los años 80 con su deconstrucción y colores enteros?", required: false },
    { id: "p07", type: "radio", text: "P07. La 'Chambre Syndicale de la Haute Couture' se fundó en:", options: ["París", "Milán", "Londres", "Nueva York"], required: false },
    { id: "p08", type: "radio", text: "P08. ¿A quién se le atribuye la popularización del 'Little Black Dress' (LBD)?", options: ["Hubert de Givenchy", "Coco Chanel", "Elsa Schiaparelli"], required: false },
    { id: "p09", type: "select", text: "P09. El movimiento 'Youthquake' de los años 60 fue promovido por una editora de Vogue llamada:", options: ["Selecciona", "Diana Vreeland", "Anna Wintour", "Grace Coddington", "Francine Crescent"], required: false },
    { id: "p10", type: "radio", text: "P10. Mary Quant es ampliamente reconocida por popularizar qué prenda:", options: ["El esmoquin femenino", "La minifalda", "Los pantalones palazzo"], required: false },

    // Directores Creativos y Diseñadores
    { id: "p11", type: "radio", text: "P11. ¿Quién sucedió a Alexander McQueen como director creativo tras su fallecimiento?", options: ["Sarah Burton", "John Galliano", "Riccardo Tisci"], required: false },
    { id: "p12", type: "select", text: "P12. Karl Lagerfeld fue director creativo de qué casas de moda legendarias al mismo tiempo?", options: ["Selecciona", "Fendi y Chanel", "Dior y Givenchy", "Balmain y Chloé"], required: false },
    { id: "p13", type: "text", text: "P13. ¿Qué diseñador belga fundó una marca epónima y se le asocia a los 'Siete de Amberes' aunque no formaba parte oficial?", required: false },
    { id: "p14", type: "radio", text: "P14. ¿Quién es el creador del 'Le Smoking', el esmoquin para mujer (1966)?", options: ["Yves Saint Laurent", "Giorgio Armani", "Cristóbal Balenciaga"], required: false },
    { id: "p15", type: "radio", text: "P15. ¿Qué diseñador introdujo el estilo 'grunge' a la moda de pasarela en 1992 para Perry Ellis?", options: ["Marc Jacobs", "Tom Ford", "Calvin Klein"], required: false },
    { id: "p16", type: "checkbox", text: "P16. Selecciona a los diseñadores que han sido directores creativos de Dior:", options: ["John Galliano", "Raf Simons", "Maria Grazia Chiuri", "Hedi Slimane", "Pierpaolo Piccioli"], required: false },
    { id: "p17", type: "radio", text: "P17. El renacimiento de Gucci en los años 90 (Sex Sells) fue orquestado por:", options: ["Tom Ford", "Alessandro Michele", "Frida Giannini"], required: false },
    { id: "p18", type: "select", text: "P18. Miuccia Prada tiene un doctorado en:", options: ["Selecciona", "Ciencias Políticas", "Historia del Arte", "Literatura Francesa", "Sociología"], required: false },
    { id: "p19", type: "radio", text: "P19. Phoebe Philo definió el minimalismo contemporáneo durante su paso por la casa:", options: ["Celine", "Jil Sander", "Bottega Veneta"], required: false },
    { id: "p20", type: "text", text: "P20. ¿Qué diseñador español contemporáneo lanzó una colección famosa llamada 'Léxicon' y vistió a Zendaya como una armadura?", required: false },

    // Vocabulario y Términos Técnicos
    { id: "p21", type: "radio", text: "P21. ¿Qué significa el término 'Prêt-à-porter'?", options: ["Lista para llevar", "Hecho a medida", "Corte asimétrico"], required: false },
    { id: "p22", type: "radio", text: "P22. Un 'Atelier' se refiere a:", options: ["La pasarela", "El taller del diseñador", "Una colección efímera"], required: false },
    { id: "p23", type: "select", text: "P23. ¿Cuál es la definición correcta de 'Toile'?", options: ["Selecciona", "Versión de prueba en algodón de una prenda", "Un tipo de encaje francés", "Una técnica de bordado"], required: false },
    { id: "p24", type: "radio", text: "P24. El término 'Trompe l\'œil' en moda significa:", options: ["Ilusión óptica", "Costura invisible", "Bordado de perlas"], required: false },
    { id: "p25", type: "text", text: "P25. ¿Cómo se le llama a quien confecciona sombreros para la alta moda?", required: false },
    { id: "p26", type: "checkbox", text: "P26. ¿Qué términos refieren a siluetas de prendas?", options: ["Silueta A", "Corte Imperio", "Drapeado", "Jacquard", "Peplum"], required: false },
    { id: "p27", type: "radio", text: "P27. ¿Qué es un 'Boutonnière'?", options: ["Un ojal o decoración floral en la solapa", "Un tipo de falda cruzada", "Una técnica para teñir la seda"], required: false },
    { id: "p28", type: "select", text: "P28. 'Sartorial' proviene del latín 'sartor' y hace referencia a:", options: ["Selecciona", "Sastrería y confección masculina", "Zapatos artesanales", "Ropa interior de lujo"], required: false },
    { id: "p29", type: "radio", text: "P29. ¿El 'Lujo Silencioso' o 'Stealth Wealth' se caracteriza por...?", options: ["Logos imperceptibles y altísima calidad", "Exuberancia y cristales Swarovski", "Colores neón disruptivos"], required: false },
    { id: "p30", type: "radio", text: "P30. 'Avant-Garde' en la moda se traduce como un estilo:", options: ["Vanguardista y experimental", "Clásico y conservador", "Inspirado en los años 20"], required: false },

    // Materiales y Construcción
    { id: "p31", type: "select", text: "P31. ¿Qué animal produce la fibra tradicional del Cachemir (Cashmere)?", options: ["Selecciona", "Cabra (Capra hircus)", "Oveja Merina", "Llama", "Gusano de Seda"], required: false },
    { id: "p32", type: "radio", text: "P32. El tejido 'Tweed' es el ADN inseparable de la casa:", options: ["Chanel", "Saint Laurent", "Balenciaga"], required: false },
    { id: "p33", type: "radio", text: "P33. ¿Qué estampado popularizó Emilio Pucci en los años 60?", options: ["Geométricos y psicodélicos coloridos", "Pata de gallo", "Animal print (Leopardo)"], required: false },
    { id: "p34", type: "checkbox", text: "P34. Selecciona telas que provienen de la seda:", options: ["Charmeuse", "Twill", "Gasa (Chiffon)", "Denim", "Lino"], required: false },
    { id: "p35", type: "text", text: "P35. ¿Cómo se llama la técnica tradicional de plisado patentada en 1993 por Issey Miyake?", required: false },
    { id: "p36", type: "radio", text: "P36. Un tejido 'Jacquard' se diferencia en que:", options: ["El patrón se teje en la tela, no se estampa", "Es 100% sintético", "Se usa solo para bufandas"], required: false },
    { id: "p37", type: "radio", text: "P37. ¿Qué casa de lujo es mundialmente reconocida por su gabardina resistente al agua y forro a cuadros?", options: ["Burberry", "Aquascutum", "Barbour"], required: false },
    { id: "p38", type: "select", text: "P38. El calzado de suela roja fue introducido por primera vez en 1992 por:", options: ["Selecciona", "Christian Louboutin", "Manolo Blahnik", "Jimmy Choo", "Roger Vivier"], required: false },
    { id: "p39", type: "radio", text: "P39. El término 'Denim' es una contracción que rinde homenaje a la ciudad de su origen:", options: ["De Nîmes (Francia)", "Den Haag (Países Bajos)", "Denver (USA)"], required: false },
    { id: "p40", type: "radio", text: "P40. El cuero 'Saffiano', resistente y texturizado, fue inventado e introducido por:", options: ["Mario Prada", "Thierry Hermès", "Guccio Gucci"], required: false },

    // Eventos, Cultura y Actualidad
    { id: "p41", type: "radio", text: "P41. La Gala del Met se celebra anualmente en:", options: ["Nueva York", "París", "Milán"], required: false },
    { id: "p42", type: "select", text: "P42. ¿Quién es el actual editor jefe de Vogue USA desde 1988?", options: ["Selecciona", "Anna Wintour", "Edward Enninful", "Carine Roitfeld"], required: false },
    { id: "p43", type: "radio", text: "P43. ¿Qué ciudad no forma parte del 'Big Four' (Las 4 grandes capitales de la moda)?", options: ["Berlín", "París", "Londres", "Nueva York", "Milán"], required: false },
    { id: "p44", type: "checkbox", text: "P44. ¿Qué casas de moda pertenecen al conglomerado LVMH?", options: ["Dior", "Louis Vuitton", "Givenchy", "Gucci", "Balenciaga"], required: false },
    { id: "p45", type: "text", text: "P45. ¿El Premio LVMH para Jóvenes Diseñadores de Moda (LVMH Prize) busca celebrar a...?", required: false },
    { id: "p46", type: "radio", text: "P46. ¿A qué se debe la fascinación de Schiaparelli por insectos y anatomía (ej: vestido langosta)?", options: ["Su asociación con artistas surrealistas como Dalí", "Su estudio de biología", "Moda egipcia antigua"], required: false },
    { id: "p47", type: "radio", text: "P47. 'Antwerp Six' (Los Seis de Amberes) fue un grupo de diseñadores vanguardistas originarios de:", options: ["Bélgica", "Países Bajos", "Alemania"], required: false },
    { id: "p48", type: "radio", text: "P48. ¿Quién fue la musa inquebrantable de Hubert de Givenchy?", options: ["Audrey Hepburn", "Marilyn Monroe", "Grace Kelly"], required: false },
    { id: "p49", type: "select", text: "P49. En 2023, ¿quién asumió el papel de Director Creativo de Men's en Louis Vuitton?", options: ["Selecciona", "Pharrell Williams", "Virgil Abloh", "Kim Jones", "Matthew M. Williams"], required: false },
    { id: "p50", type: "textarea", text: "P50. En tus palabras, ¿por qué crees que la moda se considera una forma de arte y no solo vestimenta?", required: false },
  ];

  const surveyContainer = document.getElementById("survey-container");

  surveyData.forEach((q) => {
    const div = document.createElement("div");
    div.className = "survey-question";
    div.id = `container-${q.id}`;

    let innerHTML = `<label class="question-text" for="${q.id}">${q.text} ${q.required ? "*" : ""}</label>`;
    innerHTML += `<div class="options-container">`;

    if (q.type === "text") {
      innerHTML += `<input type="text" id="${q.id}" name="${q.id}" placeholder="Tu respuesta..." ${q.required ? "required" : ""}>`;
    } else if (q.type === "textarea") {
      innerHTML += `<textarea id="${q.id}" name="${q.id}" placeholder="Escribe aquí..." ${q.required ? "required" : ""}></textarea>`;
    } else if (q.type === "select") {
      innerHTML += `<select id="${q.id}" name="${q.id}" ${q.required ? "required" : ""}>`;
      q.options.forEach((opt, idx) => {
        innerHTML += `<option value="${idx === 0 ? "" : opt}">${opt}</option>`;
      });
      innerHTML += `</select>`;
    } else if (q.type === "radio") {
      q.options.forEach((opt, idx) => {
        innerHTML += `<div class="radio-option">
                                <input type="radio" id="${q.id}_${idx}" name="${q.id}" value="${opt}" ${q.required ? "required" : ""}>
                                <label for="${q.id}_${idx}">${opt}</label>
                              </div>`;
      });
    } else if (q.type === "checkbox") {
      q.options.forEach((opt, idx) => {
        innerHTML += `<div class="checkbox-option">
                                <input type="checkbox" id="${q.id}_${idx}" name="${q.id}[]" value="${opt}">
                                <label for="${q.id}_${idx}">${opt}</label>
                              </div>`;
      });
    }

    innerHTML += `</div>`;
    if (q.required) {
      innerHTML += `<span class="error-message" id="error-${q.id}"></span>`;
    }
    div.innerHTML = innerHTML;
    surveyContainer.appendChild(div);
  });

  // ==========================================
  // 2. LÓGICA DE VALIDACIÓN DEL FORMULARIO
  // ==========================================

  const form = document.getElementById("luxuryForm");
  const btnSubmit = document.getElementById("btnSubmit");
  const terms = document.getElementById("terms");

  // Validaciones simplificadas solo para términos
  function validateTerms() {
    if (!terms.checked) {
      document.getElementById("error-terms").innerText = "Debes aceptar los Términos y Condiciones.";
      return false;
    } else {
      document.getElementById("error-terms").innerText = "";
      return true;
    }
  }

  // Validar preguntas dinámicas requeridas
  function validateSurvey() {
    let isSurveyValid = true;
    surveyData.forEach((q) => {
      if (q.required) {
        let isValid = false;
        if (q.type === "text" || q.type === "textarea" || q.type === "select") {
          const el = document.getElementById(q.id);
          if (el && el.value.trim() !== "") isValid = true;

          if (!isValid && el) {
            el.classList.add("invalid");
            document.getElementById(`error-${q.id}`).innerText = "Este campo es obligatorio.";
            isSurveyValid = false;
          } else if (el) {
            el.classList.remove("invalid");
            el.classList.add("valid");
            document.getElementById(`error-${q.id}`).innerText = "";
          }
        } else if (q.type === "radio") {
          const radios = document.getElementsByName(q.id);
          for (let radio of radios) {
            if (radio.checked) isValid = true;
          }
          if (!isValid) {
            document.getElementById(`error-${q.id}`).innerText = "Selecciona una opción.";
            isSurveyValid = false;
          } else {
            document.getElementById(`error-${q.id}`).innerText = "";
          }
        }
      }
    });
    return isSurveyValid;
  }

  function checkFormValidity() {
    const vTerms = validateTerms();
    const vSurvey = validateSurvey();

    if (vTerms && vSurvey) {
      btnSubmit.disabled = false;
    } else {
      btnSubmit.disabled = true;
    }
  }

  // Listeners
  terms.addEventListener("change", () => {
    validateTerms();
    checkFormValidity();
  });

  surveyContainer.addEventListener("change", () => {
    checkFormValidity();
  });
  surveyContainer.addEventListener("input", () => {
    checkFormValidity();
  });

  // Handler de Envío
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (btnSubmit.disabled) {
      return;
    }

    // Simular envío
    btnSubmit.innerText = "Enviando...";
    btnSubmit.disabled = true;

    // Recolectar respuestas para enviarlas al backend (PHP)
    let respuestasBackend = [];

    surveyData.forEach(q => {
      let respuesta = "Sin respuesta";
      if (q.type === "text" || q.type === "textarea" || q.type === "select") {
        const el = document.getElementById(q.id);
        if (el && el.value.trim() !== "") {
          respuesta = el.value.trim();
        }
      } else if (q.type === "radio") {
        const radios = document.getElementsByName(q.id);
        for (let radio of radios) {
          if (radio.checked) {
            respuesta = radio.value;
            break;
          }
        }
      } else if (q.type === "checkbox") {
        const checkboxes = document.getElementsByName(`${q.id}[]`);
        let selected = [];
        for (let cb of checkboxes) {
          if (cb.checked) {
            selected.push(cb.value);
          }
        }
        if (selected.length > 0) {
          respuesta = selected.join(", ");
        }
      }
      respuestasBackend.push({
        pregunta: q.text,
        valor: respuesta
      });
    });

    // Enviar datos vía fetch a PHP
    fetch("guardar_encuesta.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ respuestas: respuestasBackend })
    })
    .then(response => response.json())
    .then(data => {
      if(data.status === 'success') {
        const successMessage = document.getElementById("success-message");
        successMessage.innerText = data.message;
        successMessage.classList.remove("hidden");
        successMessage.classList.add("success");
        successMessage.classList.remove("error");
      } else {
        throw new Error(data.message || "Error al procesar la encuesta.");
      }
    })
    .catch(error => {
      console.error('Error:', error);
      const successMessage = document.getElementById("success-message");
      successMessage.innerText = error.message || "Hubo un problema de conexión al guardar los datos.";
      successMessage.classList.remove("hidden");
      successMessage.classList.add("error");
      successMessage.classList.remove("success");
    })
    .finally(() => {
      btnSubmit.innerText = "Enviar Respuestas";
      btnSubmit.disabled = false;
      form.reset();

      // Limpiar clases visuales
      const allInputs = form.querySelectorAll(".valid, .invalid");
      allInputs.forEach((i) => {
        i.classList.remove("valid");
        i.classList.remove("invalid");
      });

      // Scroll al éxito
      document.getElementById("success-message").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Handler Reset
  document.getElementById("btnReset").addEventListener("click", () => {
    setTimeout(() => {
      const allInputs = form.querySelectorAll(".valid, .invalid");
      allInputs.forEach((i) => {
        i.classList.remove("valid");
        i.classList.remove("invalid");
      });
      const allErrors = form.querySelectorAll(".error-message");
      allErrors.forEach((e) => (e.innerText = ""));
      btnSubmit.disabled = true;
      document.getElementById("success-message").classList.add("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);
  });
});
