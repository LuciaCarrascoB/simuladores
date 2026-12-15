/* =====================================================================
   DATOS DE LA WEB  ·  Este es el ÚNICO archivo que necesitas tocar
   para añadir simuladores. La página se actualiza sola.
   ===================================================================== */

/* ---------- 1. Datos generales (cámbialos a tu gusto) ---------- */
const WEB = {
  titulo: "Campo Abierto",
  subtitulo: "Simuladores interactivos para los ciclos de Producción Agroecológica y Aprovechamiento y Conservación del Medio Natural",
  autoria: "Lucía Carrasco Blázquez",
  contacto: "",            // opcional: un correo o web de contacto
  licencia: "CC BY-SA 4.0"
};

/* ---------- 2. Ciclos y módulos (oficiales, según BOE consolidado) ----------
   Para OCULTAR un módulo que no impartes, añade  oculto: true  dentro de su
   bloque, por ejemplo:  { codigo: "0405", ..., oculto: true },
   Para volver a mostrarlo, borra  oculto: true.
   Además, los módulos SIN simuladores no se muestran: aparecen solos
   en cuanto añadas a la lista un simulador de ese módulo.
------------------------------------------------------------------------------ */
const CICLOS = [
  {
    id: "agroecologica",
    nombre: "Técnico en Producción Agroecológica",
    corto: "Producción Agroecológica",
    grado: "Grado Medio · Agraria",
    icono: "🌱",
    color: "#5b8c3a",
    modulos: [
      { codigo: "0404", nombre: "Fundamentos agronómicos",                 icono: "🌾", carpeta: "agroecologica/0404-fundamentos-agronomicos" },
      { codigo: "0405", nombre: "Fundamentos zootécnicos",                 icono: "🐄", carpeta: "agroecologica/0405-fundamentos-zootecnicos" , oculto: true },
      { codigo: "0406", nombre: "Implantación de cultivos ecológicos",     icono: "🌿", carpeta: "agroecologica/0406-implantacion-cultivos-ecologicos" },
      { codigo: "0407", nombre: "Taller y equipos de tracción",            icono: "🚜", carpeta: "agroecologica/0407-taller-equipos-traccion" },
      { codigo: "0408", nombre: "Infraestructuras e instalaciones agrícolas", icono: "💧", carpeta: "agroecologica/0408-infraestructuras-instalaciones" },
      { codigo: "0409", nombre: "Principios de sanidad vegetal",           icono: "🔬", carpeta: "agroecologica/0409-sanidad-vegetal" , oculto: true },
      { codigo: "0410", nombre: "Producción vegetal ecológica",            icono: "🍅", carpeta: "agroecologica/0410-produccion-vegetal-ecologica" },
      { codigo: "0411", nombre: "Producción ganadera ecológica",           icono: "🐑", carpeta: "agroecologica/0411-produccion-ganadera-ecologica" , oculto: true },
      { codigo: "0412", nombre: "Manejo sanitario del agrosistema",        icono: "🐞", carpeta: "agroecologica/0412-manejo-sanitario-agrosistema" , oculto: true },
      { codigo: "0413", nombre: "Comercialización de productos agroecológicos", icono: "🧺", carpeta: "agroecologica/0413-comercializacion" },
      { codigo: "1664", nombre: "Digitalización aplicada a los sectores productivos", icono: "💻", carpeta: "agroecologica/1664-digitalizacion" }
    ]
  },
  {
    id: "medio-natural",
    nombre: "Técnico en Aprovechamiento y Conservación del Medio Natural",
    corto: "Medio Natural",
    grado: "Grado Medio · Agraria",
    icono: "🌲",
    color: "#2f6b5e",
    modulos: [
      { codigo: "0404", nombre: "Fundamentos agronómicos",                 icono: "🌾", carpeta: "medio-natural/0404-fundamentos-agronomicos" },
      { codigo: "0409", nombre: "Principios de sanidad vegetal",           icono: "🔬", carpeta: "medio-natural/0409-sanidad-vegetal" , oculto: true },
      { codigo: "0479", nombre: "Control fitosanitario",                   icono: "🧪", carpeta: "medio-natural/0479-control-fitosanitario" },
      { codigo: "0832", nombre: "Repoblaciones forestales y tratamientos selvícolas", icono: "🌳", carpeta: "medio-natural/0832-repoblaciones-selvicultura" },
      { codigo: "0833", nombre: "Aprovechamiento del medio natural",       icono: "🪵", carpeta: "medio-natural/0833-aprovechamiento-medio-natural" },
      { codigo: "0834", nombre: "Conservación de las especies cinegéticas y piscícolas", icono: "🦌", carpeta: "medio-natural/0834-cinegeticas-piscicolas" },
      { codigo: "0835", nombre: "Producción de planta forestal en vivero", icono: "🪴", carpeta: "medio-natural/0835-planta-forestal-vivero" },
      { codigo: "0836", nombre: "Prevención de incendios forestales",      icono: "🔥", carpeta: "medio-natural/0836-incendios-forestales" },
      { codigo: "0837", nombre: "Maquinaria e instalaciones forestales",   icono: "🪚", carpeta: "medio-natural/0837-maquinaria-forestal" },
      { codigo: "0838", nombre: "Uso público en espacios naturales",       icono: "🥾", carpeta: "medio-natural/0838-uso-publico" },
      { codigo: "1664", nombre: "Digitalización aplicada a los sectores productivos", icono: "💻", carpeta: "medio-natural/1664-digitalizacion" },
      { codigo: "1708", nombre: "Sostenibilidad aplicada al sistema productivo", icono: "♻️", carpeta: "medio-natural/1708-sostenibilidad" }
    ]
  }
];

/* Módulos comunes a los dos ciclos (se muestran en ambos). Ahora no hay ninguno. */
const COMUNES = [
];

/* ---------- 3. TUS SIMULADORES ----------
   Para añadir uno: copia un bloque { ... }, pégalo debajo y cambia los datos.
   - ciclos:  "agroecologica", "medio-natural" o los dos.
   - modulo:  el código del módulo ("0836") o varios entre corchetes (["0832", "0833"]).
   - enlace:  la ruta del archivo dentro de la carpeta "simuladores/"
              o una dirección web completa (https://...).
   - tipo:    "Tarea autocorregida", "Manejo de instrumento", "Calculadora", "Juego"...
   - para:    "Móvil y ordenador", "Ordenador"...
   No olvides la coma entre bloques.
------------------------------------------ */
const SIMULADORES = [
  {
    titulo: "Cruz del hachero",
    descripcion: "Mide la altura de un árbol con la cruz del hachero, teniendo en cuenta la pendiente del terreno.",
    ciclos: ["medio-natural"],
    modulo: ["0832", "0833"],
    enlace: "simuladores/medio-natural/inventario-forestal/cruz-hachero/index.html",
    tipo: "Manejo de instrumento",
    para: "Móvil y ordenador",
    icono: "🪓"
  },
  {
    titulo: "Escuadra",
    descripcion: "Estima la altura del árbol con la escuadra: un triángulo rígido con nivel.",
    ciclos: ["medio-natural"],
    modulo: ["0832", "0833"],
    enlace: "simuladores/medio-natural/inventario-forestal/escuadra/index.html",
    tipo: "Manejo de instrumento",
    para: "Móvil y ordenador",
    icono: "📐"
  },
  {
    titulo: "Regla de Christen",
    descripcion: "Encaja el árbol entre los topes de la regla y lee su altura directamente.",
    ciclos: ["medio-natural"],
    modulo: ["0832", "0833"],
    enlace: "simuladores/medio-natural/inventario-forestal/regla-christen/index.html",
    tipo: "Manejo de instrumento",
    para: "Móvil y ordenador",
    icono: "📏"
  },
  {
    titulo: "Blume-Leiss",
    descripcion: "Lee las escalas del hipsómetro Blume-Leiss para calcular la altura del árbol.",
    ciclos: ["medio-natural"],
    modulo: ["0832", "0833"],
    enlace: "simuladores/medio-natural/inventario-forestal/blume-leiss/index.html",
    tipo: "Manejo de instrumento",
    para: "Móvil y ordenador",
    icono: "🌲"
  },
  {
    titulo: "Suunto PM-5",
    descripcion: "Usa el clinómetro Suunto PM-5 y sus escalas para medir alturas.",
    ciclos: ["medio-natural"],
    modulo: ["0832", "0833"],
    enlace: "simuladores/medio-natural/inventario-forestal/suunto-pm5/index.html",
    tipo: "Manejo de instrumento",
    para: "Móvil y ordenador",
    icono: "🧭"
  },
  {
    titulo: "Área de la parcela",
    descripcion: "Calcula la superficie de parcelas de inventario circulares y rectangulares.",
    ciclos: ["medio-natural"],
    modulo: ["0832", "0833"],
    enlace: "simuladores/medio-natural/inventario-forestal/area-parcela/index.html",
    tipo: "Cálculo guiado",
    para: "Móvil y ordenador",
    icono: "🗺️"
  },
  {
    titulo: "Densidad forestal (pies/ha)",
    descripcion: "Cuenta los pies de la parcela y pasa de m² a hectáreas para obtener la densidad.",
    ciclos: ["medio-natural"],
    modulo: ["0832", "0833"],
    enlace: "simuladores/medio-natural/inventario-forestal/densidad-pies-ha/index.html",
    tipo: "Tarea autocorregida",
    para: "Móvil y ordenador",
    icono: "🌳"
  },
  {
    titulo: "Fracción de cabida cubierta (FCC)",
    descripcion: "Calcula la superficie que cubren las copas y la fracción de cabida cubierta.",
    ciclos: ["medio-natural"],
    modulo: ["0832", "0833"],
    enlace: "simuladores/medio-natural/inventario-forestal/fcc/index.html",
    tipo: "Cálculo guiado",
    para: "Móvil y ordenador",
    icono: "🍃"
  },

  {
    titulo: "Fases del aprovechamiento forestal",
    descripcion: "Recorre las operaciones de apeo, desramado, tronzado, apilado y saca, con la maquinaria y sus riesgos.",
    ciclos: ["medio-natural"],
    modulo: ["0833"],
    enlace: "simuladores/medio-natural/0833-aprovechamiento-medio-natural/fases-aprovechamiento/index.html",
    tipo: "Simulador técnico",
    para: "Móvil y ordenador",
    icono: "🌲"
  },
  {
    titulo: "Alcornoque, descorche y usos del corcho",
    descripcion: "Planifica la saca, protege la capa madre y clasifica el corcho (RA3).",
    ciclos: ["medio-natural"],
    modulo: ["0833"],
    enlace: "simuladores/medio-natural/0833-aprovechamiento-medio-natural/descorche-corcho/index.html",
    tipo: "Tarea autocorregida",
    para: "Móvil y ordenador",
    icono: "🌳"
  },
  {
    titulo: "Motosierra segura",
    descripcion: "Une cada elemento de seguridad de la motosierra con su nombre, en tres rondas con puntuación.",
    ciclos: ["agroecologica", "medio-natural"],
    modulo: ["0833", "0837", "0407"],
    enlace: "simuladores/medio-natural/0833-aprovechamiento-medio-natural/motosierra-segura/index.html",
    tipo: "Juego",
    para: "Móvil y ordenador",
    icono: "🪚"
  },
  {
    titulo: "Escape forestal ODS",
    descripcion: "Escape room sobre sostenibilidad y Agenda 2030 aplicadas al monte.",
    ciclos: ["medio-natural"],
    modulo: "1708",
    enlace: "simuladores/medio-natural/1708-sostenibilidad/escape-ods/index.html",
    tipo: "Escape room",
    para: "Móvil y ordenador",
    icono: "🌍"
  },
  {
    titulo: "Escape room: de la forcípula al LiDAR",
    descripcion: "Viaja desde los instrumentos clásicos de inventario hasta el LiDAR y genera tu informe.",
    ciclos: ["medio-natural"],
    modulo: "1664",
    enlace: "simuladores/medio-natural/1664-digitalizacion/forcipula-lidar/index.html",
    tipo: "Escape room",
    para: "Móvil y ordenador",
    icono: "🛰️"
  },
  {
    titulo: "¿Bulo o 4.0 de verdad?",
    descripcion: "El móvil del técnico forestal: distingue tecnología real de bulos.",
    ciclos: ["medio-natural"],
    modulo: "1664",
    enlace: "simuladores/medio-natural/1664-digitalizacion/bulos-tecnologia/index.html",
    tipo: "Tarea autocorregida",
    para: "Móvil y ordenador",
    icono: "📱"
  },
  {
    titulo: "¿Habrá riesgo de incendio?",
    descripcion: "Previsión del riesgo de incendio con datos probables (AEMET) y lluvia real (IMIDA).",
    ciclos: ["medio-natural"],
    modulo: ["1664", "0836"],
    enlace: "simuladores/medio-natural/1664-digitalizacion/riesgo-incendio/index.html",
    tipo: "Simulador de previsión",
    para: "Móvil y ordenador",
    icono: "🔥"
  },
  {
    titulo: "Crea tu código QR",
    descripcion: "Infografía paso a paso para crear un código QR.",
    ciclos: ["agroecologica", "medio-natural"],
    modulo: "1664",
    enlace: "simuladores/comunes/crear-qr/index.html",
    tipo: "Infografía",
    para: "Móvil y ordenador",
    icono: "🔳"
  },
  {
    titulo: "Escape room: de la azada al robot láser",
    descripcion: "Recorre la evolución de la agricultura, de las herramientas manuales a la robótica y el láser.",
    ciclos: ["agroecologica"],
    modulo: "1664",
    enlace: "simuladores/agroecologica/1664-digitalizacion/azada-robot-laser/index.html",
    tipo: "Escape room",
    para: "Móvil y ordenador",
    icono: "🤖"
  },
  {
    titulo: "¿Regamos hoy?",
    descripcion: "Decide si hay que regar hoy con datos reales de clima y el balance de agua de la planta.",
    ciclos: ["agroecologica"],
    modulo: "1664",
    enlace: "simuladores/agroecologica/1664-digitalizacion/regamos-hoy/index.html",
    tipo: "Simulador de riego",
    para: "Móvil y ordenador",
    icono: "💧"
  },
  {
    titulo: "Infografía de una especie vegetal",
    descripcion: "Crea la infografía de una planta de la flora de Riópar.",
    ciclos: ["agroecologica", "medio-natural"],
    modulo: "1664",
    enlace: "simuladores/comunes/infografia-especie-vegetal/index.html",
    tipo: "Infografía",
    para: "Móvil y ordenador",
    icono: "🌿"
  },
  {
    titulo: "Textura del suelo: arcilla, limo y arena",
    descripcion: "Compara el tamaño de las partículas del suelo y cómo definen su textura.",
    ciclos: ["agroecologica", "medio-natural"],
    modulo: "0404",
    enlace: "simuladores/comunes/textura-suelo/index.html",
    tipo: "Simulador visual",
    para: "Móvil y ordenador",
    icono: "🟫"
  },
  {
    titulo: "Arcilla frente a arena",
    descripcion: "Compara partículas de arcilla y arena y sus propiedades en el suelo.",
    ciclos: ["agroecologica", "medio-natural"],
    modulo: "0404",
    enlace: "simuladores/comunes/comparador-arena-arcilla/index.html",
    tipo: "Simulador visual",
    para: "Móvil y ordenador",
    icono: "⏳"
  },
  {
    titulo: "CIC: arena y arcilla",
    descripcion: "Observa cómo la arcilla y la arena retienen cationes: la capacidad de intercambio catiónico.",
    ciclos: ["agroecologica", "medio-natural"],
    modulo: "0404",
    enlace: "simuladores/comunes/cic-arena-arcilla/index.html",
    tipo: "Simulador visual",
    para: "Móvil y ordenador",
    icono: "🧲"
  },
  {
    titulo: "CIC y retención hídrica (arena, limo y arcilla)",
    descripcion: "Relaciona la textura del suelo con su CIC y su capacidad de retener agua.",
    ciclos: ["agroecologica", "medio-natural"],
    modulo: "0404",
    enlace: "simuladores/comunes/cic-retencion-hidrica/index.html",
    tipo: "Simulador visual",
    para: "Móvil y ordenador",
    icono: "💧"
  },
  {
    titulo: "Volumen y caudal del agua de riego",
    descripcion: "Calcula el volumen y el caudal de agua necesarios para regar.",
    ciclos: ["agroecologica"],
    modulo: "0408",
    enlace: "simuladores/agroecologica/0408-infraestructuras-instalaciones/volumen-caudal-riego/index.html",
    tipo: "Calculadora",
    para: "Móvil y ordenador",
    icono: "🚿"
  },
  {
    titulo: "CIC de los sustratos de vivero",
    descripcion: "Compara la capacidad de intercambio catiónico de distintos sustratos.",
    ciclos: ["medio-natural"],
    modulo: "0835",
    enlace: "simuladores/medio-natural/0835-planta-forestal-vivero/cic-sustratos/index.html",
    tipo: "Simulador visual",
    para: "Móvil y ordenador",
    icono: "🧪"
  },
  {
    titulo: "Absorción de agua en sustratos",
    descripcion: "Compara cuánta agua absorbe y retiene cada sustrato de vivero.",
    ciclos: ["medio-natural"],
    modulo: "0835",
    enlace: "simuladores/medio-natural/0835-planta-forestal-vivero/retencion-hidrica-sustratos/index.html",
    tipo: "Simulador visual",
    para: "Móvil y ordenador",
    icono: "🪴"
  },
  {
    titulo: "Sustratos: volumen frente a peso",
    descripcion: "Relaciona el volumen y el peso de los sustratos para preparar mezclas.",
    ciclos: ["medio-natural"],
    modulo: "0835",
    enlace: "simuladores/medio-natural/0835-planta-forestal-vivero/volumen-peso-sustratos/index.html",
    tipo: "Calculadora",
    para: "Móvil y ordenador",
    icono: "⚖️"
  },
  {
    titulo: "Lluvia sobre la ladera: erosión del suelo",
    descripcion: "Observa cómo la lluvia erosiona una ladera de olivar según la pendiente y la cubierta del suelo.",
    ciclos: ["agroecologica", "medio-natural"],
    modulo: ["0832", "0408"],
    enlace: "simuladores/comunes/erosion-suelo/index.html",
    tipo: "Simulador visual",
    para: "Móvil y ordenador",
    icono: "🌧️"
  },
  {
    titulo: "Bingo botánico forestal",
    descripcion: "Reconoce especies forestales jugando al bingo con sus rasgos de identificación.",
    ciclos: ["medio-natural"],
    modulo: ["0404", "0832"],
    enlace: "simuladores/medio-natural/0832-repoblaciones-selvicultura/bingo-botanico/index.html",
    tipo: "Juego",
    para: "Móvil y ordenador",
    icono: "🎲"
  },
  /* Plantilla para añadir uno nuevo (cópiala encima de esta línea):
  {
    titulo: "Nombre del simulador",
    descripcion: "Qué hace el alumnado.",
    ciclos: ["medio-natural"],
    modulo: "0836",            // o varios: ["0832", "0833"]
    enlace: "simuladores/medio-natural/0836-incendios-forestales/mi-simulador.html",
    tipo: "Tarea autocorregida",
    para: "Móvil y ordenador",
    icono: "🧯"
  },
  */
];
