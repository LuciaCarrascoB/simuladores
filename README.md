# 🌱 Campo Abierto · Simuladores de FP Agraria

Simuladores interactivos y libres para los ciclos de Grado Medio de la familia Agraria:

- **Técnico en Producción Agroecológica**
- **Técnico en Aprovechamiento y Conservación del Medio Natural**

Organizados por ciclo y por módulo formativo. Funcionan en ordenador y en móvil.

## ¿Cómo está organizado?

```
index.html                 ← la página principal (no hace falta tocarla)
datos.js                   ← la LISTA de simuladores (aquí se añaden)
plantilla-simulador.html   ← plantilla opcional para nuevos simuladores
simuladores/
  agroecologica/0404-.../  ← una carpeta por módulo
  medio-natural/0836-.../
  comunes/...              ← módulos comunes a los dos ciclos
LICENSE                    ← licencia CC BY-SA 4.0
```

## Añadir un simulador

1. Sube el archivo `.html` a la carpeta de su módulo dentro de `simuladores/`.
2. Abre `datos.js`, copia un bloque `{ ... }` de la lista `SIMULADORES` y cambia título, descripción, ciclo, módulo y enlace.
3. Guarda (*Commit changes*). En un par de minutos aparece en la web.

## Licencia

Creado por Lucía Carrasco Blázquez. Licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es):
puedes usar, copiar y adaptar estos simuladores citando la autoría y compartiendo con la misma licencia.
