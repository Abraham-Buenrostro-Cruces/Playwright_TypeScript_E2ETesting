import {test, expect, Browser, Page} from '@playwright/test'

(async () => {

    let browser: Browser;
    let page: Page;

    test.describe('Navegacion en www.freerangetesters.com', () => {

        const secciones = [
            {nombre: 'Cursos', url: '**/cursos', titulo: 'Cursos'},
            {nombre: 'Udemy', url: '**/udemy', titulo: 'Udemy'},
            {nombre: 'Recursos', url: '**/recursos', titulo: 'Recursos'},
            {nombre: 'Blog', url: '**/login', titulo: 'Acceder a Free Range Testers'}
            //Podemos agregar más secciones aquí
        ];
    
        for (const seccion of secciones){
            test(`Validando la redireccion a la seccion "${seccion.nombre}"`, async ({page}) => {
                await test.step('Estando en la web principal www.freerangetesters.com', async () => {
                    page.goto('https://www.freerangetesters.com');
                await expect(page).toHaveTitle('Free Range Testers');
                })

                await test.step(`Cuando hago click en "${seccion.nombre}"`, async () => {
                    page.locator('#page_header').getByRole('link', { name: seccion.nombre, exact: true }).click();
                await page.waitForURL(seccion.url);
                })

                await test.step(`Soy redirigido a la seccion de titulo "${seccion.titulo}"`, async () => {
                await expect(page).toHaveTitle(seccion.titulo);
            })

        })
        }
        


    })
}
)();