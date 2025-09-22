// BASE DE DATOS COMPLETA POR MÓDULOS (Preescolar a Noveno)
const modulosSaberes = {
  preescolar: {
    1: {
      titulo: "Básico",
      saberes: [
        "Computadora", "Software", "Herramientas de creación de contenido multimedia",
        "Entornos de programación iconográfico", "Lateralidad y orientación espacial", "Evento"
      ],
      indicadores: [
        "Reconocer la computadora como una herramienta tecnológica, identificando sus características básicas, funciones e importancia en la vida cotidiana.",
        "Identificar el software de una computadora, reconociendo elementos básicos de la interfaz de usuario.",
        "Utilizar herramientas de creación de contenido multimedia para la creación de audios e incorporación de imágenes.",
        "Reconocer elementos básicos de un entorno de programación iconográfico.",
        "Reconocer los conceptos de lateralidad y orientación espacial.",
        "Reconocer que un evento desencadena una acción, identificando la relación de causa y efecto."
      ]
    },
    2: {
      titulo: "Óptimo",
      saberes: [
        "Conexión entre dispositivos", "Estado", "Algoritmo", "Dato (programación)",
        "Estructuras repetitivas", "Robot", "Dato (Ciencias de datos)", "Estrategias para presentar datos",
        "Visualización de datos", "Realidad aumentada"
      ],
      indicadores: [
        "Reconocer el bluetooth como medio de conexión entre dispositivos.",
        "Reconocer el concepto de estado programando objetos que modifican propiedades.",
        "Organizar datos tipo numérico y de texto, reconociendo su uso en situaciones cotidianas.",
        "Gestionar una variable en la resolución de ejercicios a través de algoritmos.",
        "Utilizar estructuras repetitivas en pseudocódigo o programación por bloques.",
        "Reconocer qué es un robot, sus tipos y componentes (cuerpo, sistema sensorial y sistema de control).",
        "Identificar el dato y su importancia en situaciones cotidianas.",
        "Interpretar gráficos pictóricos como parte de la visualización de datos.",
        "Experimentar con realidad aumentada en entornos físicos mediante actividades sensoriales."
      ]
    }
  },
  primero: {
    1: {
      titulo: "Módulo 1",
      saberes: [
        "Computadora", "Hardware", "Software", "Entornos de programación iconográfico",
        "Reconocimiento de patrones", "Estado", "Algoritmo", "Evento"
      ],
      indicadores: [
        "Reconocer la computadora como una herramienta tecnológica.",
        "Identificar el hardware básico de una computadora, reconociendo dispositivos de entrada y salida.",
        "Identificar el software de una computadora, reconociendo elementos básicos de la interfaz de usuario.",
        "Reconocer elementos básicos de un entorno de programación iconográfico.",
        "Reconocer patrones de movimiento en secuencias de instrucciones simples.",
        "Organizar datos tipo numérico y de texto, reconociendo su uso en situaciones cotidianas.",
        "Gestionar una variable en la resolución de ejercicios a través de algoritmos.",
        "Utilizar eventos en pseudocódigo o programación para el control de acciones y reacciones."
      ]
    },
    2: {
      titulo: "Módulo 2",
      saberes: [
        "Herramientas de creación de contenido multimedia (audio, imagen)",
        "Conexión entre dispositivos (bluetooth)", "Internet", "Fundamentos de la IA",
        "Asistentes virtuales", "Estructuras repetitivas", "Dato (programación)"
      ],
      indicadores: [
        "Utilizar herramientas de creación de contenido multimedia para la creación, edición y guardado de audios e imágenes.",
        "Reconocer el bluetooth como medio de conexión entre dispositivos.",
        "Reconocer los dispositivos y programas que permiten la conexión para la navegación en Internet.",
        "Reconocer los fundamentos de la inteligencia artificial a través de objetos o situaciones del entorno donde esta tecnología está presente.",
        "Explicar el aporte de los asistentes virtuales en situaciones cotidianas.",
        "Utilizar estructuras repetitivas en pseudocódigo o programación por bloques.",
        "Organizar datos tipo numérico y de texto, reconociendo su uso en situaciones cotidianas."
      ]
    }
  },
  segundo: {
    1: {
      titulo: "Módulo 1",
      saberes: [
        "Hardware", "Software", "Herramientas de creación de contenido multimedia (grabadora de audio y editores de gráficos)",
        "Herramienta de productividad (procesador de texto)", "Entorno de programación por bloques",
        "Algoritmo", "Dato", "Variable", "Evento"
      ],
      indicadores: [
        "Identificar el funcionamiento de los componentes básicos del hardware, reconociendo cómo cuidarlos mientras utilizan la computadora en la cotidianidad.",
        "Explorar el funcionamiento de diferentes programas de software según la tarea escolar asignada durante el trabajo en aula.",
        "Utilizar herramientas de creación de contenido multimedia, como la grabadora de audio y editores de gráficos, en la creación, edición y guardado de audios e imágenes.",
        "Aplicar normas básicas de navegación por internet para acceder a páginas educativas seguras.",
        "Organizar datos tipo numérico y de texto, reconociendo su uso en situaciones cotidianas.",
        "Gestionar una variable en la resolución de ejercicios a través de algoritmos o actividades programadas.",
        "Utilizar eventos en pseudocódigo o programación por bloques para el control de acciones y reacciones en la resolución de ejercicios programados."
      ]
    },
    2: {
      titulo: "Módulo 2",
      saberes: [
        "Conexión entre dispositivos (wifi)", "Internet", "Estructuras repetitivas",
        "Estructuras condicionales (simples)", "Operadores aritméticos", "Operador relacional",
        "Fundamentos de la IA", "Asistentes virtuales"
      ],
      indicadores: [
        "Reconocer el wifi como medio de conexión entre dispositivos conectando dispositivos digitales en el aula.",
        "Aplicar normas básicas de navegación por internet para acceder a páginas educativas seguras.",
        "Utilizar estructuras repetitivas en pseudocódigo o programación por bloques, resolviendo ejercicios que requieran repeticiones controladas.",
        "Utilizar estructuras condicionales simples en pseudocódigo o programación por bloques, resolviendo ejercicios que requieran tomar decisiones.",
        "Utilizar operadores aritméticos de multiplicación y división y/o operadores relacionales como “menor que”, “mayor que” o “igual que”, en la resolución de un ejercicio programado.",
        "Reconocer los fundamentos de la inteligencia artificial a través de objetos o situaciones del entorno donde esta tecnología está presente, mediante actividades guiadas con apoyo visual o audiovisual.",
        "Explicar el aporte de los asistentes virtuales en situaciones cotidianas, mediante el análisis de ejemplos visuales, simulaciones o actividades guiadas en clase."
      ]
    }
  },
  tercero: {
    1: {
      titulo: "Módulo 1",
      saberes: [
        "Hardware (entrada, procesamiento, almacenamiento y salida)", "Redes de comunicación",
        "Gestión de archivos", "Herramienta de productividad (editor de presentaciones)",
        "Algoritmo", "Variable", "Operadores aritméticos", "Operadores relacionales"
      ],
      indicadores: [
        "Explicar las funciones básicas del hardware (entrada, procesamiento, almacenamiento y salida), en actividades prácticas con dispositivos computacionales en el aula.",
        "Describir qué son las redes de comunicación y cómo funciona una red local, a partir de la observación y la práctica de intercambio de información entre dispositivos conectados en el aula.",
        "Organizar archivos y carpetas, aplicando acciones básicas como crear, mover, copiar, renombrar y eliminar archivos y carpetas, en actividades escolares.",
        "Utilizar herramientas de productividad, como el editor de presentaciones, en la creación de contenidos comunicativos adecuados al propósito y contexto de uso.",
        "Diseñar un algoritmo para resolver un problema, representándolo de forma estructurada mediante pseudocódigo o diagrama de flujo.",
        "Organizar datos tipo numérico y de texto, reconociendo su uso en situaciones cotidianas.",
        "Utilizar operadores aritméticos de multiplicación y división y/o operadores relacionales como “menor que”, “mayor que” o “igual que”, en la resolución de un ejercicio programado."
      ]
    },
    2: {
      titulo: "Módulo 2",
      saberes: [
        "Herramientas de creación de contenido multimedia (video)", "Navegador", "Buscador",
        "Netiqueta", "Comunicación y colaboración sincrónica y asincrónica", "Huella digital",
        "Software malicioso", "Riesgo en línea", "Medidas de seguridad web", "Desafíos de la IA"
      ],
      indicadores: [
        "Utilizar herramientas de creación de contenido multimedia, como el editor de video, en la creación, edición y guardado de productos digitales.",
        "Utilizar navegadores y buscadores web en la búsqueda de información en internet, aplicando estrategias básicas de búsqueda y principios de seguridad digital.",
        "Aplicar normas de netiqueta durante la interacción en entornos digitales, respetando la opinión de los demás y evitando comportamientos ofensivos.",
        "Reconocer la huella digital como el rastro de actividades en línea, valorando su impacto en la identidad digital.",
        "Reconocer las características del software malicioso, analizando los riesgos asociados al uso de sitios web o aplicaciones potencialmente peligrosas.",
        "Identificar riesgos en línea como la suplantación de identidad, grooming, phishing y noticias falsas, analizando acciones básicas de prevención en sus interacciones digitales.",
        "Aplicar medidas de protección digital mediante el reconocimiento de tipos de software malicioso y el uso adecuado del antivirus, valorando su actualización como parte de una ciudadanía digital responsable.",
        "Identificar los desafíos de la inteligencia artificial en la vida cotidiana y algunas recomendaciones para su uso seguro y responsable, con la ayuda de ejemplos guiados."
      ]
    }
  },
  cuarto: {
    1: {
      titulo: "Módulo 1",
      saberes: [
        "Hardware", "Software", "Redes de comunicación", "Conexión entre dispositivos",
        "Gestión de archivos", "Herramienta de productividad (procesador de texto, editor de presentaciones)",
        "Entorno de programación por bloques", "Estado", "Algoritmo (pseudocódigo)", "Dato",
        "Variable", "Estructuras repetitivas", "Eventos"
      ],
      indicadores: [
        "Clasificar componentes de hardware según su función, distinguiendo entre dispositivos computacionales y periféricos.",
        "Reconocer el software identificando sus tipos (de sistema, de aplicación y utilitarios), valorando su función en el uso cotidiano de dispositivos tecnológicos.",
        "Explicar cómo las direcciones IP permiten la conexión entre dispositivos y su comunicación dentro de una red local o en internet, comprendiendo su función en situaciones cotidianas.",
        "Reconocer la conexión entre dispositivos identificando si es física o inalámbrica, valorando sus aplicaciones en contextos cotidianos.",
        "Organizar archivos y carpetas, aplicando acciones básicas como crear, mover, copiar, renombrar y eliminar archivos y carpetas, en actividades escolares.",
        "Aplicar herramientas de productividad, como el procesador de texto y/o editor de presentaciones, en la creación de productos comunicativos adecuados al propósito y contexto de uso.",
        "Utilizar el entorno de programación por bloques, explorando la interfaz y organizando bloques en el área de programación en la resolución de retos programados.",
        "Identificar el concepto de estado, reconociendo cambios en las propiedades de orientación, dirección y tamaño de objetos en la creación de un producto programado.",
        "Hacer uso de algoritmos en pseudocódigo utilizando instrucciones de forma lógica y estructurada en la solución de un producto programado.",
        "Organizar datos tipo numérico y de texto, reconociendo su uso en situaciones cotidianas.",
        "Gestionar una variable en la resolución de ejercicios a través de algoritmos o actividades programadas.",
        "Utilizar estructuras repetitivas en pseudocódigo o programación por bloques, resolviendo ejercicios que requieran repeticiones controladas.",
        "Utilizar eventos en pseudocódigo o programación para el control de acciones y reacciones de objetos dentro de un programa, comprendiendo su relación de causa y efecto."
      ]
    },
    2: {
      titulo: "Módulo 2",
      saberes: [
        "Herramientas de creación de contenido multimedia (editor gráfico)", "Navegador", "Buscador",
        "Internet", "Netiqueta", "Comunicación y colaboración sincrónica y asincrónica (chat)",
        "Huella digital", "Contraseñas seguras", "Hackeo", "Software malicioso", "Antivirus",
        "Estructuras condicionales", "Operadores aritméticos", "Operadores relacionales",
        "Fundamentos de la IA", "Asistentes virtuales"
      ],
      indicadores: [
        "Aplicar herramientas de creación de contenido multimedia, como el editor gráfico, en la creación, edición y guardado de imágenes para productos digitales.",
        "Utilizar navegadores y buscadores web en la búsqueda de información en internet, aplicando estrategias básicas de búsqueda y principios de seguridad digital.",
        "Aplicar normas de netiqueta durante la interacción en entornos digitales, respetando la opinión de los demás y evitando comportamientos ofensivos.",
        "Reconocer el funcionamiento de Internet, comprendiendo la conectividad entre dispositivos y el rol de los proveedores de servicio (ISP) en el acceso a la red.",
        "Utilizar herramientas de comunicación y colaboración sincrónica y asincrónica (correo electrónico, chats, videollamadas), aplicando normas de netiqueta en la redacción, interacción y participación respetuosa en entornos digitales.",
        "Analizar la utilidad e implicaciones de la huella digital, valorando cómo las acciones en línea afectan la identidad, reputación y seguridad personal en entornos digitales.",
        "Crear contraseñas seguras con generadores aleatorios, comprendiendo sus características e importancia para la protección de la información personal en entornos digitales.",
        "Reconocer el hackeo como una amenaza digital, diferenciando tipos de hacker (blanco, negro, gris) y analizando acciones de prevención.",
        "Reconocer las características del software malicioso, analizando los riesgos asociados al uso de sitios web o aplicaciones potencialmente peligrosas.",
        "Aplicar medidas de protección digital mediante el reconocimiento de tipos de software malicioso y el uso adecuado del antivirus, valorando su actualización como parte de una ciudadanía digital responsable.",
        "Aplicar estructuras condicionales simples en pseudocódigo o programación por bloques, resolviendo ejercicios que requieran tomar decisiones.",
        "Utilizar operadores aritméticos de suma, resta, multiplicación y división en pseudocódigo o programación, resolviendo ejercicios que involucren cálculos automáticos.",
        "Utilizar operadores relacionales como “menor que”, “mayor que” o “igual que”, en la resolución de un ejercicio programado.",
        "Identificar los fundamentos de la inteligencia artificial, reconociendo cómo aprende, toma decisiones y se diferencia de otros sistemas automatizados en contextos cotidianos.",
        "Explicar el aporte de los asistentes virtuales en situaciones cotidianas, mediante el análisis de ejemplos visuales, simulaciones o actividades guiadas en clase."
      ]
    }
  },
  quinto: {
    1: {
      titulo: "Módulo 1",
      saberes: [
        "Hardware", "Software", "Conexión entre dispositivos", "Sistema operativo",
        "Herramientas de creación de contenido multimedia (audio y video)", "Entorno de programación por bloques para computación física",
        "Lógica de programación", "Algoritmo (diagrama de flujo)", "Computación física",
        "Circuito eléctrico", "Fundamentos de electrónica", "Microcontrolador",
        "Herramientas generativas", "Desafíos de la IA"
      ],
      indicadores: [
        "Identificar dispositivos de hardware de entrada y salida mixtos como la impresora multifuncional y las pantallas interactivas, reconociendo su funcionamiento y aplicaciones de computación embebida en contextos cotidianos.",
        "Identificar la funcionalidad y el propósito de los diferentes softwares de ofimática, reconociendo su utilidad en distintos tipos de archivos digitales escolares.",
        "Identificar las formas de conexión entre dispositivos mediante comunicación física o inalámbrica, valorando sus aplicaciones en contextos cotidianos.",
        "Identificar la funcionalidad del escritorio en un sistema operativo, reconociendo sus componentes y su uso en la organización de archivos y aplicaciones.",
        "Elaborar contenido (audio y/o video) aplicando herramientas de creación y edición de contenido multimedia, ajustando su formato al propósito comunicativo.",
        "Aplicar el entorno de programación por bloques para computación física en la programación de mecanismos robóticos, utilizando estructuras y eventos.",
        "Identificar la lógica de programación con el uso de proposiciones y conectores lógicos (AND, OR, NOT), reconociendo su uso en tablas de verdad.",
        "Diseñar un algoritmo para resolver un problema, representándolo de forma estructurada mediante pseudocódigo o diagrama de flujo.",
        "Relacionar y diferenciar la computación física con la robótica, identificando cómo los sensores, actuadores y sistemas de control se integran en mecanismos robóticos.",
        "Identificar componentes básicos de un circuito eléctrico y su funcionamiento, aplicándolos en la construcción de circuitos simples.",
        "Identificar fundamentos de electrónica, reconociendo la función de los pines de entrada y salida, así como la diferencia entre señales analógicas y digitales.",
        "Reconocer el funcionamiento básico de un microcontrolador, identificando los pines digitales y analógicos, conexión a VCC y GND.",
        "Reconocer herramientas digitales generativas que producen contenido a partir de instrucciones sencillas (IA generativa), aplicándolas en la creación de productos digitales.",
        "Reconocer los desafíos de la inteligencia artificial, identificando riesgos como sesgos, manipulación de información, dependencia tecnológica y privacidad de datos, reflexionando sobre su impacto en la vida laboral, personal y social."
      ]
    },
    2: {
      titulo: "Módulo 2",
      saberes: [
        "Herramienta de productividad (hoja de cálculo)", "Buscador", "Derechos de autor",
        "Dato (programación y algoritmos)", "Variable", "Colección de datos",
        "Estructuras condicionales", "Operadores lógicos", "Procedimientos/funciones",
        "Sensor", "Actuador", "Domótica", "Dato (Ciencias de datos)", "Recolección de datos",
        "Almacenamiento de datos", "Visualización de datos", "Estrategias para presentar datos"
      ],
      indicadores: [
        "Identificar la funcionalidad de la hoja de cálculo como herramienta de productividad, aplicándola en la organización y representación de datos.",
        "Utilizar el buscador web como herramienta para la localización de información, aplicando criterios que identifiquen fuentes confiables.",
        "Reconocer la importancia de los derechos de autor en el uso de contenidos digitales, aplicando buenas prácticas de uso ético y legal.",
        "Organizar datos tipo numérico y de texto, reconociendo su uso en situaciones cotidianas.",
        "Gestionar una variable en la resolución de ejercicios a través de algoritmos o actividades programadas.",
        "Gestionar una colección de datos como listas o arreglos mediante su creación, recorrido y modificación durante la solución de ejercicios programados.",
        "Aplicar estructuras condicionales múltiples en diagramas de flujo o programación para ejecutar diferentes acciones según varias condiciones establecidas.",
        "Reconocer operadores lógicos de conjunción (Y) y disyunción (O) en la resolución de problemas, representando condiciones que deben cumplirse de manera conjunta o alternativa.",
        "Reconocer procedimientos o funciones en programación, comprendiendo cómo se declaran, invocan y se usan parámetros y argumentos en la resolución de un problema.",
        "Identificar sensores integrados y externos, reconociendo su funcionamiento y la forma de conectarlos a VCC y GND durante la exploración o construcción de prototipos.",
        "Identificar actuadores integrados y externos, reconociendo cómo se conectan a VCC y GND mientras generan una salida física en prototipos.",
        "Identificar usos y aplicaciones de la domótica, reconociendo cómo la automatización mejora la comodidad y eficiencia en entornos cotidianos.",
        "Reconocer la importancia de la organización y conservación del dato, aplicando criterios de seguridad y responsabilidad en la gestión de información.",
        "Seleccionar técnicas de recolección de datos aplicándolas según el tipo de información que se desea obtener.",
        "Aplicar formas de almacenamiento de datos como archivos locales o en línea y herramientas digitales como hojas de cálculo.",
        "Aplicar técnicas de visualización de datos, creando representaciones gráficas simples como gráficos pictóricos o de barras para comunicar información.",
        "Usar estrategias para presentar datos de forma clara y efectiva en contextos comunicativos."
      ]
    }
  },
  sexto: {
    1: {
      titulo: "Módulo 1",
      saberes: [
        "Hardware", "Conexión entre dispositivos", "Redes de comunicación", "Gestión de archivos",
        "Sistema operativo", "Herramientas de creación de contenido multimedia",
        "Lógica de programación (tablas de verdad)", "Procedimientos/funciones",
        "Computación física", "Prototipos"
      ],
      indicadores: [
        "Analizar las funciones de los componentes internos del hardware como la memoria RAM, tarjeta madre, disco duro, microprocesador y tarjetas de red, video y sonido.",
        "Explicar cómo las direcciones IP permiten la conexión entre dispositivos y su comunicación dentro de una red local o en internet, comprendiendo su función en situaciones cotidianas.",
        "Crear archivos digitales en plataformas de almacenamiento en la nube, configurando los permisos de uso compartido.",
        "Aplicar la comunicación y colaboración sincrónica y asincrónica en la creación de documentos, organización de carpetas y gestión del correo electrónico.",
        "Aplicar formatos básicos de referencias bibliográficas en producciones digitales, valorando la importancia de citar fuentes.",
        "Analizar aplicaciones del Internet de las cosas en la automatización de tareas, valorando sus ventajas y desventajas en contextos cotidianos.",
        "Reconocer la utilidad e implicaciones del uso de criptomonedas en entornos digitales cotidianos como juegos, plataformas virtuales o pagos en línea.",
        "Analizar la utilidad e implicaciones de la huella digital, valorando cómo las acciones en línea afectan la identidad, reputación y seguridad personal en entornos digitales.",
        "Crear contraseñas seguras con generadores aleatorios, comprendiendo sus características e importancia para la protección de la información personal en entornos digitales.",
        "Reconocer las características del software malicioso, analizando los riesgos asociados al uso de sitios web o aplicaciones potencialmente peligrosas.",
        "Identificar riesgos en línea como la suplantación de identidad, grooming, phishing y noticias falsas, analizando acciones básicas de prevención en sus interacciones digitales.",
        "Aplicar medidas de protección digital mediante el reconocimiento de tipos de software malicioso y el uso adecuado del antivirus, valorando su actualización como parte de una ciudadanía digital responsable.",
        "Aplicar la lógica de programación (tablas de verdad) con operadores de conjunción y disyunción, evaluando condiciones en algoritmos.",
        "Emplear procedimientos o funciones (declaración, invocación, parámetros y argumentos) en la resolución de ejercicios programados.",
        "Aplicar la computación física en la creación de soluciones automatizadas, como respuesta a necesidades concretas del entorno cotidiano.",
        "Diseñar prototipos de sistemas automatizados, aplicando conocimientos de computación física para resolver necesidades concretas."
      ]
    },
    2: {
      titulo: "Módulo 2",
      saberes: [
        "Herramienta de productividad", "Internet", "Comunicación y colaboración sincrónica y asincrónica",
        "Almacenamiento en la nube", "Referencias bibliográficas", "Internet de las cosas",
        "Moneda virtual", "Huella digital", "Contraseñas seguras", "Software malicioso",
        "Riesgos en línea", "Medidas de seguridad en la web", "Dato (registros)",
        "Recolección de datos", "Almacenamientos de datos", "Estrategias para presentar datos",
        "Visualización de datos"
      ],
      indicadores: [
        "Utilizar herramientas de productividad como hojas de cálculo y procesadores de texto en la creación de documentos escolares.",
        "Utilizar internet como herramienta de investigación, aplicando criterios de fiabilidad.",
        "Aplicar herramientas de colaboración digital en proyectos escolares.",
        "Aplicar el almacenamiento en la nube para guardar, organizar y compartir archivos.",
        "Aplicar formatos básicos de referencias bibliográficas en producciones digitales.",
        "Analizar aplicaciones del Internet de las cosas en la vida cotidiana.",
        "Reconocer la utilidad de las monedas virtuales en entornos digitales.",
        "Analizar la huella digital y su impacto en la identidad digital.",
        "Crear contraseñas seguras y gestionarlas adecuadamente.",
        "Reconocer el software malicioso y sus riesgos.",
        "Identificar riesgos en línea y aplicar estrategias de prevención.",
        "Aplicar medidas de seguridad en la web.",
        "Aplicar registros como datos relevantes, organizando información en tablas.",
        "Seleccionar técnicas de recolección de datos.",
        "Aplicar formas de almacenamiento de datos.",
        "Usar estrategias para presentar datos.",
        "Aplicar técnicas de visualización de datos."
      ]
    }
  },
  setimo: {
    1: {
      titulo: "Módulo 1",
      saberes: [
        "Computadora", "Hardware", "Software", "Redes de comunicación", "Sistema operativo",
        "Gestión de archivos", "Herramientas de creación de contenido multimedia (editor de gráficos)",
        "Entorno de programación textual o bloques", "Lógica de programación", "Algoritmo",
        "Dato", "Variable", "Estructuras condicionales", "Estructuras repetitivas",
        "Operadores relacionales", "Operadores aritméticos", "Evento"
      ],
      indicadores: [
        "Aplicar reglas básicas y responsabilidades durante el uso de una computadora, contribuyendo al cuidado, seguridad y prolongación de su vida útil.",
        "Clasificar tipos de computadoras y sus componentes principales de hardware, identificando funciones de periféricos comunes al interactuar con dispositivos digitales.",
        "Distinguir los tipos de software relacionándolos con sus funciones y usos en tareas cotidianas.",
        "Identificar tipos de redes de comunicación y sus dispositivos principales (módem, router y puntos de acceso), explicando su funcionamiento y principios de comunicación durante la conexión a Internet en contextos cotidianos.",
        "Identificar las categorías de los sistemas operativos (escritorio y dispositivos móviles), describiendo su función básica y el uso de la papelera como herramienta que elimina y/o recupera archivos.",
        "Aplicar las propiedades (tamaño, tipo y extensión) en la gestión de archivos para compartir información en diferentes entornos digitales.",
        "Diseñar productos visuales con herramientas de creación multimedia utilizando editores gráficos, aplicando principios básicos de diseños y formatos adecuados según la calidad requerida.",
        "Reconocer un entorno de programación textual o bloques, identificando sus funciones para aplicarlos en la resolución de ejercicios.",
        "Identificar la lógica de programación con el uso de proposiciones y conectores lógicos (AND, OR, NOT), reconociendo su uso en tablas de verdad para la evaluación de expresiones lógicas.",
        "Reconocer el algoritmo identificando su estructura (entrada, proceso, salida) y aplicando sus características (preciso, finito, definido) como una representación clara y ordenada.",
        "Identificar tipos de dato y formas de almacenamiento, aplicándolos en la creación de algoritmos para resolver desafíos programados.",
        "Identificar tipos de variable, aplicando su gestión mediante declaraciones y asignaciones en un entorno de programación.",
        "Aplicar estructuras condicionales en un entorno de programación para la resolución de desafíos que requieran la toma de decisiones lógicas.",
        "Aplicar estructuras repetitivas en un entorno de programación para resolver desafíos que requieren la ejecución cíclica de instrucciones.",
        "Aplicar operadores relacionales para realizar comparaciones dentro de ejercicios de programación.",
        "Aplicar operadores aritméticos (suma, resta, multiplicación y división) para resolver cálculos dentro de ejercicios de programación.",
        "Aplicar un evento como acción que se detona mediante una causa y un efecto al resolver desafíos programados."
      ]
    },
    2: {
      titulo: "Módulo 2",
      saberes: [
        "Herramienta de productividad (procesador de texto, editor de presentaciones)", "Internet",
        "Navegador", "Buscador", "Netiqueta", "Comunicación y colaboración sincrónica/asincrónica",
        "Almacenamiento en la nube", "Referencias bibliográficas", "Criptomonedas",
        "Contraseñas seguras", "Software malicioso", "Riesgos en línea", "Operadores lógicos",
        "Procedimientos y/o funciones", "Dato (Ciencias de datos)", "Fundamentos de la IA",
        "Asistentes virtuales"
      ],
      indicadores: [
        "Aplicar la herramienta de productividad cómo procesador de texto y/o editor de presentación para crear productos comunicativos adecuados al propósito y contexto de uso.",
        "Reconocer el funcionamiento de Internet, comprendiendo la conectividad entre dispositivos y el rol de los proveedores de servicio (ISP) en el acceso a la red.",
        "Utilizar el navegador y el buscador web para acceder y localizar información en línea, gestionando pestañas y aplicando estrategias básicas de búsqueda con principios de seguridad digital.",
        "Utilizar herramientas de comunicación y colaboración sincrónica y asincrónica (correo electrónico, chats, videollamadas), aplicando normas de netiqueta en la redacción, interacción y participación respetuosa en entornos digitales.",
        "Utilizar el almacenamiento en la nube para guardar, organizar y compartir archivos, ajustando los permisos de uso compartido según la privacidad requerida.",
        "Aplicar formatos básicos de referencias bibliográficas en producciones digitales, valorando la importancia de citar fuentes.",
        "Reconocer la utilidad e implicaciones del uso de criptomonedas en entornos digitales cotidianos como juegos, plataformas virtuales o pagos en línea.",
        "Crear contraseñas seguras con generadores aleatorios, comprendiendo sus características e importancia para la protección de la información personal en entornos digitales.",
        "Reconocer las características del software malicioso, analizando los riesgos asociados al uso de sitios web o aplicaciones potencialmente peligrosas en actividades prácticas.",
        "Identificar riesgos en línea como la suplantación de identidad, grooming, phishing y noticias falsas, analizando acciones básicas de prevención en sus interacciones digitales.",
        "Aplicar operadores lógicos (Y, O, NO) en la resolución de desafíos de programación que impliquen decisiones.",
        "Aplicar procedimientos y/o funciones como estructura modular, a través de su declaración e invocación, haciendo uso de parámetros y argumentos durante la solución de desafíos programados.",
        "Identificar tipos de dato (numéricos, de texto, de ubicación y de imágenes), analizando cómo influye en decisiones y/o comportamientos en redes sociales, historiales de navegación o sistemas de localización.",
        "Reconocer los fundamentos de la inteligencia artificial, identificando cómo funciona a través de ejemplos visuales, simulaciones o actividades guiadas en clase.",
        "Explicar el aporte de los asistentes virtuales en situaciones cotidianas, mediante el análisis de ejemplos visuales, simulaciones o actividades guiadas en clase."
      ]
    }
  },
  octavo: {
    1: {
      titulo: "Módulo 1",
      saberes: [
        "Hardware", "Software", "Redes de comunicación", "Conexión entre dispositivos",
        "Sistema Operativo", "Gestión de archivos", "Herramientas de creación de contenido multimedia (edición de audio y video)",
        "Internet de las cosas", "Entorno de programación textual o bloques para programar mecanismos robóticos",
        "Robot", "Robótica", "Mecánica aplicada a la robótica", "Mecanismos",
        "Circuito eléctrico", "Fundamentos de electrónica", "Microcontrolador"
      ],
      indicadores: [
        "Analizar el funcionamiento de los componentes internos del hardware, describiendo cómo influyen en el rendimiento y desempeño del equipo mediante ejemplos prácticos o simulaciones.",
        "Analizar los tipos de software según su función, comparando las características y usos en diferentes contextos personales, académicos o sociales.",
        "Identificar las funciones de las unidades de almacenamiento de las redes de comunicación, aplicándolas en la gestión y organización de archivos compartidos en entornos digitales.",
        "Distinguir las formas de conexión entre dispositivos mediante comunicación física o inalámbrica, identificando sus aplicaciones en contextos cotidianos.",
        "Reconoce las características del sistema operativo y la diferencia entre software libre y de paga a partir de su funcionalidad, licencia y uso ético.",
        "Aplicar la compresión y descompresión de archivos como parte de la gestión de archivos digitales, durante el almacenamiento y la manipulación de la información.",
        "Utilizar herramientas de creación de contenido multimedia en la edición de audio o video, ajustando el formato y calidad al propósito comunicativo.",
        "Analizar aplicaciones del Internet de las cosas en la automatización de tareas, valorando sus ventajas y desventajas en contextos cotidianos.",
        "Aplicar el entorno de programación textual o por bloques para programar mecanismos robóticos, utilizando estructuras y eventos en la solución de actividades de automatización.",
        "Reconocer qué es un robot, sus tipos y componentes (cuerpo, sistema sensorial y sistema de control), diferenciándolo de otros dispositivos no robóticos.",
        "Relacionar Diferenciar la computación física con la robótica, identificando cómo los sensores, actuadores y sistemas de control se integran en mecanismos robóticos.",
        "Identificar los componentes de un circuito eléctrico y su funcionamiento, aplicándolos en la construcción de circuitos simples.",
        "Identificar fundamentos de electrónica, reconociendo la función de pines de entrada y salida, así como la diferencia entre señales analógicas y digitales.",
        "Comprender los componentes básicos de un microcontrolador, identificando los pines digitales y analógicos, conexión a VCC y GND."
      ]
    },
    2: {
      titulo: "Módulo 2",
      saberes: [
        "Herramienta de productividad (hoja de cálculo)", "Buscador", "Plataformas de creación de contenido",
        "Licencia", "Hackeo", "Software malicioso", "Antivirus", "Colección de datos",
        "Recolección de datos", "Fundamentos de la IA", "Herramientas generativas",
        "Sensor", "Actuador"
      ],
      indicadores: [
        "Utilizar la hoja de cálculo como herramienta de productividad en la organización y representación de datos.",
        "Utilizar el buscador web como herramienta para la localización de información, aplicando criterios que identifiquen fuentes confiables.",
        "Utilizar plataformas de creación de contenido digital en la elaboración de infografías, diagramas o presentaciones, organizando la información de forma visual y coherente según el propósito comunicativo.",
        "Reconocer la licencia digital en el uso de contenido en línea, valorando sus alcances y limitaciones.",
        "Reconocer el hackeo como una amenaza digital, diferenciando tipos de hacker (blanco, negro, gris) y analizando acciones de prevención.",
        "Reconocer las características del software malicioso, analizando los riesgos asociados al uso de sitios web o aplicaciones potencialmente peligrosas.",
        "Aplicar medidas de protección digital mediante el reconocimiento de tipos de software malicioso y el uso adecuado del antivirus, valorando su actualización como parte de una ciudadanía digital responsable.",
        "Gestionar una colección de datos como listas o arreglos mediante su creación, recorrido y modificación durante la solución de ejercicios programados.",
        "Aplicar técnicas de recolección de datos mediante registros escolares y personales, valorando su utilidad para la toma de decisiones.",
        "Reconocer los fundamentos de la inteligencia artificial, identificando cómo funciona a través de ejemplos visuales, simulaciones o actividades guiadas en clase.",
        "Utilizar herramientas generativas basadas en IA, aplicando funciones para la creación de contenido digital (texto, imagen, audio).",
        "Utilizar un sensor integrado y/o externo, comprendiendo su función y conexión, para detectar cambios en el entorno físico.",
        "Utilizar un actuador integrado y/o externo, comprendiendo su función y conexión, para generar movimientos o respuestas físicas."
      ]
    }
  },
  noveno: {
    1: {
      titulo: "Módulo 1",
      saberes: [
        "Movimiento en mecanismos", "Microcontrolador", "Sensor", "Actuador",
        "Domótica", "Prototipos", "Entorno de programación textual o bloques para programar mecanismos robóticos",
        "Algoritmo", "Dato", "Almacenamiento de datos"
      ],
      indicadores: [
        "Identificar el movimiento en mecanismos robóticos, diferenciando el movimiento de entrada y salida, a partir de la observación y análisis de simulaciones o prototipos básicos que integren sensores y actuadores con diversos planos de movimiento.",
        "Aplicar las funciones de un microcontrolador, utilizando pines digitales y analógicos, conexión a VCC y GND y comunicación con sensores y actuadores durante la simulación o construcción de prototipos.",
        "Integrar un sensor en un prototipo, utilizando sus datos como entrada para generar respuestas automatizadas mediante un microcontrolador.",
        "Integrar un actuador en un prototipo, programando su activación como respuesta a entradas digitales o condiciones del sistema mediante un microcontrolador.",
        "Analizar los usos, aplicaciones y beneficios de la domótica, mediante la creación o simulación de un prototipo que responda a necesidades reales en un entorno cotidiano.",
        "Construir prototipos que integren sensores, actuadores y un microcontrolador, a partir de una necesidad identificada en su contexto.",
        "Diseñar soluciones automatizadas en un entorno de programación textual o por bloques para programar mecanismos robóticos.",
        "Diseñar un algoritmo para resolver un problema, representándolo de forma estructurada mediante pseudocódigo o diagrama de flujo.",
        "Reconocer la importancia de la organización y conservación del dato, aplicando criterios de seguridad y responsabilidad en la gestión de información.",
        "Reconocer el ciclo de vida del dato en el almacenamiento de datos, identificando las etapas de creación, uso, conservación y eliminación responsable."
      ]
    },
    2: {
      titulo: "Módulo 2",
      saberes: [
        "Redes de comunicación", "Sistema Operativo", "Herramienta de productividad (gestor de bases de datos)",
        "Herramientas de creación de contenido multimedia", "Plataformas de creación de contenido",
        "Derechos de autor y licenciamiento", "Huella digital", "Riesgos en línea",
        "Herramientas generativas", "Desafíos de la IA"
      ],
      indicadores: [
        "Reconocer las redes de comunicación a partir de su arquitectura, protocolos (como HTTP, HTTPS y TCP/IP) e interfaces, comprendiendo su funcionamiento durante el intercambio de datos.",
        "Aplicar técnicas de optimización del sistema operativo, identificando cómo gestionar memoria, desfragmentar discos, limpiar caché y actualizar el sistema para el mejoramiento del desempeño de dispositivos.",
        "Utilizar un gestor de bases de datos como herramienta de productividad para la creación de tablas, estableciendo relaciones entre ellas y realizando consultas en la organización de la información.",
        "Utilizar herramientas de creación de contenido multimedia para el modelado 3D, aplicando funciones básicas de creación y edición en productos digitales.",
        "Crear encuestas o formularios mediante plataformas de creación de contenido, ajustando su formato y estructura al propósito de recolección o evaluación de datos.",
        "Reconocer la importancia de los derechos de autor y el licenciamiento, aplicando buenas prácticas de uso ético y legal de contenidos digitales.",
        "Analizar la utilidad e implicaciones de la huella digital, valorando cómo las acciones en línea afectan la identidad, reputación y seguridad personal en entornos digitales.",
        "Analizar riesgos en línea (acceso a información inapropiada, ciberadicción, ciberacoso y el sexting), valorando estrategias de prevención y autocuidado en sus interacciones digitales.",
        "Aplicar herramientas generativas con inteligencia artificial en la producción de contenido digital, considerando criterios de seguridad, propiedad intelectual y responsabilidad digital.",
        "Reconocer los desafíos de la inteligencia artificial, identificando riesgos como sesgos, manipulación de información, dependencia tecnológica y privacidad de datos, reflexionando sobre su impacto en la vida laboral, personal y social."
      ]
    }
  }
};

// Estado
let currentStep = 0;
let selectedCiclo = null;
let selectedNivel = null;
let selectedModulo = null;
let selectedSaberes = [];
let selectedIndicadores = [];
let selectedProcedimentales = [];
let selectedActitudinales = [];
let selectedEjes = [];
let selectedMetodologia = null;

function showStep(step) {
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  document.getElementById('step' + step).classList.add('active');
  currentStep = step;
}

function nextStep() {
  if (currentStep === 0) {
    showStep(1);
    return;
  }
  if (currentStep === 1) {
    selectedCiclo = document.querySelector('input[name="ciclo"]:checked')?.value;
    if (!selectedCiclo) {
      alert("Por favor, selecciona un ciclo.");
      return;
    }
    loadNiveles();
    showStep(2);
    return;
  }
  if (currentStep === 2) {
    selectedNivel = document.querySelector('input[name="nivel"]:checked')?.value;
    if (!selectedNivel) {
      alert("Por favor, selecciona un nivel.");
      return;
    }
    document.getElementById('nivel-seleccionado').textContent = formatNivel(selectedNivel);
    showStep(3);
    return;
  }
  if (currentStep === 3) {
    if (!selectedModulo) {
      alert("Por favor, selecciona un módulo.");
      return;
    }
    document.getElementById('modulo-seleccionado').textContent = `Módulo ${selectedModulo} - ${modulosSaberes[selectedNivel][selectedModulo].titulo}`;
    loadSaberes();
    showStep(4);
    return;
  }
  if (currentStep === 4) {
    selectedSaberes = Array.from(document.querySelectorAll('#conceptuales input:checked')).map(el => el.value);
    if (selectedSaberes.length === 0) {
      alert("Selecciona al menos un saber conceptual.");
      return;
    }
    loadIndicadores();
    showStep(5);
    return;
  }
  if (currentStep === 5) {
    selectedIndicadores = Array.from(document.querySelectorAll('#indicadores input:checked')).map(el => el.value);
    if (selectedIndicadores.length === 0) {
      document.getElementById('indicador-warning').style.display = 'block';
      return;
    } else {
      document.getElementById('indicador-warning').style.display = 'none';
    }
    showStep(6);
    return;
  }
  if (currentStep === 6) {
    selectedProcedimentales = Array.from(document.querySelectorAll('#procedimentales input:checked')).map(el => el.value);
    selectedActitudinales = Array.from(document.querySelectorAll('#actitudinales input:checked')).map(el => el.value);
    if (selectedProcedimentales.length === 0) {
      alert("Selecciona al menos un saber procedimental.");
      return;
    }
    if (selectedActitudinales.length === 0) {
      alert("Selecciona al menos un saber actitudinal.");
      return;
    }
    showStep(7);
    return;
  }
  if (currentStep === 7) {
    selectedEjes = Array.from(document.querySelectorAll('#ejes input:checked')).map(el => el.value);
    if (selectedEjes.length === 0) {
      alert("Selecciona al menos un eje transversal.");
      return;
    }
    showStep(8);
    return;
  }
  if (currentStep === 8) {
    selectedMetodologia = document.querySelector('input[name="metodologia"]:checked')?.value;
    if (!selectedMetodologia) {
      alert("Por favor, selecciona una metodología.");
      return;
    }
    generateFinalModule();
    showStep(9);
  }
}

function prevStep() {
  if (currentStep > 0) {
    showStep(currentStep - 1);
  }
}

function loadNiveles() {
  const container = document.getElementById('niveles');
  container.innerHTML = '';
  const niveles = selectedCiclo === 'primaria' 
    ? ['preescolar', 'primero', 'segundo', 'tercero', 'cuarto', 'quinto', 'sexto']
    : ['setimo', 'octavo', 'noveno'];
  niveles.forEach(nivel => {
    const label = document.createElement('label');
    label.className = 'checkbox-item';
    label.innerHTML = `<input type="radio" name="nivel" value="${nivel}"> ${formatNivel(nivel)}`;
    container.appendChild(label);
  });
}

function selectModulo(num) {
  selectedModulo = num;
  document.querySelectorAll('.modulo-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.modulo-btn')[num-1].classList.add('active');
  document.getElementById('btn-modulo').disabled = false;
}

function loadSaberes() {
  const container = document.getElementById('conceptuales');
  container.innerHTML = '';
  const saberes = modulosSaberes[selectedNivel][selectedModulo].saberes;
  saberes.forEach(saber => {
    const label = document.createElement('label');
    label.className = 'checkbox-item';
    let areaClass = 'apropiacion';
    if (saber.includes('programación') || saber.includes('Algoritmo') || saber.includes('Dato') || saber.includes('Variable')) areaClass = 'programacion';
    if (saber.includes('Robot') || saber.includes('Microcontrolador') || saber.includes('Sensor') || saber.includes('Mecanismo')) areaClass = 'robotica';
    if (saber.includes('IA') || saber.includes('datos') || saber.includes('Visualización')) areaClass = 'datos';
    label.innerHTML = `<input type="checkbox" value="${saber}"> <span class="area-tag ${areaClass}">${getAreaName(areaClass)}</span> ${saber}`;
    container.appendChild(label);
  });
}

function getAreaName(area) {
  return area === 'apropiacion' ? 'Apropiación' :
         area === 'programacion' ? 'Programación' :
         area === 'robotica' ? 'Robótica' : 'Datos';
}

function loadIndicadores() {
  const container = document.getElementById('indicadores');
  container.innerHTML = '';
  const indicadores = modulosSaberes[selectedNivel][selectedModulo].indicadores;
  const ul = document.createElement('ul');
  indicadores.forEach(ind => {
    const li = document.createElement('li');
    li.className = 'indicador-item';
    li.innerHTML = `<label><input type="checkbox" value="${ind}"> ${ind}</label>`;
    ul.appendChild(li);
  });
  container.appendChild(ul);
}

function generateFinalModule() {
  document.getElementById('finalSaberes').textContent = selectedSaberes.join(', ');
  document.getElementById('finalIndicadores').innerHTML = selectedIndicadores.map(i => `<li>${i}</li>`).join('');
  document.getElementById('finalProcedimentales').textContent = selectedProcedimentales.join(', ');
  document.getElementById('finalActitudinales').textContent = selectedActitudinales.join(', ');
  const ejesMap = {
    pensamiento: "Pensamiento computacional",
    ciudadania: "Ciudadanía y ética digital",
    emprendimiento: "Emprendimiento e innovación"
  };
  document.getElementById('finalEjes').textContent = selectedEjes.map(e => ejesMap[e]).join(', ');
}

function toggleExpand(id) {
  const content = document.getElementById(id);
  const expander = document.querySelector('.expander');
  const icon = expander.querySelector('i');
  if (content.style.display === 'block') {
    content.style.display = 'none';
    icon.classList.remove('fa-chevron-down');
    icon.classList.add('fa-chevron-right');
    expander.classList.remove('expanded');
  } else {
    content.style.display = 'block';
    icon.classList.remove('fa-chevron-right');
    icon.classList.add('fa-chevron-down');
    expander.classList.add('expanded');
  }
}

function formatNivel(nivel) {
  const map = {
    preescolar: 'Preescolar',
    primero: 'Primero',
    segundo: 'Segundo',
    tercero: 'Tercero',
    cuarto: 'Cuarto',
    quinto: 'Quinto',
    sexto: 'Sexto',
    setimo: 'Séptimo',
    octavo: 'Octavo',
    noveno: 'Noveno'
  };
  return map[nivel] || nivel;
}

// COPILOT EDUCATIVO INTERNO (¡MEJORADO Y CONTEXTUALIZADO!)
function generateCopilot() {
  const output = document.getElementById('copilotOutput');
  output.style.display = 'block';
  const proyecto = generateProjectIdea();
  const recursos = generateResources();
  const sugerencias = generateSuggestions();
  const evaluacion = generateEvaluation();
  const adecuacion = generateAdecuacion();
  output.innerHTML = `
    <div class="suggestion-item">
      <h4>💡 Idea de Proyecto Integrador</h4>
      <p><strong>${proyecto.titulo}</strong></p>
      <p><strong>Producto:</strong> ${proyecto.producto}</p>
      <p><strong>Duración:</strong> ${proyecto.duracion}</p>
      <p><strong>Actividades:</strong> ${proyecto.actividades.join('; ')}</p>
    </div>
    <div class="suggestion-item">
      <h4>🛠️ Recursos</h4>
      <p><strong>Con tecnología:</strong> ${recursos.conTecnologia.join(', ')}</p>
      <p><strong>Sin internet:</strong> ${recursos.sinInternet.join(', ')}</p>
    </div>
    <div class="suggestion-item">
      <h4>📚 Sugerencias Didácticas</h4>
      <p>${sugerencias.join(' • ')}</p>
    </div>
    <div class="suggestion-item">
      <h4>✅ Instrumentos de Evaluación</h4>
      <p>${evaluacion.join(', ')}</p>
    </div>
    <div class="suggestion-item">
      <h4>♿ Adecuación para Estudiantes con Necesidades Específicas</h4>
      <p>${adecuacion}</p>
    </div>
  `;
}

// 📘 ABRIR COPILOT CON PREGUNTA INTELIGENTE Y COMPLETA
function abrirCopilot() {
  // Validar que haya datos suficientes
  if (!selectedNivel || !selectedModulo || selectedSaberes.length === 0) {
    alert("Por favor, completa primero la selección del módulo.");
    return;
  }
  // Limitar indicadores para que la URL no sea muy larga
  const indicadoresResumen = selectedIndicadores.slice(0, 3).join(", ");
  const indicadoresTexto = selectedIndicadores.length > 3 
    ? indicadoresResumen + "..." 
    : indicadoresResumen;
  // Mapear metodología
  const metodoMap = {
    design: "Design Thinking",
    retos: "Aprendizaje Basado en Retos",
    juegos: "Aprendizaje Basado en Juegos"
  };
  const metodoNombre = metodoMap[selectedMetodologia] || "activa";
  // Mapear ejes
  const ejesMap = {
    pensamiento: "Pensamiento computacional",
    ciudadania: "Ciudadanía y ética digital",
    emprendimiento: "Emprendimiento e innovación"
  };
  const ejesTexto = selectedEjes.map(e => ejesMap[e]).join(", ") || "Ninguno";
  // Construir la consulta con enfoque en estrategias de mediación
  const consulta = `Diseña un proyecto pedagógico para estudiantes de ${formatNivel(selectedNivel)} (Módulo ${selectedModulo}) que integre los siguientes elementos:
📚 Saberes conceptuales: ${selectedSaberes.join(", ")}.  
🎯 Indicadores de logro: ${indicadoresTexto}.  
🧩 Metodología: ${metodoNombre}.  
🌐 Ejes transversales: ${ejesTexto}.  
Incluye:  
- Producto final esperado  
- Duración estimada (4-6 semanas)  
- Actividades por fases (con énfasis en estrategias de mediación pedagógica)  
- Recursos con y sin tecnología  
- Sugerencias para estudiantes con adecuación curricular  
- Instrumentos de evaluación (rúbrica, lista de cotejo)  
- Momentos de reflexión y coevaluación  
- Actividades desconectadas (sin internet)`;
  // Codificar y abrir en nueva pestaña
  const url = `https://copilot.microsoft.com/?q=${encodeURIComponent(consulta)}`;
  const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
  if (newWindow) newWindow.focus();
  else alert("Por favor, permite ventanas emergentes para usar esta función.");
}

// ¡FUNCIONES ACTUALIZADAS! Cada una ahora es específica por metodología.

function generateProjectIdea() {
  const nivel = formatNivel(selectedNivel);
  const saberesEjemplo = selectedSaberes.slice(0, 2).join(' y ');

  // Ideas específicas por METODOLOGÍA
  if (selectedMetodologia === 'design') {
    return {
      titulo: `🚀 Proyecto: "Solución Tecnológica para ${nivel}" (Design Thinking)`,
      producto: "Prototipo funcional + Presentación de empatía y pruebas con usuarios",
      duracion: "5 semanas",
      actividades: [
        "Empatizar: Entrevistas a compañeros sobre un problema cotidiano relacionado con " + saberesEjemplo,
        "Definir: Mapa de afectados y redacción del problema central",
        "Idear: Lluvia de ideas con post-its y selección de la mejor solución",
        "Prototipar: Construcción de modelo físico o digital usando materiales reciclados o Scratch/MakeCode",
        "Probar: Demostración a un grupo de “usuarios” (compañeros) y recolección de feedback"
      ]
    };
  }

  if (selectedMetodologia === 'retos') {
    return {
      titulo: `🎯 Proyecto: "Reto: ¿Cómo aplicar ${saberesEjemplo} en la comunidad?"`,
      producto: "Informe de investigación + Modelo o campaña de concientización",
      duracion: "4 semanas",
      actividades: [
        "Identificación del reto local (ej: desperdicio tecnológico, falta de habilidades digitales en adultos)",
        "Investigación documental y de campo (encuestas, entrevistas)",
        "Diseño de la solución (app, folleto, taller, prototipo)",
        "Implementación en pequeño grupo o simulación",
        "Presentación de resultados y lecciones aprendidas ante el curso"
      ]
    };
  }

  if (selectedMetodologia === 'juegos') {
    return {
      titulo: `🎲 Proyecto: "Juego Educativo: Domina ${saberesEjemplo}"`,
      producto: "Juego de mesa físico o videojuego educativo simple + Manual de reglas",
      duracion: "3-4 semanas",
      actividades: [
        "Diseño de mecánicas del juego que refuercen los saberes clave",
        "Creación de cartas, tableros, personajes o niveles (con materiales físicos o herramientas digitales)",
        "Prueba del juego en equipos rotativos (playtesting)",
        "Ajustes basados en feedback (balance, dificultad, diversión)",
        "Torneo final o exposición de juegos ante otros cursos"
      ]
    };
  }

  // Fallback (por si no hay metodología seleccionada)
  return {
    titulo: "Proyecto Integrador: " + nivel,
    producto: "Producto creativo relacionado con " + saberesEjemplo,
    duracion: "4-6 semanas",
    actividades: [
      "Investigación inicial",
      "Diseño del producto",
      "Construcción/Desarrollo",
      "Pruebas y ajustes",
      "Presentación final"
    ]
  };
}

function generateResources() {
  // Puedes extender esto por metodología si lo deseas
  return {
    conTecnologia: ["Scratch", "MakeCode", "Canva", "Genially", "Google Forms"],
    sinInternet: ["Cartulina", "Papelógrafos", "Dramatizaciones", "Maquetas", "Juegos de roles"]
  };
}

function generateSuggestions() {
  if (selectedMetodologia === 'design') {
    return [
      "Guía a los estudiantes en la fase de empatía con plantillas de entrevista.",
      "Usa mapas mentales para la fase de definición del problema.",
      "Promueve el pensamiento divergente en la ideación con técnicas como SCAMPER.",
      "En prototipado, valora más la funcionalidad que la estética inicial.",
      "La evaluación debe centrarse en el proceso, no solo en el producto final."
    ];
  }

  if (selectedMetodologia === 'retos') {
    return [
      "Elige retos reales y cercanos al entorno del estudiante para mayor impacto.",
      "Asigna roles: investigador, diseñador, comunicador, evaluador.",
      "Incluye una fase de “acción” aunque sea simbólica o local.",
      "Documenta todo el proceso con bitácoras o diarios de campo.",
      "La coevaluación entre equipos es clave para retroalimentar soluciones."
    ];
  }

  if (selectedMetodologia === 'juegos') {
    return [
      "Los juegos deben tener reglas claras, objetivos medibles y retroalimentación inmediata.",
      "Involucra a los estudiantes en el diseño de las mecánicas de juego.",
      "Permite que prueben y ajusten sus juegos varias veces (iteración).",
      "Evalúa no solo el juego, sino la comprensión de los saberes que enseña.",
      "Celebra el aprendizaje con torneos o ferias de juegos educativos."
    ];
  }

  return [
    "Integre los saberes de diferentes áreas para fortalecer el pensamiento computacional.",
    "Promueva la colaboración entre estudiantes mediante roles definidos.",
    "Use el proyecto como eje central del módulo.",
    "Incorpore momentos de reflexión diaria sobre el proceso."
  ];
}

function generateEvaluation() {
  // Puedes hacer esto específico por metodología también
  return ["Rúbrica de proyecto", "Lista de cotejo", "Autoevaluación", "Coevaluación", "Portafolio"];
}

function generateAdecuacion() {
  return "Para estudiantes con adecuación, proponga tareas con apoyos visuales, tiempo extendido, uso de herramientas de accesibilidad (lectores de pantalla, teclado alternativo) y actividades en pequeños grupos con roles claros.";
}

// Iniciar
showStep(0);