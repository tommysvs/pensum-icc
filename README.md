# Pensum · ICC UNICAH

Aplicación web para visualizar el plan de estudio de Ingeniería en Ciencias de la Computación (ICC) de UNICAH y dar seguimiento al progreso académico: avance de carrera, promedio general, clases por cursar, historial por año y periodo, y relaciones entre prerrequisitos.

## Tecnologías

- React 19
- TypeScript
- Vite
- Less

## Páginas

### Inicio

Dashboard general con el resumen académico:

- **Indicadores**: promedio académico, avance de carrera (clases aprobadas sobre el total del pensum), periodos cursados y mejor año por promedio.
- **Clases por cursar**: agrupa las clases en _Cursando_, _Disponibles para matricular_ y _Bloqueadas_, indicando qué prerrequisitos faltan en cada clase bloqueada.
- **Mapa del pensum**: cuadrícula por bloque con el estado de cada clase (aprobada, cursando, pendiente); al pasar el mouse muestra código, nombre, bloque, estado y nota.
- **Clases aprobadas por año**: gráfico de barras con tooltip de aprobadas, reprobadas y promedio de cada año.

### Plan de estudio

- Clases organizadas por bloque con código, créditos, nombre, nota y año-periodo.
- Color según estado: aprobado, suficiencia, reprobado, cursando o pendiente.
- Al pasar el mouse sobre una clase se resaltan sus prerrequisitos y las clases que habilita.
- Bloques especiales (`OTR.`, `CPG.`, `SEM.`) colapsables.

### Progreso académico

- Línea de tiempo por año y por periodo, expandible.
- Cada fila muestra clases aprobadas, reprobadas, promedio y créditos.
- Incluye los intentos anteriores registrados en el historial de notas de cada clase.

## Reglas de cálculo

- **Pensum**: el avance y las clases por cursar solo consideran los bloques regulares; se excluyen `OTR.`, `CPG.`, `SEM.` y `XIII`.
- **Promedio general**: promedia todas las notas registradas, incluidos los intentos del historial, excluyendo los bloques `XIII`, `CPG.` y `SEM.`.
- **Créditos por periodo**: no suman las clases aprobadas por suficiencia.
- **Fecha de actualización**: se toma del último commit que modificó `src/data/study-program-data.json` al momento del build.

## Datos

Todo el contenido proviene de [src/data/study-program-data.json](src/data/study-program-data.json). Cada bloque contiene sus clases con esta forma:

```json
{
  "code": "IF112",
  "name": "Introducción a las Ciencias de la Computación",
  "credits": 4,
  "requisites": [],
  "status": "Aprobado",
  "grade": 93,
  "period": "I",
  "year": 2015,
  "gradeHistory": [{ "grade": 50, "year": 2014, "period": "III", "status": "Reprobado" }]
}
```

- `status`: `Aprobado`, `Suficiencia`, `Reprobado`, `Cursando` o `Pendiente`.
- `requisites`: códigos de las clases requeridas.
- `grade`, `period`, `year` y `gradeHistory` son opcionales.

Los datos del sitio (título, autor, enlaces y año de inicio) están en [src/data/site.ts](src/data/site.ts).