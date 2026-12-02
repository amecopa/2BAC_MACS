// Datos adaptados a los recursos publicados.
window.COURSE_DATA = {
  "course": {
    "academicYear": "2026-2027",
    "title": "Matemáticas Aplicadas a las Ciencias Sociales II",
    "themes": [
      {
        "id": "UD01",
        "title": "Matrices y Álgebra Matricial",
        "index": "Materiales/UD01_Matrices/index.html",
        "publicationStatus": "published",
        "color": "#15456f",
        "resources": {},
        "sessions": [
          {
            "id": "S01",
            "title": "La matriz como lenguaje en las Ciencias Sociales",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD01_Matrices/S01_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD01_Matrices/S01_Teoria.html"
              }
            },
            "learningGoal": "Interpretar y construir matrices a partir de tablas de datos socioeconómicos, identificando orden y elementos genéricos.",
            "content": "Concepto de matriz; dimensión m x n; elemento a_ij; vector fila y columna; matrices cuadrada, nula, diagonal e identidad I_n; igualdad de matrices.",
            "classExercises": [
              "C1: Identificar dimensiones y elementos en 4 matrices dadas.",
              "C2: Construir matriz 3x3 cuyos elementos sigan la ley a_ij = 2i - j.",
              "C3: Igualdad de matrices con parámetros.",
              "C4: Matriz de stock en concesionarios de Vigo y A Coruña."
            ],
            "homeExercises": [
              "D1: Dimensiones y simetría de orden.",
              "D2: Matriz con ley a_ij = (-1)^(i+j) * i.",
              "D3: Tabla de producción conservera en las Rías Baixas."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE1.3",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 4-7; Ej. 1, 2, 3)"
            ]
          },
          {
            "id": "S02",
            "title": "Operaciones lineales: suma y producto por un escalar",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD01_Matrices/S02_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD01_Matrices/S02_Teoria.html"
              }
            },
            "learningGoal": "Sumar matrices y multiplicar por escalares justificando condiciones de dimensión en problemas económicos.",
            "content": "Condición de dimensión para suma (m x n); matriz opuesta; propiedades de espacio vectorial; producto k * A; ecuaciones lineales tipo X + A = B.",
            "classExercises": [
              "C1: Compatibilidad de sumas en pares de matrices.",
              "C2: Operación combinada 3A - 2B con fracciones y negativos.",
              "C3: Ecuación lineal 2X + A = 3B - I_2.",
              "C4: Ocupación hotelera en temporada alta y baja."
            ],
            "homeExercises": [
              "D1: Combinación lineal fraccionaria.",
              "D2: Ecuación 3(X - A) = 2(X + B).",
              "D3: Variación porcentual de costes industriales."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 8-10; Ej. 4, 5, 6)"
            ]
          },
          {
            "id": "S03",
            "title": "El producto matricial y su dimensión encadenada",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD01_Matrices/S03_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD01_Matrices/S03_Teoria.html"
              }
            },
            "learningGoal": "Multiplicar matrices interpretando la condición de encadenamiento y su significado de coste e ingreso total.",
            "content": "Condición de encadenamiento (columnas de A = filas de B); (m x k) * (k x n) = m x n; producto fila por columna; interpretación económica.",
            "classExercises": [
              "C1: Compatibilidad de 16 productos posibles entre 4 matrices.",
              "C2: Producto 2x2 con sumas parciales detalladas.",
              "C3: Producto rectangular 2x3 por 3x2 y su inverso (2x2 vs 3x3).",
              "C4: Factura de compra informática escolar."
            ],
            "homeExercises": [
              "D1: Producto encadenado (1x3) * (3x3) * (3x1).",
              "D2: Producto rectangular con presencia de ceros.",
              "D3: Necesidades y costes en automoción de Vigo."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE1.3",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 11-14; Ej. 7, 8, 9, 10)"
            ]
          },
          {
            "id": "S04",
            "title": "Propiedades del producto, no conmutatividad y potencias A^n",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD01_Matrices/S04_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD01_Matrices/S04_Teoria.html"
              }
            },
            "learningGoal": "Demostrar la no conmutatividad, identificar divisores de cero e inducir potencias periódicas o progresivas A^n.",
            "content": "A*B != B*A; elemento neutro I; divisores de cero (AB=0 con A,B != 0); (A+B)^2 != A^2+2AB+B^2; cálculo inductivo de A^n; potencias cíclicas.",
            "classExercises": [
              "C1: Contraejemplo numérico de falsa identidad notable.",
              "C2: Divisores de cero con matrices 2x2.",
              "C3: Inducción de A^n en matriz triangular superior.",
              "C4: Matriz cíclica (A^2 = -I) y cálculo de A^2026."
            ],
            "homeExercises": [
              "D1: Comprobar si dos matrices cuadradas dadas conmutan.",
              "D2: Potencia A^n de matriz estocástica.",
              "D3: Cálculo de M^100 mediante división euclídea del exponente."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE1.2",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 15-17; Ej. 11, 12, 13)"
            ]
          },
          {
            "id": "S05",
            "title": "Trasposición de matrices y simetría",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD01_Matrices/S05_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD01_Matrices/S05_Teoria.html"
              }
            },
            "learningGoal": "Aplicar la trasposición, demostrar propiedades formales ((AB)^t = B^t A^t) y clasificar matrices simétricas y antisimétricas.",
            "content": "Matriz traspuesta A^t; propiedades (A^t)^t = A, (A+B)^t = A^t+B^t; (AB)^t = B^t A^t; matrices simétricas (A=A^t) y antisimétricas (A=-A^t, diagonal nula).",
            "classExercises": [
              "C1: Clasificar 4 matrices cuadradas en simétricas, antisimétricas o ninguna.",
              "C2: Comprobación numérica de (AB)^t = B^t A^t.",
              "C3: Parámetros a, b, c para forzar simetría.",
              "C4: Demostrar que A * A^t siempre es simétrica."
            ],
            "homeExercises": [
              "D1: Propiedades de trasposición con matrices rectangulares.",
              "D2: Descomposición única simétrica + antisimétrica.",
              "D3: Matriz de flujo de transporte interurbano en Galicia."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE5.5",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 18-20; Ej. 14, 15, 16)"
            ]
          },
          {
            "id": "S06",
            "title": "Concepto y cálculo de la matriz inversa",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD01_Matrices/S06_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD01_Matrices/S06_Teoria.html"
              }
            },
            "learningGoal": "Comprender la matriz regular (A * A^-1 = I), verificar condiciones de regularidad y calcular inversas 2x2.",
            "content": "Regular vs singular; unicidad; fórmula directa 2x2 con ad - bc != 0; introducción a Gauss-Jordan; propiedades (AB)^-1 = B^-1 A^-1.",
            "classExercises": [
              "C1: Comprobar si dos matrices dadas son inversas multiplicando.",
              "C2: Inversa 2x2 y comprobación A * A^-1 = I_2.",
              "C3: Parámetro k que anula la existencia de inversa.",
              "C4: Pregunta PAU: calcular inversa y verificar (A^t)^-1 = (A^-1)^t."
            ],
            "homeExercises": [
              "D1: Inversa de matriz con coeficientes fraccionarios.",
              "D2: Inversa mediante planteamiento de sistema de 4 incógnitas.",
              "D3: Inversión de matriz diagonal y triangular."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE1.2",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 21-25; Ej. 17, 18, 19)"
            ]
          },
          {
            "id": "S07",
            "title": "Ecuaciones matriciales I: El arte del despeje formal",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD01_Matrices/S07_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD01_Matrices/S07_Teoria.html"
              }
            },
            "learningGoal": "Despejar formalmente la incógnita X aplicando inversas por el lado correcto (premultiplicación y posmultiplicación).",
            "content": "Inexistencia de división; premultiplicación (AX = B => X = A^-1 B); posmultiplicación (XA = B => X = B A^-1); ecuación bilateral AXB = C.",
            "classExercises": [
              "C1: Identificar errores en 3 exámenes ficticios corregidos.",
              "C2: Despejes formales con letras en 3 estructuras distintas.",
              "C3: Ecuación numérica AX + B = I_2.",
              "C4: Ecuación PAU CIUG: XA - B = B A^t."
            ],
            "homeExercises": [
              "D1: Despeje formal de 4 ecuaciones complejas.",
              "D2: Resolución numérica de AXB = C.",
              "D3: Ecuación 2AX - B = 3C."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE5.5",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 26-28; Ej. 20, 21, 22)"
            ]
          },
          {
            "id": "S08",
            "title": "Ecuaciones matriciales II: Factor común y presencia de la identidad",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD01_Matrices/S08_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD01_Matrices/S08_Teoria.html"
              }
            },
            "learningGoal": "Resolver ecuaciones complejas agrupando incógnitas mediante factor común y uso riguroso de la matriz identidad I.",
            "content": "Factor común por izquierda ((A+B)X = C) y derecha (X(A-I) = C); uso crucial de la identidad X = IX; alerta A - 1 -> grave error penalizado.",
            "classExercises": [
              "C1: Despejes sacando factor común con I.",
              "C2: Resolución numérica de AX - X = B.",
              "C3: Ecuación XA - X = B^t.",
              "C4: Problema real PAU Galicia (2025/2026): AX - A^t = X."
            ],
            "homeExercises": [
              "D1: Despeje de (A + 2I)X = B.",
              "D2: Resolución de (A + B)X = C con inversas.",
              "D3: Ecuación con trasposición: (AX)^t + B = C."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 29-31; Ej. 23, 24, 25)"
            ]
          },
          {
            "id": "S09",
            "title": "Modelización socioeconómica real con matrices",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD01_Matrices/S09_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD01_Matrices/S09_Teoria.html"
              }
            },
            "learningGoal": "Traducir enunciados verbales de empresas y economía de Galicia a lenguaje matricial, resolviendo e interpretando.",
            "content": "Protocolo en 5 pasos: variables -> matrices -> dimensiones -> operación -> unidades; modelos de insumo-producto y costes de distribución.",
            "classExercises": [
              "C1: Dimensiones coherentes en problema económico.",
              "C2: Facturación conservera en mercados europeos.",
              "C3: Costes logísticos entre Vigo, Santiago y Ourense.",
              "C4: Problema PAU: plantear AX = B y resolver con A^-1."
            ],
            "homeExercises": [
              "D1: Producción en cooperativa láctea gallega.",
              "D2: Costes de energía y mano de obra.",
              "D3: Demanda y precios en comercio textil."
            ],
            "assessmentCriteria": [
              "CE1.3",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 32-34; Ej. 26, 27, 28)"
            ]
          },
          {
            "id": "S10",
            "title": "Taller competencial PAU y síntesis de unidad",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD01_Matrices/S10_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD01_Matrices/S10_Teoria.html"
              }
            },
            "learningGoal": "Integrar todos los saberes resolviendo problemas reales de la CIUG con cronómetro y rúbrica oficial.",
            "content": "Batería de problemas PAU Galicia (2021 a 2026); rúbricas CIUG; análisis de errores frecuentes; checklist de autoevaluación; enlace a Unidad 02.",
            "classExercises": [
              "Fase 1: Trabajo individual cronometrado de examen PAU (20 min).",
              "Fase 2: Corrección por parejas con rúbrica CIUG (15 min).",
              "Fase 3: Puesta en común de penalizaciones típicas (15 min)."
            ],
            "homeExercises": [
              "Entrega final: Cuaderno global completo de la unidad y resolución de la Escalera PAU (Bloque III)."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE1.2",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 35-38; Autoevaluación y PAU)"
            ]
          }
        ]
      },
      {
        "id": "UD02",
        "title": "Determinantes",
        "index": "Materiales/UD02_Determinantes/index.html",
        "publicationStatus": "published",
        "color": "#17683e",
        "resources": {},
        "sessions": [
          {
            "id": "S11",
            "title": "Concepto de determinante y cálculo de orden 2 y 3 (Regla de Sarrus)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD02_Determinantes/S11_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD02_Determinantes/S11_Teoria.html"
              }
            },
            "learningGoal": "Calcular determinantes de órdenes 2 y 3 aplicando la regla de Sarrus e interpretando su condición de regularidad.",
            "content": "Definición de determinante; determinantes 2x2; regla de Sarrus para orden 3; condición |A| != 0; cálculo directo.",
            "classExercises": [
              "C1: Determinantes 2x2 con enteros y fracciones.",
              "C2: Sarrus 3x3 paso a paso con diagrama visual.",
              "C3: Ecuación con determinante nulo igualada a cero.",
              "C4: Determinante de matriz diagonal y triangular."
            ],
            "homeExercises": [
              "D1: Sarrus con términos negativos.",
              "D2: Hallar x para que un determinante 3x3 valga 0.",
              "D3: Interpretación geométrica de área en 2D."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE1.2",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Determinantes; Págs. 21-24)"
            ]
          },
          {
            "id": "S12",
            "title": "Propiedades fundamentales de los determinantes",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD02_Determinantes/S12_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD02_Determinantes/S12_Teoria.html"
              }
            },
            "learningGoal": "Aplicar las propiedades formales de los determinantes para simplificar cálculos sin desarrollar completamente.",
            "content": "Propiedades: |A^t|=|A|; cambio de signo al permutar filas; |k*A| = k^n * |A|; filas nulas o proporcionales; |A*B|=|A|*|B|; |A^-1|=1/|A|.",
            "classExercises": [
              "C1: Aplicación de |k*A| para matrices 3x3 (factor k^3).",
              "C2: Deducir determinantes a partir de uno dado conocido.",
              "C3: Calcular |A^3| y |A^-1| sabiendo |A|.",
              "C4: Demostración formal: si A^2 = A, ¿cuánto vale |A|?"
            ],
            "homeExercises": [
              "D1: Propiedades combinadas con |A*B| y trasposición.",
              "D2: Cálculo de |2*A^-1| sabiendo que orden es 3 y |A|=5.",
              "D3: Justificar por qué una fila combinación lineal anula el determinante."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE1.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 24-26)"
            ]
          },
          {
            "id": "S13",
            "title": "Desarrollo por adjuntos y método del pivote",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD02_Determinantes/S13_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD02_Determinantes/S13_Teoria.html"
              }
            },
            "learningGoal": "Calcular determinantes de orden superior haciendo ceros en una fila o columna y desarrollando por adjuntos.",
            "content": "Menor complementario; adjunto A_ij = (-1)^(i+j)*M_ij; desarrollo por una línea; método del pivote (triangulación previa).",
            "classExercises": [
              "C1: Cálculo de los 9 adjuntos de una matriz 3x3.",
              "C2: Desarrollo por la fila o columna con más ceros.",
              "C3: Hacer ceros mediante operaciones elementales de fila y desarrollar.",
              "C4: Determinante 4x4 triangular o con ceros encadenados."
            ],
            "homeExercises": [
              "D1: Desarrollo de determinante 3x3 por dos líneas distintas.",
              "D2: Determinante 4x4 reduciendo a 3x3.",
              "D3: Determinante con parámetro a lo largo de una fila."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 26-28)"
            ]
          },
          {
            "id": "S14",
            "title": "Cálculo de la matriz inversa por adjuntos (3x3)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD02_Determinantes/S14_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD02_Determinantes/S14_Teoria.html"
              }
            },
            "learningGoal": "Calcular la matriz inversa A^-1 = (1/|A|) * (Adj(A))^t para matrices 3x3, comprobando la regularidad.",
            "content": "Condición de invertibilidad (|A| != 0); matriz adjunta Adj(A); trasposición de la adjunta; fórmula general de la inversa.",
            "classExercises": [
              "C1: Comprobación de |A| != 0 previo a la inversión.",
              "C2: Inversa completa de una matriz 3x3 paso a paso.",
              "C3: Comprobación de la solución mediante producto A * A^-1 = I_3.",
              "C4: Parámetro que anula la invertibilidad en matriz 3x3."
            ],
            "homeExercises": [
              "D1: Inversa 3x3 con números fraccionarios.",
              "D2: Inversa de matriz con ceros estratégicos.",
              "D3: Hallar valores de m para los que existe A^-1."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE1.2",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 28-30)"
            ]
          },
          {
            "id": "S15",
            "title": "Rango de una matriz por menores y determinantes",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD02_Determinantes/S15_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD02_Determinantes/S15_Teoria.html"
              }
            },
            "learningGoal": "Determinar el rango de una matriz rectangular o cuadrada mediante el orden del mayor menor no nulo.",
            "content": "Concepto de rango; dependencia e independencia lineal de filas/columnas; método de los menores orlados; rango con parámetros.",
            "classExercises": [
              "C1: Rango de matrices rectangulares 2x3 y 3x4 sin parámetros.",
              "C2: Orlado sistemático a partir de un menor 2x2 no nulo.",
              "C3: Discusión del rango de una matriz 3x3 según un parámetro k.",
              "C4: Relación entre rango máximo y existencia de inversa."
            ],
            "homeExercises": [
              "D1: Rango de matriz 3x3 con dos filas proporcionales.",
              "D2: Rango según parámetro a en matriz 3x4.",
              "D3: Justificar el rango de A*B a partir de los rangos de A y B."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE1.2",
              "CE3.3"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 31-33)"
            ]
          },
          {
            "id": "S16",
            "title": "Ecuaciones matriciales con determinantes e inversas 3x3",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD02_Determinantes/S16_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD02_Determinantes/S16_Teoria.html"
              }
            },
            "learningGoal": "Resolver ecuaciones matriciales completas que exijan el cálculo de inversas de orden 3 y determinantes auxiliares.",
            "content": "Despeje formal en orden 3; compatibilidad de dimensiones; combinación de determinantes y ecuaciones matriciales.",
            "classExercises": [
              "C1: Despeje formal de AX + B = C con A de orden 3.",
              "C2: Ecuación XA - 2X = B sacando factor común con I_3.",
              "C3: Resolución numérica completa de ecuación tipo PAU.",
              "C4: Discusión de la resolubilidad de la ecuación según un parámetro."
            ],
            "homeExercises": [
              "D1: Ecuación AXB = C con matrices 3x3.",
              "D2: Ecuación con traspuestas: A^t * X = B.",
              "D3: Determinar X sabiendo que |X| cumple una relación dada."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE5.5",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 33-35)"
            ]
          },
          {
            "id": "S17",
            "title": "Taller PAU de determinantes y evaluación sumativa",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD02_Determinantes/S17_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD02_Determinantes/S17_Teoria.html"
              }
            },
            "learningGoal": "Consolidar el cálculo de determinantes e inversas 3x3 mediante problemas reales PAU y prueba sumativa.",
            "content": "Batería PAU Galicia sobre determinantes y matrices; prueba de evaluación oficial de la unidad (10 puntos).",
            "classExercises": [
              "Prueba de evaluación sumativa UD01-UD02 (50 min, 10.0 puntos): 4 ejercicios tipo PAU."
            ],
            "homeExercises": [
              "Revisión de errores y preparación para Sistemas de Ecuaciones."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE1.2",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf (Págs. 36-38)"
            ]
          }
        ]
      },
      {
        "id": "UD03",
        "title": "Sistemas de Ecuaciones Lineales",
        "index": null,
        "publicationStatus": "draft",
        "color": "#525b6b",
        "resources": {},
        "sessions": [
          {
            "id": "S18",
            "title": "Expresión matricial y Teorema de Rouché-Frobenius",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD03_Sistemas/S18_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD03_Sistemas/S18_Teoria.html"
              }
            },
            "learningGoal": "Escribir sistemas en forma matricial A * X = B y clasificarlos mediante el Teorema de Rouché-Frobenius.",
            "content": "Matriz de coeficientes A y ampliada A*; Teorema de Rouché-Frobenius; clasificación: SCD (rg A = rg A* = n), SCI (rg A = rg A* < n), SI (rg A != rg A*).",
            "classExercises": [
              "C1: Forma matricial de 3 sistemas lineales.",
              "C2: Clasificación de 2 sistemas numéricos calculando rangos.",
              "C3: Identificar grados de libertad en un SCI.",
              "C4: Significado geométrico en R^3 (planos que se cortan o paralelos)."
            ],
            "homeExercises": [
              "D1: Clasificación de sistema 3x3 homogéneo.",
              "D2: Clasificación de sistema con 3 ecuaciones y 4 incógnitas.",
              "D3: Problema de compatibilidad de compras en una papelería."
            ],
            "assessmentCriteria": [
              "CE3.1",
              "CE3.3",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 02 Sistemas.pdf (Págs. 4-8; Ej. 1, 2, 3)"
            ]
          },
          {
            "id": "S19",
            "title": "Resolución de sistemas: Método de Gauss y Regla de Cramer",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD03_Sistemas/S19_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD03_Sistemas/S19_Teoria.html"
              }
            },
            "learningGoal": "Resolver sistemas compatibles determinados e indeterminados mediante escalonamiento de Gauss o regla de Cramer.",
            "content": "Eliminación de Gauss; sistemas escalonados; regla de Cramer para SCD; resolución de SCI usando parámetros auxiliares (lambda, mu).",
            "classExercises": [
              "C1: Resolución de SCD 3x3 por Gauss.",
              "C2: Resolución de SCD 3x3 por Cramer.",
              "C3: Resolución de SCI expresando las soluciones en función de lambda.",
              "C4: Comprobación de soluciones sustituyendo en las 3 ecuaciones."
            ],
            "homeExercises": [
              "D1: Gauss en sistema con coeficientes desordenados.",
              "D2: SCI con 2 grados de libertad.",
              "D3: Comparar eficiencia entre Gauss y Cramer."
            ],
            "assessmentCriteria": [
              "CE3.3",
              "CE3.5",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 02 Sistemas.pdf (Págs. 9-14; Ej. 4, 5, 6)"
            ]
          },
          {
            "id": "S20",
            "title": "Discusión y resolución de sistemas con parámetros tipo PAU",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD03_Sistemas/S20_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD03_Sistemas/S20_Teoria.html"
              }
            },
            "learningGoal": "Discutir y resolver sistemas lineales dependientes de un parámetro k o m según las directrices de la CIUG.",
            "content": "Cálculo de |A| en función de m; raíces de |A|=0; caso general (SCD); casos particulares (m=m_1, m=m_2) analizando rangos con menores; resolución en cada caso.",
            "classExercises": [
              "C1: Hallar valores del parámetro que anulan |A|.",
              "C2: Discusión completa de un sistema 3x3 con parámetro.",
              "C3: Resolver el sistema para el caso general y para un valor particular.",
              "C4: Problema clásico PAU Galicia de discusión de sistemas."
            ],
            "homeExercises": [
              "D1: Sistema dependiente de k con infinitas soluciones para k=1.",
              "D2: Sistema incompatible para un valor del parámetro.",
              "D3: Resolver el sistema cuando k=0."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE3.3",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 02 Sistemas.pdf (Págs. 15-20; Ej. 7, 8, 9)"
            ]
          },
          {
            "id": "S21",
            "title": "Problemas de planteamiento contextualizado en Ciencias Sociales",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD03_Sistemas/S21_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD03_Sistemas/S21_Teoria.html"
              }
            },
            "learningGoal": "Traducir problemas económicos de mezclas, precios e inversiones a sistemas 3x3, discutiendo y resolviendo.",
            "content": "Identificación de incógnitas x, y, z; traducción de condiciones a ecuaciones lineales; resolución e interpretación con unidades de contexto.",
            "classExercises": [
              "C1: Problema de distribución de fondos de inversión.",
              "C2: Mezcla de cafés de tres calidades en una tostadora gallega.",
              "C3: Coste de menús en tres cafeterías de Vigo.",
              "C4: Problema PAU de enunciado largo: planteamiento y resolución."
            ],
            "homeExercises": [
              "D1: Problema de producción agrícola en O Ribeiro.",
              "D2: Edades y relaciones porcentuales.",
              "D3: Problema con infinitas soluciones e interpretación del rango admisible."
            ],
            "assessmentCriteria": [
              "CE1.3",
              "CE3.3",
              "CE5.1"
            ],
            "sourceReferences": [
              "BS2 02 Sistemas.pdf (Págs. 21-25; Ejercicios PAU)"
            ]
          }
        ]
      },
      {
        "id": "UD04",
        "title": "Programación Lineal",
        "index": "Materiales/UD04_Programacion_Lineal/index.html",
        "publicationStatus": "draft",
        "color": "#525b6b",
        "resources": {},
        "sessions": [
          {
            "id": "S22",
            "title": "Restricciones lineales, semiplanos y región factible",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD04_Programacion_Lineal/S22_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD04_Programacion_Lineal/S22_Teoria.html"
              }
            },
            "learningGoal": "Representar semiplanos y determinar los vértices de una región factible.",
            "content": "Inecuaciones de dos variables; fronteras incluidas o excluidas; punto de prueba; intersección de semiplanos; vértices.",
            "classExercises": [
              "A22.01: semiplano mediante punto de prueba.",
              "A22.02: frontera y restricciones de no negatividad.",
              "A23.01: cruce de fronteras y vértices factibles."
            ],
            "homeExercises": [
              "C22.01: cortes de una recta y pertenencia del origen.",
              "C23.01: región factible y vértices."
            ],
            "assessmentCriteria": [
              "CE3.1",
              "CE3.4",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 03 ProgLineal.pdf (semiplanos, sistemas y vértices)"
            ]
          },
          {
            "id": "S23",
            "title": "Función objetivo, vértices y regiones no acotadas",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD04_Programacion_Lineal/S23_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD04_Programacion_Lineal/S23_Teoria.html"
              }
            },
            "learningGoal": "Decidir máximos y mínimos mediante vértices y distinguir regiones acotadas y no acotadas.",
            "content": "Función lineal; método de vértices; máximos y mínimos; soluciones múltiples en lados; existencia de extremos en recintos no acotados.",
            "classExercises": [
              "A24.01: extremos en una región no acotada.",
              "A25.01: tabla de valores en todos los vértices.",
              "A25.02: búsqueda de un mínimo y punto que lo alcanza."
            ],
            "homeExercises": [
              "C24.01: coste mínimo en región no acotada.",
              "C25.01: tabla de valores del objetivo."
            ],
            "assessmentCriteria": [
              "CE3.4",
              "CE5.5",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 03 ProgLineal.pdf (función objetivo y extremos)"
            ]
          },
          {
            "id": "S24",
            "title": "Rectas de nivel y vector gradiente",
            "date": "2026-11-04",
            "dateMode": "fixed",
            "time": null,
            "url": "Materiales/UD04_Programacion_Lineal/S24_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD04_Programacion_Lineal/S24_Teoria.html"
              }
            },
            "learningGoal": "Usar rectas de nivel y el vector gradiente para visualizar la mejora del objetivo.",
            "content": "Familia ax+by=k; pendiente; vector normal o gradiente; desplazamiento paralelo; óptimo único y soluciones múltiples.",
            "classExercises": [
              "A26.01: niveles y pendiente.",
              "A26.02: direcciones de crecimiento y decrecimiento.",
              "A26.03: decidir si un lado paralelo produce varias soluciones óptimas."
            ],
            "homeExercises": [
              "C26.01: pendiente y vector normal.",
              "C26.02: justificar el paralelismo de las rectas de nivel."
            ],
            "assessmentCriteria": [
              "CE3.1",
              "CE3.4",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 03 ProgLineal.pdf (método gráfico y rectas de nivel)"
            ]
          },
          {
            "id": "S25",
            "title": "Modelos de producción y restricciones relativas",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD04_Programacion_Lineal/S25_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD04_Programacion_Lineal/S25_Teoria.html"
              }
            },
            "learningGoal": "Traducir recursos y porcentajes a restricciones y calcular un punto óptimo con significado.",
            "content": "Variables y unidades; recursos disponibles; beneficio; porcentajes del total; proporciones y cotas relativas; holguras.",
            "classExercises": [
              "A27.02: plantear la producción textil.",
              "A27.01: resolver el modelo y determinar punto óptimo y beneficio.",
              "A29.02: traducir una proporción y una cota de producción."
            ],
            "homeExercises": [
              "C27.01: maximizar el beneficio de un modelo de producción.",
              "C29.02: representar una cuota porcentual sobre el gasto total."
            ],
            "assessmentCriteria": [
              "CE1.3",
              "CE3.1",
              "CE3.4",
              "CE5.1"
            ],
            "sourceReferences": [
              "BS2 03 ProgLineal.pdf (planteamiento y problemas de producción)"
            ]
          },
          {
            "id": "S26",
            "title": "Minimización de costes, dietas y transporte",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD04_Programacion_Lineal/S26_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD04_Programacion_Lineal/S26_Teoria.html"
              }
            },
            "learningGoal": "Plantear y resolver modelos de coste mínimo con restricciones de necesidad.",
            "content": "Restricciones de necesidad; costes unitarios; región no acotada; evaluación de vértices; interpretación de la mezcla elegida.",
            "classExercises": [
              "A28.03: traducir necesidades de nutrientes.",
              "A28.01: comparar el coste en vértices factibles.",
              "A28.02: interpretar la decisión y revisar unidades."
            ],
            "homeExercises": [
              "C28.01: minimizar un coste con varias necesidades.",
              "C28.02: distinguir disponibilidad y requisito."
            ],
            "assessmentCriteria": [
              "CE1.3",
              "CE3.4",
              "CE5.1",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 03 ProgLineal.pdf (mínimos y aplicaciones)"
            ]
          },
          {
            "id": "S27",
            "title": "Soluciones enteras y sensibilidad básica",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD04_Programacion_Lineal/S27_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD04_Programacion_Lineal/S27_Teoria.html"
              }
            },
            "learningGoal": "Distinguir el óptimo continuo de una decisión entera y analizar cambios en coeficientes.",
            "content": "Variables enteras; diferencia entre óptimo continuo y entero; verificación de candidatos; sensibilidad de coeficientes; posibles empates.",
            "classExercises": [
              "A30.02: comprobar una propuesta entera.",
              "A30.01: comparar la solución continua y las candidatas enteras.",
              "A30.03: interpretar la diferencia de beneficio."
            ],
            "homeExercises": [
              "C30.01: auditar un redondeo del óptimo continuo.",
              "C30.02: justificar el mejor candidato entero."
            ],
            "assessmentCriteria": [
              "CE1.3",
              "CE3.4",
              "CE5.1",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 03 ProgLineal.pdf (problemas de aplicación; extensión entera docente)"
            ]
          },
          {
            "id": "S28",
            "title": "Entrenamiento con problemas originales de la PAU Galicia",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD04_Programacion_Lineal/S28_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD04_Programacion_Lineal/S28_Teoria.html"
              }
            },
            "learningGoal": "Resolver problemas de programación lineal inspirados en convocatorias CIUG y justificar cada decisión.",
            "content": "Lectura literal de restricciones; regiones en distintos cuadrantes; vértices; extremos; comprobación de candidatos; fuentes oficiales.",
            "classExercises": [
              "A31.01: región con coordenadas negativas.",
              "A32.01: conservar el dominio del examen CIUG 2024.",
              "A32.02: problema de mínimo con cotas."
            ],
            "homeExercises": [
              "C31.01: región no acotada y existencia de extremos.",
              "C32.02: auditar una restricción de no negatividad."
            ],
            "assessmentCriteria": [
              "CE3.1",
              "CE3.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 03 ProgLineal.pdf; ejercicios oficiales CIUG 2021–2025 enlazados en materiales"
            ]
          },
          {
            "id": "S29",
            "title": "Síntesis, PAU 2026 y cierre de unidad",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD04_Programacion_Lineal/S29_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD04_Programacion_Lineal/S29_Teoria.html"
              }
            },
            "learningGoal": "Integrar restricciones, vértices, función objetivo e interpretación en una solución completa.",
            "content": "Rutina de examen; punto y valor óptimo; soluciones múltiples; comprobación de restricciones; interpretación; miniprueba final.",
            "classExercises": [
              "A33.01: decisión de producción y unidades.",
              "A33.02: demostrar existencia de un mínimo en región no acotada.",
              "A33.03: problema basado en CIUG Galicia 2026."
            ],
            "homeExercises": [
              "C33.01: revisar una afirmación sobre una región no acotada.",
              "C33.02: comprobar una respuesta completa de optimización."
            ],
            "assessmentCriteria": [
              "CE1.3",
              "CE3.1",
              "CE3.4",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 03 ProgLineal.pdf; CIUG 2026 ordinaria (fuente enlazada)"
            ]
          }
        ]
      },
      {
        "id": "UD05",
        "title": "Límites y continuidad",
        "index": "Materiales/UD05_Limites_Continuidad/index.html",
        "publicationStatus": "published",
        "color": "#15456f",
        "resources": {},
        "sessions": [
          {
            "id": "S30",
            "title": "Concepto de límite, tendencia e indeterminaciones inmediatas",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD05_Limites_Continuidad/S30_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD05_Limites_Continuidad/S30_Teoria.html"
              }
            },
            "learningGoal": "Calcular límites de funciones en el infinito y en un punto resolviendo indeterminaciones de tipo inf/inf y polinomios.",
            "content": "Idea intuitiva de límite; límites en el infinito; regla de los grados para polinomios; indeterminación inf/inf; indeterminación inf - inf con polinomios.",
            "classExercises": [
              "C1: Límites polinómicos cuando x tiende a +inf y -inf.",
              "C2: Límites de funciones racionales con grados iguales, mayor en numerador y en denominador.",
              "C3: Indeterminación inf - inf sencilla.",
              "C4: Interpretación gráfica de la tendencia."
            ],
            "homeExercises": [
              "D1: Batería de 6 límites racionales en el infinito.",
              "D2: Límites con signos negativos en el coeficiente principal.",
              "D3: Límite contextualizado de beneficio a largo plazo."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 04 Limites.pdf (Págs. 4-8; Ej. 1, 2, 3)"
            ]
          },
          {
            "id": "S31",
            "title": "Límites en un punto, indeterminación 0/0 y límites laterales",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD05_Limites_Continuidad/S31_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD05_Limites_Continuidad/S31_Teoria.html"
              }
            },
            "learningGoal": "Resolver indeterminaciones 0/0 mediante factorización polinómica (Ruffini) y evaluar límites laterales.",
            "content": "Límite finito en un punto; indeterminación 0/0; factorización por Ruffini o identidades notables; límites laterales en puntos de discontinuidad; indeterminación k/0 (asíntota vertical).",
            "classExercises": [
              "C1: Indeterminación 0/0 factorizando polinomios de grado 2 y 3.",
              "C2: Caso k/0: cálculo de límites laterales por la izquierda y derecha (+inf y -inf).",
              "C3: Límite de función racional con raíces cuadradas sencillas (conjugado).",
              "C4: Existencia de límite global a partir de la igualdad de laterales."
            ],
            "homeExercises": [
              "D1: Tres límites 0/0 con factorización.",
              "D2: Límites laterales en x=2 para f(x) = 1/(x-2).",
              "D3: Límite con parámetro k para que resulte un valor finito."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 04 Limites.pdf (Págs. 9-13; Ej. 4, 5, 6)"
            ]
          },
          {
            "id": "S32",
            "title": "Cálculo riguroso de asíntotas: verticales, horizontales y oblicuas",
            "date": "2026-12-02",
            "dateMode": "fixed",
            "time": null,
            "url": "Materiales/UD05_Limites_Continuidad/S32_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD05_Limites_Continuidad/S32_Teoria.html"
              }
            },
            "learningGoal": "Hallar todas las asíntotas de una función racional o exponencial, justificando formalmente con límites.",
            "content": "Asíntotas verticales (x = a si lim f = inf); horizontales (y = b si lim f = b); oblicuas (y = mx + n con m = lim f/x, n = lim (f - mx)); posición relativa respecto a la asíntota.",
            "classExercises": [
              "C1: Asíntotas verticales y horizontales de función racional.",
              "C2: Posición de la curva respecto a la asíntota horizontal (x -> +inf y -inf).",
              "C3: Cálculo de asíntota oblicua y = mx + n cuando grado numerador = grado denominador + 1.",
              "C4: Asíntotas de la función exponencial básica."
            ],
            "homeExercises": [
              "D1: Asíntotas completas de f(x) = (2x^2 + 1)/(x - 3).",
              "D2: Función con asíntota horizontal en +inf pero no en -inf.",
              "D3: Justificar por qué no hay oblicua si hay horizontal."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE3.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 04 Limites.pdf (Págs. 14-18; Ej. 7, 8)"
            ]
          },
          {
            "id": "S33",
            "title": "Continuidad en un punto y clasificación de discontinuidades",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD05_Limites_Continuidad/S33_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD05_Limites_Continuidad/S33_Teoria.html"
              }
            },
            "learningGoal": "Estudiar la continuidad de una función aplicando las 3 condiciones formales y clasificar discontinuidades.",
            "content": "Tres condiciones: 1. Existe f(a); 2. Existe lim f(x) cuando x->a; 3. lim f(x) = f(a); discontinuidad evitable, de salto finito, de salto infinito y esencial.",
            "classExercises": [
              "C1: Comprobación de las 3 condiciones en un punto dado.",
              "C2: Clasificar la discontinuidad de f(x) = (x^2 - 4)/(x - 2).",
              "C3: Discontinuidad de salto finito en función con valor absoluto o signo.",
              "C4: Representación gráfica de los 4 tipos de discontinuidad."
            ],
            "homeExercises": [
              "D1: Continuidad de f(x) = (x - 1)/(x^2 - 1).",
              "D2: Redefinir una función para que sea continua (evitable).",
              "D3: Clasificar las discontinuidades de f(x) = 1/(x^2 - 4)."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 04 Limites.pdf (Págs. 19-22; Ej. 9, 10)"
            ]
          },
          {
            "id": "S34",
            "title": "Continuidad en funciones a trozos",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD05_Limites_Continuidad/S34_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD05_Limites_Continuidad/S34_Teoria.html"
              }
            },
            "learningGoal": "Analizar la continuidad global de una función definida a trozos en los puntos de unión y en el interior de los tramos.",
            "content": "Continuidad en el interior de cada intervalo (polinómicas, racionales); estudio minucioso en los puntos de empalme x_0; límites laterales y valor de la función.",
            "classExercises": [
              "C1: Función a trozos de 2 ramas: estudio completo de continuidad en R.",
              "C2: Función a trozos de 3 ramas con puntos de corte.",
              "C3: Caso con punto no incluido en el dominio.",
              "C4: Dibujo aproximado de la gráfica a partir de la continuidad."
            ],
            "homeExercises": [
              "D1: Continuidad de f(x) definida por tramo cuadrático y afín.",
              "D2: Función con tramo racional y análisis del denominador en su intervalo.",
              "D3: Justificación redactada de continuidad en los tramos abiertos."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE3.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 04 Limites.pdf (Págs. 23-26; Ej. 11, 12)"
            ]
          },
          {
            "id": "S35",
            "title": "Determinación de parámetros para asegurar la continuidad (Tipo PAU)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD05_Limites_Continuidad/S35_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD05_Limites_Continuidad/S35_Teoria.html"
              }
            },
            "learningGoal": "Calcular los valores de los parámetros a y b para que una función a trozos sea continua en todo su dominio.",
            "content": "Planteamiento de igualdad entre límites laterales y valor de la función; sistema de ecuaciones con parámetros a y b; verificación de la solución.",
            "classExercises": [
              "C1: Hallar 'a' para que una función de 2 trozos sea continua en x = 1.",
              "C2: Hallar 'a' y 'b' en función de 3 trozos con 2 puntos de empalme.",
              "C3: Problema PAU Galicia: continuidad de f(x) con parámetro en denominador.",
              "C4: Interpretación de los valores de los parámetros en el contexto de un coste continuo."
            ],
            "homeExercises": [
              "D1: Función con tramo exponencial y afín: hallar k para continuidad.",
              "D2: Sistema de 2 ecuaciones con 'a' y 'b' derivado de la continuidad en x=0 y x=2.",
              "D3: Problema contextualizado de tarifas telefónicas continuas."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 04 Limites.pdf (Págs. 27-30; Ej. 13, 14)"
            ]
          },
          {
            "id": "S36",
            "title": "Teorema de Bolzano y existencia de raíces en Ciencias Sociales",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD05_Limites_Continuidad/S36_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD05_Limites_Continuidad/S36_Teoria.html"
              }
            },
            "learningGoal": "Aplicar el Teorema de Bolzano para demostrar la existencia de soluciones de una ecuación o puntos de corte en un intervalo.",
            "content": "Enunciado del Teorema de Bolzano (hipótesis: f continua en [a,b], signo f(a) != signo f(b)); conclusión: existe c en (a,b) con f(c)=0; método de bisección.",
            "classExercises": [
              "C1: Comprobación de hipótesis de Bolzano para un polinomio en [0, 1].",
              "C2: Demostrar que dos funciones f(x) y g(x) se cortan definiendo h(x) = f(x) - g(x).",
              "C3: Acotar una raíz real con error menor a 0.5 mediante bisección.",
              "C4: Aplicación económica: demostrar la existencia de un punto de equilibrio de beneficio cero."
            ],
            "homeExercises": [
              "D1: Demostrar que x^3 + 2x - 5 = 0 tiene una solución real en (1, 2).",
              "D2: Función discontinua donde no se puede aplicar Bolzano (contraejemplo).",
              "D3: Justificar la existencia de solución para e^x = 3 - x."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 04 Limites.pdf (Págs. 31-34; Ej. 15)"
            ]
          },
          {
            "id": "S37",
            "title": "Taller PAU de límites y continuidad",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": "Materiales/UD05_Limites_Continuidad/S37_Teoria.html",
            "resources": {
              "theory": {
                "label": "Teoría y práctica",
                "path": "Materiales/UD05_Limites_Continuidad/S37_Teoria.html"
              }
            },
            "learningGoal": "Resolver una batería de ejercicios oficiales de la PAU de Galicia sobre asíntotas, continuidad y Teorema de Bolzano.",
            "content": "Batería PAU de Galicia de convocatorias 2021 a 2026; rúbricas de corrección CIUG; autoevaluación guiada.",
            "classExercises": [
              "Fase 1: Dos problemas completos tipo PAU (30 min).",
              "Fase 2: Corrección con rúbrica CIUG y detección de errores de notación (20 min)."
            ],
            "homeExercises": [
              "Entrega de boletín de la unidad y preparación para el cálculo de derivadas."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 04 Limites.pdf (Págs. 35-38; Exámenes PAU)"
            ]
          }
        ]
      },
      {
        "id": "UD06",
        "title": "Derivadas",
        "index": null,
        "publicationStatus": "draft",
        "color": "#525b6b",
        "resources": {
          "booklet": null,
          "solutions": null
        },
        "sessions": [
          {
            "id": "S38",
            "title": "Tasa de variación media e instantánea: el concepto de derivada",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular la tasa de variación media (TVM) y definir la derivada f'(a) como el límite de la TVM, interpretándola como velocidad de cambio.",
            "content": "TVM en [a, b]; definición f'(a) = lim h->0 (f(a+h)-f(a))/h; significado físico y socioeconómico (tasa marginal de crecimiento).",
            "classExercises": [
              "C1: TVM de una función de ventas en trimestres consecutivos.",
              "C2: Cálculo de la derivada f'(2) por definición para f(x) = x^2 - 3x.",
              "C3: Interpretación del signo de la derivada: crecimiento instantáneo.",
              "C4: Comparación entre la variación media y la puntual en economía."
            ],
            "homeExercises": [
              "D1: TVM de f(x) = 1/x en [1, 3] y [1, 1.5].",
              "D2: Derivada por definición de f(x) = 2x + 5.",
              "D3: Tasa de variación de un índice de desempleo en Galicia."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.1"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 4-7; Ej. 1, 2)"
            ]
          },
          {
            "id": "S39",
            "title": "Interpretación geométrica de la derivada y recta tangente",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular la ecuación de la recta tangente y normal a una curva en un punto dado x = a.",
            "content": "Pendiente m = f'(a); ecuación punto-pendiente: y - f(a) = f'(a)(x - a); recta normal; tangentes horizontales (f'(a) = 0).",
            "classExercises": [
              "C1: Recta tangente a f(x) = x^3 - 2x en x = 1.",
              "C2: Puntos de una parábola donde la tangente es horizontal.",
              "C3: Recta tangente paralela a una recta dada y = 4x - 1 (igualar f'(x) = 4).",
              "C4: Representación gráfica de la curva y su recta tangente en el punto de contacto."
            ],
            "homeExercises": [
              "D1: Recta tangente a f(x) = (x+1)/(x-1) en x = 2.",
              "D2: Hallar los puntos de f(x) = x^3 - 3x^2 donde la tangente tiene pendiente 9.",
              "D3: Ecuación de la recta normal en x = 0."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE3.1"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 8-11; Ej. 3, 4, 5)"
            ]
          },
          {
            "id": "S40",
            "title": "Reglas de derivación de funciones elementales",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Aplicar la tabla de derivadas para potencias, polinomios, raíces, exponenciales y logaritmos.",
            "content": "Derivada de la constante, x^n, raíz cuadrada, e^x, a^x, ln x, log_a x; linealidad (suma y producto por constante).",
            "classExercises": [
              "C1: Derivadas de polinomios y funciones potenciales con exponentes fraccionarios y negativos.",
              "C2: Derivadas de funciones exponenciales de base e y base 10.",
              "C3: Derivadas de logaritmos neperianos.",
              "C4: Simplificación algebraica rigurosa del resultado de la derivada."
            ],
            "homeExercises": [
              "D1: Batería de 8 derivadas elementales.",
              "D2: Derivada de f(x) = 3*sqrt(x) - 2/x^2 + 5e^x.",
              "D3: Calcular f'(1) y f'(e) en funciones dadas."
            ],
            "assessmentCriteria": [
              "CE2.2",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 12-15; Ej. 6, 7)"
            ]
          },
          {
            "id": "S41",
            "title": "Derivada del producto, cociente y regla de la cadena",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Derivar productos (u*v)', cocientes (u/v)' y funciones compuestas aplicando la regla de la cadena.",
            "content": "Fórmulas: (u*v)' = u'v + uv'; (u/v)' = (u'v - uv')/v^2; regla de la cadena [f(g(x))]' = f'(g(x))*g'(x); simplificación de factores comunes.",
            "classExercises": [
              "C1: Derivada de producto de polinomio por exponencial x^2 * e^x.",
              "C2: Derivada de cociente racional (2x+1)/(x^2+3) simplificando el numerador.",
              "C3: Regla de la cadena con potencias: (3x^2 - 5)^4.",
              "C4: Regla de la cadena con logaritmo y exponencial: ln(x^2 + 1), e^(2x-3)."
            ],
            "homeExercises": [
              "D1: Derivada de f(x) = (x^2 - 1) * ln x.",
              "D2: Derivada de f(x) = (3x - 2)^3 / (x + 1).",
              "D3: Factorizar la derivada sacando e^x de factor común."
            ],
            "assessmentCriteria": [
              "CE2.2",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 16-20; Ej. 8, 9, 10)"
            ]
          },
          {
            "id": "S42",
            "title": "Derivabilidad en un punto y funciones a trozos",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Estudiar la derivabilidad de funciones a trozos aplicando la condición necesaria de continuidad y derivadas laterales.",
            "content": "Teorema: Si f es derivable en 'a', entonces es continua en 'a'; derivadas laterales f'_-(a) y f'_+(a); puntos angulosos; estudio completo de derivabilidad.",
            "classExercises": [
              "C1: Función continua pero no derivable: f(x) = |x| en x = 0.",
              "C2: Derivabilidad en el punto de empalme de una función a trozos previa comprobación de continuidad.",
              "C3: Identificar visualmente puntos angulosos en gráficas.",
              "C4: Redacción formal del estudio de derivabilidad en R."
            ],
            "homeExercises": [
              "D1: Derivabilidad de f(x) definida por parábola y recta.",
              "D2: Función con tramo cúbico y análisis en el empalme.",
              "D3: Justificar por qué una función discontinua no puede ser jamás derivable."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 21-24; Ej. 11, 12)"
            ]
          },
          {
            "id": "S43",
            "title": "Determinación de parámetros para continuidad y derivabilidad (Tipo PAU)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular los parámetros 'a' y 'b' para que una función a trozos sea continua y derivable en todo su dominio.",
            "content": "Ecuación 1 de continuidad (f(a^-) = f(a^+)); Ecuación 2 de derivabilidad (f'(a^-) = f'(a^+)); resolución del sistema lineal con a y b.",
            "classExercises": [
              "C1: Hallar 'a' y 'b' para que f(x) sea continua y derivable en x = 2.",
              "C2: Problema PAU Galicia: ramas con polinomio y exponencial.",
              "C3: Hallar la recta tangente en el punto de empalme tras obtener los parámetros.",
              "C4: Verificación de la no existencia de picos en la gráfica resultante."
            ],
            "homeExercises": [
              "D1: Parámetros a y b en f(x) con ramas cuadrática y lineal.",
              "D2: Caso con tramo racional y logarítmico.",
              "D3: Problema PAU de examen ordinario resuelto paso a paso."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 25-28; Ej. 13, 14)"
            ]
          },
          {
            "id": "S44",
            "title": "Taller PAU de cálculo de derivadas y tangentes",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Integrar el cálculo operativo de derivadas, rectas tangentes y derivabilidad con parámetros mediante ejercicios de examen.",
            "content": "Batería PAU de Galicia; rúbricas CIUG; resolución en tiempo real y autoevaluación.",
            "classExercises": [
              "Fase 1: Trabajo cronometrado con 2 problemas PAU de derivabilidad y tangente (30 min).",
              "Fase 2: Corrección guiada con rúbrica CIUG (20 min)."
            ],
            "homeExercises": [
              "Entrega de boletín de la unidad y preparación para Aplicaciones de las Derivadas (Optimización)."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 29-32; Exámenes PAU)"
            ]
          }
        ]
      },
      {
        "id": "UD07",
        "title": "Aplicación derivadas",
        "index": null,
        "publicationStatus": "draft",
        "color": "#525b6b",
        "resources": {
          "booklet": null,
          "solutions": null
        },
        "sessions": [
          {
            "id": "S45",
            "title": "Monotonía y puntos críticos: criterio de la primera derivada",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Determinar los intervalos de crecimiento y decrecimiento de una función y clasificar sus extremos relativos mediante el signo de f'.",
            "content": "Puntos críticos (f'(x) = 0 o no existe f'); intervalos de monotonía (f' > 0 creciente, f' < 0 decreciente); tabla de signos de la primera derivada.",
            "classExercises": [
              "C1: Monotonía y extremos relativos de un polinomio cúbico f(x) = x^3 - 3x + 2.",
              "C2: Construcción de la tabla de signos de f'(x) dividiendo por los puntos críticos.",
              "C3: Función racional: estudio de monotonía teniendo en cuenta los puntos fuera del dominio.",
              "C4: Determinación de las coordenadas completas (x, y) de los máximos y mínimos."
            ],
            "homeExercises": [
              "D1: Monotonía de f(x) = x^4 - 4x^2.",
              "D2: Extremos de f(x) = (x^2)/(x-1).",
              "D3: Justificar por qué un punto con f'(c)=0 no es necesariamente extremo (ej. x^3)."
            ],
            "assessmentCriteria": [
              "CE2.2",
              "CE2.3",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 33-36; Ej. 15, 16)"
            ]
          },
          {
            "id": "S46",
            "title": "Curvatura y puntos de inflexión: criterio de la segunda derivada",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Determinar la concavidad, convexidad y puntos de inflexión de una función mediante el signo de f''.",
            "content": "Segunda derivada f''(x); concavidad hacia arriba (f'' > 0) y hacia abajo (f'' < 0); puntos de inflexión (f'' = 0 con cambio de curvatura); criterio de f'' para clasificar extremos.",
            "classExercises": [
              "C1: Cálculo de la segunda derivada y búsqueda de f''(x) = 0.",
              "C2: Intervalos de curvatura de un polinomio de grado 4.",
              "C3: Clasificar máximos y mínimos usando el signo de f''(x_0) (criterio alternativo).",
              "C4: Coordenadas de los puntos de inflexión."
            ],
            "homeExercises": [
              "D1: Curvatura y puntos de inflexión de f(x) = x^3 - 6x^2 + 9x.",
              "D2: Estudio de f(x) = x * e^x.",
              "D3: Función racional sin puntos de inflexión."
            ],
            "assessmentCriteria": [
              "CE2.2",
              "CE2.3",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 37-40; Ej. 17, 18)"
            ]
          },
          {
            "id": "S47",
            "title": "Extremos absolutos en intervalos cerrados [a, b]",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Hallar el máximo y mínimo absoluto de una función continua en un intervalo cerrado [a, b] evaluando extremos y bordes.",
            "content": "Teorema de Weierstrass; candidatos a extremo absoluto: puntos críticos interiores en (a, b) y extremos del intervalo f(a), f(b); tabla comparativa de valores.",
            "classExercises": [
              "C1: Extremos absolutos de f(x) = x^3 - 3x en [-2, 3].",
              "C2: Identificar si el máximo absoluto se alcanza en el interior o en un extremo del intervalo.",
              "C3: Problema económico: beneficio máximo en un período de 12 meses [0, 12].",
              "C4: Redacción formal diferenciando extremos relativos de absolutos."
            ],
            "homeExercises": [
              "D1: Extremos absolutos de f(x) = 2x^3 - 9x^2 + 12x en [0, 3].",
              "D2: Caso con función continua a trozos en intervalo cerrado.",
              "D3: Análisis de ventas mínimas de una empresa."
            ],
            "assessmentCriteria": [
              "CE2.3",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 41-43; Ej. 19)"
            ]
          },
          {
            "id": "S48",
            "title": "Optimización en Ciencias Sociales I: Funciones de ingresos, costes y beneficios",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Plantear y resolver problemas socioeconómicos de maximización de beneficios B(x) = I(x) - C(x) y coste medio mínimo.",
            "content": "Función de demanda p(x); función de ingresos I(x) = x * p(x); función de costes C(x); función de beneficio B(x); derivación e interpretación del óptimo.",
            "classExercises": [
              "C1: Fábrica de conservas de Vigo: hallar el número de cajas para maximizar el beneficio.",
              "C2: Cálculo del beneficio máximo en euros sustituyendo x_optimo en B(x).",
              "C3: Determinación del precio óptimo de venta al público.",
              "C4: Comprobación del máximo mediante f''(x) < 0."
            ],
            "homeExercises": [
              "D1: Empresa de comercio electrónico en Ourense: beneficio máximo con función cuadrática.",
              "D2: Minimización de la función de coste medio C_m(x) = C(x)/x.",
              "D3: Problema con función de demanda lineal p = 100 - 0.2x."
            ],
            "assessmentCriteria": [
              "CE1.3",
              "CE2.3",
              "CE5.1"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 44-47; Ej. 20, 21)"
            ]
          },
          {
            "id": "S49",
            "title": "Optimización en Ciencias Sociales II: Problemas con dos variables y condición de ligadura",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver problemas de optimización donde intervienen dos variables ligadas por una restricción de perímetro, coste o área.",
            "content": "Identificación de función a optimizar f(x, y); ecuación de ligadura g(x, y) = k; despeje de una variable y sustitución; dominio admisible; optimización.",
            "classExercises": [
              "C1: Cerramiento de una parcela rectangular con 120 m de valla para maximizar el área.",
              "C2: Parcela pegada a un río donde solo se vallan tres lados.",
              "C3: Cartel publicitario con márgenes y área impresa fija.",
              "C4: Justificación formal del óptimo con la segunda derivada."
            ],
            "homeExercises": [
              "D1: Fabricación de un envase cilíndrico o prismático de volumen fijo y material mínimo.",
              "D2: Parcela dividida en dos partes iguales mediante una valla intermedia.",
              "D3: Coste mínimo de cableado entre dos puntos."
            ],
            "assessmentCriteria": [
              "CE2.3",
              "CE3.1",
              "CE5.1"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 48-51; Ej. 22, 23)"
            ]
          },
          {
            "id": "S50",
            "title": "Optimización en Ciencias Sociales III: Precios, elasticidad y fiscalidad",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver problemas de tarificación: fijar precios de billetes, entradas o alquileres para maximizar la recaudación global.",
            "content": "Modelo de demanda lineal: 'por cada euro que sube el precio, se pierden k clientes'; función de ingresos en función del incremento de precio x.",
            "classExercises": [
              "C1: Un teatro de Vigo con 500 butacas cobra 20 € y se llena. Por cada euro que sube, pierde 15 espectadores. Hallar el precio óptimo.",
              "C2: Empresa de autobuses interurbanos de Galicia: recaudación máxima.",
              "C3: Alquiler de apartamentos turísticos en Sanxenxo según la tarifa diaria.",
              "C4: Interpretación de los resultados y límites de aforo físico."
            ],
            "homeExercises": [
              "D1: Gimnasio que ajusta su cuota mensual para maximizar ingresos.",
              "D2: Editorial que fija el precio de un libro escolar.",
              "D3: Análisis del efecto de un impuesto por unidad vendida."
            ],
            "assessmentCriteria": [
              "CE1.3",
              "CE2.3",
              "CE5.1"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 52-54; Ej. 24)"
            ]
          },
          {
            "id": "S51",
            "title": "Funciones a trozos en problemas de optimización",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Optimizar funciones definidas a trozos evaluando candidatos en cada tramo y en los puntos de unión.",
            "content": "Derivación por tramos; candidatos interiores en cada subintervalo; verificación de pertenencia al dominio del tramo; evaluación de puntos de empalme.",
            "classExercises": [
              "C1: Función de beneficios con dos tramos (inversión inicial y madurez).",
              "C2: Candidato a extremo que queda fuera del intervalo del tramo (descartarlo).",
              "C3: Máximo absoluto situado exactamente en el punto de discontinuidad o empalme.",
              "C4: Representación gráfica esquemática del resultado."
            ],
            "homeExercises": [
              "D1: Optimización de producción con coste por tramos según volumen.",
              "D2: Función de rendimiento laboral según las horas trabajadas.",
              "D3: Problema PAU de función a trozos con extremos absolutos."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.3",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 55-57; Ej. 25)"
            ]
          },
          {
            "id": "S52",
            "title": "Determinación de funciones a partir de condiciones dadas (Problemas inversos)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Hallar los coeficientes de un polinomio f(x) = ax^3 + bx^2 + cx + d a partir de datos sobre tangentes, extremos o puntos de paso.",
            "content": "Traducción de condiciones: 'pasa por (1, 2)' => f(1)=2; 'tiene un extremo en x=3' => f'(3)=0; 'tangente paralela a y=5x en x=0' => f'(0)=5; 'punto de inflexión en x=2' => f''(2)=0.",
            "classExercises": [
              "C1: Hallar a, b, c en f(x) = ax^2 + bx + c sabiendo que pasa por (0, 1) y tiene vértice en (2, -3).",
              "C2: Polinomio cúbico con extremo relativo en x=1 y punto de inflexión en (0, 2).",
              "C3: Planteamiento y resolución del sistema lineal resultante.",
              "C4: Comprobación de si el extremo hallado es efectivamente máximo o mínimo."
            ],
            "homeExercises": [
              "D1: Hallar coeficientes de f(x) = ax^3 + bx sabiendo que la tangente en x=1 es y = 3x - 1.",
              "D2: Curva que tiene tangente horizontal en (2, 4) y pasa por el origen.",
              "D3: Problema PAU de interpolación polinómica con 4 incógnitas."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE2.2",
              "CE3.3"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 58-60; Ej. 26, 27)"
            ]
          },
          {
            "id": "S53",
            "title": "Entrenamiento intensivo PAU Galicia: Optimización (Convocatorias 2021-2023)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver de forma autónoma dos ejercicios completos de optimización de exámenes oficiales de la CIUG.",
            "content": "Modelos de examen de la CIUG; desglose de puntuación (0.75 planteamiento función y ligadura, 1.0 derivación y puntos críticos, 0.5 justificación de máximo/mínimo, 0.25 unidades).",
            "classExercises": [
              "Problema 1: PAU Galicia Ordinaria 2021 (Pregunta de optimización de beneficio, 2.5 pts).",
              "Problema 2: PAU Galicia Extraordinaria 2023 (Problema de dimensiones óptimas, 2.5 pts)."
            ],
            "homeExercises": [
              "D1: PAU Galicia Ordinaria 2022 resuelta individualmente.",
              "D2: Autocorrección con rúbrica CIUG."
            ],
            "assessmentCriteria": [
              "CE2.3",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 61-63; Exámenes PAU)"
            ]
          },
          {
            "id": "S54",
            "title": "Entrenamiento intensivo PAU Galicia: Optimización (Convocatorias 2024-2026)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver problemas de convocatorias recientes y modelos competenciales adaptados al Decreto 157/2022.",
            "content": "PAU 2024 y modelo competencial 2025/2026 de Galicia; enfoque socioeconómico e interpretación crítica de resultados.",
            "classExercises": [
              "Problema 1: PAU Galicia Ordinaria 2024 (Ejercicio completo de optimización, 2.5 pts).",
              "Problema 2: Modelo orientativo PAU 2025/2026 de Ciencias Sociales."
            ],
            "homeExercises": [
              "D1: PAU Galicia Extraordinaria 2024.",
              "D2: Checklist personal de verificación de extremos."
            ],
            "assessmentCriteria": [
              "CE2.3",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 64-66)"
            ]
          },
          {
            "id": "S55",
            "title": "Simulacro oficial de examen de Aplicaciones de la Derivada",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Evaluar sumativamente el bloque de aplicaciones de la derivada mediante una prueba de 2 páginas A4 sobre 10.0 puntos.",
            "content": "Prueba oficial sumativa UD07 (50 min, 10.0 puntos): 4 ejercicios tipo PAU con rúbrica CIUG.",
            "classExercises": [
              "Simulacro oficial sumativo en condiciones reales de examen."
            ],
            "homeExercises": [
              "Revisión de soluciones y autoevaluación del cuaderno."
            ],
            "assessmentCriteria": [
              "CE2.2",
              "CE2.3",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Autoevaluación final)"
            ]
          }
        ]
      },
      {
        "id": "UD08",
        "title": "Funciones",
        "index": null,
        "publicationStatus": "draft",
        "color": "#525b6b",
        "resources": {
          "booklet": null,
          "solutions": null
        },
        "sessions": [
          {
            "id": "S56",
            "title": "Estudio analítico global y protocolo de representación",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Sintetizar el estudio de una función: dominio, simetrías, puntos de corte, signo, asíntotas, monotonía y curvatura.",
            "content": "Protocolo en 7 pasos para la representación gráfica; funciones racionales sencillas; integración de límites y derivadas.",
            "classExercises": [
              "C1: Estudio completo y esbozo gráfico de f(x) = (x^2)/(x-2).",
              "C2: Dominio y cortes con los ejes.",
              "C3: Asíntotas e intervalos de crecimiento.",
              "C4: Representación gráfica coherente uniendo todos los datos."
            ],
            "homeExercises": [
              "D1: Representación de f(x) = (x-1)/(x+1).",
              "D2: Representación de polinomio de grado 3 f(x) = x^3 - 3x^2.",
              "D3: Detección de incoherencias gráficas (ej. cortar una asíntota vertical)."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE3.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 67-70; Ej. 28, 29)"
            ]
          },
          {
            "id": "S57",
            "title": "Representación de funciones racionales y exponenciales",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Representar funciones con asíntotas horizontales y comportamiento asimétrico en +inf y -inf.",
            "content": "Funciones racionales con asíntota oblicua; funciones de tipo f(x) = x * e^(-x) (modelo de difusión o epidemia).",
            "classExercises": [
              "C1: Representación gráfica de f(x) = (x^2 - 4)/(x^2 - 1).",
              "C2: Función exponencial f(x) = x * e^x: asíntotas y extremo relativo.",
              "C3: Identificación del rango o imagen de la función a partir de su gráfica.",
              "C4: Estudio de acotación superior e inferior."
            ],
            "homeExercises": [
              "D1: Representación de f(x) = (2x)/(x^2 + 1).",
              "D2: Representación de f(x) = e^(-x^2) (campana de Gauss).",
              "D3: Análisis de la gráfica de una curva de aprendizaje."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE3.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 71-73; Ej. 30)"
            ]
          },
          {
            "id": "S58",
            "title": "Lectura e interpretación de gráficas socioeconómicas",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Extraer información cuantitativa y cualitativa de la gráfica de una función en contextos de economía y sociología.",
            "content": "Interpretación de máximos y mínimos en términos reales; puntos de inflexión como momento de desaceleración; tasa de variación media gráfica.",
            "classExercises": [
              "C1: Gráfica de evolución del PIB gallego: identificar fases de recesión y expansión.",
              "C2: Identificar el punto de máximo beneficio y umbral de rentabilidad (B(x) = 0).",
              "C3: Reconstruir las propiedades de f'(x) a partir de la gráfica de f(x).",
              "C4: Reconstruir la gráfica de f(x) a partir de la gráfica dada de su derivada f'(x)."
            ],
            "homeExercises": [
              "D1: Problema PAU de interpretación gráfica de beneficios.",
              "D2: Deducir extremos de f a partir de los cortes de f' con el eje X.",
              "D3: Interpretación de una curva de costes totales y costes marginales."
            ],
            "assessmentCriteria": [
              "CE1.3",
              "CE3.1",
              "CE5.1"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 74-76; Ej. 31)"
            ]
          },
          {
            "id": "S59",
            "title": "Taller de síntesis del análisis gráfico y prueba competencial",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Evaluar la destreza de análisis global de funciones mediante problemas de examen PAU.",
            "content": "Batería PAU de representación e interpretación gráfica; autoevaluación guiada.",
            "classExercises": [
              "Resolución individual de 2 ejercicios completos de examen PAU sobre análisis de funciones (50 min)."
            ],
            "homeExercises": [
              "Preparación para el bloque de Cálculo Integral (UD09)."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE3.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf (Págs. 77-80)"
            ]
          }
        ]
      },
      {
        "id": "UD09",
        "title": "Integrales",
        "index": null,
        "publicationStatus": "draft",
        "color": "#525b6b",
        "resources": {
          "booklet": null,
          "solutions": null
        },
        "sessions": [
          {
            "id": "S60",
            "title": "La primitiva y la integral indefinida: integración inmediata",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular primitivas de funciones polinómicas, potenciales y exponenciales aplicando la linealidad de la integral.",
            "content": "Concepto de primitiva; integral indefinida int f(x) dx = F(x) + C; propiedades de linealidad; integrales inmediatas: x^n, 1/x, e^x, k.",
            "classExercises": [
              "C1: Primitiva de polinomios aplicando regla de potencias x^(n+1)/(n+1).",
              "C2: Primitivas con raíces y potencias fraccionarias.",
              "C3: Primitiva de tipo logarítmico int 1/(x+a) dx.",
              "C4: Primitiva que pasa por un punto dado (determinación de la constante C)."
            ],
            "homeExercises": [
              "D1: Batería de 6 integrales inmediatas.",
              "D2: Primitiva de f(x) = 3x^2 - 4x + 5 con F(1) = 10.",
              "D3: Problema económico: hallar la función de coste total a partir del coste marginal C'(x)."
            ],
            "assessmentCriteria": [
              "CE2.4",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 06 Integrales.pdf (Págs. 4-8; Ej. 1, 2, 3)"
            ]
          },
          {
            "id": "S61",
            "title": "Integrales casi inmediatas y regla de la cadena invertida",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular integrales compuestas reconociendo la presencia de la derivada interna f'(x) * [f(x)]^n o f'(x)/f(x).",
            "content": "Integrales tipo potencial int f'(x) * [f(x)]^n dx; tipo logarítmico int f'(x)/f(x) dx; tipo exponencial int f'(x) * e^(f(x)) dx; ajuste de constantes numéricas.",
            "classExercises": [
              "C1: Integrales tipo f'/f con ajuste de coeficientes numéricos.",
              "C2: Integral int x * (x^2 + 1)^4 dx.",
              "C3: Integral int x * e^(x^2) dx.",
              "C4: Integral int (2x + 3)/(x^2 + 3x - 5) dx."
            ],
            "homeExercises": [
              "D1: Integral de int x / sqrt(1 - x^2) dx.",
              "D2: Integral de int e^(3x - 1) dx.",
              "D3: Identificar qué integrales son inmediatas y cuáles no."
            ],
            "assessmentCriteria": [
              "CE2.4",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 06 Integrales.pdf (Págs. 9-13; Ej. 4, 5, 6)"
            ]
          },
          {
            "id": "S62",
            "title": "La integral definida y la Regla de Barrow",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular integrales definidas en [a, b] aplicando la regla de Barrow y comprendiendo sus propiedades.",
            "content": "Definición int_a^b f(x) dx; propiedades: aditividad de intervalos, cambio de límites (int_a^b = - int_b^a); Regla de Barrow: [F(x)]_a^b = F(b) - F(a).",
            "classExercises": [
              "C1: Aplicación directa de Barrow en polinomios evaluando en [0, 2].",
              "C2: Evaluación con signos negativos y uso cuidadoso de paréntesis.",
              "C3: Integral definida de una función exponencial en [0, 1].",
              "C4: Propiedad: int_a^a f(x) dx = 0 y partición en subintervalos."
            ],
            "homeExercises": [
              "D1: Barrow con f(x) = x^2 - 4x + 3 en [1, 3].",
              "D2: Integral definida con fracciones.",
              "D3: Explicar por qué la integral definida puede ser negativa mientras que el área es siempre positiva."
            ],
            "assessmentCriteria": [
              "CE2.4",
              "CE5.2",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 06 Integrales.pdf (Págs. 14-17; Ej. 7, 8)"
            ]
          },
          {
            "id": "S63",
            "title": "Cálculo de áreas planas I: Región entre una curva y el eje X",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular el área de la región limitada por una función y el eje de abscisas hallando previamente los puntos de corte.",
            "content": "Procedimiento: 1. Puntos de corte f(x) = 0; 2. División en subintervalos; 3. Integración en valor absoluto Área = sum |int f|; representación gráfica del recinto.",
            "classExercises": [
              "C1: Área de una parábola f(x) = -x^2 + 4 con el eje X.",
              "C2: Área de f(x) = x^3 - x con el eje X (cortes en -1, 0, 1 y suma de dos integrales).",
              "C3: Dibujo del recinto sombreado.",
              "C4: Redacción de la solución expresada en unidades cuadradas (u^2)."
            ],
            "homeExercises": [
              "D1: Área limitada por f(x) = x^2 - 5x + 6 y el eje X.",
              "D2: Área de f(x) = x^3 - 4x en [-2, 2].",
              "D3: Justificar por qué int_{-2}^2 (x^3-4x) dx = 0 pero el área no es cero."
            ],
            "assessmentCriteria": [
              "CE2.4",
              "CE3.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 06 Integrales.pdf (Págs. 18-22; Ej. 9, 10)"
            ]
          },
          {
            "id": "S64",
            "title": "Cálculo de áreas planas II: Recintos comprendidos entre dos curvas",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular el área del recinto encerrado entre dos funciones resolviendo f(x) = g(x) e integrando f(x) - g(x).",
            "content": "Puntos de corte f(x) = g(x); posición relativa: identificar qué curva va por encima (techo) y cuál por debajo (suelo); fórmula Área = int (f_techo - g_suelo) dx.",
            "classExercises": [
              "C1: Área entre parábola f(x) = -x^2 + 2x y recta g(x) = -x.",
              "C2: Área entre dos parábolas f(x) = x^2 y g(x) = 2 - x^2.",
              "C3: Recinto con tres puntos de corte donde las funciones intercambian posiciones.",
              "C4: Representación gráfica de las dos curvas y el recinto delimitado."
            ],
            "homeExercises": [
              "D1: Área entre f(x) = x^2 - 4 y g(x) = 4 - x^2.",
              "D2: Área entre recta y parábola con cortes en x=0 y x=3.",
              "D3: Problema PAU Galicia de área entre dos curvas resuelto completo."
            ],
            "assessmentCriteria": [
              "CE2.4",
              "CE3.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 06 Integrales.pdf (Págs. 23-27; Ej. 11, 12)"
            ]
          },
          {
            "id": "S65",
            "title": "Aplicaciones socioeconómicas de la integral: excedentes y acumulación",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Aplicar la integral para calcular el excedente del consumidor y del productor, o la acumulación de ingresos y costes.",
            "content": "Concepto de excedente del consumidor (integral entre precio de equilibrio y curva de demanda); excedente del productor; valor acumulado de una inversión.",
            "classExercises": [
              "C1: Cálculo del punto de equilibrio de mercado (p_e, q_e).",
              "C2: Cálculo del excedente del consumidor mediante integral definida.",
              "C3: Acumulación de beneficios de una empresa gallega en un sexenio.",
              "C4: Interpretación económica de las áreas calculadas."
            ],
            "homeExercises": [
              "D1: Excedente del productor con curva de oferta lineal.",
              "D2: Acumulación de emisiones contaminantes a lo largo del tiempo.",
              "D3: Problema de distribución de la renta y curva de Lorenz (introducción)."
            ],
            "assessmentCriteria": [
              "CE1.3",
              "CE2.4",
              "CE5.1"
            ],
            "sourceReferences": [
              "BS2 06 Integrales.pdf (Págs. 28-31; Ej. 13)"
            ]
          },
          {
            "id": "S66",
            "title": "Taller PAU de integración y evaluación sumativa",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Evaluar sumativamente el bloque de integración mediante problemas oficiales de la CIUG.",
            "content": "Batería PAU Galicia sobre Barrow y áreas; prueba sumativa de la unidad UD09 sobre 10.0 puntos.",
            "classExercises": [
              "Prueba oficial sumativa de integración (50 min, 10.0 puntos): 4 ejercicios tipo PAU."
            ],
            "homeExercises": [
              "Cierre del Bloque de Análisis y preparación para el Bloque de Probabilidad y Estadística."
            ],
            "assessmentCriteria": [
              "CE2.4",
              "CE3.1",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 06 Integrales.pdf (Págs. 32-35; Exámenes PAU)"
            ]
          }
        ]
      },
      {
        "id": "UD10",
        "title": "Probabilidad",
        "index": null,
        "publicationStatus": "draft",
        "color": "#525b6b",
        "resources": {
          "booklet": null,
          "solutions": null
        },
        "sessions": [
          {
            "id": "S67",
            "title": "Sucesos, operaciones y leyes de De Morgan",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Operar con sucesos aleatorios (unión, intersección, contrario) y aplicar las leyes de De Morgan formalmente.",
            "content": "Espacio muestral E; suceso elemental y compuesto; unión A U B; intersección A inter B; suceso contrario A^c; leyes de De Morgan: (A U B)^c = A^c inter B^c; diagramas de Venn.",
            "classExercises": [
              "C1: Expresar sucesos verbales en operaciones conjuntistas.",
              "C2: Representación en diagramas de Venn sombreados.",
              "C3: Aplicación de las leyes de De Morgan para calcular complementarios.",
              "C4: Sucesos incompatibles (A inter B = vacio)."
            ],
            "homeExercises": [
              "D1: Operaciones con sucesos en tirada de dados y cartas.",
              "D2: Demostrar que A - B = A inter B^c con diagramas.",
              "D3: Expresar 'ocurre exactamente uno de los dos sucesos'."
            ],
            "assessmentCriteria": [
              "CE4.1",
              "CE4.2",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Págs. 4-7; Ej. 1, 2, 3)"
            ]
          },
          {
            "id": "S68",
            "title": "Axiomas de Kolmogorov y propiedades de la probabilidad",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular probabilidades utilizando las propiedades fundamentales derivadas de los axiomas de Kolmogorov.",
            "content": "Axiomas: 0 <= P(A) <= 1, P(E) = 1, P(A U B) = P(A) + P(B) si incompatibles; propiedades: P(A^c) = 1 - P(A); P(A U B) = P(A) + P(B) - P(A inter B); P(A - B) = P(A) - P(A inter B).",
            "classExercises": [
              "C1: Calcular P(A U B) conociendo P(A), P(B) y P(A inter B).",
              "C2: Calcular la probabilidad del suceso contrario y de la diferencia A - B.",
              "C3: Uso de las leyes de De Morgan en probabilidades: P(A^c inter B^c) = 1 - P(A U B).",
              "C4: Ejercicio algebraico de probabilidad con ecuaciones."
            ],
            "homeExercises": [
              "D1: Dadas P(A)=0.6, P(B)=0.4, P(A inter B)=0.2, calcular 4 probabilidades.",
              "D2: Demostrar si dos sucesos pueden ser incompatibles con datos dados.",
              "D3: Problema de encuesta de hábitos de lectura y cine en Vigo."
            ],
            "assessmentCriteria": [
              "CE4.1",
              "CE4.4",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Págs. 8-11; Ej. 4, 5, 6)"
            ]
          },
          {
            "id": "S69",
            "title": "Probabilidad condicionada e independencia de sucesos",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular probabilidades condicionadas P(A|B) y demostrar formalmente si dos sucesos son independientes.",
            "content": "Definición P(A|B) = P(A inter B)/P(B); regla del producto P(A inter B) = P(B) * P(A|B); independencia estocástica: P(A inter B) = P(A) * P(B) <=> P(A|B) = P(A); alerta: independiente != incompatible.",
            "classExercises": [
              "C1: Calcular P(A|B) y P(B|A) a partir de datos dados.",
              "C2: Comprobar formalmente si A y B son independientes comparando P(A inter B) con P(A)*P(B).",
              "C3: Alerta roja PAU: demostrar que si son incompatibles con P>0, NO pueden ser independientes.",
              "C4: Problema contextualizado de control de calidad en piezas industriales."
            ],
            "homeExercises": [
              "D1: Comprobar independencia en 3 pares de sucesos.",
              "D2: Calcular P(A U B) sabiendo que A y B son independientes.",
              "D3: Estudio de independencia entre género y preferencia de carrera universitaria."
            ],
            "assessmentCriteria": [
              "CE4.1",
              "CE4.4",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Págs. 12-15; Ej. 7, 8, 9)"
            ]
          },
          {
            "id": "S70",
            "title": "Tablas de contingencia 2x2 y probabilidad empírica",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Organizar datos muestrales en tablas de contingencia de doble entrada y calcular probabilidades directas y condicionadas.",
            "content": "Construcción de tablas 2x2 con marginales y total; probabilidades marginales (totales de fila/columna); intersecciones en celdas; condicionadas reduciendo el universo muestral.",
            "classExercises": [
              "C1: Completar tabla 2x2 a partir de datos textuales parciales.",
              "C2: Cálculo de P(A), P(B), P(A inter B) y P(A|B) directamente sobre la tabla.",
              "C3: Estudio médico: test diagnóstico, enfermos vs sanos, positivos vs negativos.",
              "C4: Comprobación de independencia entre los dos factores de la tabla."
            ],
            "homeExercises": [
              "D1: Tabla de contingencia sobre 200 estudiantes (idiomas y bachillerato).",
              "D2: Calcular sensibilidad y especificidad de una prueba.",
              "D3: Redactar conclusiones de la tabla con porcentajes claros."
            ],
            "assessmentCriteria": [
              "CE4.2",
              "CE4.3",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Págs. 16-19; Ej. 10, 11)"
            ]
          },
          {
            "id": "S71",
            "title": "Diagramas de árbol y experimentos compuestos",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Estructurar experimentos compuestos consecutivos en diagramas de árbol, asignando probabilidades a ramas y caminos.",
            "content": "Regla de las ramas (la suma de probabilidades que salen de un nudo vale 1); regla del camino (multiplicación a lo largo de una rama); extracción con y sin reemplazamiento.",
            "classExercises": [
              "C1: Extracción de 2 bolas de una urna con y sin reemplazamiento.",
              "C2: Diagrama de árbol con 3 urnas y elección previa de urna con dado.",
              "C3: Asignación rigurosa de probabilidades condicionadas en las ramas secundarias.",
              "C4: Cálculo de la probabilidad de obtener al menos una bola blanca."
            ],
            "homeExercises": [
              "D1: Extracción de 3 cartas consecutivas sin reemplazamiento.",
              "D2: Proceso de fabricación en dos fases con probabilidades de defecto.",
              "D3: Árbol de decisión para un pronóstico meteorológico en Galicia."
            ],
            "assessmentCriteria": [
              "CE4.2",
              "CE4.3",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Págs. 20-23; Ej. 12, 13)"
            ]
          },
          {
            "id": "S72",
            "title": "Teorema de la Probabilidad Total",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular la probabilidad de un suceso final sumando las probabilidades ponderadas de todos los caminos posibles.",
            "content": "Sistema completo de sucesos (partición del espacio muestral A_1, A_2, ... A_n); Teorema de la Probabilidad Total: P(B) = sum P(A_i) * P(B|A_i); formulación formal.",
            "classExercises": [
              "C1: Fábrica con 3 máquinas (A, B, C) que producen el 50%, 30% y 20% del total con porcentajes de defecto conocidos. Hallar P(Defectuoso).",
              "C2: Enunciación formal del teorema antes de meter los números.",
              "C3: Problema con tres sucursales bancarias y concesión de hipotecas.",
              "C4: Verificación de que la suma de probabilidades de los caminos cubre el 100%."
            ],
            "homeExercises": [
              "D1: Producción de leche en 3 cooperativas gallegas y control de calidad.",
              "D2: Población clasificada por grupos de edad y uso de redes sociales.",
              "D3: Problema de probabilidad total con urna previa."
            ],
            "assessmentCriteria": [
              "CE4.3",
              "CE4.4",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Págs. 24-27; Ej. 14, 15)"
            ]
          },
          {
            "id": "S73",
            "title": "Teorema de Bayes: probabilidad a posteriori y causas",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular la probabilidad de la causa conocido el efecto P(A_i|B) mediante el Teorema de Bayes en contextos sociales y sanitarios.",
            "content": "Fórmula de Bayes: P(A_i|B) = [P(A_i) * P(B|A_i)] / P(B); probabilidad a priori vs a posteriori; interpretación de resultados en tests y auditorías.",
            "classExercises": [
              "C1: Sabiendo que una pieza elegida al azar es defectuosa, hallar la probabilidad de que fuera fabricada por la máquina A.",
              "C2: Enunciado formal de la fórmula de Bayes con sumatorio en el denominador.",
              "C3: Paradoja del test médico: falso positivo en enfermedad rara.",
              "C4: Interpretación de la probabilidad a posteriori y toma de decisiones."
            ],
            "homeExercises": [
              "D1: Sabiendo que un cliente canceló su cuenta, probabilidad de pertenecer a la sucursal 2.",
              "D2: Detección de correos spam con filtro de palabras clave.",
              "D3: Problema PAU de Bayes de examen ordinario de la CIUG."
            ],
            "assessmentCriteria": [
              "CE4.3",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Págs. 28-31; Ej. 16, 17)"
            ]
          },
          {
            "id": "S74",
            "title": "Modelización de problemas combinados de Bayes y Contingencia",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver indistintamente problemas de examen mediante tabla o árbol, contrastando la eficacia de ambos métodos.",
            "content": "Equivalencia entre tabla de contingencia y diagrama de árbol; ventajas de cada modelo según el formato del enunciado; traducción mutua.",
            "classExercises": [
              "C1: Resolver un mismo problema de Bayes por árbol y por tabla comprobando que se obtiene idéntico resultado.",
              "C2: Problema con datos expresados en porcentajes y conversión a frecuencias absolutas sobre 1000 individuos.",
              "C3: Preguntas de probabilidad condicionada cruzada P(A|B) frente a P(A^c|B^c).",
              "C4: Redacción de la justificación con terminología adecuada."
            ],
            "homeExercises": [
              "D1: Problema de mercado laboral en Galicia (ocupados/parados y formación).",
              "D2: Problema de accidentalidad vial y consumo de alcohol.",
              "D3: Resolver por tabla un problema planteado tradicionalmente en árbol."
            ],
            "assessmentCriteria": [
              "CE4.2",
              "CE4.3",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Págs. 32-34; Ej. 18)"
            ]
          },
          {
            "id": "S75",
            "title": "Entrenamiento intensivo PAU Galicia: Convocatorias 2021-2023",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver de forma autónoma dos ejercicios completos de probabilidad de exámenes oficiales de la CIUG.",
            "content": "Modelos de examen de la CIUG; rúbrica de corrección paso a paso (0.5 definición de sucesos y árbol, 1.0 probabilidad total, 1.0 Bayes).",
            "classExercises": [
              "Problema 1: PAU Galicia Ordinaria 2021 (Ejercicio completo de probabilidad, 2.5 pts).",
              "Problema 2: PAU Galicia Extraordinaria 2023 (Ejercicio completo de probabilidad, 2.5 pts)."
            ],
            "homeExercises": [
              "D1: PAU Galicia Ordinaria 2022 resuelto individualmente.",
              "D2: Autocorrección con rúbrica CIUG."
            ],
            "assessmentCriteria": [
              "CE4.3",
              "CE4.4",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Págs. 35-37; Exámenes PAU)"
            ]
          },
          {
            "id": "S76",
            "title": "Entrenamiento intensivo PAU Galicia: Convocatorias 2024-2026",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver problemas de las convocatorias más recientes de la CIUG adaptados a las directrices competenciales.",
            "content": "Modelos PAU 2024, 2025 y modelo orientativo 2026 de Galicia; problemas con preguntas de reflexión crítica.",
            "classExercises": [
              "Problema 1: PAU Galicia Ordinaria 2024 (Ejercicio 3 completo, 2.5 pts).",
              "Problema 2: Modelo orientativo PAU 2025/2026 de Ciencias Sociales."
            ],
            "homeExercises": [
              "D1: PAU Galicia Extraordinaria 2024.",
              "D2: Checklist personal de verificación de probabilidades (todas entre 0 y 1)."
            ],
            "assessmentCriteria": [
              "CE4.3",
              "CE4.4",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Págs. 38-40)"
            ]
          },
          {
            "id": "S77",
            "title": "Simulacro oficial de examen de Probabilidad y evaluación sumativa",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Evaluar sumativamente el bloque de probabilidad mediante una prueba de 2 páginas A4 sobre 10.0 puntos.",
            "content": "Prueba oficial sumativa de la unidad UD10 (50 min, 10.0 puntos): 4 ejercicios tipo PAU con rúbrica CIUG.",
            "classExercises": [
              "Simulacro oficial sumativo en condiciones reales de examen."
            ],
            "homeExercises": [
              "Revisión de soluciones y preparación para las Distribuciones de Probabilidad (Binomial y Normal)."
            ],
            "assessmentCriteria": [
              "CE4.1",
              "CE4.3",
              "CE4.4",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf (Autoevaluación final)"
            ]
          }
        ]
      },
      {
        "id": "UD11",
        "title": "Distribucion binomial y normal",
        "index": null,
        "publicationStatus": "draft",
        "color": "#525b6b",
        "resources": {
          "booklet": null,
          "solutions": null
        },
        "sessions": [
          {
            "id": "S78",
            "title": "Variable aleatoria discreta y Distribución Binomial B(n, p)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Identificar experimentos de Bernoulli y calcular probabilidades en una distribución Binomial B(n, p) mediante su función de probabilidad.",
            "content": "Experimento de Bernoulli (éxito/fracaso con p y q = 1-p); repetición n veces independiente; variable X ~ B(n, p); función de probabilidad P(X = k) = (n sobre k) * p^k * q^(n-k); media mu = n*p y desviación sigma = sqrt(n*p*q).",
            "classExercises": [
              "C1: Identificar si 3 situaciones dadas siguen una distribución Binomial.",
              "C2: Cálculo con números combinatorios (n sobre k) sin calculadora.",
              "C3: Cálculo de P(X = 3) en B(10, 0.2).",
              "C4: Cálculo de P(X >= 1) mediante el suceso contrario 1 - P(X = 0)."
            ],
            "homeExercises": [
              "D1: Tirada de 8 monedas: probabilidad de obtener exactamente 5 caras.",
              "D2: Control de calidad: lote de 20 piezas con 5% de defectuosas. Probabilidad de al menos 2 defectos.",
              "D3: Calcular media y desviación típica de X ~ B(100, 0.3)."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.2"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 4-7; Ej. 1, 2)"
            ]
          },
          {
            "id": "S79",
            "title": "Variable aleatoria continua y la campana de Gauss: Distribución Normal N(mu, sigma)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Comprender las propiedades geométricas de la curva normal de Gauss y la distribución estándar N(0, 1).",
            "content": "Variables continuas; función de densidad; propiedades de la curva normal: simétrica respecto a mu, área total = 1, asíntota horizontal, puntos de inflexión en mu +- sigma; distribución estándar Z ~ N(0, 1).",
            "classExercises": [
              "C1: Representación de la campana de Gauss indicando mu y los intervalos mu +- sigma.",
              "C2: Explicar por qué para una variable continua P(X = a) = 0.",
              "C3: Regla empírica del 68% - 95% - 99.7%.",
              "C4: Comparación entre dos normales con distinta media o distinta dispersión."
            ],
            "homeExercises": [
              "D1: Identificar media y desviación típica a partir de un gráfico normal.",
              "D2: Distribución de estaturas o pesos en población gallega.",
              "D3: Justificar por qué P(a <= X <= b) = P(a < X < b) en variables continuas."
            ],
            "assessmentCriteria": [
              "CE4.2",
              "CE4.4",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 8-11; Ej. 3)"
            ]
          },
          {
            "id": "S80",
            "title": "Manejo riguroso de la tabla de la Normal estándar N(0, 1)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular cualquier probabilidad en la distribución N(0, 1) utilizando la tabla oficial de la CIUG.",
            "content": "Lectura directa P(Z <= z_0); uso de la simetría para valores negativos: P(Z <= -a) = P(Z >= a) = 1 - P(Z <= a); intervalos P(a <= Z <= b) = P(Z <= b) - P(Z <= a).",
            "classExercises": [
              "C1: Lectura directa de 4 valores en la tabla oficial de la PAU (ej. P(Z <= 1.45)).",
              "C2: Cálculo con valores negativos: P(Z <= -1.24) y P(Z >= -0.85).",
              "C3: Cálculo de probabilidades en intervalos: P(-1.5 <= Z <= 2.1).",
              "C4: Dibujo del área sombreada en la campana para cada caso antes de mirar la tabla."
            ],
            "homeExercises": [
              "D1: Batería de 6 lecturas de tabla combinando positivos y negativos.",
              "D2: Calcular P(|Z| <= 1.96) y P(|Z| >= 1.96) (valores clave en inferencia).",
              "D3: Comprobar que P(Z >= 0) = 0.5."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 12-15; Ej. 4, 5)"
            ]
          },
          {
            "id": "S81",
            "title": "Tipificación de la variable: paso de X ~ N(mu, sigma) a Z ~ N(0, 1)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver problemas reales tipificando la variable mediante la transformación Z = (X - mu) / sigma.",
            "content": "Fórmula de tipificación Z = (X - mu) / sigma; estandarización de los límites del intervalo; cálculo de probabilidades e interpretación en el contexto de partida.",
            "classExercises": [
              "C1: Variable X ~ N(170, 8): calcular P(X <= 180) tipificando paso a paso.",
              "C2: Calcular P(X >= 165) y P(160 <= X <= 175).",
              "C3: Porcentaje de individuos de la población que cumplen una condición.",
              "C4: Número esperado de personas en una muestra de tamaño N que cumplen la condición."
            ],
            "homeExercises": [
              "D1: Duración de bombillas X ~ N(1200, 150) horas: calcular probabilidad de durar más de 1400 h.",
              "D2: Salarios en una empresa de Vigo X ~ N(1800, 300) €.",
              "D3: Problema con unidades y porcentajes."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 16-19; Ej. 6, 7)"
            ]
          },
          {
            "id": "S82",
            "title": "Problemas inversos en la Normal: hallar el valor crítico k",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Hallar el valor de la variable k conocido el valor de la probabilidad o porcentaje (búsqueda inversa en la tabla).",
            "content": "Búsqueda inversa de z_0 sabiendo P(Z <= z_0) = p; des-tipificación k = mu + z_0 * sigma; percentiles y cuantiles de la distribución normal.",
            "classExercises": [
              "C1: Hallar z_0 tal que P(Z <= z_0) = 0.975 (obtención de 1.96).",
              "C2: Hallar z_0 tal que P(Z >= z_0) = 0.10 (obtención de 1.28).",
              "C3: Problema real: determinar la nota de corte para seleccionar al 15% de mejores aspirantes.",
              "C4: Hallar el peso máximo del 10% de paquetes más ligeros."
            ],
            "homeExercises": [
              "D1: Hallar z tal que P(-z <= Z <= z) = 0.90 (obtención de 1.645).",
              "D2: Determinar el tiempo límite de garantía para que no supere el 3% de devoluciones.",
              "D3: Problema de examen PAU de búsqueda inversa resuelto completo."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 20-23; Ej. 8, 9)"
            ]
          },
          {
            "id": "S83",
            "title": "Aproximación de la Binomial por la Normal (Teorema de De Moivre)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Aproximar una distribución Binomial B(n, p) mediante una Normal N(mu, sigma) aplicando la corrección de continuidad de Yates.",
            "content": "Condiciones de aproximación: n*p >= 5 y n*q >= 5; parámetros de la normal aproximante: mu = n*p, sigma = sqrt(n*p*q); corrección de continuidad de Yates (sumar o restar 0.5).",
            "classExercises": [
              "C1: Comprobar si se cumplen las condiciones de aproximación en 3 casos.",
              "C2: Corrección de Yates: transformar P(X = 20) en P(19.5 <= X' <= 20.5).",
              "C3: Transformar P(X >= 40) en P(X' >= 39.5) y P(X < 30) en P(X' <= 29.5).",
              "C4: Problema completo: probabilidad de obtener más de 60 caras al lanzar 100 monedas."
            ],
            "homeExercises": [
              "D1: B(200, 0.4): calcular P(70 <= X <= 90) aproximando por la normal.",
              "D2: Control de calidad en 500 piezas con 2% de defectos: P(X <= 15).",
              "D3: Justificar visualmente con rectángulos la necesidad de la corrección de Yates."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.5",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 24-27; Ej. 10, 11)"
            ]
          },
          {
            "id": "S84",
            "title": "Entrenamiento intensivo PAU Galicia: Distribución Normal (2021-2024)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver de forma autónoma dos ejercicios oficiales de la PAU de Galicia sobre la distribución Normal y aproximación de Binomial.",
            "content": "Problemas de examen de la CIUG; desglose de puntuación por pasos (0.5 identificación de parámetros, 0.75 tipificación, 0.75 tabla, 0.5 respuesta).",
            "classExercises": [
              "Problema 1: PAU Galicia Ordinaria 2022 (Ejercicio de la Normal completo, 2.5 pts).",
              "Problema 2: PAU Galicia Extraordinaria 2024 (Aproximación Binomial-Normal, 2.5 pts)."
            ],
            "homeExercises": [
              "D1: PAU Galicia Ordinaria 2023 resuelta individualmente.",
              "D2: Autocorrección con rúbrica CIUG."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 28-30; Exámenes PAU)"
            ]
          },
          {
            "id": "S85",
            "title": "Simulacro oficial de examen de Distribuciones de Probabilidad",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Evaluar sumativamente las distribuciones Binomial y Normal mediante un examen oficial de 2 páginas A4 sobre 10.0 puntos.",
            "content": "Prueba oficial sumativa de la unidad UD11 (50 min, 10.0 puntos); entrega de boletines resueltos.",
            "classExercises": [
              "Simulacro oficial sumativo en condiciones reales de examen."
            ],
            "homeExercises": [
              "Preparación para el bloque final de Inferencia Estadística (Muestreo e Intervalos de Confianza)."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Autoevaluación final)"
            ]
          }
        ]
      },
      {
        "id": "UD12",
        "title": "inferencia estadística",
        "index": null,
        "publicationStatus": "draft",
        "color": "#525b6b",
        "resources": {
          "booklet": null,
          "solutions": null
        },
        "sessions": [
          {
            "id": "S86",
            "title": "Población, muestra y técnicas de muestreo aleatorio",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Diferenciar población y muestra, y aplicar técnicas de muestreo aleatorio simple y estratificado con afijación proporcional.",
            "content": "Población y muestra; representatividad; muestreo aleatorio simple; muestreo sistemático; muestreo estratificado con afijación proporcional; sesgos de selección.",
            "classExercises": [
              "C1: Muestreo estratificado en un centro educativo con 4 cursos de ESO y Bachillerato.",
              "C2: Cálculo del número de individuos de cada estrato según su peso relativo en la población.",
              "C3: Identificar sesgos en encuestas telefónicas o voluntarias por internet.",
              "C4: Muestreo sistemático eligiendo un elemento cada k individuos."
            ],
            "homeExercises": [
              "D1: Muestreo estratificado en una empresa gallega por departamentos.",
              "D2: Cálculo del tamaño muestral por estratos redondeando a enteros.",
              "D3: Explicar por qué una muestra grande mal elegida no es representativa."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.1",
              "CE5.6"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 31-34; Ej. 12, 13)"
            ]
          },
          {
            "id": "S87",
            "title": "Distribución muestral de las medias y Teorema Central del Límite",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Determinar la distribución de la media muestral X_barra y aplicar el Teorema Central del Límite para calcular probabilidades.",
            "content": "Media muestral X_barra; esperanza E(X_barra) = mu; error estándar sigma_X = sigma / sqrt(n); Teorema Central del Límite: para n >= 30, X_barra ~ N(mu, sigma/sqrt(n)); cálculo de probabilidades sobre medias muestrales.",
            "classExercises": [
              "C1: Identificar la distribución de X_barra para muestras de tamaño n = 36 y n = 100.",
              "C2: Observar cómo disminuye la dispersión al aumentar el tamaño de la muestra.",
              "C3: Calcular P(X_barra >= k) tipificando con sigma/sqrt(n).",
              "C4: Comparación entre la probabilidad de un individuo y la probabilidad de la media de un grupo."
            ],
            "homeExercises": [
              "D1: Población N(100, 15): distribución de medias para n = 25 y n = 64.",
              "D2: Probabilidad de que el peso medio de 36 personas supere la capacidad de un ascensor.",
              "D3: Problema con población no normal aplicando el Teorema Central del Límite (n=50)."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 35-38; Ej. 14, 15)"
            ]
          },
          {
            "id": "S88",
            "title": "Distribución muestral de la proporción",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Determinar la distribución de la proporción muestral p_gorro y calcular probabilidades asociadas en muestras grandes.",
            "content": "Proporción poblacional p; proporción muestral p_gorro; esperanza E(p_gorro) = p; error estándar sqrt(p*q/n); aproximación a la normal: p_gorro ~ N(p, sqrt(p*q/n)) para n*p >= 5 y n*q >= 5.",
            "classExercises": [
              "C1: Identificar la distribución de la proporción en muestras de tamaño n = 400 con p = 0.2.",
              "C2: Calcular el error estándar de la proporción.",
              "C3: Probabilidad de que en una muestra la proporción de votos a favor supere el 52%.",
              "C4: Interpretación de sondeos electorales y márgenes de fluctuación."
            ],
            "homeExercises": [
              "D1: Control de calidad: proporción de piezas defectuosas en muestra de n = 200.",
              "D2: Estudio de mercado en Galicia sobre uso del gallego en internet.",
              "D3: Comparar la dispersión para n = 100 frente a n = 900."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 39-41; Ej. 16)"
            ]
          },
          {
            "id": "S89",
            "title": "Nivel de confianza y cálculo del valor crítico z_alpha/2",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular con precisión el valor crítico z_alpha/2 correspondiente a cualquier nivel de confianza 1 - alpha.",
            "content": "Nivel de confianza 1 - alpha; nivel de significación alpha; reparto simétrico: P(-z_alpha/2 <= Z <= z_alpha/2) = 1 - alpha; fórmula de búsqueda: P(Z <= z_alpha/2) = 1 - alpha/2; valores críticos habituales: 90% (1.645), 95% (1.96), 99% (2.575).",
            "classExercises": [
              "C1: Deducción geométrica de z_alpha/2 para el 95% (alpha = 0.05 => 1 - alpha/2 = 0.975 => z = 1.96).",
              "C2: Deducción para el 90% (1.645) y 99% (2.575).",
              "C3: Cálculo de z_alpha/2 para niveles no estándar: 92%, 96% y 98%.",
              "C4: Relación directa: a mayor confianza, mayor amplitud del intervalo."
            ],
            "homeExercises": [
              "D1: Hallar z_alpha/2 para nivel de confianza del 94%.",
              "D2: Hallar z_alpha/2 para nivel de significación alpha = 0.02.",
              "D3: Explicar por qué no se puede exigir el 100% de confianza en la práctica."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 42-44; Ej. 17)"
            ]
          },
          {
            "id": "S90",
            "title": "Intervalo de confianza para la media poblacional (sigma conocida)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Construir e interpretar el intervalo de confianza para la media poblacional mu a partir de una muestra aleatoria.",
            "content": "Fórmula del intervalo: IC = (x_barra - E, x_barra + E) donde E = z_alpha/2 * (sigma / sqrt(n)); error máximo admisible E; radio y centro del intervalo; interpretación probabilística.",
            "classExercises": [
              "C1: Muestra de n = 64, media x_barra = 25.4, sigma = 4. Construir IC al 95%.",
              "C2: Identificar el error de estimación E.",
              "C3: Construir el IC al 99% con los mismos datos y comparar amplitudes.",
              "C4: Redacción de la conclusión oficial con frase completa y unidades."
            ],
            "homeExercises": [
              "D1: IC para el peso medio de paquetes de conservas al 90% de confianza.",
              "D2: IC para el tiempo de espera medio en una parada de autobús en Vigo al 95%.",
              "D3: Explicar el significado de la frase 'con un 95% de confianza'."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 45-48; Ej. 18, 19)"
            ]
          },
          {
            "id": "S91",
            "title": "Error máximo admisible y tamaño muestral mínimo para la media",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular el tamaño muestral mínimo n necesario para acotar el error de estimación de la media por debajo de un valor E.",
            "content": "Fórmula del error: E = z_alpha/2 * (sigma / sqrt(n)); despeje del tamaño muestral: n >= [ (z_alpha/2 * sigma) / E ]^2; regla obligatoria de redondeo por exceso al entero superior.",
            "classExercises": [
              "C1: Despeje algebraico de n paso a paso a partir de la fórmula de E.",
              "C2: Calcular n para que el error no supere 0.5 unidades al 95% de confianza.",
              "C3: Aplicación estricta del redondeo al entero superior (ej. 84.1 => n = 85).",
              "C4: Analizar cómo cambia n si queremos reducir el error a la mitad (se multiplica por 4)."
            ],
            "homeExercises": [
              "D1: Tamaño muestral para estimar el salario medio con error inferior a 20 € al 99%.",
              "D2: Tamaño muestral para estimar el consumo eléctrico medio en Galicia con E = 2 kWh.",
              "D3: Explicar qué ocurre con el tamaño de la muestra si se aumenta la confianza."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 49-52; Ej. 20, 21)"
            ]
          },
          {
            "id": "S92",
            "title": "Problemas inversos sobre el intervalo de la media",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Obtener la media muestral x_barra, el error E, el tamaño n o el nivel de confianza a partir de un intervalo numérico dado.",
            "content": "Propiedades del intervalo (a, b): centro x_barra = (a + b) / 2; longitud o amplitud L = b - a; error E = (b - a) / 2; deducción de z_alpha/2 y del nivel de confianza 1 - alpha.",
            "classExercises": [
              "C1: Dado el IC (18.2, 21.8), hallar la media muestral x_barra y el error E.",
              "C2: Conociendo sigma = 5 y n = 100, hallar el nivel de confianza con el que se construyó el intervalo.",
              "C3: Conociendo el nivel de confianza y el intervalo, deducir el tamaño de la muestra n.",
              "C4: Detección de inconsistencias en intervalos ficticios."
            ],
            "homeExercises": [
              "D1: Dado el IC (145.6, 154.4) con sigma = 12 y n = 64, hallar el nivel de confianza.",
              "D2: Hallar el tamaño muestral utilizado en un intervalo dado conociendo sigma y confianza.",
              "D3: Problema PAU de examen de reconstrucción de parámetros."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 53-55; Ej. 22)"
            ]
          },
          {
            "id": "S93",
            "title": "Intervalo de confianza para la proporción poblacional",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Construir e interpretar el intervalo de confianza para una proporción p a partir de la proporción observada en una muestra.",
            "content": "Proporción muestral p_gorro = x / n; q_gorro = 1 - p_gorro; fórmula del intervalo: IC = (p_gorro - E, p_gorro + E) donde E = z_alpha/2 * sqrt( (p_gorro * q_gorro) / n ); interpretación de porcentajes poblacionales.",
            "classExercises": [
              "C1: En una encuesta a 500 personas en Vigo, 320 apoyan una medida. Construir IC al 95%.",
              "C2: Cálculo explícito de p_gorro = 0.64 y del error E en tanto por ciento (+- 4.2%).",
              "C3: Construcción del intervalo al 99% de confianza.",
              "C4: Decisión justificada: ¿se puede afirmar con un 95% de confianza que más del 60% de la población apoya la medida?"
            ],
            "homeExercises": [
              "D1: IC para la proporción de desempleo juvenil en Galicia al 95%.",
              "D2: Estimación de la cuota de mercado de un producto ecológico.",
              "D3: Comparar la precisión de dos encuestas con distinto tamaño muestral."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 56-59; Ej. 23, 24)"
            ]
          },
          {
            "id": "S94",
            "title": "Error y tamaño muestral mínimo para la proporción",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Calcular el tamaño muestral n necesario para estimar una proporción con un error máximo admisible prefijado.",
            "content": "Fórmula del error para proporción: E = z_alpha/2 * sqrt( (p*q) / n ); despeje: n >= (z_alpha/2)^2 * (p*q) / E^2; caso de máxima indeterminación (p = q = 0.5 si no se conoce estimación previa); redondeo al entero superior.",
            "classExercises": [
              "C1: Despeje formal de n a partir de la fórmula del error de proporción.",
              "C2: Calcular n para que el error no supere el 3% (E = 0.03) al 95% de confianza sabiendo que p_gorro = 0.4.",
              "C3: Caso de máxima variabilidad (p = 0.5): tamaño para sondeos electorales estándar (n ≈ 1068).",
              "C4: Alerta roja PAU: no expresar E en porcentaje dentro de la fórmula (usar 0.03 y no 3)."
            ],
            "homeExercises": [
              "D1: Tamaño muestral para encuesta de intención de voto con error menor al 2% al 95%.",
              "D2: Control de calidad: tamaño muestral para estimar defectos con E = 0.01 sabiendo p ≈ 0.05.",
              "D3: Comparar el tamaño requerido en el caso más desfavorable (p=0.5) frente a p=0.1."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 60-63; Ej. 25, 26)"
            ]
          },
          {
            "id": "S95",
            "title": "Entrenamiento intensivo PAU Galicia: Inferencia (Convocatorias 2021-2023)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver de forma autónoma dos ejercicios completos de inferencia estadística de exámenes oficiales de la CIUG.",
            "content": "Modelos oficiales de examen de Galicia; rúbrica de corrección paso a paso (0.5 valor crítico z_alpha/2, 1.0 cálculo del IC o error, 0.5 tamaño muestral n, 0.5 interpretación verbal).",
            "classExercises": [
              "Problema 1: PAU Galicia Ordinaria 2021 (Ejercicio 4 completo, 2.5 pts).",
              "Problema 2: PAU Galicia Extraordinaria 2023 (Ejercicio 4 completo, 2.5 pts)."
            ],
            "homeExercises": [
              "D1: PAU Galicia Ordinaria 2022 resuelta individualmente.",
              "D2: Autocorrección con la rúbrica oficial."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 64-67; Exámenes PAU)"
            ]
          },
          {
            "id": "S96",
            "title": "Entrenamiento intensivo PAU Galicia: Inferencia (Convocatorias 2024-2026)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver los exámenes más recientes de la CIUG adaptados al modelo competencial de la PAU.",
            "content": "Modelos PAU 2024, 2025 y modelo orientativo 2026 de Galicia; toma de decisiones informadas a partir de intervalos.",
            "classExercises": [
              "Problema 1: PAU Galicia Ordinaria 2024 (Ejercicio 4 completo, 2.5 pts).",
              "Problema 2: Modelo orientativo PAU 2025/2026 de Inferencia Estadística (2.5 pts)."
            ],
            "homeExercises": [
              "D1: PAU Galicia Extraordinaria 2024.",
              "D2: Checklist personal de precauciones en inferencia estadística."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Págs. 68-71)"
            ]
          },
          {
            "id": "S97",
            "title": "Simulacro oficial de examen de Inferencia Estadística y cierre de temario",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Evaluar sumativamente el bloque de Inferencia Estadística mediante una prueba de 2 páginas A4 sobre 10.0 puntos.",
            "content": "Prueba oficial sumativa de la unidad UD12 (50 min, 10.0 puntos); entrega de boletines y balance final de la materia.",
            "classExercises": [
              "Simulacro oficial sumativo en condiciones reales de examen."
            ],
            "homeExercises": [
              "Cierre formal del temario oficial y preparación para la Unidad 13 (Repaso Global PAU)."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.1",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf (Autoevaluación final)"
            ]
          }
        ]
      },
      {
        "id": "UD13",
        "title": "Repaso PAU",
        "index": null,
        "publicationStatus": "draft",
        "color": "#525b6b",
        "resources": {
          "booklet": null,
          "solutions": null
        },
        "sessions": [
          {
            "id": "S98",
            "title": "Estrategia de examen PAU y análisis de la estructura oficial CIUG",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Conocer la estructura de la prueba (4 preguntas de 2.5 pts), ponderación, gestión de los 90 minutos y criterios generales de corrección de la CIUG.",
            "content": "Análisis del modelo 2025/2026: Pregunta 1 (Álgebra: Matrices o Sistemas), Pregunta 2 (Programación Lineal obligatoria), Pregunta 3 (Análisis: Optimización o Continuidad/Áreas), Pregunta 4 (Probabilidad o Inferencia); baremo de penalizaciones de la CIUG.",
            "classExercises": [
              "C1: Simulación de elección estratégica de ejercicios en 5 minutos.",
              "C2: Análisis de 3 exámenes reales de convocatorias anteriores corregidos.",
              "C3: Identificación de los 10 errores que más puntos restan en la PAU gallega.",
              "C4: Diseño del cronograma personal para los 90 minutos de examen."
            ],
            "homeExercises": [
              "D1: Repaso del formulario general de la materia.",
              "D2: Lectura de las orientaciones generales de la CIUG."
            ],
            "assessmentCriteria": [
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "Guía general de recomendaciones PAU"
            ]
          },
          {
            "id": "S99",
            "title": "Maratón de Álgebra I: Ecuaciones matriciales y potencias A^n",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver de forma cronometrada una batería de ecuaciones matriciales complejas extraídas de las PAU de Galicia.",
            "content": "Ecuaciones con factor común por izquierda y derecha; uso formal de la identidad I; potencias cíclicas; cálculo rápido de inversas.",
            "classExercises": [
              "Problema 1: PAU Galicia 2022 Ordinaria (Ecuación matricial, 2.5 pts).",
              "Problema 2: PAU Galicia 2024 Extraordinaria (Potencias y despeje, 2.5 pts).",
              "Problema 3: Ecuación con trasposición encadenada."
            ],
            "homeExercises": [
              "D1: Dos ecuaciones matriciales de convocatorias 2020-2023.",
              "D2: Autocorrección con la rúbrica oficial."
            ],
            "assessmentCriteria": [
              "CE1.1",
              "CE1.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 01 Matrices.pdf"
            ]
          },
          {
            "id": "S100",
            "title": "Maratón de Álgebra II: Discusión y resolución de sistemas con parámetros",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver sistemas con parámetros m o k aplicando Rouché-Frobenius y Gauss en convocatorias oficiales de la CIUG.",
            "content": "Sistemas 3x3 dependientes de un parámetro; discusión minuciosa de casos; resolución en los casos compatibles.",
            "classExercises": [
              "Problema 1: PAU Galicia 2023 Ordinaria (Sistema con parámetro, 2.5 pts).",
              "Problema 2: PAU Galicia 2025 Modelo orientativo (Sistema en contexto CCSS, 2.5 pts)."
            ],
            "homeExercises": [
              "D1: Sistema dependiente de parámetro con caso SCI para k=-1.",
              "D2: Revisión de las justificaciones de Rouché."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE3.3",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 02 Sistemas.pdf"
            ]
          },
          {
            "id": "S101",
            "title": "Maratón de Álgebra III: Programación Lineal de precisión",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Entrenar la resolución perfecta y sin titubeos de la Pregunta 2 obligatoria de Programación Lineal (20 minutos cronometrados).",
            "content": "Enunciados complejos con porcentajes y cotas relativas; dibujo limpio a escala; cálculo analítico de vértices; evaluación de la función objetivo.",
            "classExercises": [
              "Problema 1: PAU Galicia 2024 Ordinaria (Pregunta 2 obligatoria, 2.5 pts) en 20 minutos.",
              "Problema 2: PAU Galicia 2023 Extraordinaria (Minimización de costes, 2.5 pts) en 20 minutos."
            ],
            "homeExercises": [
              "D1: Problema completo de programación lineal cronometrado en casa.",
              "D2: Verificación de coordenadas enteras."
            ],
            "assessmentCriteria": [
              "CE3.1",
              "CE3.4",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 03 ProgLineal.pdf"
            ]
          },
          {
            "id": "S102",
            "title": "Simulacro Parcial 1: Bloque de Álgebra (Matrices, Sistemas y Prog. Lineal)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Realizar un simulacro cronometrado de 45 minutos correspondiente al bloque de Álgebra (5.0 puntos).",
            "content": "Examen con 2 preguntas de Álgebra (Pregunta 1 de Matrices/Sistemas y Pregunta 2 de Programación Lineal); corrección cruzada inmediata con rúbrica CIUG.",
            "classExercises": [
              "Simulacro individual de 45 minutos (5.0 puntos).",
              "Corrección cruzada por parejas analizando deducciones de puntos (15 min)."
            ],
            "homeExercises": [
              "Reescritura de los apartados con errores de notación o cálculo."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE3.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 01, BS2 02 y BS2 03"
            ]
          },
          {
            "id": "S103",
            "title": "Maratón de Análisis I: Continuidad, derivabilidad y parámetros",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver ejercicios de funciones a trozos con parámetros a y b exigiendo continuidad y derivabilidad en convocatorias reales.",
            "content": "Protocolo formal de límites laterales y derivadas laterales; cálculo de rectas tangentes en puntos de corte o empalme.",
            "classExercises": [
              "Problema 1: PAU Galicia 2023 Ordinaria (Continuidad y derivabilidad con a y b, 2.5 pts).",
              "Problema 2: PAU Galicia 2024 Extraordinaria (Tangente y continuidad, 2.5 pts)."
            ],
            "homeExercises": [
              "D1: Ejercicio con tramos exponencial y racional.",
              "D2: Teorema de Bolzano en examen oficial."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 04 y BS2 05"
            ]
          },
          {
            "id": "S104",
            "title": "Maratón de Análisis II: Problemas de optimización en Ciencias Sociales",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver de forma autónoma dos problemas reales de optimización socioeconómica de exámenes de la CIUG.",
            "content": "Planteamiento de función objetivo y ligadura; derivación, puntos críticos y justificación obligatoria del máximo o mínimo.",
            "classExercises": [
              "Problema 1: PAU Galicia 2022 Ordinaria (Optimización de costes, 2.5 pts).",
              "Problema 2: PAU Galicia 2024 Ordinaria (Optimización de ingresos por tarificación, 2.5 pts)."
            ],
            "homeExercises": [
              "D1: Problema de optimización con cerramiento geométrico.",
              "D2: Redacción final de la respuesta con unidades de contexto."
            ],
            "assessmentCriteria": [
              "CE2.3",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 05 Derivadas.pdf"
            ]
          },
          {
            "id": "S105",
            "title": "Maratón de Análisis III: Cálculo de áreas mediante la regla de Barrow",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver problemas de cálculo de áreas entre una curva y el eje X o entre dos curvas en exámenes oficiales.",
            "content": "Puntos de corte; división en intervalos; valor absoluto; integración por Barrow; unidades cuadradas u^2.",
            "classExercises": [
              "Problema 1: PAU Galicia 2021 Extraordinaria (Área entre parábola y recta, 2.5 pts).",
              "Problema 2: PAU Galicia 2023 Extraordinaria (Área de f(x) con el eje X, 2.5 pts)."
            ],
            "homeExercises": [
              "D1: Área entre dos parábolas simétricas.",
              "D2: Dibujo esquemático del recinto sombreado."
            ],
            "assessmentCriteria": [
              "CE2.4",
              "CE3.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 06 Integrales.pdf"
            ]
          },
          {
            "id": "S106",
            "title": "Simulacro Parcial 2: Bloque de Análisis (Límites, Continuidad, Derivadas e Integrales)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Realizar un simulacro cronometrado de 45 minutos correspondiente al bloque de Análisis (5.0 puntos).",
            "content": "Examen con 2 preguntas de Análisis (una de derivadas/optimización y otra de continuidad/áreas); corrección inmediata con rúbrica CIUG.",
            "classExercises": [
              "Simulacro individual de 45 minutos (5.0 puntos).",
              "Corrección cruzada guiada (15 min)."
            ],
            "homeExercises": [
              "Repaso de fórmulas de derivadas e integrales inmediatas."
            ],
            "assessmentCriteria": [
              "CE2.1",
              "CE2.3",
              "CE2.4",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 04, BS2 05 y BS2 06"
            ]
          },
          {
            "id": "S107",
            "title": "Maratón de Probabilidad: Probabilidad Total y Teorema de Bayes",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver de forma impecable problemas de árboles de probabilidad, probabilidad total y Bayes en 20 minutos.",
            "content": "Definición rigurosa de sucesos; árbol de probabilidad con porcentajes; enunciado formal del Teorema de Bayes; cálculo a posteriori.",
            "classExercises": [
              "Problema 1: PAU Galicia 2022 Extraordinaria (Bayes en empresa conservera, 2.5 pts).",
              "Problema 2: PAU Galicia 2024 Ordinaria (Bayes en control de calidad, 2.5 pts)."
            ],
            "homeExercises": [
              "D1: Problema de probabilidad con tabla de contingencia de examen PAU.",
              "D2: Comprobación de que la suma de probabilidades vale 1."
            ],
            "assessmentCriteria": [
              "CE4.2",
              "CE4.3",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 07 Probabilidad.pdf"
            ]
          },
          {
            "id": "S108",
            "title": "Maratón de Inferencia: Intervalos de confianza y tamaño muestral",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Resolver problemas de intervalos de confianza para la media y proporción, deduciendo tamaños muestrales mínimos.",
            "content": "Cálculo de z_alpha/2; construcción del intervalo; error E; despeje de n y redondeo por exceso al entero superior.",
            "classExercises": [
              "Problema 1: PAU Galicia 2023 Ordinaria (IC de media y tamaño muestral, 2.5 pts).",
              "Problema 2: PAU Galicia 2024 Extraordinaria (IC de proporción y tamaño muestral, 2.5 pts)."
            ],
            "homeExercises": [
              "D1: Problema inverso de inferencia con intervalo dado.",
              "D2: Redacción de la respuesta contextualizada."
            ],
            "assessmentCriteria": [
              "CE4.4",
              "CE5.1",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 08 Estimacion.pdf"
            ]
          },
          {
            "id": "S109",
            "title": "Simulacro Parcial 3: Bloque de Probabilidad e Inferencia",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Realizar un simulacro cronometrado de 45 minutos correspondiente al bloque estocástico (5.0 puntos).",
            "content": "Examen con 2 preguntas (una de Probabilidad / Bayes y una de Inferencia Estadística); corrección con rúbrica CIUG.",
            "classExercises": [
              "Simulacro individual de 45 minutos (5.0 puntos).",
              "Corrección cruzada guiada (15 min)."
            ],
            "homeExercises": [
              "Revisión de lecturas de tabla de la Normal N(0, 1)."
            ],
            "assessmentCriteria": [
              "CE4.3",
              "CE4.4",
              "CE5.2",
              "CE5.5"
            ],
            "sourceReferences": [
              "BS2 07 y BS2 08"
            ]
          },
          {
            "id": "S110",
            "title": "Simulacro Oficial Completo PAU 1 (Convocatoria Ordinaria 2024)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Realizar un simulacro oficial completo e idéntico a la prueba real de la PAU (90 minutos, 4 preguntas de 2.5 puntos sobre 10.0).",
            "content": "Examen íntegro de la convocatoria ordinaria de la CIUG; gestión del tiempo (20 min por ejercicio + 10 min de repaso); hoja de examen oficial.",
            "classExercises": [
              "Ejecución del examen en 90 minutos reales sin interrupciones.",
              "Entrega de la prueba para corrección del profesor con baremo oficial."
            ],
            "homeExercises": [
              "Análisis de las dificultades percibidas durante la prueba."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE2.3",
              "CE3.4",
              "CE4.4",
              "CE5.5"
            ],
            "sourceReferences": [
              "Examen oficial PAU Ordinaria 2024"
            ]
          },
          {
            "id": "S111",
            "title": "Simulacro Oficial Completo PAU 2 (Modelo Orientativo 2025/2026)",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Realizar un segundo simulacro oficial completo centrado en el nuevo modelo competencial de la PAU (90 minutos, 10.0 puntos).",
            "content": "Examen con la estructura competencial del Decreto 157/2022; preguntas de justificación reflexiva e interpretación de datos.",
            "classExercises": [
              "Ejecución del simulacro en 90 minutos.",
              "Entrega de la prueba."
            ],
            "homeExercises": [
              "Preparación de la sesión final de análisis de errores y recomendaciones."
            ],
            "assessmentCriteria": [
              "CE1.2",
              "CE2.3",
              "CE3.4",
              "CE4.4",
              "CE5.1"
            ],
            "sourceReferences": [
              "Modelo orientativo PAU 2025/2026"
            ]
          },
          {
            "id": "S112",
            "title": "Devolución de simulacros, corrección de errores típicos y recomendaciones finales",
            "date": null,
            "dateMode": "auto",
            "time": null,
            "url": null,
            "resources": {},
            "learningGoal": "Analizar los resultados de los simulacros, revisar las penalizaciones aplicadas por el tribunal y consolidar la autoconfianza del alumnado.",
            "content": "Entrega de exámenes calificados con rúbrica CIUG; análisis colectivo de los errores más repetidos; decálogo de oro para el día de la PAU; gestión del descanso y material necesario.",
            "classExercises": [
              "Análisis detallado de la rúbrica de corrección en la pizarra.",
              "Corrección individual de los fallos detectados en el simulacro.",
              "Entrega del documento de 'Checklist de examen y recomendaciones finales'.",
              "Cierre motivador del curso de 2.º de Bachillerato."
            ],
            "homeExercises": [
              "Repaso sosegado de los errores corregidos y descanso previo a las pruebas de acceso."
            ],
            "assessmentCriteria": [
              "CE5.2",
              "CE5.3",
              "CE5.5"
            ],
            "sourceReferences": [
              "Guía final de recomendaciones PAU"
            ]
          }
        ]
      }
    ]
  },
  "calendar": {
    "academicYear": "2026-2027",
    "plannerFile": "bach2_planner.json",
    "classWeekdays": [
      2,
      3,
      4,
      5
    ],
    "sessionsPerDay": 1,
    "startDate": "2026-09-09",
    "endDate": "2027-05-10",
    "baseFile": "datos/calendario_base_2026_2027.json",
    "overridesFile": "datos/festivos_usuario_pablo.json",
    "sourceNotes": "Periodo y capacidad de bach2_planner.json. Días martes a viernes y base no lectiva facilitados por el docente. Las excepciones added/removed se aplican sobre la base.",
    "adjustments": []
  },
  "base": {
    "academicYear": "2026-2027",
    "complete": true,
    "source": "Fechas facilitadas por Pablo en esta conversación; intervalos inclusivos.",
    "days": [
      {
        "date": "2026-10-12",
        "label": "No lectivo indicado por el docente"
      },
      {
        "date": "2026-10-13",
        "label": "No lectivo indicado por el docente"
      },
      {
        "date": "2026-12-07",
        "label": "No lectivo indicado por el docente"
      },
      {
        "date": "2026-12-08",
        "label": "No lectivo indicado por el docente"
      },
      {
        "date": "2027-02-08",
        "label": "No lectivo indicado por el docente"
      },
      {
        "date": "2027-02-09",
        "label": "No lectivo indicado por el docente"
      },
      {
        "date": "2027-02-10",
        "label": "No lectivo indicado por el docente"
      }
    ],
    "periods": [
      {
        "start": "2026-12-22",
        "end": "2027-01-07",
        "label": "Periodo no lectivo · diciembre–enero"
      },
      {
        "start": "2027-03-19",
        "end": "2027-03-29",
        "label": "Periodo no lectivo · marzo"
      }
    ]
  },
  "overrides": {
    "academicYear": "2026-2027",
    "added": [],
    "removed": []
  }
};
