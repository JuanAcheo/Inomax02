/*
  DATOS DE LA PRESENTACIÓN — INOMAX
  ---------------------------------
  Guardado desde el modo edición (tecla E) el 16/12/2026, 11:17:55.
  Acá están los espacios, los panoramas y los marcadores. No hace falta tocar index.html.

  · panorama: nombre del archivo en assets/panoramas (sin ".js"). Vacío = "Imagen pendiente".
  · vista: hacia dónde mira la cámara al entrar { yaw, pitch } en grados.
  · ir:    marcadores de navegación  { yaw, pitch, a: "id del espacio de destino" }
  · info:  marcadores de información { yaw, pitch, titulo, texto }
  · galeria: (opcional) imágenes o videos que se abren con el botón "Galería" ["assets/galeria/foto.jpg", ...]
*/
window.INOMAX = {
  proyecto: "Inomax",
  tipo: "Showroom",
  plantas: {
    baja: { nombre: "Planta baja", imagen: "assets/planos/planta-baja.png", pdf: "assets/planos/Inomax - Planta baja.pdf" },
    alta: { nombre: "Planta alta", imagen: "assets/planos/planta-alta.png", pdf: "assets/planos/Inomax - Planta alta.pdf" }
  },
  espacios: [
    /* ---------- PLANTA BAJA ---------- */
    { id: "pb-showroom", planta: "baja", nombre: "Showroom", panorama: "pb-showroom",
      vista: { yaw: 15, pitch: -5 },
      ir: [
        { yaw: -150, pitch: -2, a: "pa-showroom" },
        { yaw: -9.6, pitch: -1.2, a: "pb-banos" },
        { yaw: -49.7, pitch: -1.2, a: "pb-lockers" }
      ],
      info: [
        { yaw: 10, pitch: -12, titulo: "Mostrador de recepción", texto: "Mostrador con logo retroiluminado y fondo de listones naranjas. Material y proveedor: a completar." },
        { yaw: 75, pitch: -5, titulo: "Exhibidores por línea", texto: "Paneles de exhibición de cada línea de productos. Material y proveedor: a completar." },
        { yaw: -20, pitch: 42, titulo: "Cielorraso abovedado", texto: "Bóvedas con nervios y luz perimetral. Material y terminación: a completar." }
      ]
    },
    { id: "pb-banos", planta: "baja", nombre: "Baño hombres", panorama: "pb-banos",
      vista: { yaw: 55, pitch: -15 },
      ir: [
        { yaw: -133.3, pitch: -5.1, a: "pb-showroom" },
        { yaw: -145.6, pitch: -4.3, a: "pb-banos-m" }
      ],
      info: [
        { yaw: 90, pitch: -35, titulo: "Bacha corrida", texto: "Bacha curva de tres puestos con grifería de pared. Modelo y proveedor: a completar." },
        { yaw: -40, pitch: -5, titulo: "Cabinas", texto: "Divisiones de cabinas en terracota. Material y proveedor: a completar." }
      ]
    },
    { id: "pb-banos-m", planta: "baja", nombre: "Baño mujeres", panorama: "pb-banos-m",
      vista: { yaw: 15, pitch: -15 },
      ir: [
        { yaw: -100, pitch: -5, a: "pb-showroom" }
      ],
      info: [
        { yaw: 10, pitch: -45, titulo: "Bacha corrida", texto: "Bacha curva con grifería de pared. Modelo y proveedor: a completar." },
        { yaw: 130, pitch: -35, titulo: "Revestimiento granítico", texto: "Zócalo alto de piedra granítica. Material y proveedor: a completar." }
      ]
    },
    { id: "pb-lockers", planta: "baja", nombre: "Lockers", panorama: "pb-lockers",
      vista: { yaw: 0, pitch: -5 },
      ir: [
        { yaw: -170, pitch: -10, a: "pb-showroom" }
      ],
      info: [
        { yaw: -70, pitch: -5, titulo: "Lockers", texto: "Módulos de madera con cerradura electrónica. Material y proveedor: a completar." }
      ]
    },
    /* ---------- PLANTA ALTA ---------- */
    { id: "pa-showroom", planta: "alta", nombre: "Showroom", panorama: "pa-showroom",
      galeria: ["assets/galeria/showroom-03.jpg", "assets/galeria/showroom-04.jpg", "assets/portada.mp4"],
      vista: { yaw: 75, pitch: -5 },
      ir: [
        { yaw: -165, pitch: -12, a: "pa-sala-reuniones" },
        { yaw: 165, pitch: -8, a: "pa-sala-trabajo" },
        { yaw: -35, pitch: -18, a: "pb-showroom" }
      ],
      info: [
        { yaw: 90, pitch: -35, titulo: "Exhibidores de vidrio", texto: "Tarimas blancas con muestras de vidrio y herrajes. Material y proveedor: a completar." },
        { yaw: 128, pitch: -15, titulo: "Mostrador", texto: "Mueble oscuro con tapa naranja. Material y proveedor: a completar." },
        { yaw: -20.7, pitch: 1, titulo: "Doble altura", texto: "Vacío con vista al showroom de planta baja." }
      ]
    },
    { id: "pa-sala-reuniones", planta: "alta", nombre: "Sala de reuniones", panorama: "pa-sala-reuniones",
      galeria: ["assets/galeria/sr_001.jpg", "assets/galeria/sr_002.jpg", "assets/galeria/sr_003.jpg", "assets/galeria/sr_004.jpg", "assets/galeria/sr_005.jpg", "assets/galeria/sr_ant_01.jpg", "assets/galeria/sr_ant_02.jpg", "assets/galeria/sr_ant_03.jpg", "assets/galeria/sr_ant_04.jpg", "assets/galeria/sr_ant_05.jpg"],
      vista: { yaw: 5, pitch: -8 },
      ir: [
        { yaw: -95, pitch: -8, a: "pa-sala-trabajo" },
        { yaw: 110, pitch: -12, a: "pa-showroom" }
      ],
      info: [
        { yaw: 5, pitch: -25, titulo: "Mesa de reuniones", texto: "Mesa de madera oscura con sillas tapizadas. Material y proveedor: a completar." },
        { yaw: -35, pitch: 5, titulo: "Pared modular", texto: "Revestimiento de módulos con iluminación integrada. Material y proveedor: a completar." }
      ]
    },
    { id: "pa-sala-trabajo", planta: "alta", nombre: "Sala de trabajo 01", panorama: "pa-sala-trabajo",
      vista: { yaw: 0, pitch: -2 },
      ir: [
        { yaw: 0, pitch: -5, a: "pa-sala-trabajo-02" },
        { yaw: 95, pitch: -4, a: "pa-sala-reuniones" },
        { yaw: 165, pitch: -4, a: "pa-showroom" }
      ],
      info: [
        { yaw: -90, pitch: -5, titulo: "Cerramientos de vidrio", texto: "Puertas corredizas de vidrio esmerilado con herrajes de acero. Proveedor: a completar." },
        { yaw: -60, pitch: 45, titulo: "Cielorraso de listones", texto: "Listones que siguen la curva del techo. Material y terminación: a completar." }
      ]
    },
    { id: "pa-sala-trabajo-02", planta: "alta", nombre: "Sala de trabajo 02", panorama: "pa-sala-trabajo-02",
      vista: { yaw: 0, pitch: -5 },
      ir: [
        { yaw: 30.8, pitch: -7.4, a: "pa-oficina-01" },
        { yaw: -30.5, pitch: -6.2, a: "pa-oficina-02" },
        { yaw: 179.9, pitch: -10, a: "pa-sala-trabajo" },
        { yaw: -134.7, pitch: -2.8, a: "pa-pasillo-comedor" }
      ],
      info: [
        { yaw: 0, pitch: -24, titulo: "Sofá circular con jardinera", texto: "Banco tapizado en naranja alrededor de una jardinera. Modelo y proveedor: a completar." },
        { yaw: -135, pitch: -12, titulo: "Puestos de trabajo", texto: "Escritorios con separadores naranjas y jardineras integradas. Proveedor: a completar." }
      ]
    },
    { id: "pa-oficina-01", planta: "alta", nombre: "Oficina 01", panorama: "pa-oficina-01",
      vista: { yaw: 0, pitch: -8 },
      ir: [
        { yaw: 140, pitch: -8, a: "pa-sala-trabajo-02" }
      ],
      info: [
        { yaw: 0, pitch: -24, titulo: "Escritorio de dirección", texto: "Escritorio curvo con tapa gris oscura. Modelo y proveedor: a completar." },
        { yaw: -60, pitch: 0, titulo: "Biblioteca iluminada", texto: "Estantes con luz LED integrada. Material y terminación: a completar." },
        { yaw: -155, pitch: -28, titulo: "Sillones", texto: "Sillones de cuero negro con estructura metálica. Modelo y proveedor: a completar." }
      ]
    },
    { id: "pa-oficina-02", planta: "alta", nombre: "Oficina 02", panorama: "pa-oficina-02",
      vista: { yaw: 20, pitch: -8 },
      ir: [
        { yaw: 85, pitch: -10, a: "pa-sala-trabajo-02" }
      ],
      info: [
        { yaw: 40, pitch: -30, titulo: "Escritorio", texto: "Escritorio curvo con tapa gris. Modelo y proveedor: a completar." },
        { yaw: -15, pitch: -10, titulo: "Mueble de guardado", texto: "Mueble bajo con frente liso y luz de borde. Material y terminación: a completar." }
      ]
    },
    { id: "pa-pasillo-comedor", planta: "alta", nombre: "Pasillo comedor", panorama: "pa-pasillo-comedor",
      vista: { yaw: 0, pitch: -4 },
      ir: [
        { yaw: -1, pitch: -8, a: "pa-banos" },
        { yaw: 88, pitch: -5, a: "pa-comedor" },
        { yaw: -88, pitch: -5, a: "pa-sala-trabajo" }
      ],
      info: [

      ]
    },
    { id: "pa-banos", planta: "alta", nombre: "Baños", panorama: "pa-banos",
      vista: { yaw: -10, pitch: -15 },
      ir: [
        { yaw: -95, pitch: -12, a: "pa-pasillo-comedor" }
      ],
      info: [
        { yaw: -45, pitch: -40, titulo: "Bacha suspendida", texto: "Bacha de loza con grifería de pared. Modelo y proveedor: a completar." },
        { yaw: 80, pitch: -32, titulo: "Revestimiento granítico", texto: "Zócalo alto de piedra granítica con buña negra. Material y proveedor: a completar." }
      ]
    },
    { id: "pa-comedor", planta: "alta", nombre: "Comedor", panorama: "pa-comedor",
      vista: { yaw: 0, pitch: -5 },
      ir: [
        { yaw: -31.4, pitch: -4.3, a: "pa-pasillo-comedor" }
      ],
      info: [
        { yaw: -8, pitch: -18, titulo: "Isla de cocina", texto: "Isla y muebles de cocina en terracota con iluminación bajo alacena. Material y proveedor: a completar." },
        { yaw: 75, pitch: -22, titulo: "Barra con lámparas", texto: "Barra curva con sillas altas y lámparas de mesa. Modelo y proveedor: a completar." },
        { yaw: -90, pitch: 45, titulo: "Cielorraso abovedado", texto: "Bóvedas con nervios y rieles de luz. Material y terminación: a completar." }
      ]
    }
  ]
};
