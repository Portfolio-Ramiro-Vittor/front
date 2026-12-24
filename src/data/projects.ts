interface ProjectStage {
  label: string
  description: string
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
]
