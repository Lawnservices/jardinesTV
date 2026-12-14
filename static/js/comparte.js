
async function compartirVideo(boton) {

    const titulo = boton.dataset.titulo;
    const urlVideo = new URL(
        boton.dataset.url,
        window.location.origin
    ).href;

    const datos = {
        title: titulo,
        text: `¡Mira este video en JardinesTV! ${titulo}`,
        url: urlVideo
    };

    try {

        if (navigator.share) {

            await navigator.share(datos);

        } else {

            await navigator.clipboard.writeText(urlVideo);

            alert("¡Enlace del video copiado!");

        }

    } catch (error) {

        if (error.name !== "AbortError") {
            console.error("Error al compartir:", error);
        }

    }

}


// async function compartirVideo() {

//     const url = window.location.href;

//     const datos = {
//         title: "JardinesTV",
//         text: "¡Mira este video en JardinesTV!",
//         url: url
//     };

//     if (navigator.share) {

//         try {
//             await navigator.share(datos);

//         } catch (error) {
//             console.log("Compartir cancelado:", error);
//         }

//     } else {

//         await navigator.clipboard.writeText(url);

//         alert("¡Enlace copiado! Ya puedes compartirlo.");

//     }

// }
