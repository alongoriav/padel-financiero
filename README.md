# Padel Camp — Sistema de Estado de Resultados

## Descripción
Sistema financiero para análisis de estados de cuenta bancarios y Shopify, con clasificación automática de movimientos y Estado de Resultados mensual por unidad de negocio.

## Cómo desplegar en Vercel

### Paso 1 — Sube el código a GitHub
1. Crea un repositorio nuevo en github.com (puede ser privado)
2. Sube la carpeta `padel-financiero` completa

### Paso 2 — Conecta Vercel
1. Ve a vercel.com e inicia sesión
2. Click "New Project" → importa tu repositorio de GitHub
3. Vercel detecta automáticamente que es Create React App
4. Click "Deploy" — listo en ~2 minutos

La URL queda algo como: `padel-financiero.vercel.app`

---

## Uso del sistema

### Archivos que puedes cargar:
| Archivo | Banco/Fuente | Formato |
|---------|-------------|---------|
| Estado de cuenta | **Banorte** | PDF (próximamente CSV) |
| Estado de cuenta | **Santander** | CSV (`20260302_MovimientosCheque.csv`) |
| Reporte de ventas | **Shopify** | Excel (Hoja5 — tabla pivot por categoría) |

### Cómo cargar archivos:
1. Arrastra los archivos a la zona de carga, o haz clic para buscarlos
2. El sistema clasifica automáticamente cada movimiento
3. Puedes ver el detalle de cada categoría haciendo clic en ella

### Clasificación automática:
El sistema reconoce y clasifica automáticamente:
- **Ingresos Pádel**: Playtomic, Efevoo Pay, Gympass/Wellhub, TotalPass, membresías por SPEI
- **Ingresos Restaurante**: TPV Santander (DEPOSITO VENTAS DEL DIA)
- **Shopify**: por categoría de producto (Academias→Clases, Membresía, Torneo, etc.)
- **Nómina**: retiros con código emisor 91125 y CARGO PAGO NOMINA
- **CFE**: COMISION FEDERA / CFE
- **IMSS**: LDC-IMSS
- **ISR**: PAGO REFERENCIADO / IMPUESTO DEPOSITO REFERENCIADO
- **Comisiones TPV**: COMISION 0905..., COBRO POR TASA DE DESCUENTO
- **Proveedores**: Four Materiales, BMA Marketing, Steren, Amazon, etc.

### Semáforos:
- 🟢 **Verde**: gasto < 80% del presupuesto (o ingreso > 100%)
- 🟡 **Ámbar**: gasto entre 80–100% del presupuesto
- 🔴 **Rojo**: gasto excede el presupuesto

### Presupuestos:
Haz clic en el monto de presupuesto de cualquier categoría para editarlo.

---

## Próximas mejoras
- [ ] Parser automático de PDF Banorte
- [ ] Guardado de datos en Supabase
- [ ] Comparativo histórico mes a mes
- [ ] Exportar a Excel
- [ ] Alertas por correo cuando un gasto excede el presupuesto
