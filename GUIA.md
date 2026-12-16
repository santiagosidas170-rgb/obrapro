# Guía de uso de ObraPro

ObraPro sirve para hacer levantamientos de obra y remodelación: medir espacios, tomar fotos con medidas dibujadas, armar el presupuesto y entregar un reporte en PDF. Funciona sin internet y guarda todo **solo en tu tablet**.

## 1. Instalar en la tablet

1. Abre la dirección de ObraPro en el navegador de la tablet (con internet, solo la primera vez).
2. En el menú del navegador elige **Instalar app** o **Agregar a pantalla de inicio**.
3. Abre ObraPro desde su ícono. A partir de ahí funciona sin internet.

Cuando publiques una versión nueva, abre la app con internet una vez, ciérrala por completo y vuelve a abrirla. En **Ajustes → Acerca de** verás el número de versión.

## 2. Flujo de trabajo

1. **Proyecto nuevo.** Captura nombre y cliente (lo demás es opcional). El formulario guarda un borrador por si se interrumpe.
2. **Espacios.** Agrega cada espacio con su largo, ancho y alto, en metros, centímetros o pies. Si el espacio no es rectangular, usa **Irregular** y suma o resta tramos. La app calcula superficie, perímetro y superficie bruta de muros (no descuenta puertas ni ventanas).
3. **Fotos.** Toma la foto con la cámara o elígela de la galería, y asígnala a un espacio. Ábrela para **dibujar medidas** (línea con su valor) y notas de texto en 4 colores. La foto original no se modifica.
3b. **Croquis.** En la pestaña **Croquis** ObraPro dibuja cada espacio a escala con sus medidas. Arrastra los cuartos para acomodarlos como están en la casa (las orillas se pegan solas, o usa las flechas del teclado). Toca un espacio para girarlo o agregarle **puertas y ventanas**. Descárgalo en PDF o imagen, o márcalo en el Reporte (opción *Croquis de referencia*). Es una referencia para el cliente, no un plano oficial.
4. **Catálogo.** En el menú, captura tus conceptos con **tus propios precios** de material y mano de obra. ObraPro no trae precios; el botón de conceptos básicos solo agrega nombres sin precio. Son 154 conceptos (demolición, estructura, albañilería, acabados, electricidad con salidas de contacto, luminaria, tierra, etc., plomería, herrería, cancelería…). Las salidas eléctricas usan la unidad **salida** y el trabajo por día, **jornal**. Si ya tenías conceptos, el botón solo agrega los que faltan y no duplica.
5. **Conceptos del proyecto.** Agrega conceptos desde el catálogo. La cantidad puede tomarse de un espacio (piso, muros o perímetro) y queda como **Medida**; si la escribes tú queda **Estimada**, y puedes marcarla **Confirmada**. El desperdicio se aplica solo al material.
6. **Presupuesto.** Elige indirectos y utilidad. El **IVA no se suma** hasta que lo actives y lo confirmes. Agrega notas, vigencia y condiciones.
7. **Listas.** La pestaña **Listas** te da la **lista de materiales** (qué comprar, con el desperdicio ya sumado y las piezas redondeadas hacia arriba) y la **lista de mano de obra** (qué trabajo y cuánto cuesta). Agrúpalas por categoría o por espacio y **descárgalas en PDF**, **cópialas** o **compártelas** como texto por WhatsApp. Toca un concepto para corregir su cantidad o su precio. Son costos directos, sin indirectos, utilidad ni IVA.
8. **Obra (seguimiento y pagos).** Cuando el proyecto arranca, usa la pestaña **Obra**:
   - **Estado** del proyecto (pendiente, en levantamiento, presupuestado, en ejecución, terminado).
   - **Pagos recibidos:** anota cada anticipo o estimación con su fecha, monto y forma de pago. La app te dice cuánto has cobrado y cuánto falta por cobrar del presupuesto.
   - **Gastos reales:** anota lo que realmente gastas (material, mano de obra, transporte, etc.). La app compara contra el costo directo presupuestado y calcula tu **utilidad a la fecha** (cobrado − gastado).
   - **Bitácora:** un diario de la obra con fecha y notas, y **fotos de avance** en cada entrada.
   - **Enviar avance al cliente:** en la Bitácora toca **Enviar avance al cliente**, elige las entradas y descarga un **PDF de avance** con fechas, notas y fotos (con o sin las medidas dibujadas) o usa **Compartir fotos** para mandarlas por WhatsApp o correo. Nunca incluye pagos ni gastos.
   - Los gastos y la utilidad son solo para ti y **nunca salen en el reporte**. Si quieres, el reporte puede llevar un **Estado de pagos** para el cliente.
9. **Reporte.** Elige qué espacios y qué contenido incluir, pide la firma del cliente en la pantalla y toca **Ver reporte → Descargar PDF**.

### Cómo se calcula el presupuesto

- Material = cantidad × precio de material × (1 + desperdicio %)
- Mano de obra = cantidad × precio de mano de obra
- Costo directo = suma de todos los conceptos
- Indirectos = costo directo × %
- Utilidad = (costo directo + indirectos) × %
- Subtotal = costo directo + indirectos + utilidad
- IVA = subtotal × % (solo si lo activas)
- Total = subtotal + IVA

Todo en pesos mexicanos con 2 decimales. Las medidas se convierten a metros antes de calcular.

## 3. El reporte en PDF

- En **Ajustes → Datos para el reporte** captura tu nombre o empresa, teléfono, correo, logo y firma. Si no subes un logo, se usa el de ObraPro.
- Si dejas espacios fuera del reporte, el presupuesto del reporte solo suma los conceptos de los espacios incluidos y lo dice en la hoja.
- Las cantidades estimadas salen con un asterisco.
- **Estado de pagos** (opcional, viene sin marcar): lista los pagos que recibiste y el saldo por pagar. Si dejas espacios fuera del reporte, solo lista los pagos, sin calcular saldo. Nunca incluye tus gastos.
- El PDF queda en la carpeta **Descargas**. Si el botón no descarga, usa **Abrir PDF** o **Compartir PDF**.
- Cada página del PDF es una imagen: se ve igual en cualquier lector, pero el texto no se puede copiar.

## 4. Copias de seguridad (importante)

Tus datos **solo existen en la tablet**. Si borras los datos del navegador, desinstalas la app o pierdes la tablet, se pierden.

- Ve a **Ajustes → Copia de seguridad → Descargar copia** (o **Compartir copia** para mandarla por correo o WhatsApp). La copia incluye proyectos, espacios, fotos con sus medidas, catálogo, conceptos, presupuestos, pagos, gastos, bitácora, logo y firmas.
- Hazla **cada vez que termines de trabajar en un proyecto**, y guárdala fuera de la tablet (correo, computadora o USB). La app te avisa en la pantalla de Proyectos cuando tienes cambios sin copia y pasan 3 días (puedes cambiarlo a 1 o 7 días en Ajustes). Desde ese aviso, **Guardar copia** abre la ventana para mandarla a tu Google Drive o a tu correo con un toque.
- Una copia puede pesar varios MB por las fotos. Contiene datos de tus clientes: guárdala en un lugar seguro.
- **Restaurar copia** reemplaza **todo** lo que hay en la app. Si el archivo está dañado o no es de ObraPro, la app lo rechaza y no cambia nada. Si le faltan fotos, restaura el resto y te dice cuántas no pudo recuperar.
- Para pasar tus datos a otra tablet: haz una copia en la vieja, instala ObraPro en la nueva y restaura ahí el archivo.

## 5. Problemas comunes

| Problema | Qué hacer |
| --- | --- |
| No veo los cambios de una versión nueva | Abre la app con internet, ciérrala por completo y ábrela otra vez. Revisa la versión en Ajustes. |
| La cámara no abre | Permite la cámara para el navegador en los ajustes de la tablet (Ajustes del sistema → Apps → navegador → Permisos). Mientras tanto puedes elegir fotos de la galería. |
| Una medida no se guarda | Usa solo números con punto o coma decimal; la medida debe ser mayor que cero. |
| El PDF sale sin mis fotos | Revisa que estén marcadas **Fotos de cada espacio** y que el espacio esté incluido. |
| "No se pudo guardar" | Puede faltar espacio en la tablet. Haz una copia, libera espacio y reintenta. |
| Pasó algo raro con mis datos | No restaures ni borres nada. Haz una copia desde Ajustes y guárdala antes de intentar otra cosa. |

## 6. Privacidad

ObraPro no envía datos a ningún servidor. Cualquier persona con la tablet desbloqueada puede ver tus proyectos: usa bloqueo de pantalla.

## Croquis: elementos y acomodo (Etapa 14)

En la pestaña **Croquis** toca **＋ Agregar** para poner cosas sobre el plano: muebles (cama, clóset, sofá, mesa…), cocina (estufa, refri, fregadero), baño (WC, lavabo, regadera, tina), escalera, columna, instalaciones (contacto, apagador, luminaria, clima, tablero) y **notas** de texto.

- Toca un elemento para seleccionarlo: puedes **girarlo, cambiar su tamaño, duplicarlo o borrarlo**.
- Arrastra espacios y elementos para acomodarlos (se pegan a una cuadrícula de 5 cm). Flechas del teclado mueven 5 cm.
- Arrastra el fondo para **desplazar** el plano; **＋ / －** o dos dedos para acercar/alejar; **Ver todo** para encuadrar.
- Los muebles se dibujan con su forma vista desde arriba (cama con almohadas, sofá con cojines, comedor con sillas, tina, WC, estufa…); hay 28 elementos.
- Todo se guarda con el proyecto, sale en el PDF/imagen del croquis y en la copia de seguridad.

## Contrato y orden de trabajo (Etapa 16)

La pestaña **Contrato** tiene dos documentos distintos, separados de los avances (que siguen en la pestaña **Obra**):

- **Contrato con el cliente:** número, plazo, inicio, anticipo (%), alcance, forma de pago y garantía. El PDF lleva los conceptos con su importe, el total y las firmas. **No enseña tus costos ni tu utilidad.**
- **Orden de trabajo (quien hace la obra):** nombre, esquema de pago (total, destajo o jornal), cuánto se le paga, quién pone los materiales e indicaciones. El PDF lleva qué hacer con cantidades, croquis y lista de materiales, sin precios. **No lleva lo que cobras al cliente.**

Cada PDF se descarga por separado. El contrato es un formato comercial; no sustituye asesoría legal.

## Avances por etapas y semanas (Etapa 17)

La pestaña **Avances** muestra cómo va la obra, sin dinero:

- **Etapas:** agrega las tuyas o toca **Cargar etapas sugeridas** (preparación, tablaroca, impermeabilización, resane, pintura, limpieza). En cada una toca 0, 25, 50, 75 o 100 %, o **Editar** para poner el porcentaje exacto, el **peso** (si pesa más que las demás), fechas y una nota.
- **Avance general:** promedio de las etapas según su peso.
- **Cerrar semana:** guarda cómo va cada etapa ese día (la semana va de lunes a domingo) y una nota. Así queda el historial con el cambio de cada semana. Si cierras la misma semana otra vez, se actualiza.
- **PDF de avance:** etapas con su estado, avance general y semanas. Sirve para el cliente o para el trabajador.

Las fotos, pagos y gastos siguen en **Obra**, y el contrato y la orden de trabajo en **Contrato**.

## Reporte: dos opciones (Etapa 18)

En la pestaña **Reporte** elige arriba cuál quieres:

- **Reporte de levantamiento:** el de siempre (espacios, medidas, fotos, croquis, conceptos, presupuesto y firmas).
- **Reporte semanal:** elige un día de la semana y toca **Ver reporte semanal**: se abre la vista previa en pantalla (igual que el otro reporte) con Descargar, Compartir, Abrir PDF e Imprimir. También hay **Descargar PDF directo**. El reporte es de esa semana (lunes a domingo) y lleva:
  - el **avance por etapas** (antes, ahora y cambio contra la semana anterior, de la pestaña Avances),
  - los **trabajos y fotos** de la bitácora de esa semana (pestaña Obra),
  - los **pagos recibidos** esa semana (opcional; nunca salen gastos).

Si la semana no está cerrada en Avances, se usan los porcentajes de hoy.

## Correcciones de la obra de ejemplo (versión 1.13.0)

- **Muros:** la superficie de muros ya descuenta las puertas y ventanas que capturas; el reporte y la pestaña Espacios ahora lo dicen así.
- **Materiales que se compran:** en cada concepto (y en el catálogo) puedes anotar qué se compra, en qué presentación y cuánto rinde, por ejemplo *Pintura vinílica · cubeta 19 L · rinde 60 m²*. La pestaña **Listas** junta los conceptos y te dice **cuántas cubetas, bultos o piezas comprar** (sección *Para comprar en la tienda*), también en el PDF, el texto para WhatsApp y la orden de trabajo. Si un concepto no lo tiene, la lista te avisa. Lo que guardes en el catálogo se copia a los proyectos nuevos.
- **Varias medidas en un concepto:** en la cantidad puedes tocar las medidas de varios espacios y se suman (por ejemplo, muros de la sala + muros del comedor), o usar **Toda la obra** (muros, muros y plafón, plafón, piso o perímetro). Ya hay botón de **Plafón**. Si escribes la cantidad a mano, deja de estar ligada a las medidas.
- **Catálogo viejo:** al abrir la app se corrigen una sola vez los conceptos de la lista básica vieja que tenían mal la categoría o la unidad (*Muro divisorio de tablaroca* pasa a Albañilería y las salidas eléctricas e hidráulicas se cuentan por *salida*). Solo cambia lo que sigue igual al original; tus precios y lo que hayas editado no se tocan.
- **Avances:** *Cargar etapas sugeridas* arma las etapas con las categorías de tus conceptos y cada una **pesa según su costo** en el presupuesto. Cada etapa muestra cuánto pesa y puedes cambiarlo.
- **Obra:** el gasto se compara con el avance de la obra. Si gastas más rápido de lo que avanza, te avisa (normal si compraste material por adelantado). Al registrar el primer pago te sugiere el anticipo con el % del contrato.
- **Contrato:** la forma de pago se toma de las condiciones del presupuesto (o la puedes escribir según el anticipo), y las fechas de la orden de trabajo salen del inicio y plazo del contrato.
- **Detalles:** el tipo de espacio *Comedor* y *Pasillo*; *Duplicar* pone "(copia)" en el nombre; los avisos ya no se quedan al cambiar de pantalla; los botones apagados se ven apagados; las firmas del reporte quedan alineadas; la vigencia sale como fecha (15/01/2027); y "+ desperdicio" no aparece cuando es 0 %.
