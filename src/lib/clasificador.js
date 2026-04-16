// ============================================================
// MOTOR DE CLASIFICACIÓN — Padel Camp SA de CV
// Basado en análisis real de estados de cuenta Banorte + Santander
// ============================================================

export const UNIDADES = {
  PADEL: 'padel',
  RESTAURANTE: 'restaurante',
  COMPARTIDO: 'compartido',
  IGNORAR: 'ignorar',
};

export const CATEGORIAS_ER = {
  // INGRESOS
  ING_MEMBRESIAS: { id: 'ING_MEMBRESIAS', label: 'Membresías / mensualidades', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.PADEL },
  ING_CLASES: { id: 'ING_CLASES', label: 'Clases y academias', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.PADEL },
  ING_CANCHAS: { id: 'ING_CANCHAS', label: 'Renta de canchas', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.PADEL },
  ING_TORNEOS: { id: 'ING_TORNEOS', label: 'Torneos y eventos', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.PADEL },
  ING_PROSHOP: { id: 'ING_PROSHOP', label: 'Pro-Shop (productos)', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.PADEL },
  ING_PLATAFORMAS: { id: 'ING_PLATAFORMAS', label: 'Playtomic / Efevoo / Amex', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.PADEL },
  ING_BIENESTAR: { id: 'ING_BIENESTAR', label: 'Wellhub / Gympass / TotalPass', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.PADEL },
  ING_RENTAS: { id: 'ING_RENTAS', label: 'Rentas de espacios', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.PADEL },
  ING_REST_VENTAS: { id: 'ING_REST_VENTAS', label: 'Ventas restaurante (TPV)', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.RESTAURANTE },
  ING_REST_OTROS: { id: 'ING_REST_OTROS', label: 'Otros ingresos restaurante', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.RESTAURANTE },
  ING_OTROS: { id: 'ING_OTROS', label: 'Otros ingresos', seccion: 'ingresos', tipo: 'ingreso', un: UNIDADES.COMPARTIDO },

  // COSTO DE VENTAS
  CV_INSUMOS_REST: { id: 'CV_INSUMOS_REST', label: 'Insumos restaurante (Sam\'s, OXXO, etc.)', seccion: 'costo_ventas', tipo: 'egreso', un: UNIDADES.RESTAURANTE },
  CV_MATERIALES: { id: 'CV_MATERIALES', label: 'Materiales deportivos / Four Padel', seccion: 'costo_ventas', tipo: 'egreso', un: UNIDADES.PADEL },
  CV_COMISIONES_TPV: { id: 'CV_COMISIONES_TPV', label: 'Comisiones TPV bancarias', seccion: 'costo_ventas', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  CV_UNIFORMES: { id: 'CV_UNIFORMES', label: 'Uniformes y textiles (Parches y Textiles)', seccion: 'costo_ventas', tipo: 'egreso', un: UNIDADES.PADEL },

  // GASTOS OPERATIVOS
  GO_NOMINA: { id: 'GO_NOMINA', label: 'Nómina y honorarios', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_RENTA: { id: 'GO_RENTA', label: 'Renta e instalaciones', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_CFE: { id: 'GO_CFE', label: 'CFE (electricidad)', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_SERVICIOS: { id: 'GO_SERVICIOS', label: 'Otros servicios (agua, gas, internet)', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_MANTENIMIENTO: { id: 'GO_MANTENIMIENTO', label: 'Mantenimiento y reparaciones', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_MARKETING: { id: 'GO_MARKETING', label: 'Marketing y publicidad (BMA)', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.PADEL },
  GO_PLATAFORMAS: { id: 'GO_PLATAFORMAS', label: 'Plataformas digitales (WIX, ChatGPT, etc.)', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.PADEL },
  GO_BANCARIOS: { id: 'GO_BANCARIOS', label: 'Comisiones y gastos bancarios', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_FUMIGACION: { id: 'GO_FUMIGACION', label: 'Fumigación y limpieza', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_ELECTRONICA: { id: 'GO_ELECTRONICA', label: 'Electrónica y equipo (Steren, etc.)', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_FERRETERIA: { id: 'GO_FERRETERIA', label: 'Ferretería y construcción', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_AMAZON: { id: 'GO_AMAZON', label: 'Compras Amazon / e-commerce', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_TENENCIA: { id: 'GO_TENENCIA', label: 'Tenencia y permisos vehiculares', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  GO_OTROS_OP: { id: 'GO_OTROS_OP', label: 'Otros gastos operativos', seccion: 'gastos_operativos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },

  // OTROS EGRESOS
  OE_IMSS: { id: 'OE_IMSS', label: 'IMSS', seccion: 'otros_egresos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  OE_ISR: { id: 'OE_ISR', label: 'ISR / SAT', seccion: 'otros_egresos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  OE_PRESTAMO: { id: 'OE_PRESTAMO', label: 'Devolución préstamo socios', seccion: 'otros_egresos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },
  OE_OTROS: { id: 'OE_OTROS', label: 'Otros egresos extraordinarios', seccion: 'otros_egresos', tipo: 'egreso', un: UNIDADES.COMPARTIDO },

  // TRASPASOS / INTERNOS (no van al ER)
  TRASPASO: { id: 'TRASPASO', label: 'Traspaso entre cuentas', seccion: null, tipo: null, un: UNIDADES.IGNORAR },
};

// ============================================================
// REGLAS DE CLASIFICACIÓN — Banorte
// ============================================================
const REGLAS_BANORTE = [
  // IGNORAR — comisiones IVA que ya vienen neteadas
  { patron: /^(IVA COMISION|IVA REP TDDN)/i, cat: null, ignorar: true },

  // INGRESOS PLATAFORMAS
  { patron: /PLAYTOMIC/i, cat: 'ING_PLATAFORMAS' },
  { patron: /EFEVOO|EFEVOOPAY/i, cat: 'ING_PLATAFORMAS' },
  { patron: /AMEXCO|AMERICAN EXPRESS/i, cat: 'ING_PLATAFORMAS', soloDeposito: true },
  { patron: /GYMPASS|WELLHUB/i, cat: 'ING_BIENESTAR' },
  { patron: /TOTAL PASS|TOTALPASS/i, cat: 'ING_BIENESTAR' },

  // INGRESOS TPV PADEL (PADEL CAMP terminales 09057602 y 09057622)
  { patron: /^PADEL CAMP 0905/i, cat: 'ING_PLATAFORMAS', soloDeposito: true },

  // INGRESOS SPEI — clasificar por concepto del pagador
  { patron: /membre[sí]|mensual|membresia/i, cat: 'ING_MEMBRESIAS', soloDeposito: true },
  { patron: /clase[s]?\s|clases\s|htd|htr|clase doble|clase individual/i, cat: 'ING_CLASES', soloDeposito: true },
  { patron: /torneo|inscripci[oó]n|inscrip[ct]|anual/i, cat: 'ING_TORNEOS', soloDeposito: true },
  { patron: /cancha|renta cancha/i, cat: 'ING_CANCHAS', soloDeposito: true },
  { patron: /estacionamiento/i, cat: 'ING_RENTAS', soloDeposito: true },
  { patron: /patrocinio/i, cat: 'ING_OTROS', soloDeposito: true },
  { patron: /plaguiza|fumiga/i, cat: 'GO_FUMIGACION', soloDeposito: true },

  // DEPÓSITOS GENÉRICOS
  { patron: /^DEP\.EFECTIVO/i, cat: 'ING_OTROS', soloDeposito: true },
  { patron: /^DEPOSITO DE CUENTA/i, cat: 'ING_OTROS', soloDeposito: true },
  { patron: /^TRASPASO.*DE LA CUENTA/i, cat: 'ING_OTROS', soloDeposito: true },
  { patron: /^CPO|^SPIN|mercado pago/i, cat: 'ING_TORNEOS', soloDeposito: true },

  // NÓMINA
  { patron: /PAGO DE NOMINA|PAGO NOM|DEP\.NOM|DISPERSION NOMINA/i, cat: 'GO_NOMINA' },
  { patron: /RETIRO DEP\. ELECTRONICO.*91125/i, cat: 'GO_NOMINA' },
  { patron: /RETIRO DEP\. ELECTRONICO/i, cat: 'GO_NOMINA', soloRetiro: true },

  // IMSS / SAT
  { patron: /LDC-IMSS|PAGO.*IMSS/i, cat: 'OE_IMSS' },
  { patron: /IMPUESTO DEPOSITO REFERENCIADO|PAGO REFERENCIADO/i, cat: 'OE_ISR' },
  { patron: /CONCENTRACION IMPUESTO SOBRE/i, cat: 'OE_ISR' },

  // CFE
  { patron: /COMISION FEDERA|CFE/i, cat: 'GO_CFE' },

  // RENTA (pago grande a persona física — Nelly Jar / Elvia Garza)
  { patron: /Nelly Jar|pago fac/i, cat: 'GO_RENTA' },
  { patron: /Elvia Esther Garza/i, cat: 'GO_RENTA' },

  // MARKETING
  { patron: /BMA Marketin/i, cat: 'GO_MARKETING' },
  { patron: /PUSHITREPLAYS/i, cat: 'GO_MARKETING' },

  // PLATAFORMAS DIGITALES
  { patron: /WIX MEXICO/i, cat: 'GO_PLATAFORMAS' },
  { patron: /OPENAI|CHATGPT/i, cat: 'GO_PLATAFORMAS' },

  // MATERIALES DEPORTIVOS
  { patron: /FOUR Materiales|FMS230616/i, cat: 'CV_MATERIALES' },
  { patron: /parches y textiles/i, cat: 'CV_UNIFORMES' },

  // COMISIONES TPV BANORTE
  { patron: /^COMISION 0905/i, cat: 'CV_COMISIONES_TPV' },
  { patron: /FACTURACION 0905/i, cat: 'GO_BANCARIOS' },

  // GASTOS BANCARIOS
  { patron: /DOMICILIACION.*AMEX/i, cat: 'GO_BANCARIOS', soloRetiro: true },
  { patron: /REPOSICION DE TARJETA/i, cat: 'GO_BANCARIOS' },
  { patron: /COM\. DISPERSION NOMINA/i, cat: 'GO_BANCARIOS' },
  { patron: /CHEQUE PAGADO/i, cat: 'GO_OTROS_OP' },

  // MANTENIMIENTO
  { patron: /FERRE|FERRETERIA|PSS SOLUCIO/i, cat: 'GO_FERRETERIA' },
  { patron: /FER SURTIDOR|SURTIDOR ELECT/i, cat: 'GO_MANTENIMIENTO' },
  { patron: /HOME DEPOT/i, cat: 'GO_FERRETERIA' },
  { patron: /QUIMICOS.*INSUMOS|ALQUIMEX/i, cat: 'GO_MANTENIMIENTO' },
  { patron: /IAMERSO/i, cat: 'GO_MANTENIMIENTO' },
  { patron: /sistemas de excelencia/i, cat: 'GO_MANTENIMIENTO' },
  { patron: /PC FORC/i, cat: 'GO_MANTENIMIENTO' },

  // ELECTRÓNICA
  { patron: /STEREN/i, cat: 'GO_ELECTRONICA' },
  { patron: /EBW GENERAL/i, cat: 'GO_ELECTRONICA' },

  // AMAZON
  { patron: /AMAZON|STR\*AMAZON/i, cat: 'GO_AMAZON' },

  // INSUMOS RESTAURANTE
  { patron: /OXXO CORREGIDORA/i, cat: 'CV_INSUMOS_REST' },

  // ACIER CAPITA / SLIM CAPITA — proveedor mantenimiento canchas
  { patron: /acier capita|slim capita/i, cat: 'GO_MANTENIMIENTO' },
  { patron: /Mauricio Garcia Gonza/i, cat: 'GO_MANTENIMIENTO', soloRetiro: true },

  // PRÉSTAMO SOCIOS
  { patron: /devolucion prestamo socios/i, cat: 'OE_PRESTAMO' },

  // FUMIGACIÓN
  { patron: /Plaguiza|Fumiga/i, cat: 'GO_FUMIGACION', soloRetiro: true },

  // GENÉRICO SPEI RECIBIDO — ingresos no clasificados
  { patron: /SPEI RECIBIDO/i, cat: 'ING_OTROS', soloDeposito: true },
  { patron: /TRASPASO/i, cat: 'ING_OTROS', soloDeposito: true },
  { patron: /COMPRA ORDEN DE PAGO SPEI/i, cat: 'GO_OTROS_OP', soloRetiro: true },
  { patron: /TRASPASO A CUENTA DE TERCEROS/i, cat: 'GO_OTROS_OP', soloRetiro: true },
];

// ============================================================
// REGLAS DE CLASIFICACIÓN — Santander
// ============================================================
const REGLAS_SANTANDER = [
  // INGRESOS RESTAURANTE (TPV terminal afiliada)
  { patron: /DEPOSITO VENTAS DEL DIA|CAMBIO DE MONEDA DCC|BONIF IVA/i, cat: 'ING_REST_VENTAS', soloDeposito: true },

  // NÓMINA
  { patron: /CARGO PAGO NOMINA/i, cat: 'GO_NOMINA' },

  // COMISIONES TPV
  { patron: /COBRO POR TASA DE DESCUENTO|COBRO IVA/i, cat: 'CV_COMISIONES_TPV' },

  // GASTOS CON TARJETA CORPORATIVA SANTANDER
  { patron: /TENENCI|TENENCIA/i, cat: 'GO_TENENCIA' },
  { patron: /ABTS CF|SAN JUAN|SN PEDRO.*CFS/i, cat: 'CV_INSUMOS_REST' },  // Costco / HEB / supermercado
  { patron: /MUNICIPIO DE SA|MSP/i, cat: 'GO_SERVICIOS' },
  { patron: /GARAGE Y TALLER/i, cat: 'GO_MANTENIMIENTO' },
  { patron: /ELECTROD MADERO/i, cat: 'GO_MANTENIMIENTO' },
  { patron: /SAMS CLUB|SAM'S/i, cat: 'CV_INSUMOS_REST' },
  { patron: /TEMU|DLO\*TEMU/i, cat: 'GO_AMAZON' },
  { patron: /CONSUMO LOCAL AJENO/i, cat: 'GO_OTROS_OP', soloRetiro: true },
];

// ============================================================
// FUNCIÓN PRINCIPAL DE CLASIFICACIÓN
// ============================================================
export function clasificarMovimiento(descripcion, monto, tipo, banco) {
  // tipo: 'deposito' | 'retiro'
  const desc = descripcion?.toUpperCase() || '';
  const reglas = banco === 'santander' ? REGLAS_SANTANDER : REGLAS_BANORTE;

  for (const regla of reglas) {
    if (!regla.patron.test(descripcion)) continue;
    if (regla.ignorar) return null; // ignorar este movimiento
    if (regla.soloDeposito && tipo !== 'deposito') continue;
    if (regla.soloRetiro && tipo !== 'retiro') continue;
    if (!regla.cat) return null;
    return regla.cat;
  }

  // Fallback
  return tipo === 'deposito' ? 'ING_OTROS' : 'GO_OTROS_OP';
}

// ============================================================
// PARSERS
// ============================================================

export function parsearBanorte(texto) {
  const movimientos = [];
  const lineas = texto.split('\n');
  const regexFecha = /^(\d{2}-[A-Z]{3}-\d{2})/;

  for (const linea of lineas) {
    const match = linea.match(regexFecha);
    if (!match) continue;

    const fecha = match[1];
    const resto = linea.slice(fecha.length).trim();

    // Buscar números al final
    const nums = resto.match(/([\d,]+\.?\d*)\s+([\d,]+\.?\d*)\s+([\d,]+\.\d{2})\s*$/);
    if (!nums) {
      // Solo saldo (sin depósito ni retiro en esta línea)
      continue;
    }

    const n1 = parseFloat(nums[1].replace(/,/g, ''));
    const n2 = parseFloat(nums[2].replace(/,/g, ''));
    const saldo = parseFloat(nums[3].replace(/,/g, ''));
    const descripcion = resto.replace(nums[0], '').trim();

    // Determinar cuál es depósito y cuál retiro
    // Si n2 es el saldo anterior + n1 = saldo actual → n1 es depósito
    // Si saldo anterior - n1 = saldo actual → n1 es retiro
    // Simplificación: si hay dos números antes del saldo, el primero es depósito el segundo retiro
    // En el formato Banorte: DEPOSITO | RETIRO | SALDO
    movimientos.push({
      fecha,
      descripcion,
      deposito: n1 > 0 && n2 === 0 ? n1 : (n1 > 0 && n2 > 0 ? n1 : 0),
      retiro: n1 > 0 && n2 === 0 ? 0 : (n1 > 0 && n2 > 0 ? n2 : n1),
      saldo,
      banco: 'banorte',
    });
  }

  return movimientos;
}

export function parsearSantanderCSV(csvText) {
  const movimientos = [];
  const lineas = csvText.split('\n').slice(1); // skip header

  for (const linea of lineas) {
    if (!linea.trim()) continue;
    const cols = linea.split(',');
    if (cols.length < 7) continue;

    const fecha = cols[1]?.replace(/'/g, '').trim();
    const descripcion = cols[4]?.trim();
    const signo = cols[5]?.trim();
    const importeStr = cols[6]?.trim();
    const importe = parseFloat(importeStr);

    if (!fecha || !descripcion || isNaN(importe)) continue;

    movimientos.push({
      fecha: formatFechaSantander(fecha),
      descripcion,
      deposito: signo === '+' ? importe : 0,
      retiro: signo === '-' ? importe : 0,
      saldo: parseFloat(cols[7]) || 0,
      banco: 'santander',
    });
  }

  return movimientos;
}

function formatFechaSantander(f) {
  // '02012026' → '02-ENE-26'
  if (!f || f.length < 8) return f;
  const d = f.slice(0, 2);
  const m = f.slice(2, 4);
  const y = f.slice(6, 8);
  const meses = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
  const mesNombre = meses[parseInt(m, 10) - 1] || m;
  return `${d}-${mesNombre}-${y}`;
}

// ============================================================
// SHOPIFY CATEGORIES MAPPING
// ============================================================
export const SHOPIFY_CAT_MAP = {
  'Academias': 'ING_CLASES',
  'Clase': 'ING_CLASES',
  'Membresía': 'ING_MEMBRESIAS',
  'Membresia': 'ING_MEMBRESIAS',
  'Torneo': 'ING_TORNEOS',
  'Renta Cancha': 'ING_CANCHAS',
  'Rentas': 'ING_RENTAS',
  'Pro-Shop': 'ING_PROSHOP',
  'Snack': 'ING_REST_VENTAS',
};

export function procesarShopify(filas) {
  // filas: [{ categoria, producto, monto }]
  return filas.map(f => ({
    fecha: 'Shopify',
    descripcion: `${f.categoria} — ${f.producto}`,
    deposito: f.monto,
    retiro: 0,
    saldo: 0,
    banco: 'shopify',
    categoriaForzada: SHOPIFY_CAT_MAP[f.categoria] || 'ING_OTROS',
    unForzada: CATEGORIAS_ER[SHOPIFY_CAT_MAP[f.categoria] || 'ING_OTROS']?.un || UNIDADES.PADEL,
  }));
}

// ============================================================
// AGREGAR MOVIMIENTOS AL ESTADO DE RESULTADOS
// ============================================================
export function calcularER(movimientos) {
  const er = {};
  // Inicializar todas las categorías
  Object.keys(CATEGORIAS_ER).forEach(id => {
    er[id] = { id, ...CATEGORIAS_ER[id], monto: 0, movimientos: [] };
  });

  for (const mov of movimientos) {
    const catId = mov.categoriaForzada || clasificarMovimiento(
      mov.descripcion,
      mov.deposito || mov.retiro,
      mov.deposito > 0 ? 'deposito' : 'retiro',
      mov.banco
    );

    if (!catId || !er[catId]) continue;
    const monto = mov.deposito > 0 ? mov.deposito : mov.retiro;
    er[catId].monto += monto;
    er[catId].movimientos.push(mov);
  }

  return er;
}
