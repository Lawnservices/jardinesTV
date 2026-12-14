
async function compartirVideo() {

    const url = window.location.href;

    const datos = {
        title: "JardinesTV",
        text: "¡Mira este video en JardinesTV!",
        url: url
    };

    if (navigator.share) {

        try {
            await navigator.share(datos);

        } catch (error) {
            console.log("Compartir cancelado:", error);
        }

    } else {

        await navigator.clipboard.writeText(url);

        alert("¡Enlace copiado! Ya puedes compartirlo.");

    }

}
