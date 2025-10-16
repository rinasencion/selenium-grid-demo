// tests/reliable-chrome-test.js

//Se configura Selenium para comenzar
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

// Dirección del Selenium Grid Hub
const GRID_URL = 'http://localhost:4444';

// Función principal del test
async function runLoginTest() {

// Configuración del navegador
    const options = new chrome.Options();              // Creamos opciones de Chrome
    options.addArguments('--no-sandbox');             // Evita errores de permisos dentro de Docker
    options.addArguments('--disable-dev-shm-usage');  // Ayuda a que el navegador sea más estable


  //Crear el driver de Selenium
  const driver = await new Builder()
    .forBrowser('chrome')          // Indicamos que vamos a usar Chrome
    .setChromeOptions(options)     // Aplicamos las opciones de Chrome
    .usingServer(GRID_URL)         // Conectamos al Selenium Grid
    .build();                      // Construimos el driver


  // Paso 1: Ir a la página de login
  console.log('Iniciando prueba de login en saucedemo...');
  await driver.get('https://www.saucedemo.com/');  // Abrimos la página de Saucedemo

  // Paso 2: Ingresar usuario
  const usernameField = await driver.findElement(By.id('user-name')); // Buscamos el campo usuario
  await usernameField.sendKeys('standard_user');                      // Escribimos el usuario

  // Paso 3: Ingresar contraseña
  const passwordField = await driver.findElement(By.id('password'));   // Buscamos el campo contraseña
  await passwordField.sendKeys('secret_sauce');                        // Escribimos la contraseña
  await driver.sleep(15000);

  // Paso 4: Hacer clic en el botón de login
  const loginButton = await driver.findElement(By.id('login-button')); // Buscamos el botón de login
  await loginButton.click();                                           // Hacemos clic


  // Paso 5: Esperar que cargue la página de inventario
  await driver.wait(until.urlContains('inventory.html'), 5000);        // Espera hasta que la URL contenga "inventory.html"


  // Paso 6: Verificar login exitoso
  const currentUrl = await driver.getCurrentUrl();                     // Obtenemos la URL actual
  if (currentUrl.includes('inventory.html')) {
    console.log('Prueba exitosa: Login correcto');                     // Mensaje si el login fue correcto
  } else {
    console.log('Prueba fallida: No se llegó a la página de inventario'); // Mensaje si falló
  }


  // Paso 7: Mantener navegador abierto unos segundos para ver ejecución en Grid
  await driver.sleep(15000); // Espera 5 segundos antes de cerrar


  // Paso 8: Cerrar navegador
  await driver.quit();        // Cerramos el navegador
}

// Ejecutamos la función principal del test
runLoginTest();
