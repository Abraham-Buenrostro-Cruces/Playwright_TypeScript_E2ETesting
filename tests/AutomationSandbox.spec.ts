import { test, Browser, Page, expect } from "@playwright/test";
import { SandboxPage } from "./Pages/SandboxPage";

(async () => {
    let browser: Browser;
    let page: Page;

    test.describe("Acciones en Automation Sandbox", () => {
        test('Click en boton con ID dinamico', async ({page})=> {
            await test.step('Dado que navego a Sandbox de Automation Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Puedo hacer click con el boton dinamico', async () => {
                const botonIDDinamico = page.getByRole('button', {name: 'Hacé click para generar un ID'});
                await botonIDDinamico.click({force: true});
                //para hacer un doble click
                // await botonIDDinamico.dblclick();
                //haciendo click con botton derecho
                // await botonIDDinamico.click({button: 'right'});
                //click sosteniendo una tecla
                // await botonIDDinamico.click({modifiers: ["Control"]});
                await expect(page.getByText('OMG, aparezco después de 3')).toBeVisible();
            })
        })
        //De la siguiente manera podemos llenar campos de texto
        test('Llenando con informacion un campo', async ({ page }) => {
            await test.step('Dado que navego a Sandbox de Automation Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Puedo ingresar texto en el campo un aburrido texto', async () => {
                await expect(page.getByPlaceholder('Ingresá texto'), 'El campo no es editable').toBeEditable();
                await page.getByPlaceholder('Ingresá texto').fill('Ingresando un aburrido texto');
                //simular el escribir letra por letra
                // await page.getByPlaceholder('Ingresá texto').type('Ingresando un aburrido texto');
                //Simular una tecla
                // await page.getByPlaceholder('Ingresá texto').press('Enter');

                //Es un valor el que toma y no es un texto
                // await expect(page.getByPlaceholder('Ingresá texto'), 'El campo no es editable').toHaveText('Ingresando un aburrido texto');
                await expect(page.getByPlaceholder('Ingresá texto'), 'El campo no es editable').toHaveValue('Ingresando un aburrido texto');
            })
        })
        //Ejemplos de trabajo con checkboxes y radio buttons
        test('Puedo seleccionar y deselccionar un checkbox', async ({ page }) => {
            await test.step('Dado que navego a Sandbox de Automation Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('seleccionando y validando checkboxes', async () => {
                
                const sandbox = new SandboxPage(page);

                // await page.getByRole('checkbox', { name: 'Pasta 🍝' }).check();
                await sandbox.chechPasta();
                await expect(sandbox.pastaCheckbox, 'El checkbox no esta seleccionado').toBeChecked();
            })
            await test.step('Deselccionando y validando un checkbox', async () => {
                await page.getByRole('checkbox', { name: 'Pasta 🍝' }).uncheck();
                await expect(page.getByRole('checkbox', { name: 'Pasta 🍝' })).not.toBeChecked();
            })
            
            
        })
        test('Ejemplo para radio buttons', async ({ page }) => {
            await test.step('Dado que navego a Sandbox de Automation Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Utilizando los radio buttons', async () => {
                await page.getByRole('radio', { name: 'Si' }).check();
                await expect(page.getByRole('radio', { name: 'Si'}), 'El radio button no esta seleccionado').toBeChecked();
            })
        })
        //Utilizando dropdowns
        test('Utilizando dropodowns', async ({ page }) => {
            await test.step('Dado que navego a Sandbox de Automation Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Haciendo uso de un dropdown seleccionando un deporte', async () => {
                await page.getByLabel('Dropdown').selectOption('Fútbol');
            })
            await test.step('Validando que el Dropdown contiene valores', async () => {
                const deportes = ['Fútbol','Tennis','Basketball'];
                for (let opcion of deportes){
                    const elemento = await page.$(`select#formBasicSelect > option:is(:text("${opcion}"))`);
                    if(elemento !== null){
                        console.log(`El dropdown contiene la opcion: ${opcion}`);
                    }else{
                        throw new Error(`El dropdown no contiene la opcion: ${opcion}`);
                    }
                }

            })
            
        })
        test('Utilizando dropodowns de tipo boton', async ({ page }) => {
            await test.step('Dado que navego a Sandbox de Automation Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Haciendo uso de un dropdown dias de la semana', async () => {
                await page.getByRole('button', { name: 'Día de la semana' }).click();
                await page.getByRole('link', { name: 'Martes' }).click();

            })
        })

        //Validaciones para tabla estatica
        test('Valido la columna Nombres de la tabla estática', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })

            await test.step('Puedo validar los elementos para la columna Nombre de la tabla estática', async () => {
                const valoresColumnaNombres = await page.$$eval('h2:has-text("Tabla estática") + table tbody tr td:nth-child(2)', elements => elements.map(element => element.textContent));
                const nombresEsperados = ['Messi', 'Ronaldo', 'Mbappe'];
                //Saca una screen y la adjunta aunque el caso pase.
                //await test.info().attach('screenshot', {
                  //  body: await page.screenshot(),
                //    contentType: 'image/png',
                //})
                expect(valoresColumnaNombres).toEqual(nombresEsperados);
            })

        })

        //Validaciones para tabla dinamica
        test('Valido que todos los valores cambian en la tabla dinámica luego de un reload', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })

            await test.step('Valido que los valores cambiaron al hacer un reload a la web', async () => {
                //Creamos un arreglo con todos los valores de la tabla dinámica
                const valoresTablaDinamica = await page.$$eval('h2:has-text("Tabla dinámica") + table tbody tr td', elements => elements.map(element => element.textContent));
                console.log(valoresTablaDinamica);

                //Hacemos una recarga para que cambien los valores
                await page.reload();

                //Creamos un segundo arreglo con los valores luego de la recarga
                const valoresPostReload = await page.$$eval('h2:has-text("Tabla dinámica") + table tbody tr td', elements => elements.map(element => element.textContent));
                console.log(valoresPostReload);

                //Validamos que todos los valores cambiaron para cada celda.
                expect(valoresTablaDinamica).not.toEqual(valoresPostReload);

            })

        })

        //Soft assertions
        test('Ejemplo de Soft Assertions', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Valido que todos los elementos de los checkboxes son los correctos', async () => {
                await expect.soft(page.getByText('Pizza 🍕'), 'No se encontró el elemento Pizza 🍕').toBeVisible();
                await expect.soft(page.getByText('Hamburguesa 🍔'), 'No se encontró el elemento Hamburguesa 🍔').toBeVisible();
                await expect.soft(page.getByText('Pasta 🍝'), 'No se encontró el elemento Pasta 🍝').toBeVisible();
                await expect.soft(page.getByText('Helado 🍧'), 'No se encontró el elemento Helado 🍧').toBeVisible();
                await expect.soft(page.getByText('Torta 🍰'), 'No se encontró el elemento Torta 🍰').toBeVisible();
            })

        })

        //popups
        test('Validando dentro de un popup', async ({ page }) => {
            await test.step('Dado que navego al sandbox', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })

            await test.step('Cuando hago click en el botón popup', async () => {
                await page.getByRole('button', { name: 'Mostrar popup' }).click();
            })
            await test.step('Puedo validar un elemento dentro del popup', async () => {
                await expect(page.getByText('¿Viste? ¡Apareció un Pop-up!')).toHaveText('¿Viste? ¡Apareció un Pop-up!');
                await page.getByRole('button', { name: 'Cerrar' }).click();
            })
        })
        //Para poder subir un archivo
        test('Subiendo un archivo', async ({ page }) => {
            await test.step('Subiendo archivo', async () => {
                await page.getByLabel('Upload your file').setInputFiles('path/your/file.txt');
            })
        })
        //Drag and drop
        test('Utilizando Drag and Drop', async ({ page }) => {
            await test.step('Haciendo uso del drag and drop', async () => {
                await page.getByTestId('DragFrom').dragTo(page.getByTestId('Dragto'));
            })
            
        })
        
        
        
        
    })

})();