const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const GRID_URL = 'http://localhost:4444'; 

async function createDriver() {
  const options = new chrome.Options();
  options.addArguments('--no-sandbox', '--disable-dev-shm-usage'); 

  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .usingServer(GRID_URL) 
    .build();

  return driver;
}

module.exports = { createDriver };
