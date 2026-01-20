
.skip
para sltar una prueba
.only
solo ejecuta este caso de prueba


@Anotacion 
usando esta anotacion podemos mandar ejecutar los casos de prueba que tengan la notacion
npx playwright test --grep @Anotacion

Para ver mi reporte:
npx playwright show-report

Para iniciar nuestro proyecto
npx playwright test

test.fail()
//para que el test pase si falla

test.fixme()
//Lo saltea, hay que arreglarlo

await test.info().attach('screanshot',{
    body: await page.screenshot(),
    contentType: 'image/png'
})

 

npx playwright test --project=name_proyect

npx playwright test --ui

npx playwright codegen www.url.com
