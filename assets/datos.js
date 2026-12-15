/*
  DATOS DE LA PRESENTACIÓN — INOMAX
  ---------------------------------
  Acá se editan los espacios, los panoramas y los marcadores. No hace falta tocar index.html.

  · panorama: nombre del archivo en assets/panoramas (sin ".js"). Vacío = "Imagen pendiente".
  · vista: hacia dónde mira la cámara al entrar { yaw, pitch } en grados.
  · ir:    marcadores de navegación  { yaw, pitch, a: "id del espacio de destino" }
  · info:  marcadores de información { yaw, pitch, titulo, texto }
  · comparar: (opcional) otro panorama del mismo espacio para verlo al lado { panorama, actual, nuevo }

  Para saber el yaw/pitch de un punto: abrí la presentación, mantené SHIFT y hacé click
  sobre el panorama. Aparece abajo con los valores y se copia al portapapeles.
*/
window.INOMAX = {
  proyecto: 'Inomax',
  tipo: 'Showroom',
  plantas: {
    baja: { nombre: 'Planta baja', imagen: 'assets/planos/planta-baja.png', pdf: 'assets/planos/Inomax - Planta baja.pdf' },
    alta: { nombre: 'Planta alta', imagen: 'assets/planos/planta-alta.png', pdf: 'assets/planos/Inomax - Planta alta.pdf' }
  },
  espacios: [
    /* ---------- PLANTA BAJA ---------- */
    { id: 'pb-showroom',  planta: 'baja', nombre: 'Showroom',  panorama: '' },
    { id: 'pb-recepcion', planta: 'baja', nombre: 'Recepción', panorama: '' },
    { id: 'pb-banos',     planta: 'baja', nombre: 'Baños',     panorama: '' },
    { id: 'pb-lockers',   planta: 'baja', nombre: 'Lockers',   panorama: '' },

    /* ---------- PLANTA ALTA ---------- */
    { id: 'pa-showroom', planta: 'alta', nombre: 'Showroom', panorama: '' },
    { id: 'pa-sala-reuniones', planta: 'alta', nombre: 'Sala de reuniones', panorama: 'pa-sala-reuniones',
      /* Comparación de calidad: se abre con el botón "Comparar calidad" */
      comparar: { panorama: 'pa-sala-reuniones-8k', actual: 'Actual · 4096 px', nuevo: 'Nuevo · 8192 px' },
      vista: { yaw: -40, pitch: -4 },
      ir: [
        { yaw: -90.6, pitch: -9, a: 'pa-sala-trabajo' }
      ],
      info: [
        { yaw: -33, pitch: -24, titulo: 'Mesa de reuniones', texto: 'Mesa de madera oscura con sillas tapizadas. Material y proveedor: a completar.' },
        { yaw: -54, pitch: 4, titulo: 'Pared modular', texto: 'Revestimiento de módulos con iluminación integrada. Material y proveedor: a completar.' }
      ]
    },
    { id: 'pa-sala-trabajo', planta: 'alta', nombre: 'Sala de trabajo', panorama: 'pa-sala-trabajo',
      vista: { yaw: 0, pitch: -4 },
      ir: [
        { yaw: -134, pitch: -7, a: 'pa-oficina-01' },
        { yaw: 56, pitch: -7, a: 'pa-sala-reuniones' }
      ],
      info: [
        { yaw: 2, pitch: -30, titulo: 'Sofá modular', texto: 'Módulos curvos tapizados en naranja, con mesas auxiliares. Modelo y proveedor: a completar.' },
        { yaw: 0, pitch: 52, titulo: 'Cielorraso de listones', texto: 'Listones de madera que siguen la curva del techo. Material y terminación: a completar.' },
        { yaw: 106, pitch: -15, titulo: 'Puestos de trabajo', texto: 'Escritorios con separadores naranjas y jardineras integradas. Proveedor: a completar.' }
      ]
    },
    { id: 'pa-oficina-01', planta: 'alta', nombre: 'Oficina 01', panorama: 'pa-oficina-01',
      vista: { yaw: 0, pitch: -6 },
      ir: [
        { yaw: 144, pitch: -12, a: 'pa-sala-trabajo' }
      ],
      info: [
        { yaw: -1, pitch: -20, titulo: 'Escritorio de dirección', texto: 'Escritorio curvo con tapa gris oscura. Modelo y proveedor: a completar.' },
        { yaw: -47, pitch: 0, titulo: 'Biblioteca iluminada', texto: 'Estantes con luz LED integrada. Material y terminación: a completar.' }
      ]
    },
    { id: 'pa-oficina-02', planta: 'alta', nombre: 'Oficina 02', panorama: '' },
    { id: 'pa-pasillo-comedor', planta: 'alta', nombre: 'Pasillo comedor', panorama: 'pa-pasillo-comedor',
      vista: { yaw: 0, pitch: -4 },
      ir: [
        { yaw: -1, pitch: -8, a: 'pa-banos' },
        { yaw: 88, pitch: -5, a: 'pa-comedor' },
        { yaw: -88, pitch: -5, a: 'pa-sala-trabajo' }
      ],
      info: []
    },
    { id: 'pa-banos', planta: 'alta', nombre: 'Baños', panorama: 'pa-banos',
      vista: { yaw: 5, pitch: -15 },
      ir: [
        { yaw: -95, pitch: -8, a: 'pa-pasillo-comedor' }
      ],
      info: [
        { yaw: -40, pitch: -40, titulo: 'Bacha suspendida', texto: 'Bacha de loza con grifería de pared. Modelo y proveedor: a completar.' },
        { yaw: 85, pitch: -30, titulo: 'Revestimiento granítico', texto: 'Zócalo alto de piedra granítica con buña negra. Material y proveedor: a completar.' }
      ]
    },
    { id: 'pa-comedor', planta: 'alta', nombre: 'Comedor', panorama: 'pa-comedor',
      vista: { yaw: 0, pitch: -4 },
      ir: [
        { yaw: -32, pitch: -5, a: 'pa-pasillo-comedor' }
      ],
      info: [
        { yaw: -8, pitch: -17, titulo: 'Isla de cocina', texto: 'Isla y muebles de cocina en terracota con iluminación bajo alacena. Material y proveedor: a completar.' },
        { yaw: 92, pitch: -16, titulo: 'Barra con lámparas', texto: 'Barra curva con sillas altas y lámparas de mesa. Modelo y proveedor: a completar.' },
        { yaw: -54, pitch: 50, titulo: 'Cielorraso abovedado', texto: 'Bóvedas con nervios y rieles de luz. Material y terminación: a completar.' }
      ]
    }
  ]
};
