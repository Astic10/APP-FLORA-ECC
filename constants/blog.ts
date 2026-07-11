export type BlogPost = {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  featured?: boolean;
};

export const blogPosts: BlogPost[] = [
  {
    id: 'alcaloides-indolicos',
    category: 'Ensayo Clínico',
    date: '12 Oct 2023',
    title: 'Eficacia de los Alcaloides Indólicos en el Tratamiento del Estrés Crónico',
    excerpt:
      'Un estudio exhaustivo sobre las propiedades ansiolíticas de especies seleccionadas del género Passiflora, detallando mecanismos de acción a nivel neuronal y ensayos doble ciego recientes.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBi0fPvuYjQGKB9gG3DbA2rscXnRSxL7zkGqlwDKEGhPLEK0sArg86jYpFeF_GrqNRf5VBCiiGmkCG22si_204RMut04Sv1cNIT_N2EJGPNZiBmnE2FtaAPlLqsoTGpkYJNM_0lgEjGU-259UwB6oVuSpmdDdKNW7cg-wTWTV-abCNEQYjSJ0_5AA5iMbZnCwxarUQofG9TApYFs2zLsEHiM21f-7d-RDHdaitH8tMvgbOP1WVL3mU-WZtaFFwXeNu7t2NaSjv70g',
    featured: true,
  },
  {
    id: 'helechos-endemicos',
    category: 'Monografía',
    date: '05 Oct 2023',
    title: 'Análisis Fitoquímico de Helechos Medicinales Endémicos',
    excerpt: 'Revisión taxonómica y extracción de compuestos activos en polipodiáceas neotropicales.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAFHiHCvcgC3XP_Pc5b3rFjUf7WKhQoOTAulC0NEGJ3LTgvhKnOj5KUXDhBUo2lE0s0XL68oo_oWirDdJZU5yo_OkdzhZvx95blJX9AoWY4GReqPIgs5Th13DBCtqwj1OSGEyv8GqnuZ-8nTSh_4PTPy_JfwCmMhtjMJ65Vbh6NtigwOHilvxI11X3bFaR3UVxhetIqj_LEAu9U4NPba4OlD14nsTnJbnYcFiKhDIiuyINoul6T985GYdj32pHm4CRZixKPw7cgvg',
  },
  {
    id: 'fluidos-supercriticos',
    category: 'Metodología',
    date: '28 Sep 2023',
    title: 'Protocolos de Extracción por Fluidos Supercríticos',
    excerpt: 'Técnicas avanzadas para maximizar el rendimiento de aceites esenciales sin degradación térmica.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB9Lt4izcJj-ataTSfmh40NlGqgMa23xEdPizbbgS83lJof_y9BcvND9CSI6tNC7nZpHxoEfiYqZZCsmZFhRDBbIJml0qqbqpABeDTCyvy6H6rRWUMD6qnNxW_689v6Kp581ASaDSUP6TZsZH-CDPma5OIKUj6AhzULMKaauCF8PQ2nr7xmsPnSJVxc0skk6ljMNHIN9_l4lPDwRMdec0AcHeT97hYIyUi7w3sETKFuS7T1q5fqcI6Eo2pjIsSd8fq9iwFr9ZuKQA',
  },
];

export type ShortPost = {
  id: string;
  date: string;
  title: string;
};

export const shortPosts: ShortPost[] = [
  { id: 'sp1', date: '15 Sep 2023', title: 'Interacciones Sinérgicas en Fórmulas Magistrales' },
  { id: 'sp2', date: '02 Sep 2023', title: 'Actualización de Protocolos Clínicos 2023' },
  { id: 'sp3', date: '20 Ago 2023', title: 'Toxicidad Hepática: Mitos y Evidencia' },
  { id: 'sp4', date: '10 Ago 2023', title: 'Conservación de Germoplasma de Especies en Peligro' },
];
