/* ObraPro - calc.js
   Fórmulas de medidas y de dinero. No depende de la pantalla.
   Las medidas se convierten a metros antes de calcular.
   El dinero se maneja en centavos enteros. */
'use strict';

const UNIDADES = {
  m:  { nombre: 'metros',      corto: 'm',  factor: 1 },
  cm: { nombre: 'centímetros', corto: 'cm', factor: 0.01 },
  ft: { nombre: 'pies',        corto: 'ft', factor: 0.3048 }
};

/* Redondeo a 2 decimales (0.005 sube). */
function redondear2(x) {
  if (x == null || !isFinite(x)) return null;
  return Math.round(Number(x.toFixed(8)) * 100) / 100;
}

/* Convierte un valor capturado en la unidad indicada a metros. */
function aMetros(valor, unidad) {
  if (valor == null || !isFinite(valor)) return null;
  const u = UNIDADES[unidad] || UNIDADES.m;
  return valor * u.factor;
}

/* Lee un número escrito por el usuario. Acepta punto o coma decimal.
   Devuelve { valor, error, vacio }. */
function leerNumero(texto) {
  const s = String(texto == null ? '' : texto).trim();
  if (s === '') return { valor: null, error: null, vacio: true };
  if (!/^-?(\d+([.,]\d*)?|[.,]\d+)$/.test(s)) {
    return { valor: null, error: 'Usa solo números (punto o coma decimal).', vacio: false };
  }
  return { valor: parseFloat(s.replace(',', '.')), error: null, vacio: false };
}

/* Valida una medida: obligatoria o no, mayor que cero. */
function validarMedida(texto, etiqueta, obligatoria) {
  const r = leerNumero(texto);
  if (r.vacio) return { valor: null, error: obligatoria ? 'Ingresa ' + etiqueta + '.' : null };
  if (r.error) return r;
  if (r.valor <= 0) return { valor: null, error: 'La medida debe ser mayor que cero.' };
  return r;
}

/* Cálculo de un espacio.
   Devuelve valores en metros (sin redondear) y avisos. */
function calcularEspacio(e) {
  const u = e.unidad || 'm';
  const res = { superficie: null, perimetro: null, muros: null, murosBrutos: null, descuentoMuros: 0, aviso: null };
  const altura = aMetros(e.altura, u);

  if (e.forma === 'irregular') {
    const tramos = (e.tramos || []).filter(t => t.largo > 0 && t.ancho > 0);
    if (tramos.length) {
      let suma = 0;
      for (const t of tramos) {
        suma += (t.signo === -1 ? -1 : 1) * aMetros(t.largo, u) * aMetros(t.ancho, u);
      }
      if (suma < 0) {
        res.aviso = 'Los tramos que restan son mayores que los que suman. Revisa las medidas.';
      } else {
        res.superficie = suma;
      }
    }
    res.perimetro = e.perimetroManual > 0 ? aMetros(e.perimetroManual, u) : null;
  } else {
    const largo = aMetros(e.largo, u);
    const ancho = aMetros(e.ancho, u);
    if (largo > 0 && ancho > 0) {
      res.superficie = largo * ancho;
      res.perimetro = 2 * (largo + ancho);
    }
  }
  if (res.perimetro > 0 && altura > 0) {
    res.murosBrutos = res.perimetro * altura;
    res.descuentoMuros = descuentoAberturas(e.aberturas, u);
    if (res.descuentoMuros > res.murosBrutos) {
      res.aviso = 'Las puertas y ventanas suman más que los muros. Revisa sus medidas.';
      res.muros = 0;
    } else {
      res.muros = res.murosBrutos - res.descuentoMuros;
    }
  }
  return res;
}

/* Puertas, ventanas y otros huecos que se descuentan de los muros.
   aberturas: [{ ancho, alto, cantidad }] en la unidad del espacio. Devuelve m². */
function descuentoAberturas(aberturas, unidad) {
  let total = 0;
  for (const a of aberturas || []) {
    const n = a && a.cantidad > 0 ? Math.floor(a.cantidad) : 1;
    if (a && a.ancho > 0 && a.alto > 0) total += n * aMetros(a.ancho, unidad) * aMetros(a.alto, unidad);
  }
  return total;
}

/* Cambia la unidad de un espacio convirtiendo todas sus medidas, para que 4 m pasen a 400 cm
   y no a 4 cm. Devuelve un objeto nuevo; no cambia el original. */
function convertirUnidadEspacio(e, nueva) {
  const de = UNIDADES[e.unidad || 'm'] || UNIDADES.m, a = UNIDADES[nueva] || UNIDADES.m;
  const conv = v => (v == null || !isFinite(v) || v === '') ? v : Number((v * de.factor / a.factor).toFixed(4));
  const r = Object.assign({}, e, { unidad: nueva });
  for (const k of ['largo', 'ancho', 'altura', 'perimetroManual']) if (k in e) r[k] = conv(e[k]);
  if (Array.isArray(e.tramos)) r.tramos = e.tramos.map(t => Object.assign({}, t, { largo: conv(t.largo), ancho: conv(t.ancho) }));
  if (Array.isArray(e.aberturas)) r.aberturas = e.aberturas.map(t => Object.assign({}, t, { ancho: conv(t.ancho), alto: conv(t.alto) }));
  return r;
}

/* Superficie de un tramo en m². */
function superficieTramo(t, unidad) {
  if (!(t.largo > 0 && t.ancho > 0)) return null;
  return aMetros(t.largo, unidad) * aMetros(t.ancho, unidad);
}

/* ---------- Dinero (para la Etapa 6) ---------- */

/* Redondea a centavos enteros, 0.5 sube. */
function centavos(x) {
  return Math.round(Number(Number(x).toFixed(6)));
}

/* Partida: cantidad, precios en centavos, % de desperdicio (solo material). */
function calcularPartida(p) {
  const cantidad = Number(p.cantidad) || 0;
  const desperdicio = Number(p.desperdicio) || 0;
  const material = centavos(cantidad * (p.precioMaterial || 0) * (1 + desperdicio / 100));
  const manoObra = centavos(cantidad * (p.precioManoObra || 0));
  return { material, manoObra, subtotal: material + manoObra };
}

/* Presupuesto completo. Porcentajes como números (10 = 10 %). */
function calcularPresupuesto(partidas, conf) {
  let material = 0, manoObra = 0;
  for (const p of partidas) {
    const r = calcularPartida(p);
    material += r.material;
    manoObra += r.manoObra;
  }
  const directo = material + manoObra;
  const indirectos = centavos(directo * (Number(conf.indirectos) || 0) / 100);
  const utilidad = centavos((directo + indirectos) * (Number(conf.utilidad) || 0) / 100);
  const subtotal = directo + indirectos + utilidad;
  const iva = conf.aplicarIva ? centavos(subtotal * (Number(conf.iva) || 0) / 100) : 0;
  return { material, manoObra, directo, indirectos, utilidad, subtotal, iva, total: subtotal + iva };
}

/* Formato $1,234.56 MXN */
function formatoMXN(cents) {
  const n = (cents || 0) / 100;
  return '$' + n.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' MXN';
}

/* ---------- Dinero y porcentajes escritos por el usuario (Etapa 6) ---------- */

/* Texto → centavos enteros. Acepta "1875", "1,875.00", "$1,234.5", "12,5" y "1.234,50".
   Devuelve { valor (centavos), error, vacio }. */
function leerDinero(texto) {
  const s0 = String(texto == null ? '' : texto).replace(/\s|\$|mxn/gi, '');
  if (s0 === '') return { valor: null, error: null, vacio: true };
  if (!/^-?[\d.,]+$/.test(s0) || !/\d/.test(s0)) return { valor: null, error: 'Escribe solo números, por ejemplo 1250.50', vacio: false };
  if (s0.startsWith('-')) return { valor: null, error: 'El precio no puede ser negativo.', vacio: false };
  const s = s0;
  const hayP = s.includes('.'), hayC = s.includes(',');
  let ent = s, dec = '';
  if (hayP && hayC) {                                   /* el último separador es el decimal */
    const sepDec = s.lastIndexOf('.') > s.lastIndexOf(',') ? '.' : ',';
    const sepMil = sepDec === '.' ? ',' : '.';
    const partes = s.split(sepDec);
    if (partes.length !== 2) return { valor: null, error: 'Escribe solo números, por ejemplo 1250.50', vacio: false };
    ent = partes[0].split(sepMil).join(''); dec = partes[1];
  } else if (hayP) {
    const partes = s.split('.');
    if (partes.length === 2) { ent = partes[0]; dec = partes[1]; } else ent = partes.join('');   /* varios puntos = miles */
  } else if (hayC) {
    const partes = s.split(',');
    if (partes.length === 2 && partes[1].length !== 3) { ent = partes[0]; dec = partes[1]; } else ent = partes.join('');   /* "12,5" decimal; "1,234" miles */
  }
  if (!/^\d*$/.test(ent) || !/^\d*$/.test(dec)) return { valor: null, error: 'Escribe solo números, por ejemplo 1250.50', vacio: false };
  if (dec.length > 2) return { valor: null, error: 'Usa máximo 2 decimales (centavos).', vacio: false };
  return { valor: parseInt(ent || '0', 10) * 100 + parseInt((dec + '00').slice(0, 2), 10), error: null, vacio: false };
}

/* Texto → porcentaje de 0 a 100. */
function leerPorcentaje(texto) {
  const r = leerNumero(String(texto == null ? '' : texto).replace('%', ''));
  if (r.vacio || r.error) return r;
  if (r.valor < 0 || r.valor > 100) return { valor: null, error: 'El porcentaje debe estar entre 0 y 100.', vacio: false };
  return r;
}

/* Texto → cantidad (0 o más). */
function leerCantidad(texto) {
  const r = leerNumero(texto);
  if (r.vacio || r.error) return r;
  if (r.valor < 0) return { valor: null, error: 'La cantidad no puede ser negativa.', vacio: false };
  return r;
}

/* 187500 → "1,875.00" (sin signo de pesos) */
function dineroTxt(cents) {
  if (cents == null) return '';
  return (cents / 100).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* 187500 → "$1,875.00" */
function formatoPesos(cents) { return '$' + dineroTxt(cents || 0); }

/* ---------- Listas de materiales y de mano de obra (Etapa 10) ----------
   Una línea por concepto. Un concepto sin ningún precio aparece en las dos listas
   (marcado "sin precio") para que no se olvide. */
function listasObra(partidas) {
  const filas = (partidas || []).map(p => {
    const r = calcularPartida(p);
    const desp = Number(p.desperdicio) || 0, cant = Number(p.cantidad) || 0;
    const sinPrecio = !(p.precioMaterial > 0) && !(p.precioManoObra > 0);
    return { id: p.id, descripcion: p.descripcion || 'Sin nombre', categoria: p.categoria || 'Otros', espacioId: p.espacioId || null,
      unidad: p.unidad, cantidad: cant, sinCantidad: !(cant > 0), desperdicio: desp, tipoCantidad: p.tipoCantidad,
      comprar: Number((cant * (1 + desp / 100)).toFixed(6)),
      costoMaterial: r.material, costoManoObra: r.manoObra, sinPrecio,
      llevaMaterial: p.precioMaterial > 0 || sinPrecio, llevaManoObra: p.precioManoObra > 0 || sinPrecio };
  });
  const materiales = filas.filter(f => f.llevaMaterial), manoObra = filas.filter(f => f.llevaManoObra);
  return { materiales, manoObra,
    totalMateriales: materiales.reduce((a, f) => a + f.costoMaterial, 0),
    totalManoObra: manoObra.reduce((a, f) => a + f.costoManoObra, 0) };
}

/* ---------- Lista de compras en unidades de tienda (v1.13) ----------
   Cada concepto puede decir qué se compra para hacerlo: compras = [{ nombre, unidad, rinde }],
   donde "rinde" es cuánto del concepto cubre una unidad de compra (ej. 1 cubeta rinde 60 m²).
   Se suma lo de todos los conceptos que usan el mismo material y se redondea hacia arriba
   UNA sola vez, al final. Los conceptos con material pero sin compras quedan en "sinDesglose". */
function compraMateriales(partidas) {
  const mapa = new Map(), sinDesglose = [];
  for (const p of partidas || []) {
    const cant = Number(p.cantidad) || 0, desp = Number(p.desperdicio) || 0;
    const compras = (Array.isArray(p.compras) ? p.compras : []).filter(c => c && String(c.nombre || '').trim() && Number(c.rinde) > 0);
    const llevaMaterial = p.precioMaterial > 0 || (!(p.precioMaterial > 0) && !(p.precioManoObra > 0));
    if (!compras.length) { if (llevaMaterial) sinDesglose.push(p); continue; }
    if (!(cant > 0)) continue;
    for (const c of compras) {
      const nombre = String(c.nombre).trim(), unidad = String(c.unidad || '').trim();
      const k = nombre.toLowerCase() + '|' + unidad.toLowerCase();
      if (!mapa.has(k)) mapa.set(k, { nombre, unidad, necesario: 0, conceptos: [] });
      const m = mapa.get(k);
      m.necesario += cant * (1 + desp / 100) / Number(c.rinde);
      if (!m.conceptos.includes(p.descripcion || 'Sin nombre')) m.conceptos.push(p.descripcion || 'Sin nombre');
    }
  }
  const lista = Array.from(mapa.values()).map(m => Object.assign(m, {
    necesario: Number(m.necesario.toFixed(4)), comprar: Math.ceil(Number(m.necesario.toFixed(4)) - 1e-9)
  })).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  return { lista, sinDesglose };
}

/* ---------- Cantidad tomada de varias medidas (v1.13) ----------
   campo: piso | plafon | muros | perimetro. El plafón mide lo mismo que el piso. */
function valorCampoEspacio(e, campo) {
  if (!e) return null;
  const c = calcularEspacio(e);
  const v = campo === 'piso' || campo === 'plafon' ? c.superficie : campo === 'muros' ? c.muros : campo === 'perimetro' ? c.perimetro : null;
  return v == null ? null : redondear2(v);
}
/* Fuentes de la cantidad de un concepto. Los datos viejos guardan una sola en "origen". */
function fuentesPartida(pt) {
  if (pt && Array.isArray(pt.origenes) && pt.origenes.length) return pt.origenes;
  return pt && pt.origen ? [pt.origen] : [];
}
/* Suma de las medidas (null si alguna ya no existe). */
function cantidadDeFuentes(fuentes, espacios) {
  if (!fuentes.length) return null;
  let s = 0;
  for (const f of fuentes) {
    const v = valorCampoEspacio((espacios || []).find(e => e.id === f.espacioId), f.campo);
    if (v == null) return null;
    s += v;
  }
  return redondear2(s);
}

/* ---------- Gasto contra avance (v1.13) ----------
   Compara lo gastado con lo que tocaría haber gastado según el avance de la obra.
   estado: sinGastos | sinAvance | bien | rapido | pasado. */
function gastoContraAvance({ costoDirecto = 0, gastado = 0, avance = null } = {}) {
  if (!(costoDirecto > 0) || !(gastado > 0)) return { estado: 'sinGastos' };
  const pctGastado = Math.round(gastado * 1000 / costoDirecto) / 10;
  if (gastado > costoDirecto) return { estado: 'pasado', pctGastado, exceso: gastado - costoDirecto };
  if (avance == null || !(avance > 0)) return { estado: 'sinAvance', pctGastado };
  const esperado = Math.round(costoDirecto * Math.min(100, avance) / 100);
  return { estado: gastado <= esperado * 1.1 ? 'bien' : 'rapido', pctGastado, esperado, avance };
}

/* ---------- Etapas sugeridas a partir del presupuesto (v1.13) ----------
   Una etapa por categoría de los conceptos, con peso = % del costo directo (mínimo 1).
   orden: lista de categorías en el orden de obra. */
const NOMBRE_ETAPA = { 'Instalaciones eléctricas': 'Electricidad', 'Instalaciones hidráulicas y sanitarias': 'Plomería' };
function etapasDesdePartidas(partidas, orden) {
  const suma = new Map();
  for (const p of partidas || []) {
    const cat = p.categoria || 'Otros';
    suma.set(cat, (suma.get(cat) || 0) + calcularPartida(p).subtotal);
  }
  const total = Array.from(suma.values()).reduce((a, b) => a + b, 0);
  const pos = c => { const i = (orden || []).indexOf(c); return i < 0 ? 999 : i; };
  return Array.from(suma, ([cat, v]) => ({ categoria: cat, nombre: NOMBRE_ETAPA[cat] || cat,
    peso: total > 0 ? Math.max(1, Math.round(v * 1000 / total) / 10) : 1 }))
    .sort((a, b) => pos(a.categoria) - pos(b.categoria));
}

/* ---------- Seguimiento de obra (Etapa 9) ----------
   Todo en centavos enteros. "total" es el total del presupuesto (null si no hay).
   "iva" es el % de IVA incluido en el total (0 si el presupuesto no lleva IVA).
   La utilidad a la fecha no cuenta como ganancia ni el IVA cobrado (es del SAT)
   ni lo que el cliente pagó de más (se le debe). */
function resumenObra({ total = null, costoDirecto = 0, pagos = [], gastos = [], iva = 0 } = {}) {
  const suma = l => l.reduce((a, x) => a + (Number.isInteger(x.monto) ? x.monto : 0), 0);
  const cobrado = suma(pagos), gastado = suma(gastos);
  const porCategoria = {};
  for (const g of gastos) if (Number.isInteger(g.monto)) porCategoria[g.categoria || 'otro'] = (porCategoria[g.categoria || 'otro'] || 0) + g.monto;
  const pagoDeMas = total == null ? 0 : Math.max(0, cobrado - total);
  const cobradoValido = cobrado - pagoDeMas;
  const pctIva = Number(iva) > 0 ? Number(iva) : 0;
  const ivaCobrado = pctIva ? centavos(cobradoValido * pctIva / (100 + pctIva)) : 0;
  const cobradoSinIva = cobradoValido - ivaCobrado;
  return {
    cobrado, gastado, porCategoria,
    porCobrar: total == null ? null : total - cobrado,
    avanceCobro: total ? Math.max(0, Math.min(100, Math.round(cobrado * 10000 / total) / 100)) : null,
    diferenciaCosto: costoDirecto && gastado > 0 ? costoDirecto - gastado : null,   /* + = gastaste menos de lo presupuestado; null si aún no hay gastos */
    pagoDeMas, ivaCobrado, cobradoSinIva,
    utilidadReal: cobradoSinIva - gastado                                         /* cobrado sin IVA ni pagos de más, menos gastado */
  };
}

/* Importes por concepto para el cliente: el costo directo ya con indirectos y utilidad repartidos,
   para no enseñar cuánto es costo y cuánto utilidad. La suma coincide exacta con el subtotal. */
function importesCliente(partidas, pr) {
  const t = calcularPresupuesto(partidas, { indirectos: pr.indirectos || 0, utilidad: pr.utilidad || 0, aplicarIva: pr.aplicarIva, iva: pr.iva || 0 });
  const subs = partidas.map(pt => calcularPartida(pt).subtotal);
  let imp = subs.map(s => t.directo > 0 ? Math.round(s * t.subtotal / t.directo) : 0);
  if (imp.length && t.directo > 0) imp[imp.length - 1] += t.subtotal - imp.reduce((a, b) => a + b, 0);
  return { t, imp };
}



/* ---------- Croquis: geometría pura (en metros) ---------- */

/* Caja que ocupa un espacio en el croquis. Irregular: aproximada con la misma superficie. */
function cajaEspacio(e) {
  const u = e.unidad || 'm';
  if (e.forma === 'irregular') {
    const r = calcularEspacio(e);
    const mas = (e.tramos || []).filter(t => t.largo > 0 && t.ancho > 0 && t.signo !== -1);
    if (!(r.superficie > 0) || !mas.length) return null;
    const w = Math.max(...mas.map(t => aMetros(t.largo, u)));
    return { w, h: r.superficie / w, aprox: true };
  }
  const w = aMetros(e.largo, u), h = aMetros(e.ancho, u);
  return w > 0 && h > 0 ? { w, h, aprox: false } : null;
}

/* Acomoda cajas en filas (de izquierda a derecha) para el primer croquis. items: [{id,w,h}] */
function distribuirCroquis(items, anchoMax, origenY) {
  const sep = 0.4, pos = {};
  let x = 0, y = origenY || 0, altoFila = 0;
  for (const it of items) {
    if (x > 0 && x + it.w > anchoMax) { x = 0; y += altoFila + sep; altoFila = 0; }
    pos[it.id] = { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 };
    x += it.w + sep; altoFila = Math.max(altoFila, it.h);
  }
  return pos;
}

/* Pega una caja a las orillas de las demás (y a la cuadrícula de 5 cm) si queda a menos de tol metros. */
function imanCroquis(m, otros, tol) {
  const mejor = (cands, actual) => {
    let d = null;
    for (const c of cands) if (Math.abs(c) <= tol && (d === null || Math.abs(c) < Math.abs(d))) d = c;
    return d === null ? Math.round(actual * 20) / 20 : actual + d;
  };
  const cx = [], cy = [];
  for (const o of otros) {
    cx.push(o.x + o.w - m.x, o.x - (m.x + m.w), o.x - m.x, o.x + o.w - (m.x + m.w));
    cy.push(o.y + o.h - m.y, o.y - (m.y + m.h), o.y - m.y, o.y + o.h - (m.y + m.h));
  }
  return { x: Math.round(mejor(cx, m.x) * 100) / 100, y: Math.round(mejor(cy, m.y) * 100) / 100 };
}

function limitesCroquis(cajas) {
  if (!cajas.length) return { minx: 0, miny: 0, maxx: 1, maxy: 1 };
  return { minx: Math.min(...cajas.map(c => c.x)), miny: Math.min(...cajas.map(c => c.y)),
    maxx: Math.max(...cajas.map(c => c.x + c.w)), maxy: Math.max(...cajas.map(c => c.y + c.h)) };
}

if (typeof module !== 'undefined') {
  module.exports = { compraMateriales, valorCampoEspacio, fuentesPartida, cantidadDeFuentes, gastoContraAvance, etapasDesdePartidas, listasObra, resumenObra, importesCliente, descuentoAberturas, convertirUnidadEspacio, UNIDADES, redondear2, aMetros, leerNumero, validarMedida, calcularEspacio,
    superficieTramo, cajaEspacio, distribuirCroquis, imanCroquis, limitesCroquis, centavos, calcularPartida, calcularPresupuesto, formatoMXN,
    leerDinero, leerPorcentaje, leerCantidad, dineroTxt, formatoPesos };
}
