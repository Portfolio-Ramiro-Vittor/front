interface ProjectStage {
  label: string
  description: string
  source?: { href: string; label: string }
  preview: {
    src: string
    alt: string
    width: number
    height: number
  }
}

export interface Project {
  id: string
  name: string
  category: string
  href: string
  linkLabel?: string
  workflow: [ProjectStage, ...ProjectStage[]]
}

export const projects: Project[] = [
  {
    id: 'mueblar',
    name: 'Mueblar',
    category: 'Tesis de Analista en Sistemas',
    href: 'https://mueblar.vercel.app/',
    workflow: [
      {
        label: 'Presentación',
        description:
          'Mueblar acompaña a carpinteros independientes y pequeños talleres desde el diseño de un mueble a medida hasta la preparación de su informe técnico.',
        preview: {
          src: '/mueblar-vista.png',
          alt: 'Logo de Mueblar y vista 3D de un placard desarmado, con sus puertas, estantes, laterales y cajones separados.',
          width: 960,
          height: 600,
        },
      },
      {
        label: 'Diseñar el mueble',
        description:
          'Definí el ancho, el alto y la profundidad, elegí el material y ajustá la distribución de los módulos. El visor 3D te permite revisar el mueble y sus cotas mientras lo diseñás.',
        preview: {
          src: '/mueblar-editor.webp',
          alt: 'Editor de Mueblar con los campos de medidas y el modelo 3D acotado de una mesa de luz.',
          width: 1547,
          height: 614,
        },
      },
      {
        label: 'Calcular materiales',
        description:
          'Consultá el despiece con las cantidades, los materiales y el espesor de cada pieza. La tabla distingue las medidas finales de las medidas de corte y muestra dónde aplicar tapacantos.',
        preview: {
          src: '/mueblar-despiece.webp',
          alt: 'Tabla de despiece y cantos con cantidades, materiales, medidas finales y de corte, espesor y orientación de la veta.',
          width: 1527,
          height: 493,
        },
      },
      {
        label: 'Optimizar cortes',
        description:
          'Distribuí las piezas en placas según el material, el espesor y la orientación de la veta. El plano muestra la ubicación de cada pieza y distingue los retazos que se pueden reutilizar.',
        preview: {
          src: '/mueblar-cortes.webp',
          alt: 'Plano de corte optimizado con las piezas en azul y los retazos reutilizables en verde.',
          width: 867,
          height: 651,
        },
      },
      {
        label: 'Revisar y descargar informe técnico',
        description:
          'Revisá y aprobá el cálculo antes de fabricar. Descargá el informe técnico en PDF para imprimir o compartir, o en Word para editar una copia. Podés incluir el plan de corte optimizado.',
        preview: {
          src: '/mueblar-informe.webp',
          alt: 'Ventana de descarga del informe técnico con opciones de PDF, Word y plan de corte optimizado.',
          width: 520,
          height: 309,
        },
      },
    ],
  },
  {
    id: 'biblioteca-en-red',
    name: 'Biblioteca en Red',
    category: 'Trabajo integrador grupal · UTN FRC',
    href: 'https://github.com/TPI-DAO',
    linkLabel: 'Ver repositorios en GitHub',
    workflow: [
      {
        label: 'Presentación',
        description:
          'Sistema de préstamos entre sedes de una biblioteca, desarrollado en equipo para Diseño de Aplicaciones. Los socios consultan el catálogo y solicitan préstamos o reservas; la administración gestiona ejemplares, traslados, devoluciones y reportes. El proyecto usa React, TypeScript, FastAPI y PostgreSQL.',
        preview: {
          src: '/biblioteca-portada.webp',
          alt: 'Panel de Biblioteca en Red con accesos al catálogo, sedes, préstamos, remitos, devoluciones y reportes.',
          width: 1440,
          height: 900,
        },
      },
      {
        label: 'Catálogo y préstamos',
        description:
          'El catálogo muestra cuántos ejemplares hay disponibles en cada sede, descontando las reservas activas. Un préstamo local se activa al solicitarlo; si el ejemplar debe viajar a otra sede, se reserva hasta que llegue.',
        preview: {
          src: '/biblioteca-catalogo.webp',
          alt: 'Ficha de Clean Code con información bibliográfica, disponibilidad por sede y acciones de préstamo y reserva.',
          width: 1154,
          height: 448,
        },
      },
      {
        label: 'Remitos: patrón State',
        description:
          'Cada estado del remito define qué acciones admite. Un remito empaquetado puede despacharse o cancelarse; uno despachado puede recibirse o registrar una incidencia. El servidor rechaza las transiciones inválidas y guarda las válidas en el historial.',
        source: {
          href: 'https://github.com/TPI-DAO/back/blob/main/app/patterns/remito_state.py',
          label: 'Ver implementación de State',
        },
        preview: {
          src: '/biblioteca-state.webp',
          alt: 'Historial de un remito de demostración con las transiciones de empaquetado a despachado y luego a recibido.',
          width: 672,
          height: 455,
        },
      },
      {
        label: 'Multas: patrón Strategy',
        description:
          'El cálculo por atraso puede usar una tarifa diaria fija o una escalonada que duplica el importe por día después de la primera semana. La regla se elige por configuración y se usa tanto en las devoluciones como en los reportes de multas, sin cambiar esos servicios.',
        source: {
          href: 'https://github.com/TPI-DAO/back/blob/main/app/patterns/multa_strategy.py',
          label: 'Ver implementación de Strategy',
        },
        preview: {
          src: '/biblioteca-strategy.webp',
          alt: 'Reporte de demostración con multas proyectadas por socio, días de atraso y montos.',
          width: 1120,
          height: 640,
        },
      },
      {
        label: 'Reportes',
        description:
          'El panel permite consultar préstamos activos y ejemplares en tránsito, revisar vencimientos y multas, comparar la demanda de libros y conocer la disponibilidad por sede.',
        preview: {
          src: '/biblioteca-reportes.webp',
          alt: 'Reporte de títulos más solicitados entre sedes con filtros por fecha, gráfico de barras y tabla.',
          width: 1154,
          height: 738,
        },
      },
    ],
  },
]
