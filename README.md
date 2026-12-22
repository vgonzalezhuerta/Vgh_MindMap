# MindMap

App propia al estilo de Obsidian: documentas conceptos en archivos Markdown, los enlazas con `[[Nombre]]` y los ves
como un **mapa de bolas**, uno por nota y otro global.

**La app se publica aquí. Las notas viven en una carpeta tuya, nunca en este repositorio.** Si ya tienes una bóveda
de Obsidian, puedes abrir esa misma carpeta.

## Publicar

1. Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
2. En un par de minutos: `https://<usuario>.github.io/<repositorio>/`

## Usar

Ábrela en **Chrome o Edge** (escritorio o Android) y elige la carpeta de tus notas; puede ser una de Google Drive.
La app la recuerda, se puede instalar y se abre sin conexión.

- **Enlazar**: `[[Nota]]`, `[[Nota|otro texto]]`, `[[Nota#Sección]]`, `[[Carpeta/Nota]]` o `[texto](ruta/nota.md)`.
  Al escribir `[[` aparecen sugerencias. Se puede enlazar una nota que aún no existe: sale con borde discontinuo y se
  crea al pulsarla.
- **Etiquetas**: `#etiqueta` en el texto o `tags:` en la cabecera. Buscar `#etiqueta` lista sus notas.
- **Imágenes y adjuntos** de la carpeta: `![[foto.png]]`, `[[documento.pdf]]`.
- **Mapa de la nota**: sus relaciones hasta distancia 1, 2 o 3, con la lista de notas que la enlazan debajo.
- **Mapa global**: todas las notas. El tamaño de la bola es su número de relaciones y el color, su carpeta (pulsa la
  leyenda para resaltar una). En el móvil, un toque resalta los vecinos y el segundo abre.
- **Renombrar o mover** actualiza los enlaces de las demás notas. **Borrar** mueve la nota a `papelera/`.

Se guarda solo. Si una nota cambió en otro dispositivo mientras la editabas, se conserva lo del disco y tu versión queda
al lado como «Nota (conflicto …).md».
