const c = require(process.argv[2]);
let ok=0, fail=0;
function eq(name, got, exp){ if (got===exp){ok++;} else {fail++; console.log('FALLA', name, 'obtenido', got, 'esperado', exp);} }
const r = x => x==null? null : c.redondear2(x).toFixed(2);
let e;
e = c.calcularEspacio({forma:'rectangular', unidad:'m', largo:4, ancho:3.5, altura:2.5});
eq('A sup', r(e.superficie), '14.00'); eq('A per', r(e.perimetro), '15.00'); eq('A muros', r(e.muros), '37.50');
e = c.calcularEspacio({forma:'rectangular', unidad:'cm', largo:420, ancho:310});
eq('B sup', r(e.superficie), '13.02'); eq('B per', r(e.perimetro), '14.60');
e = c.calcularEspacio({forma:'rectangular', unidad:'ft', largo:12, ancho:10});
eq('C sup', r(e.superficie), '11.15'); eq('C per', r(e.perimetro), '13.41');
e = c.calcularEspacio({forma:'irregular', unidad:'m', tramos:[{largo:5,ancho:3,signo:1},{largo:2,ancho:1.5,signo:1}]});
eq('D sup', r(e.superficie), '18.00'); eq('D per', e.perimetro, null);
e = c.calcularEspacio({forma:'irregular', unidad:'m', tramos:[{largo:5,ancho:3,signo:1},{largo:2,ancho:1.5,signo:1},{largo:0.8,ancho:0.6,signo:-1}]});
eq('E sup', r(e.superficie), '17.52');
e = c.calcularEspacio({forma:'irregular', unidad:'m', tramos:[{largo:1,ancho:1,signo:1},{largo:2,ancho:2,signo:-1}]});
eq('neg aviso', !!e.aviso, true); eq('neg sup', e.superficie, null);
// validaciones
eq('vacío oblig', c.validarMedida('', 'el largo', true).error, 'Ingresa el largo.');
eq('negativo', c.validarMedida('-3', 'el largo', true).error, 'La medida debe ser mayor que cero.');
eq('cero', c.validarMedida('0', 'el largo', true).error, 'La medida debe ser mayor que cero.');
eq('texto', !!c.validarMedida('abc', 'el largo', true).error, true);
eq('coma', c.validarMedida('4,25', 'el largo', true).valor, 4.25);
eq('vacío opcional', c.validarMedida('', 'la altura', false).error, null);
// presupuesto
const partidas=[{cantidad:37.5,precioMaterial:2000,precioManoObra:3000,desperdicio:0},
 {cantidad:14,precioMaterial:20000,precioManoObra:10000,desperdicio:10},
 {cantidad:1,precioMaterial:0,precioManoObra:100000,desperdicio:0}];
let b = c.calcularPresupuesto(partidas,{indirectos:10,utilidad:15,aplicarIva:false,iva:16});
eq('material', b.material, 383000); eq('mo', b.manoObra, 352500); eq('directo', b.directo, 735500);
eq('indirectos', b.indirectos, 73550); eq('utilidad', b.utilidad, 121358); eq('subtotal', b.subtotal, 930408); eq('total sin iva', b.total, 930408);
b = c.calcularPresupuesto(partidas,{indirectos:10,utilidad:15,aplicarIva:true,iva:16});
eq('iva', b.iva, 148865); eq('total con iva', b.total, 1079273);
eq('formato', c.formatoMXN(1079273), '$10,792.73 MXN');

// ---- Etapa 6: dinero y porcentajes ----
const d = t => c.leerDinero(t);
eq('dinero 1875', d('1875').valor, 187500);
eq('dinero 1,875.00', d('1,875.00').valor, 187500);
eq('dinero $1,234.5', d('$1,234.5').valor, 123450);
eq('dinero 1.234,50 (formato europeo)', d('1.234,50').valor, 123450);
eq('dinero 12,5 (coma decimal)', d('12,5').valor, 1250);
eq('dinero 1,234 (miles)', d('1,234').valor, 123400);
eq('dinero 1,234,567', d('1,234,567').valor, 123456700);
eq('dinero 0', d('0').valor, 0);
eq('dinero .5', d('.5').valor, 50);
eq('dinero 20 MXN', d('20 MXN').valor, 2000);
eq('dinero vacío', d('').vacio, true);
eq('dinero texto = error', !!d('abc').error, true);
eq('dinero negativo = error', d('-5').error, 'El precio no puede ser negativo.');
eq('dinero 3 decimales = error', d('10.999').error, 'Usa máximo 2 decimales (centavos).');
eq('dinero con varios puntos se lee como miles (1.5.5 = 155 pesos)', d('1.5.5').valor, 15500);
eq('dinero solo símbolo = error', !!d('$').error || d('$').vacio, true);
eq('porcentaje 10', c.leerPorcentaje('10').valor, 10);
eq('porcentaje 10%', c.leerPorcentaje('10%').valor, 10);
eq('porcentaje 12,5', c.leerPorcentaje('12,5').valor, 12.5);
eq('porcentaje 101 = error', c.leerPorcentaje('101').error, 'El porcentaje debe estar entre 0 y 100.');
eq('porcentaje -1 = error', !!c.leerPorcentaje('-1').error, true);
eq('porcentaje texto = error', !!c.leerPorcentaje('x').error, true);
eq('cantidad 37,5', c.leerCantidad('37,5').valor, 37.5);
eq('cantidad negativa = error', c.leerCantidad('-2').error, 'La cantidad no puede ser negativa.');
eq('formatoPesos 187500', c.formatoPesos(187500), '$1,875.00');
eq('formatoPesos 0', c.formatoPesos(0), '$0.00');
eq('formatoPesos null', c.formatoPesos(null), '$0.00');
eq('formatoPesos 1079273', c.formatoPesos(1079273), '$10,792.73');
eq('dineroTxt 5', c.dineroTxt(5), '0.05');
// precio capturado como texto → partida → presupuesto (caso completo de la Etapa 3)
const P = [{cantidad:37.5,precioMaterial:d('20').valor,precioManoObra:d('30').valor,desperdicio:0},
           {cantidad:14,precioMaterial:d('200').valor,precioManoObra:d('100').valor,desperdicio:10},
           {cantidad:1,precioMaterial:null,precioManoObra:d('1,000').valor,desperdicio:0}];
eq('partida pintura = $1,875.00', c.formatoPesos(c.calcularPartida(P[0]).subtotal), '$1,875.00');
eq('partida piso con 10% de desperdicio = $4,480.00', c.formatoPesos(c.calcularPartida(P[1]).subtotal), '$4,480.00');
eq('partida sin precio de material = $1,000.00', c.formatoPesos(c.calcularPartida(P[2]).subtotal), '$1,000.00');
eq('desperdicio solo afecta al material', c.calcularPartida(P[1]).manoObra, 140000);
const T = c.calcularPresupuesto(P, {indirectos:10, utilidad:15, aplicarIva:true, iva:16});
eq('total con IVA = $10,792.73', c.formatoPesos(T.total), '$10,792.73');
eq('IVA = $1,488.65', c.formatoPesos(T.iva), '$1,488.65');
eq('sin partidas total 0', c.calcularPresupuesto([], {indirectos:10, utilidad:15, aplicarIva:true, iva:16}).total, 0);
eq('partida sin precios = 0', c.calcularPartida({cantidad:5, precioMaterial:null, precioManoObra:null}).subtotal, 0);
// ---- Seguimiento de obra (Etapa 9) ----
const R = c.resumenObra({ total: 275000, costoDirecto: 250000, pagos: [{monto:100000},{monto:50000}], gastos: [{monto:60000,categoria:'material'},{monto:30000,categoria:'mano_obra'},{monto:5000,categoria:'material'}] });
eq('cobrado suma pagos', R.cobrado, 150000);
eq('gastado suma gastos', R.gastado, 95000);
eq('por cobrar = total - cobrado', R.porCobrar, 125000);
eq('avance de cobro 54.55 %', R.avanceCobro, 54.55);
eq('diferencia de costo = directo - gastado', R.diferenciaCosto, 155000);
eq('utilidad real = cobrado - gastado (sin IVA)', R.utilidadReal, 55000);
eq('gastos por categoría', JSON.stringify(R.porCategoria), JSON.stringify({material:65000, mano_obra:30000}));
const R2 = c.resumenObra({ total: 100000, pagos: [{monto:130000}] });
eq('cobrar de más: por cobrar negativo', R2.porCobrar, -30000);
eq('avance de cobro nunca pasa de 100', R2.avanceCobro, 100);
const R3 = c.resumenObra({ pagos: [{monto:5000}], gastos: [{monto:7000}] });
eq('sin presupuesto: por cobrar y diferencia son null', R3.porCobrar === null && R3.diferenciaCosto === null, true);
eq('sin presupuesto: utilidad negativa posible', R3.utilidadReal, -2000);
eq('sin datos: todo en cero', JSON.stringify(c.resumenObra()), JSON.stringify({cobrado:0,gastado:0,porCategoria:{},porCobrar:null,avanceCobro:null,diferenciaCosto:null,pagoDeMas:0,ivaCobrado:0,cobradoSinIva:0,utilidadReal:0}));
// IVA cobrado no es ganancia; pagos de más tampoco (revisión dic 2026)
const RI = c.resumenObra({ total: 116000, costoDirecto: 80000, iva: 16, pagos: [{monto:58000}], gastos: [{monto:30000}] });
eq('IVA incluido en lo cobrado = 58,000 × 16/116', RI.ivaCobrado, 8000);
eq('utilidad con IVA = cobrado sin IVA − gastado', RI.utilidadReal, 20000);
const RD = c.resumenObra({ total: 116000, iva: 16, pagos: [{monto:126000}], gastos: [{monto:50000}] });
eq('pago de más detectado', RD.pagoDeMas, 10000);
eq('pago de más no cuenta como utilidad', RD.utilidadReal, 100000 - 50000);
eq('sin gastos no compara contra lo presupuestado', c.resumenObra({ total: 100000, costoDirecto: 80000, pagos: [{monto:1000}] }).diferenciaCosto, null);
eq('sin IVA no descuenta nada', c.resumenObra({ total: 100000, pagos: [{monto:40000}], gastos: [{monto:10000}] }).utilidadReal, 30000);
// Importes al cliente (indirectos y utilidad repartidos)
const IC = c.importesCliente([{cantidad:10,precioMaterial:10000,precioManoObra:5000},{cantidad:1,precioManoObra:100000}], {indirectos:10, utilidad:0});
eq('importes al cliente', JSON.stringify(IC.imp), JSON.stringify([165000,110000]));
eq('importes suman el subtotal', IC.imp[0] + IC.imp[1], IC.t.subtotal);
const IC3 = c.importesCliente([{cantidad:1,precioManoObra:33333},{cantidad:1,precioManoObra:33333},{cantidad:1,precioManoObra:33334}], {indirectos:7, utilidad:13});
eq('importes con redondeo suman exacto el subtotal', IC3.imp.reduce((a,b)=>a+b,0), IC3.t.subtotal);
// Puertas y ventanas se descuentan de los muros
const EM = c.calcularEspacio({forma:'rectangular', unidad:'m', largo:4, ancho:3, altura:2.5, aberturas:[{ancho:0.9, alto:2.1, cantidad:1},{ancho:1.2, alto:1.2, cantidad:2}]});
eq('muros brutos 35 m²', c.redondear2(EM.murosBrutos), 35);
eq('descuento puertas y ventanas 4.77 m²', c.redondear2(EM.descuentoMuros), 4.77);
eq('muros netos 30.23 m²', c.redondear2(EM.muros), 30.23);
eq('sin aberturas: muros netos = brutos', c.calcularEspacio({forma:'rectangular', unidad:'m', largo:4, ancho:3, altura:2.5}).muros, 35);
eq('aberturas en cm se convierten', c.redondear2(c.calcularEspacio({forma:'rectangular', unidad:'cm', largo:400, ancho:300, altura:250, aberturas:[{ancho:90, alto:210}]}).muros), 33.11);
eq('aberturas mayores que los muros: aviso', !!c.calcularEspacio({forma:'rectangular', unidad:'m', largo:1, ancho:1, altura:1, aberturas:[{ancho:3, alto:3}]}).aviso, true);
// Cambiar unidad convierte las medidas
const CU = c.convertirUnidadEspacio({unidad:'m', largo:4, ancho:3.25, altura:2.4, perimetroManual:null, tramos:[{largo:2, ancho:1.5, signo:-1}], aberturas:[{ancho:0.9, alto:2.1, cantidad:2}]}, 'cm');
eq('m → cm convierte largo', CU.largo, 400);
eq('m → cm convierte ancho', CU.ancho, 325);
eq('m → cm conserva vacíos', CU.perimetroManual, null);
eq('m → cm convierte tramos', JSON.stringify(CU.tramos), JSON.stringify([{largo:200, ancho:150, signo:-1}]));
eq('m → cm convierte puertas y ventanas', JSON.stringify(CU.aberturas), JSON.stringify([{ancho:90, alto:210, cantidad:2}]));
eq('el tamaño del espacio no cambia', c.redondear2(c.calcularEspacio(CU).superficie), 13);
eq('cm → ft → m regresa igual', c.convertirUnidadEspacio(c.convertirUnidadEspacio({unidad:'cm', largo:400}, 'ft'), 'm').largo, 4);
eq('ignora montos no enteros o vacíos', c.resumenObra({pagos:[{monto:1000},{monto:null},{monto:12.5},{}]}).cobrado, 1000);
// ---- Listas de materiales y de mano de obra (Etapa 10) ----
const LP = [
  {id:'a',descripcion:'Pintura',categoria:'Pintura',espacioId:'e1',unidad:'m2',cantidad:10,desperdicio:5,precioMaterial:10000,precioManoObra:5000,tipoCantidad:'confirmada'},
  {id:'b',descripcion:'Limpieza',categoria:'Limpieza',espacioId:null,unidad:'servicio',cantidad:1,desperdicio:0,precioMaterial:null,precioManoObra:100000,tipoCantidad:'estimada'},
  {id:'c',descripcion:'Cable',categoria:'Instalaciones eléctricas',espacioId:'e1',unidad:'m',cantidad:20,desperdicio:10,precioMaterial:1500,precioManoObra:0,tipoCantidad:'confirmada'},
  {id:'d',descripcion:'Sin precios',categoria:'Otros',espacioId:null,unidad:'pza',cantidad:3,desperdicio:0,precioMaterial:null,precioManoObra:null,tipoCantidad:'estimada'},
  {id:'e',descripcion:'Sin cantidad',categoria:'Otros',espacioId:null,unidad:'pza',cantidad:null,desperdicio:0,precioMaterial:500,precioManoObra:0,tipoCantidad:'estimada'}];
const LL = c.listasObra(LP);
eq('materiales: pintura, cable, sin precios y sin cantidad (no la limpieza)', LL.materiales.map(f=>f.id).join(','), 'a,c,d,e');
eq('mano de obra: pintura, limpieza y sin precios (no el cable)', LL.manoObra.map(f=>f.id).join(','), 'a,b,d');
eq('cantidad a comprar con 5 % de desperdicio', LL.materiales[0].comprar, 10.5);
eq('cantidad a comprar con 10 % de desperdicio', LL.materiales[1].comprar, 22);
eq('costo de material de la pintura = $1,050.00', c.formatoPesos(LL.materiales[0].costoMaterial), '$1,050.00');
eq('costo de mano de obra de la pintura = $500.00', c.formatoPesos(LL.manoObra[0].costoManoObra), '$500.00');
eq('total de materiales', LL.totalMateriales, 105000 + 33000 + 0 + 0);
eq('total de mano de obra', LL.totalManoObra, 50000 + 100000);
eq('concepto sin precios queda marcado', LL.materiales[2].sinPrecio, true);
eq('concepto sin cantidad queda marcado', LL.materiales[3].sinCantidad, true);
eq('los totales de las listas suman el costo directo del presupuesto', LL.totalMateriales + LL.totalManoObra, c.calcularPresupuesto(LP,{indirectos:0,utilidad:0,aplicarIva:false,iva:0}).directo);
eq('proyecto sin conceptos: listas vacías', JSON.stringify(c.listasObra([])), JSON.stringify({materiales:[],manoObra:[],totalMateriales:0,totalManoObra:0}));

// ---- v1.13: lista de compras en unidades de tienda ----
const CP = [
  { id:'a', descripcion:'Pintura muros', cantidad:117, desperdicio:5, precioMaterial:3000, compras:[{nombre:'Pintura vinílica', unidad:'cubeta 19 L', rinde:60}] },
  { id:'b', descripcion:'Pintura plafón', cantidad:20, desperdicio:0, precioMaterial:3000, compras:[{nombre:'pintura vinílica ', unidad:'Cubeta 19 L', rinde:60}] },
  { id:'c', descripcion:'Muro tablaroca', cantidad:10, desperdicio:0, precioMaterial:20000, compras:[{nombre:'Hoja de tablaroca', unidad:'hoja', rinde:1.49},{nombre:'Poste', unidad:'pza', rinde:0}] },
  { id:'d', descripcion:'Sellador', cantidad:50, precioMaterial:1000 },
  { id:'e', descripcion:'Solo mano de obra', cantidad:3, precioManoObra:5000 },
  { id:'f', descripcion:'Sin cantidad', cantidad:null, precioMaterial:100, compras:[{nombre:'Clavos', unidad:'kg', rinde:5}] }
];
const CM = c.compraMateriales(CP);
const pint = CM.lista.find(m => m.nombre === 'Pintura vinílica');
eq('compras: mismo material de dos conceptos se suma (sin importar mayúsculas)', CM.lista.filter(m => m.nombre.toLowerCase().trim() === 'pintura vinílica').length, 1);
eq('compras: necesario = (117×1.05 + 20)/60', pint.necesario, Number(((117*1.05+20)/60).toFixed(4)));
eq('compras: se redondea hacia arriba una sola vez (2.38 → 3 cubetas)', pint.comprar, 3);
eq('compras: guarda de qué conceptos sale', pint.conceptos.join('|'), 'Pintura muros|Pintura plafón');
eq('compras: hojas de tablaroca 10/1.49 → 7', CM.lista.find(m => m.nombre === 'Hoja de tablaroca').comprar, 7);
eq('compras: material con rinde 0 se ignora', CM.lista.some(m => m.nombre === 'Poste'), false);
eq('compras: concepto con material y sin desglose queda en la lista aparte', CM.sinDesglose.map(x => x.id).join(','), 'd');
eq('compras: concepto sin cantidad no suma', CM.lista.some(m => m.nombre === 'Clavos'), false);
eq('compras: sin conceptos', JSON.stringify(c.compraMateriales([])), JSON.stringify({lista:[], sinDesglose:[]}));
eq('compras: 120 m² exactos con rinde 60 = 2 (sin cubeta de más)', c.compraMateriales([{descripcion:'x', cantidad:120, precioMaterial:1, compras:[{nombre:'P', unidad:'c', rinde:60}]}]).lista[0].comprar, 2);

// ---- v1.13: cantidad de varias medidas ----
const ES = [
  { id:'s1', forma:'rectangular', unidad:'m', largo:5, ancho:4, altura:2.6, aberturas:[{ancho:1.5, alto:1.8, cantidad:1},{ancho:0.9, alto:2.1, cantidad:1}] },
  { id:'s2', forma:'rectangular', unidad:'m', largo:3.5, ancho:3, altura:2.6 }
];
eq('medida plafón = piso', c.valorCampoEspacio(ES[0], 'plafon'), 20);
eq('muros sala netos', c.valorCampoEspacio(ES[0], 'muros'), 42.21);
eq('fuentes: dato viejo con un solo origen', c.fuentesPartida({ origen:{espacioId:'s1', campo:'muros'} }).length, 1);
eq('fuentes: varias', c.fuentesPartida({ origen:null, origenes:[{espacioId:'s1',campo:'muros'},{espacioId:'s2',campo:'muros'}] }).length, 2);
eq('fuentes: sin medidas', c.fuentesPartida({}).length, 0);
eq('suma muros sala + comedor', c.cantidadDeFuentes([{espacioId:'s1',campo:'muros'},{espacioId:'s2',campo:'muros'}], ES), c.redondear2(42.21 + 33.8));
eq('suma muros y plafón de toda la obra', c.cantidadDeFuentes([{espacioId:'s1',campo:'muros'},{espacioId:'s1',campo:'plafon'},{espacioId:'s2',campo:'muros'},{espacioId:'s2',campo:'plafon'}], ES), c.redondear2(42.21 + 20 + 33.8 + 10.5));
eq('suma con un espacio borrado = null', c.cantidadDeFuentes([{espacioId:'s1',campo:'muros'},{espacioId:'zz',campo:'muros'}], ES), null);

// ---- v1.13: gasto contra avance ----
eq('gasto: sin gastos', c.gastoContraAvance({ costoDirecto:100000, gastado:0, avance:50 }).estado, 'sinGastos');
eq('gasto: sin avance capturado no dice "vas bien"', c.gastoContraAvance({ costoDirecto:100000, gastado:30000, avance:null }).estado, 'sinAvance');
eq('gasto: avance 0 % cuenta como sin avance', c.gastoContraAvance({ costoDirecto:100000, gastado:30000, avance:0 }).estado, 'sinAvance');
eq('gasto: 48 % gastado con 25 % de avance = más rápido', c.gastoContraAvance({ costoDirecto:2674530, gastado:1285000, avance:25 }).estado, 'rapido');
eq('gasto: 20 % gastado con 25 % de avance = bien', c.gastoContraAvance({ costoDirecto:100000, gastado:20000, avance:25 }).estado, 'bien');
eq('gasto: margen de 10 % (27 % con 25 % de avance = bien)', c.gastoContraAvance({ costoDirecto:100000, gastado:27000, avance:25 }).estado, 'bien');
eq('gasto: más que el costo = pasado', c.gastoContraAvance({ costoDirecto:100000, gastado:120000, avance:90 }).estado, 'pasado');
eq('gasto: exceso', c.gastoContraAvance({ costoDirecto:100000, gastado:120000, avance:90 }).exceso, 20000);
eq('gasto: % gastado', c.gastoContraAvance({ costoDirecto:2674530, gastado:1285000, avance:25 }).pctGastado, 48);

// ---- v1.13: etapas desde el presupuesto ----
const EP = c.etapasDesdePartidas([
  { categoria:'Pintura', cantidad:100, precioMaterial:3000, precioManoObra:3000 },        // 6,000.00
  { categoria:'Instalaciones eléctricas', cantidad:4, precioManoObra:50000 },             // 2,000.00
  { categoria:'Plafones', cantidad:10, precioMaterial:10000, precioManoObra:10000 },      // 2,000.00
  { categoria:'Pintura', cantidad:0, precioMaterial:100 }
], ['Plafones', 'Pintura', 'Instalaciones eléctricas']);
eq('etapas: una por categoría', EP.length, 3);
eq('etapas: en orden de obra', EP.map(e => e.nombre).join('|'), 'Plafones|Pintura|Electricidad');
eq('etapas: peso = % del presupuesto', EP.map(e => e.peso).join('|'), '20|60|20');
eq('etapas: sin precios pesan 1', c.etapasDesdePartidas([{categoria:'Pintura'},{categoria:'Plafones'}], []).map(e => e.peso).join('|'), '1|1');
console.log(`Pruebas de cálculo: ${ok} correctas, ${fail} fallidas`);
process.exit(fail?1:0);
