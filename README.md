# MindMap

App propia al estilo de Obsidian: documentas conceptos en archivos Markdown, los enlazas con `[[Nombre]]` y los ves
como un **mapa de bolas**, uno por nota y otro global.

**La app se publica aquí. Las notas viven en una carpeta de tu dispositivo, nunca en este repositorio.** Si ya tienes una bóveda
de Obsidian, puedes abrir esa misma carpeta.

## Publicar

1. Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
2. En un par de minutos: `https://<usuario>.github.io/<repositorio>/`

## Usar

Ábrela en **Chrome o Edge** (escritorio o Android) y elige la carpeta de tus notas.
La app la recuerda y se abre sin conexión. Para instalarla, pulsa **Instalar** o usa «Instalar aplicación» en el menú
del navegador.

En un navegador que no puede abrir carpetas (Chrome de Android anterior a la 132) sale un **modo básico**: escribes notas,
que se guardan en ese navegador, y con «Guardar .md» las descargas. No tiene mapa ni lee tus otras notas.

### Privacidad

La app no envía nada: su política de seguridad (`Content-Security-Policy`) hace que el navegador bloquee cualquier
conexión a servidores, también las imágenes de internet, que se muestran como enlace. De GitHub solo se descarga la
propia app. Desactiva además el corrector y la traducción del navegador sobre tus notas.

Lo que la app no puede evitar es que **otro programa** sincronice la carpeta. Elige una que no esté dentro de Drive,
OneDrive, iCloud o Dropbox; en Windows y Mac, «Documentos» y «Escritorio» a menudo lo están. A cambio, sin nube no hay
copia: haz tú copias de la carpeta.

### Funciones

- **Enlazar**: `[[Nota]]`, `[[Nota|otro texto]]`, `[[Nota#Sección]]`, `[[Carpeta/Nota]]` o `[texto](ruta/nota.md)`.
  Al escribir `[[` aparecen sugerencias. Se puede enlazar una nota que aún no existe: sale con borde discontinuo y se
  crea al pulsarla.
- **Secciones**: cada `## Encabezado` de una nota se usa como si fuera una nota aparte. Sale bajo ella en la lista (pulsa el número), en el
  panel y en los mapas; se abre y se edita sola, y ✎ la renombra corrigiendo los enlaces. Así caben muchos temas en un archivo sin
  desplazarse por él. En «Filtros» del mapa se pueden ocultar.
- **Mover una sección a otra nota** (⋯ de la sección): elige la nota o escribe un nombre nuevo. Los enlaces se corrigen y se puede deshacer. Si el
  nombre nuevo es el de la sección, pasa a ser una nota entera.
- **Convertir una carpeta en un documento** (⋯ de la carpeta): cada nota pasa a ser una sección `##` con su nombre y sus encabezados bajan un
  nivel; las subcarpetas son secciones que contienen las suyas. Los enlaces se corrigen y las notas originales quedan en `.papelera/`.
- **Etiquetas**: `#etiqueta` en el texto o `tags:` en la cabecera. Buscar `#etiqueta` lista sus notas.
- **Botones de formato** al editar: encabezados, negrita, cursiva, listas, tareas, tablas, citas, código, enlaces y
  deshacer. Las imágenes que insertes o pegues se copian en `adjuntos/`.
- **Enlaces a otras apps**: el botón **🔗 Enlace** (Ctrl+K) compone el enlace por ti: página web, mapa, teléfono, WhatsApp,
  SMS o correo. Al leer, un toque abre la app; solo entonces sale del dispositivo, y solo lo que pone ese enlace. Los mapas
  se abren en Android con tu app de mapas y en el ordenador con Google Maps en el navegador.
- **Apertura por partes**: la lista sale enseguida y el contenido se lee después, primero lo más reciente. Puedes trabajar
  mientras tanto; ⚙ dice cuánto tardó.
- **Diagramas e interfaces**: el botón **◇ Diagrama** abre draw.io dentro de la app. Se guardan en `adjuntos/` como
  `.drawio.svg`: una imagen normal que se ve en cualquier editor de Markdown y que sigue siendo editable. Para cambiarla,
  púlsala al leer la nota. Con ⋯, sobre la imagen o en la lista, se renombra, se mueve o se borra. El editor es una copia incluida en `drawio/`, así que los diagramas tampoco salen de tu
  dispositivo; funciona sin conexión después de abrirlo una vez.
- **Enlaces dentro de un diagrama**: selecciona una forma, pulsa **🔗 Enlazar** y elige una nota, un archivo o una
  dirección web. Al leer, esa forma se abre con un toque; cuentan en el mapa y se corrigen al renombrar o mover.
- **Compartir con MindMap** (Android, con la app instalada): en otra app, pulsa **Compartir** → **MindMap** con un archivo `.md` o `.txt`,
  un texto o un enlace. Confirma el nombre y se añade a tu carpeta. Si MindMap no sale en el menú,
  desinstálala y vuelve a instalarla desde Chrome, sin borrar los datos del sitio. Si alguna vez los borras, abre la app una vez antes de
  compartir: hasta entonces no puede interceptar lo compartido y Android lo enviaría al servidor de la página.
- **+** crea notas, diagramas, interfaces y carpetas.
- **Imágenes y adjuntos** de la carpeta: `![[foto.png]]`, `[[documento.pdf]]`.
- **Mapa de la nota**: sus relaciones hasta distancia 1, 2 o 3, con la lista de notas que la enlazan debajo.
- **Mapa global**: todas las notas. El tamaño de la bola es su número de relaciones y el color, su carpeta (pulsa la
  leyenda para resaltar una). En el móvil, un toque resalta los vecinos y el segundo abre.
- **Niveles** (junto a «Libre», en los dos mapas): la nota en el centro y un anillo por nivel. Arriba, su carpeta y las
  notas que la enlazan; abajo, lo que contiene o enlaza; a los lados, las que se enlazan mutuamente. Si algo ya cuelga de
  una carpeta enlazada, va un anillo más afuera y el enlace directo se ve discontinuo.
- **🏠**, arriba, vuelve a la lista de todas las notas desde cualquier sitio y quita la búsqueda.
- **← y →** recorren las notas y mapas por los que has pasado (también Alt+← y Alt+→).
- **Notas de carpeta**: 📝 junto a cada carpeta abre (o crea) su nota, `Física/Física.md`. Se enlaza con `[[Física]]`,
  cambia de nombre con la carpeta y en el mapa puede unirse a las notas que contiene (**Filtros**).
- **Varias carpetas**: **+** → «Añadir otra carpeta del dispositivo» y ponle un nombre. Sus notas se enlazan desde las
  demás con `[[@Nombre/Nota]]`. Cada una tiene su `.papelera/`, `archived/` y `adjuntos/`. Obsidian no entiende esos enlaces.
- **Archivar** notas, adjuntos o carpetas (⋯, el botón de la nota o arrastrando): pasan a `archived/` con la misma
  estructura de carpetas y no salen en el mapa. «Recuperar» los devuelve a su sitio. Los enlaces se mantienen.
- **Filtros del mapa global**: ocultar carpetas, pedir o quitar etiquetas, un mínimo de relaciones y mostrar o no los
  conceptos sin crear, las notas sueltas y las etiquetas.
- **Nota de hoy** (Alt+H): abre o crea `Notas diarias/AAAA-MM-DD.md`; la carpeta se cambia en ⚙.
- **Juntar el diario**: al acabar un mes aparece **📅 Juntar diario** en la lista. Une sus notas en `2027-01.md`, con una sección por día; al
  acabar el año, los meses y los días sueltos pasan a `2027.md`. Los enlaces se corrigen y las notas originales van a `.papelera/`.
- **Etiquetas**: «+ Etiqueta» bajo el título, ⋯ en la lista o `#así` en el texto. Se guardan como en Obsidian (propiedad
  `tags`); con `/` se hacen subetiquetas.
- **Mover**: arrastra notas, adjuntos o carpetas en la lista (en el móvil, mantén pulsado y arrastra) o usa ⋯.
- **Renombrar o mover** notas, adjuntos y carpetas (⋯ en la lista) actualiza los enlaces de las demás notas. **Borrar** una nota, un
  adjunto o una carpeta entera los mueve a `.papelera/`, dentro de tu carpeta.

Se guarda solo. Si una nota cambió fuera de la app mientras la editabas, se conserva lo del disco y tu versión queda
al lado como «Nota (conflicto …).md».

## Licencias

`drawio/` es una copia reducida de [draw.io](https://github.com/jgraph/drawio) (Apache 2.0; ver `drawio/LEEME.txt`).
Se actualiza con `actualiza-drawio.sh`.
