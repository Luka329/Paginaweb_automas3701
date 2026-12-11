const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">
      <rect width="800" height="420" fill="#131722"/>
      <rect x="24" y="24" width="752" height="372" rx="12" fill="#181d2a" stroke="#2b3348" stroke-width="2"/>
      <text x="400" y="195" fill="#f59e0b" font-family="monospace" font-size="22" text-anchor="middle">LENGUAJES Y AUTÓMATAS II</text>
      <text x="400" y="230" fill="#94a3b8" font-family="monospace" font-size="14" text-anchor="middle">Esquema técnico / Recurso visual de compiladores</text>
    </svg>
  `);

const CATALOGO_DATOS = [
  // =========================================================================
  // 1. ANALIZADOR LÉXICO
  // =========================================================================
  {
    id: "lexico",
    fase: "FASE 01 · FRONT-END",
    codigoCorto: "LEXER / AFD",
    titulo: "Analizador Léxico",
    descripcion:
      "Escaneo de flujo de caracteres, reconocimiento de patrones mediante expresiones regulares, autómatas finitos deterministas (AFD) y generación de tokens.",
    snippet: `Entrada:  total = precio * 1.16;\nTokens:   [ID:"total"] [OP:"="] [ID:"precio"] [OP:"*"] [FLOAT:"1.16"] [SEP:";"]`,
    placa: {
      resumen:
        "El analizador léxico (scanner) constituye la primera etapa del compilador. Lee el código fuente carácter por carácter, descarta espacios en blanco y comentarios, y agrupa los lexemas válidos en unidades significativas llamadas tokens.",
      entradasSalidas: [
        "Entrada: Flujo bruto de caracteres ASCII/UTF-8 del archivo fuente.",
        "Salida: Secuencia lineal de pares <componente_léxico, atributo> enviados al parser.",
        "Interacción: Registra identificadores iniciales en la Tabla de Símbolos."
      ],
      algoritmos: [
        "Conversión de Expresión Regular → AFN (Construcción de Thompson).",
        "Determinización AFN → AFD (Construcción de Subconjuntos).",
        "Minimización de estados de AFD (Algoritmo de Hopcroft)."
      ],
      ejemploCodigo: `// Reglas léxicas estilo Flex\nDIGITO    [0-9]\nLETRA     [a-zA-Z_]\nID        {LETRA}({LETRA}|{DIGITO})*\nNUMERO    {DIGITO}+(\\.{DIGITO}+)?\n\n{ID}      { return TOKEN_ID; }\n{NUMERO}  { return TOKEN_NUM; }\n[ \\t\\n]+  { /* ignorar delimitadores */ }`
    },
    video: [
      {
        titulo: "Análisis Léxico y Expresiones Regulares en Compiladores",
        descripcion: "Funcionamiento del escáner, definición de tokens, lexemas y autómatas finitos aplicados al reconocimiento léxico.",
        embedUrl: "https://www.youtube.com/embed/BmeQDeABaYs?si=1M3QZi0NNwJjAr4-",
        duracion: "14:20"
      },
      {
        titulo: "De Expresiones Regulares a Autómatas Finitos (Thompson y Subconjuntos)",
        descripcion: "Construcción paso a paso de autómatas para implementar un analizador léxico determinista.",
        embedUrl: "https://www.youtube.com/embed/fnpgcR6nFE0?si=cn_5ANpPzP4M29SF",
        duracion: "18:45"
      }
    ],
    infografia: [
      {
        titulo: "Flujo de Tokenización: Fuente → Lexema → Token",
        descripcion: "Diagrama estructural que ilustra cómo un AFD transita entre estados para validar identificadores, operadores y constantes.",
        imagen: "pdfs/lexico.jpeg",
        etiqueta: "Diagrama AFD"
      }
    ],
    practicas: [
      {
        titulo: "Práctica 01: Escáner Léxico en Python con Expresiones Regulares",
        descripcion: "Implementa un tokenizador capaz de clasificar palabras reservadas, identificadores, enteros, flotantes y detectar caracteres ilegales.",
        codigo: `import re\n\nTOKENS = [\n    ('NUM', r'\\d+(\\.\\d+)?'),\n    ('ID',  r'[a-zA-Z_][a-zA-Z0-9_]*'),\n    ('OP',  r'[=+\\-*/]'),\n    ('SKIP', r'[ \\t]+'),\n    ('ERR', r'.')\n]\n\nfor m in re.finditer('|'.join(f'(?P<{n}>{p})' for n, p in TOKENS), 'x = 45 + y'):\n    if m.lastgroup != 'SKIP':\n        print(m.lastgroup, '->', m.group())`
      },
      {
        titulo: "Práctica 02: Especificación de Tokens con JFlex",
        descripcion: "Definición de reglas léxicas en Java/JFlex para reconocer comentarios multilínea, literales de cadena y operadores relacionales.",
        codigo: `%%\n%class Lexer\n%unicode\n%line\n%column\n%%\n"if"|"else"|"while" { System.out.println("RESERVADA: " + yytext()); }\n[0-9]+              { System.out.println("ENTERO: " + yytext()); }\n[a-zA-Z_][a-zA-Z0-9_]* { System.out.println("ID: " + yytext()); }`
      }
    ],
    pdfs: [
      {
        titulo: "Guía Teórica: Análisis Léxico y Autómatas Finitos",
        descripcion: "Apuntes completos sobre lexemas, patrones, manejo de búfer doble y recuperación de errores léxicos.",
        archivo: "pdfs/manual.pdf",
        paginas: "18 págs."
      }
    ],
    audio: [
      {
        titulo: "Cápsula de Estudio 01: Diferencia entre Token, Patrón y Lexema",
        descripcion: "Explicación auditiva rápida para repaso antes de evaluación sobre el funcionamiento del scanner.",
        archivo: "audios/lexico.m4a",
        duracion: "04:15"
      }
    ],
    aplicaciones: [
      {
        titulo: "Resaltado de Sintaxis en Editores de Código (VS Code / Monaco)",
        descripcion: "Los analizadores léxicos incrementales clasifican tokens en tiempo real para colorear palabras clave, cadenas y errores.",
        entorno: "IDEs & Editores"
      },
      {
        titulo: "Analizadores de Protocolos y Comandos en Sistemas Embebidos",
        descripcion: "Decodificación rápida de tramas UART/Serial mediante máquinas de estados finitos sin sobrecargar la memoria RAM.",
        entorno: "Sistemas Embebidos"
      }
    ]
  },

  // =========================================================================
  // 2. ANALIZADOR SINTÁCTICO
  // =========================================================================
  {
    id: "sintactico",
    fase: "FASE 02 · FRONT-END",
    codigoCorto: "PARSER / AST",
    titulo: "Analizador Sintáctico",
    descripcion:
      "Validación de estructura gramatical mediante Gramáticas Libres de Contexto (GLC), derivaciones, tablas LL(1)/LR y construcción de árboles sintácticos (AST).",
    snippet: `Gramática: E -> E + T | T\n           T -> T * F | F\nAST:       [=] -> (resultado, [+] -> (a, [*] -> (b, c)))`,
    placa: {
      resumen:
        "El analizador sintáctico (parser) recibe el flujo de tokens del léxico y verifica que cumplan con las reglas de una Gramática Libre de Contexto (GLC), construyendo un Árbol de Sintaxis Concreta o Abstracta (AST).",
      entradasSalidas: [
        "Entrada: Flujo de tokens validados por el analizador léxico.",
        "Salida: Árbol de Sintaxis Abstracta (AST) jerárquico o reporte de error sintáctico.",
        "Control: Detecta paréntesis desbalanceados, operadores consecutivos y sentencias incompletas."
      ],
      algoritmos: [
        "Análisis Descendente Predictivo Recursivo y LL(1) con conjuntos FIRST y FOLLOW.",
        "Análisis Ascendente Shift-Reduce (SLR, LALR(1), LR(1)) mediante autómata de pila.",
        "Eliminación de recursividad por la izquierda y factorización izquierda."
      ],
      ejemploCodigo: `// Gramática LL(1) sin recursividad izquierda\nE  -> T E'\nE' -> + T E' | - T E' | ε\nT  -> F T'\nT' -> * F T' | / F T' | ε\nF  -> ( E ) | id | num`
    },
    video: [
      {
        titulo: "Análisis Sintáctico Descendente y Ascendente (LL vs LR)",
        descripcion: "Comparativa entre parsers predictivos LL(1) y analizadores shift-reduce LR con ejemplos de derivación.",
        embedUrl: "https://www.youtube.com/embed/meYcjL4OlO0?si=8b8rRV6EJ87WXwjX",
        duracion: "16:10"
      },
      {
        titulo: "Construcción de Árboles de Sintaxis Abstracta (AST)",
        descripcion: "Cómo transformar reglas gramaticales y precedencia de operadores en nodos jerárquicos de un AST.",
        embedUrl: "https://www.youtube.com/embed/videoseries?si=WCragl4GFgcXFK3p&amp;list=PLiWRH3aE37VL_B5MEcDAPMeWkQVXFSVjK",
        duracion: "21:05"
      }
    ],
    infografia: [
      {
        titulo: "Árbol de Derivación vs. Árbol de Sintaxis Abstracta (AST)",
        descripcion: "Diferencia estructural entre conservar todos los símbolos no terminales frente a una representación compacta enfocada en operadores.",
        imagen: "pdfs/sintactico.png",
        etiqueta: "Jerarquía AST"
      }
    ],
    practicas: [
      {
        titulo: "Práctica 03: Parser Descendente Recursivo para Expresiones",
        descripcion: "Implementación en Python de un analizador sintáctico que respeta precedencia de multiplicación sobre suma y paréntesis anidados.",
        codigo: `class NodoAST:\n    def __init__(self, op, izq=None, der=None):\n        self.op, self.izq, self.der = op, izq, der\n\n# Precedencia: + y - en nivel superior; * y / en nivel profundo\n# Garantiza que a + b * c evalúe primero (b * c)`
      },
      {
        titulo: "Práctica 04: Cálculo de Conjuntos FIRST y FOLLOW",
        descripcion: "Ejercicio guiado para construir la tabla de análisis sintáctico predictivo LL(1) y detectar conflictos.",
        codigo: `Regla: S -> A B c\nFIRST(A) = { a, ε }\nFIRST(B) = { b }\nEntonces FIRST(S) = { a, b }`
      }
    ],
    pdfs: [
      {
        titulo: "Guía de Gramáticas Libres de Contexto y Parsing LL(1)/LR",
        descripcion: "Procedimientos formales para eliminar ambigüedad, recursividad izquierda y construir tablas sintácticas.",
        archivo: "pdfs/manual.pdf",
        paginas: "24 págs."
      }
    ],
    audio: [
      {
        titulo: "Cápsula de Estudio 02: Precedencia, Asociatividad y Árboles AST",
        descripcion: "Resumen auditivo sobre cómo evitar gramáticas ambiguas en expresiones aritméticas.",
        archivo: "audios/sintactico.m4a",
        duracion: "05:02"
      }
    ],
    aplicaciones: [
      {
        titulo: "Generadores de Parsers (ANTLR, Bison, Yacc)",
        descripcion: "Herramientas industriales que generan código fuente de analizadores sintácticos a partir de archivos de gramática formal.",
        entorno: "Ingeniería de Lenguajes"
      },
      {
        titulo: "Motores de Consultas SQL y Validadores JSON/XML",
        descripcion: "Verificación estructural de consultas y documentos anidados antes de ejecutar planes de acceso a datos.",
        entorno: "Bases de Datos & Web"
      }
    ]
  },

  // =========================================================================
  // 3. ANALIZADOR SEMÁNTICO
  // =========================================================================
  {
    id: "semantico",
    fase: "FASE 03 · FRONT-END",
    codigoCorto: "TIPOS / SYMTAB",
    titulo: "Analizador Semántico",
    descripcion:
      "Comprobación de coherencia lógica y de tipos, gestión de la Tabla de Símbolos, resolución de ámbitos (scope) y Gramáticas Atribuidas.",
    snippet: `int x = 10;\nfloat y = x + 2.5;  // Coerción implícita: int -> float (VÁLIDO)\n100 = x;            // Error Semántico: Violación de L-Value`,
    placa: {
      resumen:
        "El analizador semántico asegura que el programa tenga sentido lógico según las reglas del lenguaje. Utiliza el AST y la Tabla de Símbolos para verificar declaraciones previas, compatibilidad de tipos y reglas de alcance.",
      entradasSalidas: [
        "Entrada: Árbol de Sintaxis Abstracta (AST) + Tabla de Símbolos.",
        "Salida: AST decorado con anotaciones de tipo o reporte de errores semánticos.",
        "Validaciones clave: L-Value en asignaciones, número/tipo de argumentos en funciones y ámbito."
      ],
      algoritmos: [
        "Gramáticas Atribuidas: Evaluación de atributos sintetizados y heredados.",
        "Tabla de Símbolos jerárquica (encadenamiento de ámbitos locales y globales).",
        "Inferencia de tipos y promoción/coerción numérica segura."
      ],
      ejemploCodigo: `// Entrada en Tabla de Símbolos\n{\n  nombre: "contador",\n  categoria: "variable",\n  tipo: "int",\n  ambito: "local_main",\n  offset: "0x0004"\n}`
    },
    video: [
      {
        titulo: "Análisis Semántico, Tabla de Símbolos y Verificación de Tipos",
        descripcion: "Cómo el compilador detecta variables no declaradas, incompatibilidad de tipos y errores de alcance.",
        embedUrl: "https://www.youtube.com/embed/Sq6bNP3VGT8?si=iSrvuVFsN1XZVcM9",
        duracion: "15:40"
      }
    ],
    infografia: [
      {
        titulo: "Arquitectura de la Tabla de Símbolos y Ámbitos Anidados",
        descripcion: "Representación visual del almacenamiento de metadatos: identificador, tipo, dirección relativa y visibilidad.",
        imagen: "pdfs/semantico.webp",
        etiqueta: "Tabla de Símbolos"
      }
    ],
    practicas: [
      {
        titulo: "Práctica 05: Validador de Tipos y L-Values con Pila Semántica",
        descripcion: "Implementación de reglas semánticas para impedir asignaciones a literales y validar compatibilidad entre int, float y string.",
        codigo: `def verificar_asignacion(izq, tipo_izq, tipo_der):\n    if izq.isdigit():\n        raise SemanticError(f"Violación L-Value: '{izq}' es constante")\n    if tipo_izq == 'int' and tipo_der == 'string':\n        raise SemanticError("Incompatibilidad: no se puede asignar string a int")\n    return True`
      }
    ],
    pdfs: [
      {
        titulo: "Análisis Semántico y Gramáticas Atribuidas",
        descripcion: "Reglas de inferencia de tipos, comprobación de expresiones y diseño de tablas de símbolos con tablas hash.",
        archivo: "pdfs/manual.pdf",
        paginas: "16 págs."
      }
    ],
    audio: [
      {
        titulo: "Cápsula de Estudio 03: El Papel de la Tabla de Símbolos",
        descripcion: "Por qué la tabla de símbolos actúa como el directorio centralizado durante todo el proceso de compilación.",
        archivo: "audios/semantico.m4a",
        duracion: "03:50"
      }
    ],
    aplicaciones: [
      {
        titulo: "Verificadores Estáticos de Tipos (TypeScript, Mypy, Rust Borrow Checker)",
        descripcion: "Prevención de fallos en tiempo de ejecución mediante análisis semántico estricto antes de generar código.",
        entorno: "Desarrollo Seguro"
      }
    ]
  },

  // =========================================================================
  // 4. CÓDIGO INTERMEDIO
  // =========================================================================
  {
    id: "intermedio",
    fase: "FASE 04 · MIDDLE-END",
    codigoCorto: "3AC / CUÁDRUPLAS",
    titulo: "Código Intermedio",
    descripcion:
      "Traducción del AST decorado a una representación independiente de la arquitectura destino: Código de Tres Direcciones (3AC), cuádruplas, triples y notación polaca.",
    snippet: `Fuente:  x = a + b * c;\n3AC:     t1 = b * c\n         t2 = a + t1\n         x  = t2`,
    placa: {
      resumen:
        "El código intermedio actúa como puente entre el Front-End (dependiente del lenguaje fuente) y el Back-End (dependiente del procesador). Facilita la portabilidad y permite aplicar optimizaciones independientes de la máquina.",
      entradasSalidas: [
        "Entrada: AST verificado semánticamente y Tabla de Símbolos.",
        "Salida: Secuencia lineal de instrucciones simples (máximo un operador por instrucción).",
        "Ventaja: Permite soportar N lenguajes y M arquitecturas con N + M módulos en lugar de N × M."
      ],
      algoritmos: [
        "Generación de Código de Tres Direcciones (3AC) mediante recorrido postorden del AST.",
        "Representación tabular mediante Cuádruplas (operador, arg1, arg2, resultado) y Triples.",
        "Generación de saltos condicionales y etiquetas para estructuras if-else y ciclos while/for."
      ],
      ejemploCodigo: `// Cuádruplas para: total = (a + b) * c\n# | Operador | Arg1 | Arg2 | Resultado\n--+----------+------+------+----------\n0 |    +     |  a   |  b   |    t1\n1 |    *     |  t1  |  c   |    t2\n2 |    =     |  t2  |  -   |   total`
    },
    video: [
      {
        titulo: "Generación de Código Intermedio: Tres Direcciones y Cuádruplas",
        descripcion: "Conversión de expresiones aritméticas y estructuras de control a instrucciones temporales t1, t2, t3.",
        embedUrl: "https://www.youtube.com/embed/-8CbjWy0PE4?si=3drbHHyQ1pYXlPNz",
        duracion: "17:30"
      }
    ],
    infografia: [
      {
        titulo: "Representaciones Intermedias: AST, Postfija y Cuádruplas 3AC",
        descripcion: "Comparación visual entre árbol sintáctico, notación polaca inversa y tabla de cuádruplas.",
        imagen: "pdfs/codigointer.webp",
        etiqueta: "Formato 3AC"
      }
    ],
    practicas: [
      {
        titulo: "Práctica 06: Generador de Cuádruplas 3AC en Python",
        descripcion: "Recorrido recursivo de un AST para emitir variables temporales secuenciales y construir la tabla de cuádruplas.",
        codigo: `temp_count = 0\ndef nuevo_temp():\n    global temp_count\n    temp_count += 1\n    return f"t{temp_count}"\n\n# Ejemplo salida: ('*', 'b', 'c', 't1'), ('+', 'a', 't1', 't2')`
      }
    ],
    pdfs: [
      {
        titulo: "Código Intermedio: Tres Direcciones, Cuádruplas y Triples",
        descripcion: "Traducción dirigida por sintaxis de asignaciones, arreglos y flujo de control.",
        archivo: "pdfs/manual.pdf",
        paginas: "15 págs."
      }
    ],
    audio: [
      {
        titulo: "Cápsula de Estudio 04: ¿Por qué usar Código de Tres Direcciones?",
        descripcion: "Ventajas de desacoplar el lenguaje de alto nivel de la arquitectura física del procesador.",
        archivo: "audios/codigoi.m4a",
        duracion: "04:10"
      }
    ],
    aplicaciones: [
      {
        titulo: "LLVM IR y Bytecode de la JVM / WebAssembly",
        descripcion: "Representaciones intermedias reales utilizadas por Clang, Rust, Java y navegadores modernos para portabilidad y optimización.",
        entorno: "Compiladores Modernos"
      }
    ]
  },

  // =========================================================================
  // 5. OPTIMIZACIÓN DE CÓDIGO
  // =========================================================================
  {
    id: "optimizacion",
    fase: "FASE 05 · MIDDLE-END",
    codigoCorto: "OPT / CFG",
    titulo: "Optimización de Código",
    descripcion:
      "Transformación del código intermedio para reducir tiempo de ejecución, consumo de memoria y energía sin alterar la semántica del programa.",
    snippet: `Antes:   x = 4 * 8;   y = x + 0;   z = a * 2;\nDespués: x = 32;      y = x;       z = a << 1;  // Folding + Reducción de fuerza`,
    placa: {
      resumen:
        "La optimización busca mejorar el rendimiento del programa resultante equilibrando el costo de compilación (tiempo de CPU/análisis) frente a la ganancia real en ejecución, respetando siempre la equivalencia semántica.",
      entradasSalidas: [
        "Entrada: Código intermedio (3AC) dividido en Bloques Básicos y Grafos de Flujo (CFG).",
        "Salida: Código intermedio depurado, más rápido y compacto.",
        "Criterio esencial: Preservación estricta del comportamiento observable del programa."
      ],
      algoritmos: [
        "Plegado y Propagación de Constantes (Constant Folding & Propagation).",
        "Eliminación de Subexpresiones Comunes (CSE) y Código Muerto (Dead Code Elimination).",
        "Optimización de Bucles: Movimiento de código invariante (LICM) y Reducción de Fuerza."
      ],
      ejemploCodigo: `// Movimiento de código invariante fuera de bucle (LICM)\n// ANTES:\nfor (int i = 0; i < n; i++) {\n    total += i * (base * impuesto); // (base * impuesto) no cambia\n}\n// DESPUÉS:\nfactor = base * impuesto;\nfor (int i = 0; i < n; i++) {\n    total += i * factor;\n}`
    },
    video: [
      {
        titulo: "Técnicas de Optimización en Compiladores: Locales y de Bucles",
        descripcion: "Explicación práctica de constant folding, propagación de copias, dead code elimination y optimización de ciclos.",
        embedUrl: "https://www.youtube.com/embed/J5zTn01nkqg?si=da80W3z4cv4PnGp5",
        duracion: "19:15"
      }
    ],
    infografia: [
      {
        titulo: "Compromiso Costo de Compilación vs. Rendimiento (-O0 a -O3)",
        descripcion: "Comparativa de niveles de optimización, impacto en uso de CPU/nube y criterios de mejora de código.",
        imagen: "pdfs/opti.webp",
        etiqueta: "Criterios & Costos"
      }
    ],
    practicas: [
      {
        titulo: "Práctica 07: Optimizador de Cuádruplas (Plegado y Código Muerto)",
        descripcion: "Script que detecta operaciones entre constantes literales en cuádruplas 3AC y las resuelve en tiempo de compilación.",
        codigo: `def plegar_constante(op, arg1, arg2):\n    if arg1.isdigit() and arg2.isdigit():\n        a, b = int(arg1), int(arg2)\n        if op == '+': return str(a + b)\n        if op == '*': return str(a * b)\n    return None`
      }
    ],
    pdfs: [
      {
        titulo: "Costo de Ejecución de Optimización y Criterios de Mejora",
        descripcion: "Documento técnico sobre análisis costo-beneficio, impacto en servidores cloud y técnicas de optimización.",
        archivo: "pdfs/manual.pdf",
        paginas: "14 págs."
      }
    ],
    audio: [
      {
        titulo: "Cápsula de Estudio 05: Criterios para Mejorar el Código y Costos",
        descripcion: "Análisis de cuándo conviene aplicar optimizaciones agresivas y cómo impactan en el rendimiento.",
        archivo: "audios/optimizacion.m4a",
        duracion: "04:45"
      }
    ],
    aplicaciones: [
      {
        titulo: "Compiladores GCC / Clang (-O2, -O3, -Os)",
        descripcion: "Perfiles de optimización para equilibrar velocidad máxima en servidores o tamaño mínimo en microcontroladores.",
        entorno: "Sistemas & Cloud"
      }
    ]
  },

  // =========================================================================
  // 6. CÓDIGO OBJETO
  // =========================================================================
  {
    id: "objeto",
    fase: "FASE 06 · BACK-END",
    codigoCorto: "ASM / BINARIO",
    titulo: "Código Objeto",
    descripcion:
      "Traducción final hacia lenguaje ensamblador o código máquina específico de la arquitectura, asignación de registros y gestión de memoria.",
    snippet: `3AC:  t1 = a + b\nASM:  MOVF a, W      ; Cargar 'a' en acumulador W\n      ADDWF b, W     ; Sumar 'b' con W\n      MOVWF t1       ; Guardar resultado en t1`,
    placa: {
      resumen:
        "La generación de código objeto es la fase final del compilador. Convierte el código intermedio optimizado en instrucciones nativas del procesador destino (x86, ARM, PIC16), asignando registros físicos y resolviendo direcciones.",
      entradasSalidas: [
        "Entrada: Código intermedio optimizado y Tabla de Símbolos con offsets.",
        "Salida: Código ensamblador (.asm) o módulo objeto reubicable (.o / .obj / .hex).",
        "Restricción: Limitado por el conjunto de instrucciones (ISA) y registros del hardware."
      ],
      algoritmos: [
        "Selección de instrucciones mediante recubrimiento de árboles (Tree Tiling).",
        "Asignación de registros mediante Coloración de Grafos de Interferencia.",
        "Planificación de instrucciones (Instruction Scheduling) para evitar paradas de pipeline."
      ],
      ejemploCodigo: `; Código ensamblador generado para arquitectura tipo PIC16\n    BSF   STATUS, RP0   ; Banco 1\n    CLRF  TRISC         ; Puerto C como salida\n    BCF   STATUS, RP0   ; Banco 0\n    MOVLW 0x0A          ; Cargar literal 10 en W\n    MOVWF PORTC         ; Enviar valor a salida física`
    },
    video: [
      {
        titulo: "Generación de Código Objeto y Asignación de Registros",
        descripcion: "Cómo el Back-End mapea variables temporales a registros reales de CPU y genera ensamblador.",
        embedUrl: "https://www.youtube.com/embed/oKKeE4S2Fjk?si=TiCpVCe4esJgKw_P",
        duracion: "16:50"
      }
    ],
    infografia: [
      {
        titulo: "De Cuádruplas 3AC a Ensamblador y Código Máquina",
        descripcion: "Esquema del Back-End: selección de instrucciones, asignación de registros y enlazado (Linker).",
        imagen: "pdfs/cobjeto.webp",
        etiqueta: "Back-End & ISA"
      }
    ],
    practicas: [
      {
        titulo: "Práctica 08: Traductor de Cuádruplas 3AC a Ensamblador Simulado",
        descripcion: "Genera instrucciones LOAD, ADD, MUL y STORE a partir de una tabla de cuádruplas usando un acumulador.",
        codigo: `def emitir_asm(op, arg1, arg2, res):\n    asm = [f"LOAD  R1, {arg1}"]\n    if op == '+': asm.append(f"ADD   R1, {arg2}")\n    if op == '*': asm.append(f"MUL   R1, {arg2}")\n    asm.append(f"STORE {res}, R1")\n    return "\\n".join(asm)`
      }
    ],
    pdfs: [
      {
        titulo: "Generación de Código Objeto, Registros y Arquitectura ISA",
        descripcion: "Mapeo de memoria, registros acumuladores, enlazadores y cargadores.",
        archivo: "pdfs/manual.pdf",
        paginas: "17 págs."
      }
    ],
    audio: [
      {
        titulo: "Cápsula de Estudio 06: Asignación de Registros y Código Máquina",
        descripcion: "Resumen sobre el cierre del ciclo de compilación y la generación de binarios ejecutables.",
        archivo: "audios/cobjeto.m4a",
        duracion: "04:20"
      }
    ],
    aplicaciones: [
      {
        titulo: "Compilación Cruzada para Microcontroladores (PIC16 / ARM Cortex / ESP32)",
        descripcion: "Generación de archivos .hex y binarios optimizados desde una PC hacia hardware embebido con recursos limitados.",
        entorno: "Microcontroladores & IoT"
      }
    ]
  }
];

// =========================================================================
// ESTADO DE LA APLICACIÓN
// =========================================================================
const estadoApp = {
  categoriaActivaId: null,
  formatoActivo: "placa",
  textoBusqueda: ""
};

// =========================================================================
// REFERENCIAS AL DOM
// =========================================================================
const nivel1View = document.getElementById("nivel1View");
const nivel2View = document.getElementById("nivel2View");
const gridCategorias = document.getElementById("gridCategorias");
const categoryBanner = document.getElementById("categoryBanner");
const breadcrumbPath = document.getElementById("breadcrumbPath");
const gridRecursos = document.getElementById("gridRecursos");
const contadorResultados = document.getElementById("contadorResultados");
const inputBuscador = document.getElementById("inputBuscador");
const btnLimpiarBusqueda = document.getElementById("btnLimpiarBusqueda");
const btnVolver = document.getElementById("btnVolver");
const btnHomeLogo = document.getElementById("btnHomeLogo");
const formatTabs = document.querySelectorAll(".format-tab");

const modalPreview = document.getElementById("modalPreview");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");

// =========================================================================
// RENDERIZADO NIVEL 1: TARJETAS DE LOS 6 TEMAS PRINCIPALES
// =========================================================================
function renderizarNivel1() {
  gridCategorias.innerHTML = CATALOGO_DATOS.map((cat) => {
    const totalItems =
      1 +
      cat.video.length +
      cat.infografia.length +
      cat.practicas.length +
      cat.pdfs.length +
      cat.audio.length +
      cat.aplicaciones.length;

    return `
      <article class="cat-card" data-id="${cat.id}" tabindex="0" role="button">
        <div>
          <div class="cat-top">
            <span class="cat-phase">${cat.fase}</span>
            <span class="cat-icon">${cat.codigoCorto}</span>
          </div>
          <h3>${cat.titulo}</h3>
          <p>${cat.descripcion}</p>
          <div class="cat-code-preview">${escapeHtml(cat.snippet)}</div>
        </div>
        <div class="cat-footer">
          <span>${totalItems} recursos · 7 formatos</span>
          <span class="cat-cta">Explorar módulo →</span>
        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll(".cat-card").forEach((card) => {
    card.addEventListener("click", () => abrirCategoria(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        abrirCategoria(card.dataset.id);
      }
    });
  });
}

// =========================================================================
// NAVEGACIÓN ENTRE NIVEL 1 Y NIVEL 2/3
// =========================================================================
function abrirCategoria(categoriaId) {
  estadoApp.categoriaActivaId = categoriaId;
  estadoApp.formatoActivo = "placa";
  estadoApp.textoBusqueda = "";
  inputBuscador.value = "";
  btnLimpiarBusqueda.classList.add("hidden");

  actualizarTabsActivas();

  const cat = CATALOGO_DATOS.find((item) => item.id === categoriaId);
  if (!cat) return;

  breadcrumbPath.innerHTML = `Inicio / <span>${cat.titulo}</span>`;
  categoryBanner.innerHTML = `
    <span class="tag-mono">${cat.fase} · ${cat.codigoCorto}</span>
    <h2>${cat.titulo}</h2>
    <p>${cat.descripcion}</p>
  `;

  nivel1View.classList.add("hidden");
  nivel2View.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  renderizarNivel3();
}

function volverAlInicio() {
  estadoApp.categoriaActivaId = null;
  nivel2View.classList.add("hidden");
  nivel1View.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function actualizarTabsActivas() {
  formatTabs.forEach((tab) => {
    if (tab.dataset.format === estadoApp.formatoActivo) {
      tab.classList.add("active");
    } else {
      tab.classList.remove("active");
    }
  });
}

// =========================================================================
// RENDERIZADO NIVEL 3: GRID-CARDS SEGÚN FORMATO Y BÚSQUEDA
// =========================================================================
function renderizarNivel3() {
  const cat = CATALOGO_DATOS.find((item) => item.id === estadoApp.categoriaActivaId);
  if (!cat) return;

  const formato = estadoApp.formatoActivo;
  const filtro = estadoApp.textoBusqueda.trim().toLowerCase();

  // Caso especial: Placa / Vista General
  if (formato === "placa") {
    const p = cat.placa;
    const textoCompleto = `${cat.titulo} ${p.resumen} ${p.entradasSalidas.join(" ")} ${p.algoritmos.join(" ")} ${p.ejemploCodigo}`.toLowerCase();

    if (filtro && !textoCompleto.includes(filtro)) {
      contadorResultados.textContent = "0 coincidencias";
      gridRecursos.innerHTML = renderEmptyState();
      return;
    }

    contadorResultados.textContent = "Vista General · Arquitectura";
    gridRecursos.innerHTML = `
      <article class="res-card res-card-full">
        <div class="res-body">
          <div class="res-meta">
            <span class="badge-type badge-amber">PLACA TÉCNICA · ${cat.codigoCorto}</span>
            <span class="mono" style="font-size:0.78rem;color:var(--text-muted)">${cat.fase}</span>
          </div>
          <h3 class="res-title">Arquitectura Operativa: ${cat.titulo}</h3>
          <p class="res-desc">${p.resumen}</p>

          <div class="placa-grid">
            <div class="placa-box">
              <h4>// ENTRADAS, SALIDAS Y CONTROL</h4>
              <ul class="placa-list">
                ${p.entradasSalidas.map((el) => `<li>${escapeHtml(el)}</li>`).join("")}
              </ul>
            </div>
            <div class="placa-box">
              <h4>// FUNDAMENTOS Y ALGORITMOS</h4>
              <ul class="placa-list">
                ${p.algoritmos.map((el) => `<li>${escapeHtml(el)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div style="margin-top:8px;">
            <span class="tag-mono">// EJEMPLO DE REPRESENTACIÓN TÉCNICA</span>
            <pre class="code-block">${escapeHtml(p.ejemploCodigo)}</pre>
          </div>
        </div>
      </article>
    `;
    return;
  }

  // Resto de formatos: video, infografia, practicas, pdfs, audio, aplicaciones
  const listaOriginal = cat[formato] || [];
  const filtrados = listaOriginal.filter((item) => {
    if (!filtro) return true;
    const contenido = JSON.stringify(item).toLowerCase();
    return contenido.includes(filtro);
  });

  contadorResultados.textContent = `${filtrados.length} ${filtrados.length === 1 ? "recurso" : "recursos"}`;

  if (filtrados.length === 0) {
    gridRecursos.innerHTML = renderEmptyState();
    return;
  }

  gridRecursos.innerHTML = filtrados
    .map((item, idx) => renderCardPorFormato(formato, item, idx))
    .join("");

  // Eventos para ampliar infografías
  if (formato === "infografia") {
    document.querySelectorAll("[data-zoom-img]").forEach((el) => {
      el.addEventListener("click", () => {
        abrirModal(el.dataset.zoomTitle, `<img src="${el.dataset.zoomImg}" alt="${escapeHtml(el.dataset.zoomTitle)}" onerror="this.src='${FALLBACK_IMG}'" />`);
      });
    });
  }

  // Eventos para copiar código de prácticas
  if (formato === "practicas") {
    document.querySelectorAll("[data-copy-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = decodeURIComponent(btn.dataset.copyCode);
        navigator.clipboard?.writeText(code);
        const original = btn.textContent;
        btn.textContent = "✓ Código copiado";
        setTimeout(() => (btn.textContent = original), 1600);
      });
    });
  }
}

function renderCardPorFormato(formato, item) {
  switch (formato) {
    case "video":
      return `
        <article class="res-card">
          <div class="video-wrapper">
            <iframe
              src="${item.embedUrl}"
              title="${escapeHtml(item.titulo)}"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen>
            </iframe>
          </div>
          <div class="res-body">
            <div class="res-meta">
              <span class="badge-type badge-amber">VIDEO</span>
              <span class="mono" style="font-size:0.76rem;color:var(--text-muted)">${item.duracion || "HD"}</span>
            </div>
            <h3 class="res-title">${escapeHtml(item.titulo)}</h3>
            <p class="res-desc">${escapeHtml(item.descripcion)}</p>
          </div>
        </article>
      `;

    case "infografia":
      return `
        <article class="res-card">
          <img
            class="res-media-img"
            src="${item.imagen}"
            alt="${escapeHtml(item.titulo)}"
            onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
            data-zoom-img="${item.imagen}"
            data-zoom-title="${escapeHtml(item.titulo)}"
          />
          <div class="res-body">
            <div class="res-meta">
              <span class="badge-type">INFOGRAFÍA</span>
              <span class="mono" style="font-size:0.75rem;color:var(--accent-emerald)">${escapeHtml(item.etiqueta || "Esquema")}</span>
            </div>
            <h3 class="res-title">${escapeHtml(item.titulo)}</h3>
            <p class="res-desc">${escapeHtml(item.descripcion)}</p>
            <div class="res-actions">
              <button
                class="btn-action primary"
                data-zoom-img="${item.imagen}"
                data-zoom-title="${escapeHtml(item.titulo)}">
                Ampliar esquema
              </button>
            </div>
          </div>
        </article>
      `;

    case "practicas":
      return `
        <article class="res-card">
          <div class="res-body">
            <div class="res-meta">
              <span class="badge-type badge-emerald">PRÁCTICA DE LAB</span>
              <span class="mono" style="font-size:0.75rem;color:var(--text-muted)">Código fuente</span>
            </div>
            <h3 class="res-title">${escapeHtml(item.titulo)}</h3>
            <p class="res-desc">${escapeHtml(item.descripcion)}</p>
            <pre class="code-block">${escapeHtml(item.codigo)}</pre>
            <div class="res-actions">
              <button class="btn-action primary" data-copy-code="${encodeURIComponent(item.codigo)}">
                Copiar fragmento
              </button>
            </div>
          </div>
        </article>
      `;

    case "pdfs":
      return `
        <article class="res-card">
          <div class="res-body">
            <div class="res-meta">
              <span class="badge-type badge-amber">DOCUMENTO PDF</span>
              <span class="mono" style="font-size:0.75rem;color:var(--text-muted)">${escapeHtml(item.paginas || "PDF")}</span>
            </div>
            <h3 class="res-title">${escapeHtml(item.titulo)}</h3>
            <p class="res-desc">${escapeHtml(item.descripcion)}</p>
            <div class="mono" style="font-size:0.76rem;color:var(--text-muted)">Ruta local: ${escapeHtml(item.archivo)}</div>
            <div class="res-actions">
              <a class="btn-action primary" href="${item.archivo}" target="_blank" rel="noopener">
                Abrir PDF
              </a>
              <a class="btn-action" href="${item.archivo}" download>
                Descargar
              </a>
            </div>
          </div>
        </article>
      `;

    case "audio":
      return `
        <article class="res-card">
          <div class="res-body">
            <div class="res-meta">
              <span class="badge-type">AUDIO DE ESTUDIO</span>
              <span class="mono" style="font-size:0.75rem;color:var(--text-muted)">${escapeHtml(item.duracion || "M4A")}</span>
            </div>
            <h3 class="res-title">${escapeHtml(item.titulo)}</h3>
            <p class="res-desc">${escapeHtml(item.descripcion)}</p>
            <audio class="audio-player" controls preload="metadata">
              <source src="${item.archivo}" type="audio/mp4" />
              <source src="${item.archivo}" type="audio/x-m4a" />
              Tu navegador no soporta el reproductor de audio HTML5.
            </audio>
            <div class="mono" style="font-size:0.75rem;color:var(--text-muted)">Ruta local: ${escapeHtml(item.archivo)}</div>
          </div>
        </article>
      `;

    case "aplicaciones":
      return `
        <article class="res-card">
          <div class="res-body">
            <div class="res-meta">
              <span class="badge-type badge-emerald">APLICACIÓN REAL</span>
              <span class="mono" style="font-size:0.75rem;color:var(--accent-amber)">${escapeHtml(item.entorno || "Industria")}</span>
            </div>
            <h3 class="res-title">${escapeHtml(item.titulo)}</h3>
            <p class="res-desc">${escapeHtml(item.descripcion)}</p>
          </div>
        </article>
      `;

    default:
      return "";
  }
}

function renderEmptyState() {
  return `
    <div class="empty-state">
      <p class="mono" style="color:var(--accent-amber);margin-bottom:6px;">[ SIN COINCIDENCIAS ]</p>
      <p>No se encontraron recursos que coincidan con "<strong>${escapeHtml(estadoApp.textoBusqueda)}</strong>" en este formato.</p>
    </div>
  `;
}

// =========================================================================
// UTILIDADES Y EVENTOS GLOBALES
// =========================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function abrirModal(titulo, htmlContenido) {
  modalTitle.textContent = titulo;
  modalBody.innerHTML = htmlContenido;
  modalPreview.classList.remove("hidden");
}

function cerrarModal() {
  modalPreview.classList.add("hidden");
  modalBody.innerHTML = "";
}

formatTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    estadoApp.formatoActivo = tab.dataset.format;
    actualizarTabsActivas();
    renderizarNivel3();
  });
});

inputBuscador.addEventListener("input", (e) => {
  estadoApp.textoBusqueda = e.target.value;
  btnLimpiarBusqueda.classList.toggle("hidden", !estadoApp.textoBusqueda);
  renderizarNivel3();
});

btnLimpiarBusqueda.addEventListener("click", () => {
  estadoApp.textoBusqueda = "";
  inputBuscador.value = "";
  btnLimpiarBusqueda.classList.add("hidden");
  renderizarNivel3();
});

btnVolver.addEventListener("click", volverAlInicio);
btnHomeLogo.addEventListener("click", volverAlInicio);
modalClose.addEventListener("click", cerrarModal);
modalBackdrop.addEventListener("click", cerrarModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalPreview.classList.contains("hidden")) {
    cerrarModal();
  }
});

// Inicializar vista principal
renderizarNivel1();