# Bitácora de Desarrollo Frontend

## Información general

- Proyecto: APP-FLORA-ECC
- Área de trabajo: Frontend
- Módulo desarrollado: Catálogo de especies
- Tecnologías utilizadas: Expo Router, React Native, TypeScript, Expo, React Navigation, React Native Reanimated y React Native StyleSheet. La implementación actual del proyecto se desarrolló en la pila propia de Expo y no incorporó Astro, Tailwind CSS v4 ni Astro Content Collections en esta etapa.

## Objetivo de la semana

El objetivo general del trabajo fue materializar un catálogo de especies funcional, visualmente coherente con la identidad del proyecto y navegable desde una vista resumen hacia una ficha técnica detallada. El desarrollo buscó consolidar el contenido botánico en una estructura reutilizable y facilitar la exploración del módulo desde la interfaz principal de la aplicación.

## Desarrollo cronológico

### Iteración 1 – Implementación inicial del catálogo

La primera etapa del trabajo se centró en la definición de la vista principal del catálogo. Se estructuró una pantalla de listado con una grilla de tarjetas de especies, se estableció una jerarquía visual clara para presentar la información y se incorporó un sistema de filtros por familia para facilitar la exploración del contenido.

Durante esta fase también se implementó un componente reutilizable para mostrar cada especie en formato de tarjeta, con imagen, nombre común, nombre científico y clasificación taxonómica. Paralelamente, se consolidó la información de las especies en una fuente centralizada de datos, organizada como un conjunto tipado de objetos con propiedades estructuradas para su consumo en la interfaz.

La integración con el diseño del proyecto se realizó mediante la adaptación de la vista al sistema de tokens visuales del aplicativo, incluyendo colores, tipografías, separaciones y radios de borde definidos en el tema global. En esta etapa se definió también la navegación básica hacia la ficha técnica, aunque la experiencia de detalle se consolidó en iteraciones posteriores.

### Iteración 2 – Migración al esquema del Backend

Una vez definida la estructura inicial del catálogo, se avanzó en la adaptación del contenido al esquema de datos más completo requerido para la ficha técnica. La información de cada especie se reorganizó para incluir campos de taxonomía, etnobotánica, historia evolutiva, comercio, compuestos químicos y multimedia, con el fin de alinearla con una estructura más cercana al contrato de información del proyecto.

Este proceso implicó revisar y ajustar el contenido existente para que fuera consistente con el modelo de datos adoptado en la aplicación. En lugar de trabajar con un archivo de ejemplo aislado, se consolidó el contenido en un módulo tipado que permitiera validar la integridad de los campos desde TypeScript y facilitar su uso tanto en el listado como en la vista de detalle.

La migración también exigió adaptar las vistas para consumir correctamente el nuevo modelo de datos. Se actualizaron las referencias internas de la interfaz para que cada pantalla accediera a la información en la estructura final y se verificó la compatibilidad de la información mostrada con los componentes que la representaban.

### Iteración 3 – Nuevas funcionalidades

La tercera iteración se enfocó en la implementación de la página dinámica de detalle de cada especie. Se creó una ruta dedicada para visualizar la información completa de una especie seleccionada desde el catálogo, lo que permitió pasar de una experiencia de exploración a una vista más completa y técnica.

En esta pantalla se incorporó la visualización de información académica y descriptiva, incluyendo descripción general, especificaciones botánicas, línea taxonómica, introducción etnobotánica, contexto histórico y composición química. También se añadió una sección orientada al comercio global para mostrar información de exportación e importación asociada a cada especie.

La navegación entre listado y detalle se completó mediante la integración de la ruta dinámica, lo que permitió que cada tarjeta del catálogo dirigiera al usuario a la ficha correspondiente. Durante esta etapa también se mejoró la experiencia visual del detalle mediante la incorporación de una estructura de bloques, encabezados y cards informativas que facilitaron la lectura y la jerarquía del contenido.

Adicionalmente, se integró la interacción con el contexto de elementos guardados, incorporando un botón de marca visual que permitió al usuario registrar o retirar especies desde la ficha de detalle.

### Iteración 4 – Correcciones finales

En la última etapa del trabajo se realizaron ajustes de pulido orientados a mejorar la consistencia visual y la experiencia de interacción del módulo. Se revisó el comportamiento de las tarjetas y la respuesta visual al interacción del usuario, ajustando la composición para que la experiencia fuese más clara y estable en la interfaz.

También se mejoraron los detalles visuales de la sección de compuestos químicos, reforzando la lectura de cada elemento y la organización de la información en el contexto del detalle. Finalmente, se resolvieron ajustes menores de layout, espaciado y tipografía antes de cerrar la implementación del módulo.

## Archivos creados

- app/especie/[id].tsx
- components/specimen-card.tsx
- components/top-app-bar.tsx

## Archivos modificados

- app/(tabs)/especies.tsx
- app/_layout.tsx
- constants/species.ts
- constants/species-export.ts
- constants/theme.ts
- contexts/saved-context.tsx

## Decisiones técnicas

Durante el desarrollo se adoptaron varias decisiones relevantes para sostener la implementación:

- Centralizar el contenido de especies en un módulo de datos tipado para evitar dispersión y facilitar el mantenimiento.
- Separar la lógica de presentación del listado y del detalle para mejorar la claridad del código y la escalabilidad del módulo.
- Aprovechar el sistema de diseño del proyecto para mantener una identidad visual coherente con el resto de la aplicación.
- Utilizar una navegación basada en rutas dinámicas para conectar el catálogo con las fichas técnicas de cada especie.
- Mantener la información en un formato estructurado que permitiera una futura integración con un servicio o API de backend sin reescribir completamente la interfaz.

## Problemas encontrados

El desarrollo presentó varias dificultades técnicas que requirieron adaptación durante la implementación:

- El contenido inicial del catálogo necesitó reorganizarse para alinearse con un esquema más completo y más cercano al modelo de información esperado por el proyecto.
- La transición desde una vista resumida a una ficha técnica más rica implicó ajustar la estructura de datos y asegurar que cada campo fuera consumido correctamente por los componentes correspondientes.
- La navegación entre listado y detalle requirió mantener una referencia estable por slug para asegurar que cada especie abriera la información correcta.
- La experiencia visual necesitó ajustarse para que la presentación del contenido fuera clara en pantallas reducidas y mantuviera coherencia con la identidad del diseño.

## Validaciones realizadas

Se llevaron a cabo verificaciones sobre la implementación del módulo para comprobar su funcionamiento y estabilidad:

- Revisión del flujo de navegación desde el catálogo hacia la ficha técnica.
- Verificación visual del listado, los filtros por familia, las tarjetas de especies y la pantalla de detalle.
- Comprobación del renderizado de la información taxonómica, etnobotánica, histórica y de comercio asociada a cada especie.
- Ejecución de validación de lint en el proyecto mediante la herramienta disponible, obteniendo 0 errores y 1 advertencia no bloqueante en un archivo ajeno al módulo de especies.

## Resultado alcanzado

Al finalizar la semana, el módulo de catálogo de especies quedó implementado de manera funcional y coherente dentro de la aplicación. El proyecto cuenta con una vista principal de listado, un sistema de filtrado por familia, una navegación hacia fichas técnicas detalladas y una estructura de contenido organizada que permite exponer información botánica de forma clara y reutilizable.

La implementación final presenta un nivel de completitud adecuado para la etapa actual del proyecto, aunque el contenido sigue siendo gestionado localmente en la aplicación y no depende todavía de una integración directa con una API externa.

## Trabajo pendiente

Las siguientes tareas siguen pendientes y dependen de etapas posteriores del proyecto:

- Integración del módulo con la API o servicio del equipo Backend para reemplazar el contenido actual por datos reales y persistidos.
- Ampliación de la experiencia del catálogo con funcionalidades adicionales como búsqueda más avanzada, paginación o filtros de mayor complejidad.
- Ajustes posteriores derivados de la validación del contenido y del contrato definitivo de datos con el equipo de backend.
