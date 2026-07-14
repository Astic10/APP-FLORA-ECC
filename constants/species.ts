export type Species = {
  id: string;
  name: string;
  latin: string;
  family: 'Lamiaceae' | 'Asteraceae' | 'Rutaceae' | 'Otras';
  accent: string; // color de acento de la tarjeta (borde izquierdo)
  image: string;
  categories: string[];
  partsUsed: string;
  medicinalUses: string;
  intro: string;
  history: string;
  chemistry: string[];
  market: string;
};

export const species: Species[] = [
  {
    id: 'menta',
    name: 'Menta',
    latin: 'Mentha x piperita',
    family: 'Lamiaceae',
    accent: '#0049A4',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAwYe_u-9KIYuNwRaY859MdXcuERftMWjK2mt4RU-4VLCx_TC4ouoiUB49d7GvFXX7ouIfVpWPo9ij2V9h3bGeCZSyDSLDy-GCuFewntzkoPUVY0GfbS6lQw_uXPq-rSyb2kT3bIN7ef0dTUkniv-jE06m78XuhMH2uIXB_VBMEpQ1xpFSQGUGHu1XrIoo4Fj9P9KQiTbxftDafD1pSGtEbOpYP2Lqu2W65N3AkJ4DTxa6NYy3fHn7Sm00b5UrFcOzDnUGQXBZv1g',
    categories: ['Digestiva', 'Aromática'],
    partsUsed: 'Hojas',
    medicinalUses: 'Digestiva, antiespasmódica, descongestionante',
    intro:
      'La menta es una planta herbácea perenne muy aromática, híbrido natural entre la menta acuática y la hierbabuena, cultivada ampliamente en climas templados.',
    history:
      'Documentada desde el Antiguo Egipto y Grecia, su aceite esencial ha sido usado tradicionalmente para aliviar molestias digestivas y despejar las vías respiratorias.',
    chemistry: ['MENTOL', 'MENTONA', 'FLAVONOIDES'],
    market:
      'Ecuador figura entre los productores emergentes de hierbas aromáticas en Sudamérica, mientras que India y China dominan la producción mundial de mentol.',
  },
  {
    id: 'manzanilla',
    name: 'Manzanilla',
    latin: 'Matricaria chamomilla',
    family: 'Asteraceae',
    accent: '#0A233C',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBvqHKPIKmtgkeZY33jpC9tP8-TJigV-t71ajmcWuDoVZXFxvkOvpSylGl_bFEAHdtE4sZrqXtEGJ0V3umvgsN1RYiJm5Z1s2-UXHg1dKCmRMu7tC_lxxsuNYo__UNV0K6514fz-KU9Q-dsaoXBaKidQAR3gNY7RPy0WHxuCf1HGYVN8Axs8bFLfu6J8LRHFZ4T_IRlvSoCVsH4jotd3AfZuOFLmeHvruEv_wZd34OXXJAUxRzvKiCmmZVCBY_TGMOqQSIj2R6gSg',
    categories: ['Calmante', 'Digestiva'],
    partsUsed: 'Flores (capítulos)',
    medicinalUses: 'Antiinflamatoria, sedante suave, digestiva',
    intro:
      'Planta herbácea anual de flores blancas y centro amarillo, una de las especies medicinales más consumidas del mundo en forma de infusión.',
    history:
      'Utilizada desde el Antiguo Egipto, dedicada al dios Ra por su capacidad de calmar fiebres. En la Edad Media se cultivaba en los jardines monásticos europeos.',
    chemistry: ['APIGENINA', 'BISABOLOL', 'CAMAZULENO'],
    market:
      'Alemania y Egipto lideran la exportación mundial de flor seca, mientras que Argentina es el principal productor en Sudamérica.',
  },
  {
    id: 'romero',
    name: 'Romero',
    latin: 'Salvia rosmarinus',
    family: 'Lamiaceae',
    accent: '#0049A4',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCA6mCBvZdRHdkxxrrV9wFNjvqR8f4yoVfdosd7aaEVeLB-kBeyhA6fFqb0396sLOSU2IjyrfKYQ5PtHSssSG7E31yXI6JPRfjIGsJQYE7daGQ6K27bsVI_Vo6BPtKDCTCK9I2cm47055IRIGJb6-li2WJ9w9SgjpOF6TQLCODiOhLQuxAWFceTk2zfz6nCNk3R1PR0z5QIdA_UEIwv6wMFm5q4KoqmUrfUbP_7dIixf1hdPOfvzA54XEsaJFhidRwq_JMI7ZSmQg',
    categories: ['Estimulante', 'Aromática'],
    partsUsed: 'Hojas y sumidades floridas',
    medicinalUses: 'Circulatoria, antioxidante, estimulante capilar',
    intro:
      'Arbusto perenne aromático de la cuenca mediterránea, con hojas en forma de aguja y flores azuladas, muy usado tanto en gastronomía como en fitoterapia.',
    history:
      'Considerada planta sagrada por griegos y romanos, símbolo de memoria y protección. Se ha usado tradicionalmente para favorecer la concentración.',
    chemistry: ['ÁCIDO ROSMARÍNICO', 'CINEOL', 'CANFOR'],
    market:
      'España y Marruecos son los grandes exportadores de aceite esencial de romero, con creciente demanda en la industria cosmética.',
  },
  {
    id: 'calendula',
    name: 'Caléndula',
    latin: 'Calendula officinalis',
    family: 'Asteraceae',
    accent: '#0A233C',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDe5XkKW4J6NSYbtFG5rTZnHd0vBKnaMs-knC_8AzxLwY2QRj1xwQabeJfmtj2HvAQtVZIg6GfJgfnGe8l8DgSxrZMkMBbarcju1by5EvhziR-NBSePTgAtYq0CmKAOReb7_7zstR5hsbtbQsq3t_71Y4YJIWoRcEciCxDIqsdFMIFRHNwkSlEMzo2O6LzdoeN6OueECAd7Ie_aKX2vnlnCzntEU80wguaazVpQJggIZ4e_LrNRN8nYSav-Qv51h2JQFPFKys0a5A',
    categories: ['Cicatrizante', 'Antiinflamatoria'],
    partsUsed: 'Flores (lígulas)',
    medicinalUses: 'Cicatrizante, antiinflamatoria, emoliente',
    intro:
      'Planta herbácea de flores anaranjadas brillantes, ampliamente cultivada como ornamental y medicinal en huertos de toda Sudamérica.',
    history:
      'Usada desde la Edad Media europea para tratar heridas y afecciones de la piel; su nombre deriva del latín "calendae", por su floración casi todo el año.',
    chemistry: ['CAROTENOIDES', 'TRITERPENOS', 'FLAVONOIDES'],
    market:
      'Polonia y Egipto concentran gran parte de la producción industrial de extracto de caléndula para cosmética dermatológica.',
  },
  {
    id: 'ruda',
    name: 'Ruda',
    latin: 'Ruta graveolens',
    family: 'Rutaceae',
    accent: '#4DD0D1',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC79s9WHi3MQMsPblM4QMWVmZ97dqXAoxGUXrlWIKI6Uh2IT7pPfnZl5udlWqXodkhqjNB-XKpdYCOkdUaO4H2xmRE2-4tzbW7-U5CBtoyS75HiFmxZRw9cqAB52-C8tIi0be0As623J7hs2uwSeCOkFWnHgo2L5sUHMbPLT3UcAj27AZfGFnJTpJ_bRuYoFZEXlZjHccHxWT7RAHw_T6Yfev4acjqxGdecgo0M_1ctPPuCFl17DLnyg7NI11OKVdo5aLbDG3D1og',
    categories: ['Tradicional', 'Repelente'],
    partsUsed: 'Hojas',
    medicinalUses: 'Uso tradicional tópico y ritual en la medicina popular andina',
    intro:
      'Subarbusto de hojas azuladas y olor penetrante, presente en la medicina popular de los Andes, donde se le atribuyen usos rituales y tópicos.',
    history:
      'De origen mediterráneo, fue introducida a América durante la colonia y rápidamente se integró a la herbolaria tradicional andina.',
    chemistry: ['RUTINA', 'ALCALOIDES FURANOQUINOLÍNICOS'],
    market:
      'Su comercialización es mayormente local y artesanal en mercados populares de Ecuador, Perú y Bolivia.',
  },
  {
    id: 'lavanda',
    name: 'Lavanda',
    latin: 'Lavandula angustifolia',
    family: 'Lamiaceae',
    accent: '#0049A4',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBX9bJg-kXHcwofswJt-kdYVzAXLTCd-6cNvXruzyH52Ede8_nHTxQ_tkrwVFxeVo3Jy0mC1ylFL8eOB-GKuZKptWvM3CAHH5TfSlqXaifzBw_KHWve3Ur0vJxQaahNp1V3J0VLc-wHB7BckbrmrFxEgB_qAujCq_Uwz3zvQvthgW2yXBUBoJd5MkdmQab_wwxdEZ7U-7wK2ZMQO2azSOzYfhi8NuIHllV2cHeV3-84rXKd1Kol9cEz2M76Bb9UY6ZIprzVjq7xLQ',
    categories: ['Calmante', 'Aromática'],
    partsUsed: 'Flores',
    medicinalUses: 'Relajante, ansiolítica suave, cicatrizante leve',
    intro:
      'Arbusto perenne de flores violáceas y fragancia inconfundible, emblemático de la Provenza francesa y ampliamente usado en aromaterapia.',
    history:
      'Su nombre proviene del latín "lavare" (lavar), pues los romanos perfumaban con ella el agua del baño. Fue muy valorada en la perfumería renacentista.',
    chemistry: ['LINALOL', 'ACETATO DE LINALILO'],
    market:
      'Francia sigue siendo el referente mundial en aceite esencial de lavanda, seguida por Bulgaria como gran productor emergente.',
  },
  {
    id: 'naranja-dulce',
    name: 'Naranja dulce',
    latin: 'Citrus sinensis',
    family: 'Rutaceae',
    accent: '#4DD0D1',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCcV-4LoifeBZb_lSY1KK0p8GBBcu8pkJwcmON75XSUQAOoSo3zUxy9igRnJkBYtsLJvzbM8FvG8MUbOMj6pERd8ZpGqRhhLQy_Flvl1j2Uh4fZMFsUjcv2-wQ-Dka8ERCF8UYtU-fCSrQbNazXHYByCOPr98Gsx3HngbPqOBaBdAil2WZn99skQBTG7pZfPxWF6I-a9nCpezkZoMaREIGO8aa6mNPgHfsH8gZLpdDI8KCfpfCoUPk',
    categories: ['Alimenticia', 'Medicinal'],
    partsUsed: 'Fruto y cáscara',
    medicinalUses: 'Antioxidante, digestiva, aromatizante',
    intro:
      'La naranja dulce es el fruto del naranjo dulce, un árbol perenne de copa redondeada y ramas regulares. Es apreciada mundialmente no solo por su valor nutricional, sino por sus múltiples aplicaciones en la medicina tradicional y la industria farmacéutica.',
    history:
      'Originaria del Sudeste Asiático, estudios genéticos modernos han confirmado que se trata de un híbrido antiguo. El espécimen es el resultado del cruce entre el pomelo (Citrus maxima) y la mandarina (Citrus reticulata), domesticado hace milenios en la región de Indochina.',
    chemistry: ['VITAMINA C', 'HESPERIDINA', 'D-LIMONENO', 'CAROTENOIDES'],
    market:
      'Actualmente, la producción mundial está liderada por gigantes como Brasil, China e India. Sin embargo, en términos de exportación de fruta fresca, Egipto, Sudáfrica y España mantienen el liderazgo logístico internacional.',
  },
  {
    id: 'equinacea',
    name: 'Equinácea',
    latin: 'Echinacea purpurea',
    family: 'Asteraceae',
    accent: '#0A233C',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCI6sbfd5U2GFMFRCdREfy8_Kh_TYY2kNZuni1NF4nXThgB8p9iPhXcUwocXRMsgvVGyPCPklJHLU7MGX6pa6DbBaz4F-dNp2u0Vl1ZNrX2BFMUm3XWyMIYzm3YBClUK9ZGfH7cE13Ubl5nAxljBjQTYLYRJG9aOjoOrD9O7IA1ZCo1P7cxmKDVn9S1IGbyfVWQlYirnHBh9LIQgec0Mv2rJIVu83PnlAPLTJvkXsoiv45XmKeTd4XUIwVp_PYx5hmOq3uLPfZmbw',
    categories: ['Inmunológica'],
    partsUsed: 'Raíz y parte aérea',
    medicinalUses: 'Estimulante del sistema inmunológico',
    intro:
      'Planta herbácea norteamericana de vistosas flores púrpuras, una de las especies más estudiadas en fitoterapia para el apoyo inmunológico.',
    history:
      'Usada tradicionalmente por pueblos indígenas de Norteamérica para tratar heridas e infecciones antes de popularizarse en Europa a inicios del siglo XX.',
    chemistry: ['EQUINACEÍNA', 'POLISACÁRIDOS', 'ALQUILAMIDAS'],
    market:
      'Estados Unidos y Alemania concentran la mayor demanda industrial de extracto estandarizado de equinácea.',
  },
  {
    id: 'ginkgo',
    name: 'Ginkgo',
    latin: 'Ginkgo biloba',
    family: 'Otras',
    accent: '#0049A4',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB3sj0kvInl8fCUy523j5cU7MIS4iKHpMxPP-kbXKlyD6H7zNWztiFq6znCuVMrgdKSxnmJJqizzwzDBg3UGmgwvucygH30ZSRk9fUbkgONz7xeP40pfDfbD4JqgtGyPphX9GH8tiezWJvnaoEPdZa7oDs3vCpOcmhre-fM7e75bTk7-6QGYni6rVdD33xs1a5hSkfCGxSXCA8LfqfbSm7LA2zON1RC_UgnnXHdfgH0aXJJZVmI_aDuFNUK9njB66pNIxTMWOO7IA',
    categories: ['Circulatoria', 'Cognitiva'],
    partsUsed: 'Hojas',
    medicinalUses: 'Circulatoria, apoyo a la memoria y concentración',
    intro:
      'Considerado un "fósil viviente", el Ginkgo biloba es una de las especies arbóreas más antiguas del planeta, con hojas en forma de abanico muy distintivas.',
    history:
      'Cultivado en templos de China durante más de mil años, sus extractos de hoja se popularizaron en Europa en la segunda mitad del siglo XX.',
    chemistry: ['GINKGÓLIDOS', 'BILOBÁLIDO', 'FLAVONGLUCÓSIDOS'],
    market:
      'China sigue siendo el mayor productor y exportador mundial de extracto estandarizado de Ginkgo biloba.',
  },
  {
    id: 'sabila',
    name: 'Sábila',
    latin: 'Aloe vera',
    family: 'Otras',
    accent: '#0049A4',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAriHpf6EZa68kukHnDEMUKnl9TiY-xmXHq6I3PdPIzw9fAciyGwq6msaHO3uM8a8BL5auHZy6KBqMX_zAddUWg0kyWDw6DESJJE4yMuOLdFQVQrmv9RRjmbqejSa0iKX55qHTPO03PKbECms4TvLlJiMrOeR5JXNJSgJVrlcpTimMjUL6QMGF9cckKZtnG-BF4fcopafC2XZEaHO3MH0RHjzEv8SkeRxxyXuGj2SXYr5ONz9HvbhgSPtHqLbcnwG2MF_4HxPAgWg',
    categories: ['Cicatrizante', 'Dermatológica'],
    partsUsed: 'Gel de la hoja',
    medicinalUses: 'Cicatrizante, hidratante, calmante tópico',
    intro:
      'Planta suculenta de hojas carnosas cuyo gel interior es uno de los ingredientes botánicos más usados en cosmética y dermatología popular.',
    history:
      'Referenciada en papiros egipcios como "la planta de la inmortalidad", su cultivo se extendió por toda la cuenca mediterránea y luego a América.',
    chemistry: ['ACEMANANO', 'ANTRAQUINONAS', 'POLISACÁRIDOS'],
    market:
      'México es el principal productor mundial de gel de aloe para uso industrial y cosmético.',
  },
];

export const speciesFamilies = ['Todas', 'Lamiaceae', 'Asteraceae', 'Rutaceae'] as const;

export function getSpeciesById(id: string) {
  return species.find((item) => item.id === id);
}
