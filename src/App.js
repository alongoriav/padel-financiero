import React, { useState, useCallback, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Upload, TrendingUp, TrendingDown, DollarSign, AlertTriangle, ChevronDown, ChevronRight, X, Info } from 'lucide-react';
import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { clasificarMovimiento, calcularER, parsearSantanderCSV, procesarShopify, CATEGORIAS_ER, UNIDADES, SHOPIFY_CAT_MAP } from './lib/clasificador';
import './App.css';

// ─── Presupuestos por categoría (editables en UI) ──────────────────────────
const PRESUPUESTOS_DEFAULT = {
  ING_MEMBRESIAS: 80000, ING_CLASES: 70000, ING_CANCHAS: 25000,
  ING_TORNEOS: 15000, ING_PROSHOP: 10000, ING_PLATAFORMAS: 200000,
  ING_BIENESTAR: 120000, ING_RENTAS: 20000, ING_REST_VENTAS: 80000,
  CV_INSUMOS_REST: 22000, CV_MATERIALES: 8000, CV_COMISIONES_TPV: 15000, CV_UNIFORMES: 5000,
  GO_NOMINA: 90000, GO_RENTA: 230000, GO_CFE: 55000, GO_SERVICIOS: 5000,
  GO_MANTENIMIENTO: 20000, GO_MARKETING: 30000, GO_PLATAFORMAS: 2000,
  GO_BANCARIOS: 5000, GO_FERRETERIA: 10000, GO_AMAZON: 3000,
  GO_ELECTRONICA: 5000, GO_FUMIGACION: 5000, GO_OTROS_OP: 10000, GO_TENENCIA: 3000,
  OE_IMSS: 70000, OE_ISR: 140000, OE_PRESTAMO: 0, OE_OTROS: 5000,
};

const SECCIONES = [
  { id: 'ingresos', label: 'Ingresos', signo: 1, colorClass: 'green' },
  { id: 'costo_ventas', label: 'Costo de ventas', signo: -1, colorClass: 'amber' },
  { id: 'gastos_operativos', label: 'Gastos operativos', signo: -1, colorClass: 'red' },
  { id: 'otros_egresos', label: 'Otros egresos', signo: -1, colorClass: 'gray' },
];

const fmt = (v) => '$' + Math.round(Math.abs(v || 0)).toLocaleString('es-MX');
const pct = (monto, presup) => presup > 0 ? Math.round((monto / presup) * 100) : null;

function semaforo(monto, presupuesto, tipo) {
  if (!presupuesto || presupuesto === 0) return 'neutral';
  const ratio = monto / presupuesto;
  if (tipo === 'ingreso') {
    if (ratio >= 1) return 'green';
    if (ratio >= 0.8) return 'amber';
    return 'red';
  }
  if (ratio <= 0.8) return 'green';
  if (ratio <= 1.0) return 'amber';
  return 'red';
}

export default function App() {
  const [movimientos, setMovimientos] = useState([]);
  const [presupuestos, setPresupuestos] = useState(PRESUPUESTOS_DEFAULT);
  const [unActiva, setUnActiva] = useState('padel');
  const [seccionesAbiertas, setSeccionesAbiertas] = useState({ ingresos: true, costo_ventas: true, gastos_operativos: true, otros_egresos: false });
  const [detalle, setDetalle] = useState(null);
  const [archivosSubidos, setArchivosSubidos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [editPresup, setEditPresup] = useState(null);
  const [mes, setMes] = useState('Enero 2026');

  // ── Procesamiento de archivos ───────────────────────────────────────────
  const procesarArchivo = useCallback(async (file) => {
    setCargando(true);
    const nombre = file.name.toLowerCase();
    let nuevos = [];

    try {
      if (nombre.endsWith('.csv')) {
        // Santander CSV
        const texto = await file.text();
        const filas = parsearSantanderCSV(texto);
        nuevos = filas.map(m => ({
          ...m,
          categoriaForzada: clasificarMovimiento(m.descripcion, m.deposito || m.retiro, m.deposito > 0 ? 'deposito' : 'retiro', 'santander'),
          un: determinarUN(m, 'santander'),
        }));
        setArchivosSubidos(a => [...a, { nombre: file.name, tipo: 'Santander CSV', count: nuevos.length }]);
      } else if (nombre.endsWith('.xlsx') || nombre.endsWith('.xls')) {
        // Shopify Excel
        const buf = await file.arrayBuffer();
        const wb = XLSX.read(buf, { type: 'array' });
        const wsName = wb.SheetNames.includes('Hoja5') ? 'Hoja5' : wb.SheetNames[0];
        const ws = wb.Sheets[wsName];
        const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
        const filas = [];
        for (const row of rows) {
          if (!row[0] || !row[1] || typeof row[2] !== 'number') continue;
          if (row[1] === 'Etiquetas de fila' || row[1] === 'Total general') continue;
          filas.push({ categoria: row[0], producto: row[1], monto: row[2] });
        }
        nuevos = procesarShopify(filas).map(m => ({
          ...m,
          un: m.unForzada || UNIDADES.PADEL,
        }));
        setArchivosSubidos(a => [...a, { nombre: file.name, tipo: 'Shopify Excel', count: nuevos.length }]);
      } else if (nombre.endsWith('.pdf')) {
        alert('El PDF de Banorte debe copiarse como texto. Por ahora usa el modo manual o pega el contenido en el campo de texto.');
        setCargando(false);
        return;
      }

      setMovimientos(prev => [...prev, ...nuevos]);
    } catch (e) {
      console.error(e);
      alert('Error procesando archivo: ' + e.message);
    }
    setCargando(false);
  }, []);

  function determinarUN(mov, banco) {
    if (banco === 'santander') return UNIDADES.RESTAURANTE;
    const catId = clasificarMovimiento(mov.descripcion, mov.deposito || mov.retiro, mov.deposito > 0 ? 'deposito' : 'retiro', banco);
    if (!catId || !CATEGORIAS_ER[catId]) return UNIDADES.PADEL;
    return CATEGORIAS_ER[catId].un || UNIDADES.PADEL;
  }

  const onDrop = useCallback((e) => {
    e.preventDefault();
    Array.from(e.dataTransfer?.files || e.target.files || []).forEach(procesarArchivo);
  }, [procesarArchivo]);

  // ── Cálculo del ER ──────────────────────────────────────────────────────
  const movsFiltrados = useMemo(() => {
    if (unActiva === 'consolidado') return movimientos;
    return movimientos.filter(m => m.un === unActiva || m.un === UNIDADES.COMPARTIDO);
  }, [movimientos, unActiva]);

  const er = useMemo(() => calcularER(movsFiltrados), [movsFiltrados]);

  const totales = useMemo(() => {
    const totalIngresos = SECCIONES[0].id;
    const secTotales = {};
    SECCIONES.forEach(sec => {
      secTotales[sec.id] = Object.values(er).filter(c => c.seccion === sec.id).reduce((s, c) => s + c.monto, 0);
    });
    const utilBruta = secTotales.ingresos - secTotales.costo_ventas;
    const ebitda = utilBruta - secTotales.gastos_operativos;
    const utilNeta = ebitda - secTotales.otros_egresos;
    return { ...secTotales, utilBruta, ebitda, utilNeta };
  }, [er]);

  // ── Datos para gráfica ─────────────────────────────────────────────────
  const graficaData = useMemo(() => {
    return [
      { name: 'Ingresos', valor: totales.ingresos, color: '#16a34a' },
      { name: 'Costo ventas', valor: totales.costo_ventas, color: '#d97706' },
      { name: 'Gtos. operativos', valor: totales.gastos_operativos, color: '#dc2626' },
      { name: 'Util. bruta', valor: totales.utilBruta, color: totales.utilBruta >= 0 ? '#0ea5e9' : '#dc2626' },
      { name: 'EBITDA', valor: totales.ebitda, color: totales.ebitda >= 0 ? '#7c3aed' : '#dc2626' },
      { name: 'Util. neta', valor: totales.utilNeta, color: totales.utilNeta >= 0 ? '#0d9488' : '#ef4444' },
    ];
  }, [totales]);

  const toggleSeccion = (id) => setSeccionesAbiertas(s => ({ ...s, [id]: !s[id] }));

  const hayDatos = movimientos.length > 0;

  return (
    <div className="app">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="header">
        <div className="header-inner">
          <div>
            <h1 className="header-title">Padel Camp</h1>
            <p className="header-sub">Estado de Resultados — {mes}</p>
          </div>
          <div className="header-actions">
            <select className="select-mes" value={mes} onChange={e => setMes(e.target.value)}>
              {['Enero 2026','Febrero 2026','Marzo 2026','Abril 2026','Mayo 2026','Junio 2026'].map(m => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="main">
        {/* ── Tabs UN ─────────────────────────────────────────────── */}
        <div className="tabs">
          {[['padel','UN Pádel'],['restaurante','UN Restaurante'],['consolidado','Consolidado']].map(([id,label]) => (
            <button key={id} className={`tab ${unActiva === id ? 'tab-active' : ''}`} onClick={() => setUnActiva(id)}>
              {label}
            </button>
          ))}
        </div>

        {/* ── Upload ──────────────────────────────────────────────── */}
        <div className="upload-zone" onDrop={onDrop} onDragOver={e => e.preventDefault()} onClick={() => document.getElementById('file-input').click()}>
          <input id="file-input" type="file" multiple accept=".csv,.xlsx,.xls,.pdf" style={{ display: 'none' }} onChange={onDrop} />
          <Upload size={20} />
          <span>{cargando ? 'Procesando...' : 'Arrastra o haz clic para cargar: Banorte PDF · Santander CSV · Shopify Excel'}</span>
        </div>

        {archivosSubidos.length > 0 && (
          <div className="archivos-subidos">
            {archivosSubidos.map((a, i) => (
              <div key={i} className="archivo-tag">
                <span className="archivo-tipo">{a.tipo}</span>
                <span>{a.nombre}</span>
                <span className="archivo-count">{a.count} movimientos</span>
                <button onClick={() => { setArchivosSubidos(prev => prev.filter((_,j)=>j!==i)); }} className="btn-remove"><X size={12} /></button>
              </div>
            ))}
          </div>
        )}

        {/* ── KPIs ────────────────────────────────────────────────── */}
        <div className="kpis">
          {[
            { label: 'Total ingresos', val: totales.ingresos, positive: true },
            { label: 'Utilidad bruta', val: totales.utilBruta, positive: totales.utilBruta >= 0 },
            { label: 'EBITDA', val: totales.ebitda, positive: totales.ebitda >= 0 },
            { label: 'Utilidad neta', val: totales.utilNeta, positive: totales.utilNeta >= 0 },
          ].map(k => (
            <div key={k.label} className="kpi">
              <div className="kpi-label">{k.label}</div>
              <div className={`kpi-val ${k.positive ? 'kpi-green' : 'kpi-red'}`}>{fmt(k.val)}</div>
            </div>
          ))}
        </div>

        {/* ── Gráfica ─────────────────────────────────────────────── */}
        {hayDatos && (
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={graficaData} barCategoryGap="25%">
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip formatter={(v) => fmt(v)} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Bar dataKey="valor" radius={[4,4,0,0]}>
                  {graficaData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* ── Semáforo leyenda ──────────────────────────────────────── */}
        <div className="legend">
          <span className="legend-item"><span className="dot dot-green" /> Dentro del presupuesto (&lt;80%)</span>
          <span className="legend-item"><span className="dot dot-amber" /> Alerta (80–100%)</span>
          <span className="legend-item"><span className="dot dot-red" /> Excedido (&gt;100%)</span>
        </div>

        {/* ── Estado de Resultados ─────────────────────────────────── */}
        <div className="er">

          {SECCIONES.map((sec, si) => {
            const cats = Object.values(er).filter(c => c.seccion === sec.id && (unActiva === 'consolidado' || c.un === unActiva || c.un === UNIDADES.COMPARTIDO));
            const totalSec = cats.reduce((s, c) => s + c.monto, 0);
            const abierta = seccionesAbiertas[sec.id];

            return (
              <div key={sec.id} className="er-seccion">
                <div className={`er-sec-header er-sec-${sec.colorClass}`} onClick={() => toggleSeccion(sec.id)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {abierta ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    <span className="er-sec-label">{sec.label}</span>
                  </div>
                  <span className={`er-sec-total er-${sec.colorClass}`}>
                    {sec.signo > 0 ? '+' : '–'} {fmt(totalSec)}
                  </span>
                </div>

                {abierta && (
                  <div className="er-sec-body">
                    <div className="er-col-header">
                      <span style={{ flex: 1 }}>Concepto</span>
                      <span style={{ width: 100, textAlign: 'right' }}>Presupuesto</span>
                      <span style={{ width: 110, textAlign: 'right' }}>Real</span>
                      <span style={{ width: 80, textAlign: 'center' }}>Estado</span>
                    </div>

                    {cats.filter(c => c.id !== 'TRASPASO').map(cat => {
                      const presup = presupuestos[cat.id] || 0;
                      const sem = semaforo(cat.monto, presup, cat.tipo);
                      const p = pct(cat.monto, presup);
                      const tieneMovs = cat.movimientos?.length > 0;

                      return (
                        <div key={cat.id} className={`er-row ${tieneMovs ? 'er-row-clickable' : ''}`}
                          onClick={() => tieneMovs && setDetalle(cat)}>
                          <span className="er-row-name">
                            {cat.label}
                            {tieneMovs && <span className="er-row-count">{cat.movimientos.length}</span>}
                          </span>
                          <span className="er-row-presup" onClick={e => { e.stopPropagation(); setEditPresup(cat.id); }}>
                            {presup ? fmt(presup) : <span className="er-row-add">+ presupuesto</span>}
                          </span>
                          <span className="er-row-monto">{fmt(cat.monto)}</span>
                          <span className="er-row-badge">
                            {p !== null && (
                              <span className={`badge badge-${sem}`}>
                                {sem === 'green' ? '✓' : sem === 'amber' ? '⚠' : '✕'} {p}%
                              </span>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Subtotales intermedios */}
                {si === 1 && (
                  <div className="er-subtotal">
                    <span>= Utilidad bruta</span>
                    <span className={totales.utilBruta >= 0 ? 'text-green' : 'text-red'}>{fmt(totales.utilBruta)}</span>
                  </div>
                )}
                {si === 2 && (
                  <div className="er-subtotal">
                    <span>= EBITDA</span>
                    <span className={totales.ebitda >= 0 ? 'text-green' : 'text-red'}>{fmt(totales.ebitda)}</span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Utilidad neta final */}
          <div className="er-utilidad-neta">
            <span>= Utilidad neta</span>
            <span className={totales.utilNeta >= 0 ? 'text-green' : 'text-red'}>{fmt(totales.utilNeta)}</span>
          </div>
        </div>

        {/* ── Nota sin datos ──────────────────────────────────────── */}
        {!hayDatos && (
          <div className="empty-state">
            <DollarSign size={40} style={{ opacity: 0.2 }} />
            <p>Carga tus archivos para ver el Estado de Resultados</p>
            <p style={{ fontSize: 13, opacity: 0.5 }}>Banorte PDF · Santander CSV · Shopify Excel (Hoja5)</p>
          </div>
        )}
      </main>

      {/* ── Modal detalle de movimientos ───────────────────────────── */}
      {detalle && (
        <div className="modal-overlay" onClick={() => setDetalle(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{detalle.label}</h2>
              <button className="btn-icon" onClick={() => setDetalle(null)}><X size={18} /></button>
            </div>
            <div className="modal-kpi">
              <div>
                <div className="kpi-label">Total</div>
                <div className="kpi-val">{fmt(detalle.monto)}</div>
              </div>
              <div>
                <div className="kpi-label">Movimientos</div>
                <div className="kpi-val">{detalle.movimientos?.length || 0}</div>
              </div>
            </div>
            <div className="modal-table-wrap">
              <table className="modal-table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Descripción</th>
                    <th>Banco</th>
                    <th style={{ textAlign: 'right' }}>Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {(detalle.movimientos || []).map((m, i) => (
                    <tr key={i}>
                      <td className="td-fecha">{m.fecha}</td>
                      <td className="td-desc">{m.descripcion?.slice(0, 70)}</td>
                      <td><span className="banco-badge">{m.banco}</span></td>
                      <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                        {fmt(m.deposito || m.retiro)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal editar presupuesto ────────────────────────────────── */}
      {editPresup && (
        <div className="modal-overlay" onClick={() => setEditPresup(null)}>
          <div className="modal modal-small" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Editar presupuesto</h2>
              <button className="btn-icon" onClick={() => setEditPresup(null)}><X size={18} /></button>
            </div>
            <p style={{ fontSize: 13, marginBottom: 12, opacity: 0.7 }}>{CATEGORIAS_ER[editPresup]?.label}</p>
            <input
              type="number"
              className="presup-input"
              defaultValue={presupuestos[editPresup] || ''}
              placeholder="Monto mensual $"
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  const val = parseFloat(e.target.value);
                  if (!isNaN(val)) {
                    setPresupuestos(p => ({ ...p, [editPresup]: val }));
                  }
                  setEditPresup(null);
                }
              }}
              autoFocus
            />
            <button className="btn-save" onClick={e => {
              const input = e.target.previousSibling;
              const val = parseFloat(input.value);
              if (!isNaN(val)) setPresupuestos(p => ({ ...p, [editPresup]: val }));
              setEditPresup(null);
            }}>Guardar</button>
          </div>
        </div>
      )}
    </div>
  );
}
