# Pruebas de ObraPro

## Pruebas automáticas

Se corren con `bash pruebas/ejecutar.sh` (necesita Node.js, Playwright con Chromium y Python). Usan un navegador Chromium de escritorio, **no** la tablet real.

| Archivo | Comprobaciones | Qué cubre |
| --- | --- | --- |
| `test_calc.js` | 143 | Fórmulas: superficies (rectangular, irregular, cm, pies), perímetro, muros, dinero en centavos, desperdicio, indirectos, utilidad, IVA, lectura de precios y porcentajes, resumen de cobros y gastos, listas de materiales y de mano de obra, materiales por presentación (cubetas, bultos), varias medidas sumadas, gasto contra avance y etapas con peso del presupuesto. |
| `e2e.js` | 31 | Proyectos, espacios, validaciones, borrador, archivar, eliminar en cascada, copia y restauración básica, sin conexión. |
| `design.js` | 36 | Diseño, responsive, animaciones, íconos, manifiesto y caché del Service Worker. |
| `splash.js` | 22 | Pantalla de bienvenida y logo. |
| `fotos-test.js` | 85 | Fotos: carga, compresión, orientación, galería, dibujo de medidas con ratón y toque, deshacer, guardar imagen. |
| `presupuesto-test.js` | 90 | Catálogo, conceptos, cantidades medida/estimada/confirmada, presupuesto, IVA con confirmación, caso de referencia $10,792.73. |
| `seguimiento-test.js` | 48 | Actualización de la base vieja sin perder datos, pagos, gastos, bitácora con fotos, resumen financiero, estado de pagos en el reporte (sin gastos), copia y borrado en cascada. |
| `avance-test.js` | 13 | Enviar avance al cliente: selección de entradas, PDF de avance (con y sin medidas), compartir fotos como archivos, entradas sin fotos, sin pagos ni gastos. |
| `croquis-test.js` | 35 | Croquis: geometría (cm→m, irregular, imán, acomodo sin encimar), arrastre y teclado, puertas y ventanas con validación, girar, PDF e imagen, opción en el reporte, celular y tablet. |
| `croquis2-test.js` | 37 | Elementos del croquis: catálogo de 25, agregar, nota, editar tamaño y texto, duplicar, borrar, arrastre, teclado, zoom, desplazar, pellizco, guardado, PDF y respaldo. |
| `contrato-test.js` | 25 | Pestaña Contrato: datos guardados, validación del monto, PDF del contrato (sin utilidad ni costos), PDF de la orden de trabajo (sin precios al cliente), copia de seguridad y celular/tablet. |
| `etapas-test.js` | 26 | Pestaña Avances: promedio ponderado, semanas (lunes a domingo), etapas sugeridas, validación, cerrar y actualizar semana, PDF sin dinero, copia de seguridad y celular/tablet. |
| `semanal-test.js` | 32 | Reporte semanal: dos opciones en Reporte, semana lunes a domingo, avance antes/ahora, bitácora y fotos de la semana, pagos opcionales, sin gastos, semana sin cerrar o vacía, copia de seguridad y celular/tablet. |
| `listas-test.js` | 32 | Listas de materiales y mano de obra: cantidades con desperdicio, piezas redondeadas, totales, agrupación, copiar texto, PDF (1 y varias páginas), celular y tablet. |
| `reporte-test.js` | 56 | Datos y firmas, selección de espacios, contenido del reporte, PDF propio y por impresión, tablet y celular. |
| `backup-test.js` | 24 | Copia con 40 fotos (7 MB): ida y vuelta idéntica byte a byte, archivos dañados, copia vieja, registros inválidos. |
| `tabla-ancho.js` | 12 | La tabla de conceptos cabe completa en cada tamaño de pantalla. |

**Total: 694 comprobaciones, todas correctas** en la última corrida.

### Versión 1.13.0

Las pruebas de navegador (`listas-test.js`, `presupuesto-test.js`, `seguimiento-test.js`) se ajustaron a los cambios, pero no se pudieron correr porque Chromium no se pudo instalar en el equipo de desarrollo. En su lugar se corrió una prueba que abre la app completa en un navegador simulado (jsdom) con una obra de ejemplo: **54 de 54 revisiones correctas** (corrección del catálogo viejo, varias medidas, lista para comprar, etapas con peso, gasto contra avance, anticipo, forma de pago y fechas del contrato, reporte y PDFs).

### Problemas que las pruebas encontraron y se corrigieron

- Una restauración con un registro de identificador inválido **borraba los datos actuales** y luego fallaba. Ahora todo se valida antes y cualquier error cancela la operación completa.
- Una copia sin sección de datos provocaba un error en pantalla; ahora se rechaza con un aviso.
- Restaurar una copia con fotos incompletas no avisaba; ahora dice cuántas no se recuperaron.
- El PDF por impresión salía con fondo oscuro en los márgenes.
- El PDF propio mostraba un texto técnico bajo las celdas de las tablas.
- Pantallas con desbordes horizontales en celular y tablet, y columna Subtotal oculta en tablet horizontal.

## Lo que NO se ha probado

Todo lo que depende del equipo real. Esta lista es para revisarla en la Huawei MatePad 11.5 (HarmonyOS 4.3, con teclado físico):

- [ ] Instalar la app desde el navegador y abrirla desde el ícono.
- [ ] Abrirla en modo avión después de haberla usado una vez con internet.
- [ ] Cámara: tomar una foto desde la app (permisos del navegador) y elegir una de la galería.
- [ ] Dibujar una medida en una foto con el dedo y con el lápiz, sin que la pantalla se desplace.
- [ ] Capturar texto y precios con el teclado físico (Tab para avanzar, Enter para aceptar).
- [ ] Descargar el PDF y encontrarlo en Descargas; abrirlo; probar **Compartir PDF**.
- [ ] Que el PDF se vea bien (logo, fotos con medidas, tablas, firmas) y que las fotos no salgan deformes.
- [ ] Firmar con el dedo (firma del cliente y firma propia).
- [ ] Descargar una copia de seguridad, borrar un proyecto de prueba y restaurar la copia.
- [ ] Probar con un proyecto real grande (muchas fotos) y revisar que no se trabe ni se llene el almacenamiento.
- [ ] Registrar un pago y un gasto con el teclado físico y revisar que el resumen cuadre con tus cuentas.
- [ ] Crear una entrada de bitácora con una foto tomada con la cámara.
- [ ] Abrir la pestaña Listas, descargar el PDF de materiales y mandar la lista por WhatsApp con Compartir o Copiar texto.
- [ ] (1.13.0) En un concepto, tocar las medidas de dos espacios y revisar la suma; anotar *Materiales que se compran* y ver las cubetas en *Para comprar en la tienda*.
- [ ] (1.13.0) Revisar que un catálogo guardado de antes conserve tus precios después de actualizar.
- [ ] Girar la tablet (vertical y horizontal) y revisar que nada se corte.
- [ ] Actualización: publicar una versión nueva y confirmar que la tablet la toma (versión en Ajustes).

Si algo falla, anota en qué pantalla estabas y qué esperabas que pasara.
