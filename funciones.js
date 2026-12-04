
/* ==========================================
   INVITACIÓN DE GRADUACIÓN 2026
   FUNCIONES PRINCIPALES
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // ELEMENTOS PRINCIPALES
    // ======================================

    const contenedor = document.getElementById("contenedor");
    const paginas = document.querySelectorAll(".pagina");

    const anterior = document.getElementById("anterior");
    const siguiente = document.getElementById("siguiente");
    const indicador = document.getElementById("indicadorPagina");
    const progreso = document.getElementById("progreso");

    const botonAsistencia =
        document.getElementById("marcarAsistencia") ||
        document.getElementById("btnAsistencia");

    const mensajeAsistencia =
        document.getElementById("mensajeAsistencia") ||
        document.querySelector(".agradecimiento");

    // ======================================
    // MÚSICA POR PÁGINAS
    // ======================================

    const musicaPrimera = document.getElementById("musicaPrimera");
    const musicaSegunda = document.getElementById("musicaSegunda");

    if (musicaPrimera) musicaPrimera.volume = 0.5;
    if (musicaSegunda) musicaSegunda.volume = 0.5;

    let musicaIniciada = false;
    let paginaActual = 0;

    const totalPaginas = paginas.length;

    function actualizarMusicaPorPagina(numero) {

        // Páginas 1, 2, 3 y 4
        if (numero <= 3) {

            if (musicaSegunda) musicaSegunda.pause();

            if (musicaPrimera && musicaPrimera.paused) {
                musicaPrimera.play().catch(error =>
                    console.log("No se pudo reproducir la primera canción:", error)
                );
            }

        }

        // Página 5
        else if (numero === 4) {

            if (musicaPrimera) musicaPrimera.pause();

            if (musicaSegunda && musicaSegunda.paused) {
                musicaSegunda.play().catch(error =>
                    console.log("No se pudo reproducir la segunda canción:", error)
                );
            }

        }
    }

    // Iniciar música con la primera interacción
    document.addEventListener("pointerdown", function iniciarMusica() {

        musicaIniciada = true;
        actualizarMusicaPorPagina(paginaActual);

    }, { once: true });

    // ======================================
    // MOSTRAR PÁGINA
    // ======================================

    function mostrarPagina(numero) {

        if (numero < 0 || numero >= totalPaginas) return;

        paginas.forEach((pagina, indice) => {
            pagina.classList.toggle("activa", indice === numero);
        });

        paginaActual = numero;

        if (musicaIniciada) {
            actualizarMusicaPorPagina(numero);
        }

        if (contenedor) {
            contenedor.classList.toggle("portada-activa", numero === 0);
        }

        if (anterior) anterior.disabled = numero === 0;

        if (siguiente) {
            siguiente.disabled = numero === totalPaginas - 1;
        }

        const navegacion = document.querySelector(".navegacion");

        if (navegacion) {
            navegacion.classList.toggle(
                "mostrar-navegacion",
                numero === totalPaginas - 1
            );
        }

        if (indicador) {
            indicador.textContent = `${numero + 1} / ${totalPaginas}`;
        }

        if (progreso && totalPaginas > 0) {
            progreso.style.width =
                `${((numero + 1) / totalPaginas) * 100}%`;
        }
    }

    // ======================================
    // BOTONES DE NAVEGACIÓN
    // ======================================

    if (siguiente) {
        siguiente.addEventListener("click", () => {
            mostrarPagina(paginaActual + 1);
        });
    }

    if (anterior) {
        anterior.addEventListener("click", () => {
            mostrarPagina(paginaActual - 1);
        });
    }

    // ======================================
    // DESCUBRIR INVITACIÓN
    // ======================================

    document.querySelectorAll("[data-ir]").forEach(boton => {

        boton.addEventListener("click", () => {
            const destino = Number(boton.dataset.ir);
            mostrarPagina(destino);
        });

    });

    // ======================================
    // VOLVER AL INICIO
    // ======================================

    document.querySelectorAll(".reiniciar").forEach(boton => {

        boton.addEventListener("click", () => {
            mostrarPagina(0);
        });

    });

    // ======================================
    // NAVEGACIÓN CON TECLADO
    // ======================================

    document.addEventListener("keydown", evento => {

        if (evento.key === "ArrowRight" && !evento.repeat) {
            mostrarPagina(paginaActual + 1);
        }

        if (evento.key === "ArrowLeft" && !evento.repeat) {
            mostrarPagina(paginaActual - 1);
        }

    });

    // ======================================
    // DESLIZAMIENTO TÁCTIL
    // ======================================

    if (contenedor) {

        let inicioX = 0;
        let inicioY = 0;

        contenedor.addEventListener("touchstart", evento => {
            inicioX = evento.changedTouches[0].screenX;
            inicioY = evento.changedTouches[0].screenY;
        }, { passive: true });

        contenedor.addEventListener("touchend", evento => {

            const finalX = evento.changedTouches[0].screenX;
            const finalY = evento.changedTouches[0].screenY;

            const diferenciaX = finalX - inicioX;
            const diferenciaY = finalY - inicioY;

            if (
                Math.abs(diferenciaX) > 70 &&
                Math.abs(diferenciaX) > Math.abs(diferenciaY)
            ) {
                if (diferenciaX < 0) {
                    mostrarPagina(paginaActual + 1);
                } else {
                    mostrarPagina(paginaActual - 1);
                }
            }

        }, { passive: true });
    }

    // ======================================
    // CALENDARIO DE CELEBRACIONES
    // ======================================

    function descargarCalendario() {

        const eventos = [
            {
                nombre: "CEREMONIA DE GRADUACIÓN 2026",
                inicio: "20261225T150000Z",
                fin: "20261225T170000Z",
                descripcion:
                    "Ceremonia de graduación 2026. Una etapa que culmina, un sueño que comienza."
            },
            {
                nombre: "FIESTA DE PROMOCIÓN 2026",
                inicio: "20261227T010000Z",
                fin: "20261227T050000Z",
                descripcion:
                    "Fiesta de promoción 2026. Celebremos juntos este momento especial."
            }
        ];

        let contenido = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "PRODID:-//Graduacion 2026//UNDAC//ES",
            "CALSCALE:GREGORIAN",
            "METHOD:PUBLISH",
            "BEGIN:VTIMEZONE",
            "TZID:America/Lima",
            "BEGIN:STANDARD",
            "DTSTART:19700101T000000",
            "TZOFFSETFROM:-0500",
            "TZOFFSETTO:-0500",
            "TZNAME:PET",
            "END:STANDARD",
            "END:VTIMEZONE"
        ];

        eventos.forEach((evento, indice) => {

            contenido.push(
                "BEGIN:VEVENT",
                `UID:graduacion-2026-${indice}@undac.local`,
                `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
                `DTSTART:${evento.inicio}`,
                `DTEND:${evento.fin}`,
                `SUMMARY:${evento.nombre}`,
                `DESCRIPTION:${evento.descripcion}`,
                "LOCATION:Cerro de Pasco - Ibiza Local",
                "BEGIN:VALARM",
                "TRIGGER:-PT60M",
                "ACTION:DISPLAY",
                "DESCRIPTION:Recordatorio de celebración",
                "END:VALARM",
                "END:VEVENT"
            );

        });

        contenido.push("END:VCALENDAR");

        const archivo = new Blob(
            [contenido.join("\r\n")],
            { type: "text/calendar;charset=utf-8" }
        );

        const enlace = document.createElement("a");

        enlace.href = URL.createObjectURL(archivo);
        enlace.download = "Graduacion_Promocion_2026.ics";

        document.body.appendChild(enlace);
        enlace.click();
        document.body.removeChild(enlace);

        setTimeout(() => {
            URL.revokeObjectURL(enlace.href);
        }, 1000);
    }

    // ======================================
    // CONFIRMACIÓN DE ASISTENCIA
    // ======================================

    if (botonAsistencia) {

        botonAsistencia.addEventListener("click", () => {

            if (mensajeAsistencia) {
                mensajeAsistencia.textContent =
                    "¡Gracias por acompañarnos! Descarga tu calendario.";
            }

            botonAsistencia.textContent = "✓ ASISTENCIA CONFIRMADA";
            botonAsistencia.classList.add("confirmado");
            botonAsistencia.disabled = true;

            descargarCalendario();
        });
    }

    // ======================================
    // PÁGINA MUSICAL Y CHISPAS
    // ======================================

    const botonMusica = document.getElementById("reproducirMusica");
    const videoMusical = document.getElementById("videoMusical");
    const youtube = document.getElementById("youtubeGraduacion");

    if (botonMusica && videoMusical && youtube) {

        botonMusica.addEventListener("click", () => {

            if (!youtube.src) {
                youtube.src =
                    "https://www.youtube.com/embed/ID-iJOw9rLo?autoplay=1&rel=0";

                videoMusical.classList.add("activo");
                botonMusica.textContent = "♫ REPRODUCIENDO";

            } else {

                videoMusical.classList.toggle("activo");

                botonMusica.textContent =
                    videoMusical.classList.contains("activo")
                    ? "♫ REPRODUCIENDO"
                    : "▶ MOSTRAR MÚSICA";
            }
        });
    }

    const contenedorChispas =
        document.getElementById("particulasGraduacion");

    if (contenedorChispas) {

        for (let i = 0; i < 35; i++) {

            const chispa = document.createElement("span");

            chispa.className = "chispa";
            chispa.textContent = Math.random() > 0.5 ? "✦" : "✧";

            chispa.style.left = Math.random() * 100 + "%";
            chispa.style.animationDuration = (4 + Math.random() * 6) + "s";
            chispa.style.animationDelay = (Math.random() * 6) + "s";
            chispa.style.fontSize = (8 + Math.random() * 13) + "px";

            contenedorChispas.appendChild(chispa);
        }
    }

    // ======================================
    // GALERÍA INTERACTIVA - FOTOGRAFÍAS
    // ======================================

    const fotosGaleria =
        document.querySelectorAll(".foto-clickeable");

    const ventanaFoto =
        document.getElementById("ventanaFoto");

    const nombreFoto =
        document.getElementById("nombreFoto");

    const fotoAmpliada =
        document.getElementById("fotoAmpliada");

    const cerrarFoto =
        document.getElementById("cerrarFoto");

    if (ventanaFoto && nombreFoto && fotoAmpliada && cerrarFoto) {

        // ABRIR FOTOGRAFÍA
        fotosGaleria.forEach(elemento => {

            elemento.addEventListener("click", () => {

                const imagen = elemento.querySelector("img");

                if (!imagen) return;

                nombreFoto.textContent =
                    elemento.dataset.nombre || imagen.alt;

                fotoAmpliada.src = imagen.src;
                fotoAmpliada.alt = imagen.alt;

                ventanaFoto.classList.add("activa");
                document.body.style.overflow = "hidden";
            });
        });

        // CERRAR VENTANA
        function cerrarVentana() {

            ventanaFoto.classList.remove("activa");
            document.body.style.overflow = "";
            fotoAmpliada.src = "";
        }

        cerrarFoto.addEventListener("click", cerrarVentana);

        // CERRAR AL TOCAR FUERA
        ventanaFoto.addEventListener("click", evento => {

            if (evento.target === ventanaFoto) {
                cerrarVentana();
            }
        });

        // CERRAR CON ESCAPE
        document.addEventListener("keydown", evento => {

            if (evento.key === "Escape") {
                cerrarVentana();
            }
        });

    } else {
        console.error(
            "Galería: falta uno o más elementos del HTML del visor de fotografías."
        );
    }

    // ======================================
// BOTÓN V - VOLVER AL INICIO
// ======================================

window.volverAlInicio = function () {

    const video = document.getElementById("videoGraduacion");

    if (video) {
        video.pause();
        video.currentTime = 0;
    }

    // Regresar a la primera página
    mostrarPagina(0);
};


// ======================================
// BOTÓN S - SALIR
// ======================================

window.salirTarjeta = function () {

    const video = document.getElementById("videoGraduacion");

    if (video) {
        video.pause();
    }

    if (confirm("¿Deseas salir de la tarjeta de graduación?")) {
        window.close();

        // Si el navegador impide cerrar la ventana,
        // la tarjeta permanecerá abierta.
    }
};

// ======================================
// MODAL DE SALIDA
// ======================================

window.salirTarjeta = function () {
    const modal = document.getElementById("modalSalir");

    if (modal) {
        modal.classList.add("activa");
    }
};

// BOTÓN SÍ
window.confirmarSalida = function () {
    const video = document.getElementById("videoGraduacion");

    if (video) {
        video.pause();
    }

    window.close();

    // Si el navegador no permite cerrar la pestaña,
    // se mostrará una alternativa.
    setTimeout(() => {
        if (!window.closed) {
            alert("Puedes cerrar esta pestaña desde tu navegador.");
        }
    }, 300);
};

// BOTÓN NO
window.cancelarSalida = function () {
    const modal = document.getElementById("modalSalir");

    if (modal) {
        modal.classList.remove("activa");
    }
};

const paginaVideo = document.querySelector(".pagina-video");
const videoGraduacion = document.getElementById("videoGraduacion");

function reproducirVideoGraduacion() {
    if (paginaVideo && paginaVideo.classList.contains("activa")) {
        videoGraduacion.muted = true;
        videoGraduacion.play().catch(error => {
            console.log("No se pudo iniciar el video:", error);
        });
    } else {
        videoGraduacion.pause();
    }
}

    // ======================================
    // INICIAR INVITACIÓN
    // ======================================

    if (totalPaginas > 0) {
        mostrarPagina(0);
    }

});