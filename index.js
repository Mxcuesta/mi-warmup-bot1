const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const { askConfirmation } = require('./src/utils');
const { runInstagramWarmup } = require('./src/instagram');
const path = require('path');

// Añadimos el plugin stealth para evitar ser detectados como bot
puppeteer.use(StealthPlugin());

async function main() {
    console.log("=========================================");
    console.log("🤖 Iniciando el Bot de Calentamiento");
    console.log("=========================================\n");

    // Paso de confirmación antes de abrir el navegador y empezar
    await askConfirmation("¿Estás listo para comenzar el calentamiento? Asegúrate de que no haya interrupciones.");
    
    console.log("\nAbriendo el navegador...");

    // Directorio donde se guardarán las cookies y el caché (¡muy importante para evitar baneos!)
    const userDataDir = path.join(__dirname, 'browser_session');

    // Inicializamos el navegador con Puppeteer
    const browser = await puppeteer.launch({
        headless: false, // false para poder ver lo que hace el bot
        defaultViewport: null, // Usa el tamaño de ventana por defecto
        userDataDir: userDataDir, // Persistir sesión
    });

    try {
        const page = await browser.newPage();
        
        // Ejecutar calentamiento de Instagram
        console.log("Empezando calentamiento de Instagram...");
        await runInstagramWarmup(page);
        
        // TODO: Ejecutar calentamiento de LinkedIn
        // console.log("Empezando calentamiento de LinkedIn...");
        // await runLinkedInWarmup(page);

        console.log("\n✅ Calentamiento finalizado con éxito.");
        
    } catch (error) {
        console.error("❌ Ocurrió un error durante el calentamiento:", error);
    } finally {
        // En una ejecución real, podríamos querer mantener el navegador abierto
        // para depurar, pero por defecto lo cerraremos al terminar o fallar.
        console.log("Cerrando el navegador...");
        await browser.close();
    }
}

main().catch(console.error);
