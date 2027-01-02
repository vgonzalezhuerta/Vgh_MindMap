# Feature Specification: MindMap

**Feature Branch**: `001-mindmap`

**Created**: 2026-12-23

**Status**: Historias 1–13 y 19–27 implementadas (versión `mindmap-v25`; las 1–13 se especificaron a partir del código de `mindmap-v13`); historias 14–18
(asistente de IA local) en borrador, pendientes de plan.

**App**: este repositorio, <https://github.com/vgonzalezhuerta/Vgh_MindMap> (submódulo `Apps/Vgh_MindMap` de VGH_General)

**Input**: User description: "Especifica desde el código todo lo hecho hasta ahora en MindMap e integra en la misma
spec el asistente de IA totalmente local que resume notas y documentos y saca conclusiones, sin enviar nunca el
contenido de las notas a ninguna nube."

> Esta es la **única** especificación de la app. Cada cambio nuevo se añade aquí como historias y requisitos nuevos.

## Visión

Una app personal al estilo de Obsidian: conceptos documentados en archivos Markdown, enlazados entre sí y vistos como
un **mapa de bolas**, uno por nota y otro global. Las notas viven en una carpeta del dispositivo del usuario, son
archivos normales compatibles con Obsidian y **nunca salen del dispositivo**.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Abrir mi carpeta de notas y trabajar sin conexión (Priority: P1) ✅

Abro la app en Chrome o Edge (escritorio o Android), elijo la carpeta de mis notas una vez y a partir de ahí la app la
recuerda, se abre sin conexión y se puede instalar como aplicación.

**Why this priority**: Sin carpeta no hay app; es la base de todo lo demás.

**Independent Test**: Elegir una carpeta, cerrar el navegador, activar el modo avión y volver a abrir la app: muestra
las notas sin volver a elegir la carpeta (como mucho, pide confirmar el permiso).

**Acceptance Scenarios**:

1. **Given** primera visita, **When** pulso elegir carpeta, **Then** la app lista sus notas `.md` y carpetas.
2. **Given** ya elegí una carpeta, **When** vuelvo a abrir la app, **Then** la recuerda; si el navegador retiró el
   permiso, me lo pide con mi primer toque, sea donde sea de la pantalla (el navegador no deja pedirlo al cargar).
3. **Given** sin conexión, **When** abro la app ya visitada, **Then** funciona entera.
4. **Given** hay una versión nueva publicada, **When** abro la app, **Then** me ofrece «Actualizar» y sigue con la que tengo
   hasta que lo pulso; la versión actual se ve siempre en la cabecera.
5. **Given** la app no está instalada, **When** pulso «Instalar», **Then** queda como aplicación del dispositivo.
6. **Given** otro programa o dispositivo cambió la carpeta, **When** vuelvo a la app tras un rato, **Then** relee la
   carpeta y muestra los cambios.

---

### User Story 2 - Leer y escribir notas Markdown (Priority: P1) ✅

Leo mis notas con formato y las edito con una barra de botones; se guardan solas.

**Why this priority**: Es el uso diario.

**Independent Test**: Editar una nota, esperar un segundo y comprobar en disco que el archivo cambió y sigue siendo
Markdown normal.

**Acceptance Scenarios**:

1. **Given** una nota, **When** la leo, **Then** veo encabezados, listas, tareas, tablas, citas, código, enlaces e
   imágenes con formato; el HTML escrito en la nota se muestra como texto, no se interpreta.
2. **Given** modo edición, **When** uso los botones (encabezados, negrita, cursiva, listas, tareas, tabla, cita,
   código, enlace web, deshacer) o Ctrl+B / Ctrl+I / Ctrl+K, **Then** se aplica el formato y se puede deshacer.
3. **Given** escribo en una lista, **When** pulso Intro, **Then** la lista continúa; en un punto vacío, termina.
4. **Given** escribo, **When** paro de escribir, **Then** se guarda en menos de un segundo y la cabecera indica
   «Guardado HH:MM»; si falla, dice «Sin guardar», explica el motivo y conserva el texto en pantalla.
5. **Given** la nota cambió en disco mientras la editaba, **When** se guarda, **Then** se conserva la versión del
   disco y la mía se guarda en una copia «(conflicto fecha)», con aviso.
6. **Given** cierro la app con cambios sin guardar, **Then** se guardan antes o el navegador avisa.

---

### User Story 3 - Enlazar notas y usar etiquetas (Priority: P1) ✅

Enlazo conceptos con `[[Nota]]` y los clasifico con `#etiquetas`.

**Why this priority**: Los enlaces son lo que convierte notas sueltas en un mapa.

**Independent Test**: Escribir `[[Concepto nuevo]]`, pulsarlo y comprobar que crea la nota y que aparece en el mapa.

**Acceptance Scenarios**:

1. **Given** edito, **When** escribo `[[`, **Then** aparecen sugerencias de notas (y de etiquetas al escribir `#`),
   navegables con flechas, Intro/Tab y Escape.
2. **Given** formas `[[Nota]]`, `[[Nota|texto]]`, `[[Nota#Sección]]`, `[[Carpeta/Nota]]` o `[texto](ruta/nota.md)`,
   **Then** todas llevan a la nota correcta; los enlaces dentro de código se ignoran.
3. **Given** un enlace a una nota que no existe, **Then** se ve con borde discontinuo y al pulsarlo se crea.
4. **Given** `#etiqueta` en el texto o `tags:` en la cabecera, **When** busco `#etiqueta`, **Then** veo sus notas;
   también puedo editar las etiquetas de una nota desde su menú.
5. **Given** `![[foto.png]]` o `[[documento.pdf]]`, **Then** se muestra la imagen o un enlace al adjunto.

---

### User Story 4 - Mapa de la nota (Priority: P1) ✅

Junto a cada nota veo su mapa de relaciones y la lista de notas que la enlazan.

**Independent Test**: Abrir una nota con enlaces y comprobar que el mapa muestra sus vecinas a distancia 1, 2 y 3.

**Acceptance Scenarios**:

1. **Given** una nota, **When** elijo distancia 1, 2 o 3, **Then** el mapa muestra sus relaciones hasta esa distancia
   y debajo las listas de relaciones (las mismas que el mapa, para accesibilidad).
2. **Given** el mapa, **When** pulso una bola, **Then** abre esa nota.

---

### User Story 5 - Mapa global con filtros (Priority: P1) ✅

Veo todas mis notas como un mapa, filtro y resalto.

**Independent Test**: Abrir el mapa global con varias carpetas y comprobar tamaño por relaciones y color por carpeta.

**Acceptance Scenarios**:

1. **Given** el mapa global, **Then** cada nota es una bola cuyo tamaño es su número de relaciones y cuyo color es su
   carpeta; pulsar la leyenda resalta una carpeta.
2. **Given** escribo en «Resaltar en el mapa», **Then** se resaltan las notas que coinciden.
3. **Given** «Filtros», **Then** puedo ocultar carpetas, pedir o quitar etiquetas, fijar un mínimo de relaciones y
   mostrar u ocultar conceptos sin crear, notas sueltas y etiquetas; los filtros se recuerdan por carpeta abierta.
4. **Given** «Encuadrar», **Then** el mapa se ajusta a la pantalla; se puede mover y hacer zoom con gestos o ratón.
5. **Given** móvil, **When** toco una bola, **Then** resalta sus vecinas; un segundo toque la abre.

---

### User Story 6 - Mapa por niveles (Priority: P2) ✅

En los dos mapas la forma por defecto es «Niveles» (círculos concéntricos): la nota en el centro y un anillo por nivel.
Puedo cambiar a «Libre» y la app recuerda mi elección.

**Acceptance Scenarios**:

1. **Given** «Niveles», **Then** arriba están su carpeta y las notas que la enlazan; abajo lo que contiene o enlaza; a
   los lados las que se enlazan mutuamente.
2. **Given** algo ya cuelga de una carpeta enlazada, **Then** va un anillo más afuera y el enlace directo se ve
   discontinuo.
3. **Given** mapa global en niveles, **When** toco una nota, **Then** pasa al centro; puedo elegir de 1 a 5 niveles.
4. **Given** nunca he elegido forma, **When** abro un mapa, **Then** se ve en «Niveles».

---

### User Story 7 - Organizar: crear, renombrar, mover, borrar (Priority: P1) ✅

Creo notas y carpetas, las renombro, muevo y borro sin romper enlaces.

**Independent Test**: Renombrar una nota enlazada desde otras tres y comprobar que los tres enlaces se actualizan.

**Acceptance Scenarios**:

1. **Given** «+», **Then** puedo crear nota, diagrama, interfaz o carpeta, también dentro de una carpeta
   (`Carpeta/Nombre`); los nombres con caracteres no válidos se rechazan con un mensaje claro.
2. **Given** renombro o muevo una nota, adjunto o carpeta (menú ⋯ o arrastrando), **Then** se mueve en disco y se
   reescriben todos los enlaces que apuntaban a ella.
3. **Given** borro una nota, adjunto o carpeta, **Then** va a `.papelera/` (nombre reservado) y la app avisa de cuántas
   notas la enlazan; un aviso permite deshacer.
4. **Given** la lista, **When** busco texto o `#etiqueta`, **Then** se filtra la lista.

---

### User Story 8 - Nota del día (Priority: P2) ✅

Con «Nota de hoy» o Alt+H abro o creo la nota de la fecha de hoy, lista para escribir.

**Acceptance Scenarios**:

1. **Given** no existe la de hoy, **Then** se crea `AAAA-MM-DD.md` en la carpeta del diario (por defecto «Notas
   diarias», configurable en Ajustes) con la fecha larga como título, y se abre en edición al final.
2. **Given** ya existe (aunque la haya creado otro dispositivo), **Then** se abre esa.

---

### User Story 9 - Notas de carpeta (Priority: P2) ✅

Cada carpeta puede tener su propia nota (`Física/Física.md`), que abro o creo con 📝.

**Acceptance Scenarios**:

1. **Given** una carpeta, **When** pulso 📝, **Then** abre o crea su nota; se enlaza con `[[Física]]`.
2. **Given** renombro la carpeta, **Then** su nota cambia de nombre con ella.
3. **Given** los filtros del mapa, **Then** puedo unir la nota de carpeta con las notas que contiene.

---

### User Story 10 - Varias carpetas del dispositivo (Priority: P2) ✅

Añado otras carpetas del dispositivo con un nombre y las enlazo entre sí con `[[@Nombre/Nota]]`.

**Acceptance Scenarios**:

1. **Given** «+» → «Añadir otra carpeta del dispositivo», **Then** le doy un nombre y sus notas aparecen en la app.
2. **Given** `[[@Nombre/Nota]]`, **Then** enlaza con esa carpeta; un enlace sin @ solo busca en su propia carpeta.
3. **Given** Ajustes, **Then** puedo renombrar o quitar carpetas; cada una tiene su `.papelera/`, `archived/` y
   `adjuntos/`.

---

### User Story 11 - Archivar y recuperar (Priority: P2) ✅

Archivo notas, adjuntos o carpetas que ya no uso, sin perder los enlaces.

**Acceptance Scenarios**:

1. **Given** archivo algo, **Then** pasa a `archived/` con la misma estructura de carpetas y deja de salir en el mapa.
2. **Given** «Recuperar», **Then** vuelve a su sitio; los enlaces se mantienen en ambos casos.

---

### User Story 12 - Diagramas e interfaces editables (Priority: P2) ✅

Con «◇ Diagrama» dibujo dentro de la app; el diagrama es una imagen que se ve en cualquier editor Markdown y sigue
siendo editable, y sus formas pueden enlazar a notas.

**Acceptance Scenarios**:

1. **Given** «◇ Diagrama», **Then** se abre el editor de diagramas dentro de la app, sin conexión tras la primera
   vez, y se guarda en `adjuntos/` como `.drawio.svg`.
2. **Given** leo una nota con un diagrama, **When** lo pulso, **Then** se abre para editarlo; con ⋯ se renombra,
   mueve o borra.
3. **Given** selecciono una forma y pulso «🔗 Enlazar», **Then** puedo enlazarla a una nota, archivo o dirección web;
   al leer, esa forma se abre con un toque, cuenta en el mapa y se corrige al renombrar o mover.
4. **Given** pego o inserto una imagen, **Then** se copia en `adjuntos/`.

---

### User Story 13 - Navegar atrás y adelante (Priority: P3) ✅

**Acceptance Scenarios**:

1. **Given** he pasado por varias notas y mapas, **When** pulso ← / → (o Alt+← / Alt+→, o «atrás» en Android),
   **Then** recorro ese historial, aunque alguna nota se haya renombrado.
2. **Given** estoy en una nota o en un mapa, **When** pulso 🏠, **Then** veo la lista de todas las notas desde el principio, sin búsqueda; «atrás» me
   devuelve a donde estaba.

---

### User Story 14 - Resumir la nota abierta con IA local (Priority: P1) 🆕

Estoy leyendo una nota larga y pulso «Resumir». La app genera en mi dispositivo un resumen breve y una lista de
conclusiones o ideas clave, sin que el texto salga del dispositivo y aunque no tenga conexión.

**Why this priority**: Es el uso básico del asistente y prueba toda la cadena (modelo local, privacidad, sin conexión).

**Independent Test**: En modo avión, abrir una nota de varias páginas, pedir el resumen y comprobar que aparece y que
no se ha intentado ninguna conexión.

**Acceptance Scenarios**:

1. **Given** el asistente preparado y una nota abierta, **When** pulso «Resumir», **Then** veo un resumen y una lista
   de conclusiones en español, mientras se generan, sin salir de la nota.
2. **Given** sin conexión, **When** pido un resumen, **Then** se genera igual.
3. **Given** se está generando, **When** pulso «Detener», **Then** para y conserva lo generado.
4. **Given** un resumen, **When** pulso «Guardar como nota», **Then** se crea una nota Markdown normal con el resumen
   y un enlace `[[...]]` a la nota de origen, que aparece en el mapa como cualquier otra.

---

### User Story 15 - Preparar el asistente una sola vez (Priority: P1) 🆕

La app nunca se conecta a internet, tampoco para obtener el modelo. Sigo unas instrucciones manuales (en la app y en
el README) para descargar el modelo por mi cuenta, fuera de la app, y luego se lo doy a la app eligiendo el archivo o la
carpeta del modelo en mi dispositivo. A partir de ahí no hace falta nada más.

**Why this priority**: Sin modelo no hay asistente; y hacerlo fuera de la app mantiene intacta la garantía de que la
app no puede conectarse a ningún sitio.

**Independent Test**: En un dispositivo limpio, seguir las instrucciones del README en otro programa (navegador),
desconectar la red, elegir el modelo en la app, reiniciar el navegador y comprobar que el resumen funciona.

**Acceptance Scenarios**:

1. **Given** el asistente no está preparado, **When** pulso una acción de IA, **Then** la app me muestra las
   instrucciones paso a paso: qué modelo descargar, desde dónde, cuánto ocupa, cómo comprobar que el archivo es el
   correcto y dónde dejarlo (fuera de la carpeta de notas).
2. **Given** tengo el modelo descargado, **When** pulso «Elegir modelo» y lo selecciono, **Then** la app lo comprueba
   (que es un modelo compatible y que está completo) y me dice si está listo o qué falla, sin ninguna conexión.
3. **Given** el modelo elegido, **When** vuelvo a abrir la app otro día, **Then** sigue preparado sin volver a elegirlo
   (como mucho pide confirmar el permiso, como con la carpeta de notas).
4. **Given** el dispositivo no tiene capacidad (memoria, almacenamiento o soporte del navegador), **Then** la app lo
   dice en español con el motivo y el resto sigue igual.
5. **Given** el asistente preparado, **Then** puedo olvidar el modelo desde Ajustes y la app me dice cuánto espacio
   libera y si el archivo original sigue en mi dispositivo.

---

### User Story 16 - Resumir varias notas: carpeta o vecindario del mapa (Priority: P2) 🆕

Elijo una carpeta, o una nota con sus relaciones a distancia 1, 2 o 3, y obtengo una síntesis con conclusiones
comunes, puntos en conflicto y qué notas respaldan cada conclusión.

**Independent Test**: Resumir una carpeta de 10 notas y comprobar que cada conclusión enlaza con `[[...]]` al menos a
una nota de la carpeta y que los enlaces la abren.

**Acceptance Scenarios**:

1. **Given** una carpeta, **When** pido «Resumir carpeta», **Then** cada conclusión enlaza a las notas en que se apoya.
2. **Given** una nota, **When** pido el resumen con relaciones hasta distancia N, **Then** se usan las mismas notas
   que muestra su mapa a esa distancia y la app dice cuántas ha incluido.
3. **Given** el conjunto es demasiado grande, **Then** la app lo procesa por partes o avisa del tiempo antes de
   empezar.
4. **Given** notas archivadas o en la papelera, **Then** no se incluyen.

---

### User Story 17 - Resumir documentos adjuntos (Priority: P2) 🆕

**Acceptance Scenarios**:

1. **Given** un PDF con texto en `adjuntos/`, **When** pulso «Resumir» en su menú, **Then** obtengo resumen y
   conclusiones.
2. **Given** un PDF escaneado sin texto, **Then** la app dice que no puede leer su texto, sin inventar.
3. **Given** guardo ese resumen como nota, **Then** enlaza al adjunto (`[[documento.pdf]]`).

---

### User Story 18 - Preguntar sobre lo resumido (Priority: P3) 🆕

**Acceptance Scenarios**:

1. **Given** un resumen hecho, **When** hago una pregunta, **Then** la respuesta usa solo ese contenido y enlaza a las
   notas de las que sale.
2. **Given** la respuesta no está en el contenido, **Then** el asistente dice que no lo encuentra.

---

### User Story 19 - Enlaces que abren otras apps, con ayuda (Priority: P2) ✅

Con «🔗 Enlace» elijo qué quiero abrir (página web, mapa, teléfono, WhatsApp, SMS o correo), escribo el dato normal y la app
pone el formato. Al leer la nota, un toque abre la app que corresponda.

**Independent Test**: Seleccionar una dirección inventada, pulsar «🔗 Enlace», elegir «Mapa», insertar y comprobar que la nota
contiene `[...](geo:0,0?q=...)` y que al leerla el enlace abre un mapa.

**Acceptance Scenarios**:

1. **Given** edito, **When** pulso «🔗 Enlace» (o Ctrl+K), **Then** elijo el tipo y veo solo los campos de ese tipo, con el
   Markdown resultante debajo mientras escribo.
2. **Given** texto seleccionado que parece una web, un correo, un teléfono o unas coordenadas, **Then** el tipo y el dato ya
   vienen puestos; si no se reconoce, queda como texto del enlace, y al elegir «Mapa» también como dirección.
3. **Given** un dato no válido, **When** pulso «Insertar», **Then** la app dice qué falla y no inserta nada.
4. **Given** «Probar», **Then** abre el enlace sin insertarlo.
5. **Given** un enlace de mapa, **When** lo pulso, **Then** en Android se abre la app de mapas y en un ordenador, Google Maps en
   el navegador.

---

### User Story 20 - Usar la app mientras se leen las notas (Priority: P1) ✅

Con muchas notas no espero a que se lean todas: en cuanto se sabe qué archivos hay, veo la lista completa y puedo trabajar; el
contenido va llegando, primero el de las notas modificadas hace menos.

**Independent Test**: Con una carpeta de 500 notas inventadas y un disco lento simulado, abrir una nota antigua antes de que
acabe la lectura, editarla y comprobar que se guarda y que ninguna otra nota cambia en disco.

**Acceptance Scenarios**:

1. **Given** abro la carpeta, **Then** la lista completa sale en cuanto se conocen los archivos y la cabecera dice «Leyendo N
   de M…»; los mapas y la búsqueda se completan solos cada segundo.
2. **Given** aún se está leyendo, **When** abro una nota pendiente, **Then** se lee esa al momento.
3. **Given** aún se está leyendo, **When** edito una nota, **Then** se guarda sin esperar al final.
4. **Given** aún se está leyendo, **When** renombro, muevo o borro, **Then** se hace al acabar de leer, para no dejar enlaces rotos.
5. **Given** Ajustes, **Then** veo cuánto tardó la última apertura.

---

### User Story 21 - Convivir con las otras apps en la misma carpeta (Priority: P1) ✅

Otras apps mías (listas de tareas, casas) guardan notas en mi carpeta. En la lista de MindMap no quiero ver sus papeleras, copias
ni adjuntos, pero sí las fotos dentro de sus notas; y desde ellas quiero abrir una nota o una sección concreta.

**Independent Test**: Con una carpeta inventada `Casa/` que tenga `Casa.md` con `![[plano.png]]`, `.adjuntos/plano.png`,
`.copias/` y `.papelera/`, abrirla y comprobar que solo se lista la nota y que la imagen se ve al leerla.

**Acceptance Scenarios**:

1. **Given** una carpeta cuyo nombre empieza por punto, **Then** ni ella ni su contenido salen en la lista, la búsqueda o los mapas.
2. **Given** una nota con `![[foto.jpg]]` que solo está en una `.adjuntos/`, **Then** la foto se ve; si varias carpetas tienen ese
   nombre, se usa la más cercana por encima de la nota.
3. **Given** renombro o muevo una carpeta, **Then** lo que tenga oculto va con ella.
4. **Given** otra app abre la dirección con `#abre=Nota#Sección`, **Then** se abre esa nota en esa sección; si no existe, se avisa.

---

### User Story 22 - Escribir notas en un navegador antiguo (Priority: P2) ✅

En un móvil viejo cuyo Chrome no puede abrir carpetas (anterior a la 132), quiero escribir notas y sacarlas como `.md`.

**Acceptance Scenarios**:

1. **Given** un navegador sin acceso a carpetas, **When** abro la app, **Then** sale el modo básico, que explica sus límites.
2. **Given** escribo en una nota, **When** la app se cierra de golpe, **Then** el texto sigue ahí al volver.
3. **Given** una nota con texto, **When** pulso «Guardar .md», **Then** se descarga un `.md` con ese texto exacto, y la lista
   distingue las enviadas de las que tienen cambios sin enviar.
4. **Given** borro una nota, **Then** puedo deshacerlo durante unos segundos.

---

### User Story 23 - Usar las secciones como si fueran notas (Priority: P1) ✅

Quiero menos archivos y más grandes (uno por grupo o por zona) sin tener que desplazarme por ellos: cada sección sale en la lista, en
el panel y en los mapas como antes salía cada nota.

**Independent Test**: Con una nota inventada de tres `##`, abrir la segunda desde la lista y desde el mapa, editarla y comprobar que en
el disco solo cambia ese tramo.

**Acceptance Scenarios**:

1. **Given** una nota con secciones, **Then** en la lista se despliegan bajo ella, en el panel salen en «Secciones» y en los mapas cada una es
   una bola más pequeña unida a su nota.
2. **Given** abro una sección, **Then** veo solo su contenido, y una fila de botones lleva a las demás y a la nota entera («Todo»).
3. **Given** edito una sección, **Then** el editor solo tiene su texto y el resto del archivo no cambia.
4. **Given** un enlace escrito en una sección o con `#Sección`, **Then** en el mapa sale de esa sección o llega a ella, y al pulsarlo se abre sola.
5. **Given** renombro una sección con ✎, **Then** se corrigen los enlaces que llevan a ella, también los de diagramas.
6. **Given** borro una sección, **Then** queda una copia en `.papelera/`, el resto de la nota sigue igual y puedo deshacerlo durante unos segundos.
7. **Given** escribo `[[` y parte del nombre, o `[[Nota#`, **Then** se sugieren secciones. La búsqueda también lleva a la sección.
8. **Given** «Filtros», **When** quito «Secciones de las notas», **Then** los mapas vuelven a tener una bola por nota.

---

### User Story 24 - Convertir una carpeta en un solo documento (Priority: P1) ✅

Tengo carpetas con muchas notas pequeñas y quiero pasarlas a un único archivo con secciones, sin rehacer títulos ni enlaces a mano.

**Independent Test**: Con una carpeta inventada con subcarpeta, encabezados repetidos y enlaces desde fuera, convertirla y comprobar que cada
enlace lleva a la sección de la nota a la que llevaba.

**Acceptance Scenarios**:

1. **Given** ⋯ de una carpeta con notas → «Convertir en un solo documento», **Then** cada nota es una sección `##` con el nombre del archivo y sus
   encabezados bajan un nivel (`##` → `###`, `###` → `####`…).
2. **Given** una subcarpeta, **Then** es una sección `##` y sus notas van dentro como `###`, con sus encabezados un nivel más abajo.
3. **Given** la carpeta tiene nota propia, **Then** su texto es el principio del documento.
4. **Given** enlaces a esas notas o a sus secciones, desde fuera, entre ellas o desde diagramas, **Then** llevan a la sección que les toca y se
   siguen leyendo igual.
5. **Given** termina, **Then** las notas originales están en `.papelera/`, la carpeta vacía desaparece y se abre el documento.
6. **Given** la carpeta tiene adjuntos, **Then** se quedan donde estaban y se propone el documento como nota de esa carpeta.

---

### User Story 25 - Mover una sección a otra nota (Priority: P1) ✅

Agrupo temas en archivos (por ejemplo, personas por familias) y quiero pasar una sección de un archivo a otro sin rehacer sus enlaces.

**Independent Test**: Con dos notas inventadas con secciones que se enlazan, mover una, comprobar que cada enlace lleva a su nuevo sitio, deshacer
y comprobar que los archivos quedan idénticos.

**Acceptance Scenarios**:

1. **Given** ⋯ de una sección → «Mover a otra nota», **When** elijo una nota, **Then** la sección se añade a su final con sus subtítulos, ajustados
   al nivel de las secciones de esa nota.
2. **Given** escribo un nombre que no existe, **Then** se crea la nota con la sección dentro; si es el nombre de la propia sección, esta pasa a ser la
   nota entera y sus encabezados suben un nivel. Antes de mover, el diálogo dice qué va a pasar.
3. **Given** enlaces a la sección o a sus subtítulos, también desde diagramas, **Then** llevan al nuevo sitio; los que hay dentro de ella siguen valiendo.
4. **Given** acabo de mover, **When** pulso «Deshacer», **Then** todas las notas vuelven a estar como antes.
5. **Given** escribo `[[Nota#`, **Then** se sugieren también los subtítulos (`###`), diciendo en qué sección están.

---

### User Story 26 - Añadir una nota con «Compartir» (Priority: P1) ✅

Desde otra app de Android comparto un archivo `.md` o un texto con MindMap y queda como nota en mi carpeta, sin moverlo a mano.

**Independent Test**: Con la app instalada, compartir un `.md` inventado, confirmar el nombre y comprobar que el archivo está en la carpeta con el
mismo contenido y que la nota se abre.

**Acceptance Scenarios**:

1. **Given** la app instalada en Android, **When** comparto un `.md` o `.txt` y elijo MindMap, **Then** veo el nombre propuesto y el texto, y al
   pulsar «Añadir» se guarda y se abre.
2. **Given** comparto un texto o un enlace, **Then** el nombre sale del título o de la primera línea y puedo cambiarlo, también para ponerla en una carpeta.
3. **Given** ya hay una nota con ese nombre, **Then** la app lo dice y no la sobrescribe.
4. **Given** el navegador pide permiso para la carpeta, o cierro sin decidir, **Then** lo compartido espera y se vuelve a ofrecer; «Descartar» lo quita.
5. **Given** el modo básico, **Then** lo compartido queda como borrador.

---

### User Story 27 - Juntar el diario por meses y años (Priority: P2) ✅

Con el tiempo se acumulan muchas notas del día. Al acabar un mes quiero tenerlas en un solo documento (`2027-01`) con los días como secciones, y al
acabar el año, todo en uno (`2027`).

**Independent Test**: Con notas del día inventadas de meses y años anteriores, enlazadas desde otra nota, juntarlas y comprobar las secciones, los
enlaces y las copias de la papelera.

**Acceptance Scenarios**:

1. **Given** notas del día de un mes acabado del año en curso, **Then** la lista ofrece «📅 Juntar diario»; al confirmar, pasan a `AAAA-MM.md`, en la
   carpeta del diario, con una sección `##` por día en orden.
2. **Given** un año acabado, **Then** sus meses ya juntados y sus días sueltos pasan a `AAAA.md`: una sección `##` por mes y dentro los días, `###`.
3. **Given** varios periodos pendientes, **Then** elijo cuáles junto. El mes en curso nunca se ofrece.
4. **Given** enlaces a esos días o meses, **Then** llevan a su sección. Las notas originales quedan en `.papelera/`.
5. **Given** no lo pido, **Then** no se junta nada.

---

### Edge Cases

- Juntar el diario: si el documento del mes o del año ya existe, se conserva y lo nuevo se añade al final. Solo cuentan las notas que están
  directamente en la carpeta del diario y se llaman exactamente `AAAA-MM-DD` o `AAAA-MM`; las copias «(conflicto …)» no se tocan.

- Compartir algo que no es texto: se explica y no se añade. Varios archivos a la vez: se ofrecen de uno en uno.
- Se borran los datos del sitio con la app aún instalada: hasta abrirla otra vez no hay service worker, y Android mandaría lo compartido al servidor de
  la página. La app no puede evitarlo; el README pide abrirla antes de compartir.

- Mover una sección: si en el destino ya hay otra con ese nombre, no se mueve y se explica. Las notas al pie que usa van con ella. Si falla el
  guardado a medias, la sección queda repetida, nunca perdida.
- Al convertir una carpeta: el título 1 de una nota se quita si es igual a su nombre y, si no, queda en negrita; con varios títulos 1, bajan dos
  niveles. Lo que pasaría del nivel 6 se queda en el 6, y se avisa antes. Las etiquetas de la cabecera pasan a su sección como `#etiqueta` y las demás
  propiedades a un bloque de código. Dos secciones hermanas con el mismo nombre: la segunda lleva un «2».
- Un enlace a un encabezado repetido se escribe `[[Nota#Sección#Subtítulo]]`, la forma de Obsidian.
- Qué es una sección: los encabezados del nivel más alto de la nota. Un único título 1 al principio es el título de la nota, no una sección.
  Los subtítulos van dentro de su sección. Los `#` dentro de código no cuentan.
- Dos secciones con el mismo nombre: salen las dos; un enlace lleva a la primera, como en Obsidian.
- La sección abierta desaparece del archivo desde fuera: se muestra la nota entera.

- Carpeta sincronizada por Drive, OneDrive, iCloud o Dropbox: la app no lo impide, pero Ajustes y el README advierten
  de que así las notas sí salen del dispositivo.
- El navegador retira el permiso de la carpeta, también con la app en segundo plano: la app lo dice y lo pide con el
  siguiente toque; si se rechaza, no insiste y queda el botón; nada se pierde de la pantalla.
- Una carpeta añadida no está disponible: aparece como «sin abrir» y sus enlaces no se rompen.
- Nombre `papelera` para una nota o carpeta: rechazado, está reservado. La `papelera/` de versiones anteriores a la v17 sigue
  sin leerse; no se mueve ni se borra.
- Imágenes de internet en una nota: se muestran como enlace, no se cargan.
- Notas con saltos de línea de Windows: se conservan al guardar.
- `repaso.json` de una versión antigua en la carpeta: se ignora.
- IA: nota vacía o muy corta → aviso en lugar de resumen; nota modificada mientras se resume → el resumen lo indica;
  notas de otra carpeta (`@Nombre`) en el vecindario → se incluyen como en el mapa; imágenes, diagramas y código no se
  resumen como texto; notas en otro idioma → resumen en español; la app se cierra a mitad → nada a medias en la
  carpeta; el navegador retira el permiso o el archivo del modelo se mueve o borra → el asistente vuelve a «no preparado», lo explica y remite a las instrucciones; móvil con poca
  memoria → aviso antes de una síntesis larga.

## Requirements *(mandatory)*

### Functional Requirements

**Privacidad y datos (no negociable)**

- **FR-001**: El contenido de las notas, adjuntos, resúmenes y preguntas MUST quedarse en el dispositivo; la app MUST
  NOT enviarlo a ningún servidor, nube ni servicio, ni parcial ni anonimizado.
- **FR-002**: El navegador MUST bloquear en todo momento toda conexión saliente de la app, también imágenes externas,
  sin ninguna excepción: tampoco para el modelo de IA (FR-031). La política de seguridad que lo impone MUST NOT
  relajarse.
- **FR-003**: El editor de diagramas MUST ir incluido en la app y ejecutarse aislado, sin poder conectarse fuera ni
  abrir ventanas.
- **FR-004**: Las notas MUST NOT guardarse nunca en el repositorio de la app.
- **FR-005**: Las notas MUST seguir siendo archivos `.md` normales compatibles con Obsidian, sin metadatos propios. La
  app MUST NOT crear archivos propios en la carpeta; solo escribe lo que el usuario crea o pide guardar, más
  `adjuntos/`, `.papelera/` y `archived/`.
- **FR-006**: La app MUST desactivar el corrector y la traducción del navegador sobre las notas.
- **FR-007**: La app MUST advertir de que una carpeta sincronizada por otro programa sí saca las notas del dispositivo.

**Plataforma**

- **FR-008**: La app MUST funcionar en Chrome y Edge de escritorio y Android, sin conexión tras la primera visita, e
  instalarse como aplicación.
- **FR-009**: La app MUST recordar la carpeta (y las carpetas añadidas) entre sesiones y pedir de nuevo el permiso si el
  navegador lo retira, con el primer toque del usuario.
- **FR-010**: Toda la interfaz, incluidos los errores, MUST estar en español.
- **FR-011**: La versión MUST verse en la cabecera; si hay una más nueva, la app MUST ofrecer «Actualizar» y
  MUST NOT cambiar de versión hasta que se pulse, aunque se cierre y se vuelva a abrir.
- **FR-012**: La app MUST releer la carpeta al volver a ella tras más de 20 segundos y guardar lo pendiente al
  ocultarse.

- **FR-046**: Al abrir, la app MUST mostrar la lista en cuanto conozca los archivos y leer el contenido después, de lo más
  reciente a lo más antiguo (según las fechas de la vez anterior), dejando usar lo ya leído. Entre sesiones solo se recuerdan
  rutas y fechas, nunca el texto.
- **FR-047**: Una nota aún sin leer MUST NOT poder editarse ni escribirse, y lo que cambia enlaces de otras notas MUST esperar a
  que estén todas leídas.

- **FR-048**: La app MUST ignorar las carpetas que empiezan por punto, salvo las imágenes y archivos de `.adjuntos/`, que MUST poder
  mostrarse dentro de las notas sin salir en la lista, la búsqueda ni los mapas.
- **FR-050**: Sin acceso a carpetas, la app MUST ofrecer un modo básico: crear, editar, borrar y descargar notas como `.md`. Los
  borradores MUST quedarse en el navegador, sin red, y la app MUST avisar de que se pierden si se borran sus datos.
- **FR-051**: Cada sección MUST poder abrirse, editarse, enlazarse, buscarse, renombrarse y borrarse por separado, y verse en la lista, el
  panel y los mapas. Editar una sección MUST NOT cambiar el resto del archivo. Las secciones MUST salir de los encabezados, sin metadatos.
- **FR-052**: Los usuarios MUST poder convertir una carpeta en un documento con una sección por nota, bajando sus encabezados. Los enlaces MUST seguir
  llevando al mismo contenido y las notas originales MUST NOT quitarse hasta haber guardado su copia en `.papelera/` y el documento.
- **FR-053**: Los usuarios MUST poder mover una sección a otra nota, existente o nueva, con sus enlaces corregidos y opción de deshacer. La app MUST
  guardar el destino antes de quitarla del origen.
- **FR-054**: La app MUST recibir archivos `.md` y `.txt`, textos y enlaces desde «Compartir» de Android y guardarlos como nota tras confirmar el nombre,
  sin sobrescribir otra. Lo recibido MUST atenderse en el dispositivo, sin pasarlo a la red, y conservarse hasta estar en el disco o descartarse.
- **FR-049**: La app MUST abrir la nota y sección indicadas en `#abre=`. El nombre MUST ir solo en esa parte de la dirección, que el
  navegador no envía al servidor.

**Notas y edición**

- **FR-013**: La app MUST mostrar Markdown con formato (encabezados, listas, tareas, tablas, citas, código, enlaces,
  imágenes) y MUST NOT interpretar HTML escrito en las notas.
- **FR-014**: El editor MUST ofrecer botones de formato, atajos Ctrl+B/I/K, continuación de listas y deshacer.
- **FR-015**: Los cambios MUST guardarse solos en menos de un segundo tras dejar de escribir, con estado visible y
  errores explicados sin perder el texto en pantalla.
- **FR-016**: Si el archivo cambió fuera mientras se editaba, la app MUST conservar ambas versiones (la ajena en su
  sitio, la propia en una copia «(conflicto fecha)») y avisar.
- **FR-017**: Las imágenes insertadas o pegadas MUST copiarse a `adjuntos/`.

**Enlaces y etiquetas**

- **FR-018**: La app MUST reconocer `[[Nota]]`, `[[Nota|texto]]`, `[[Nota#Sección]]`, `[[Carpeta/Nota]]`,
  `[[@Carpeta/Nota]]`, `[texto](ruta.md)`, `![[imagen]]` y `[[adjunto]]`, ignorando los que están en código.
- **FR-019**: Un enlace a una nota inexistente MUST verse distinto y crearla al pulsarlo.
- **FR-020**: La app MUST sugerir notas al escribir `[[` y etiquetas al escribir `#`.
- **FR-021**: La app MUST reconocer etiquetas en el texto y en `tags:` de la cabecera, y buscar por ellas.

- **FR-044**: El editor MUST ofrecer un ayudante que componga enlaces a páginas web, mapas (`geo:`), teléfonos (`tel:`), WhatsApp
  (`https://wa.me/`), SMS (`sms:`) y correos (`mailto:`) como Markdown normal, validando el dato y mostrando el resultado.
- **FR-045**: Un enlace a otra app MUST abrirse solo cuando el usuario lo pulsa, y MUST llevar únicamente lo escrito en ese
  enlace, nunca el resto de la nota. Es una acción del usuario, no un envío de la app: FR-001 y FR-002 siguen intactos.

**Organización**

- **FR-022**: Los usuarios MUST poder crear, renombrar, mover (también arrastrando), archivar, recuperar y borrar
  notas, adjuntos y carpetas; al renombrar o mover, la app MUST reescribir todos los enlaces afectados, también los de
  los diagramas.
- **FR-023**: Borrar MUST mover a `.papelera/`, avisar de cuántas notas enlazan lo borrado y permitir deshacer.
- **FR-024**: Archivar MUST mover a `archived/` con la misma estructura, sacarlo del mapa y mantener los enlaces.
- **FR-025**: La app MUST ofrecer «Nota de hoy» (Alt+H) en una carpeta de diario configurable.
- **FR-055**: La app MUST ofrecer juntar las notas del día de cada mes acabado en `AAAA-MM` y las de cada año acabado en `AAAA`, con los enlaces
  corregidos y copia en `.papelera/`. MUST NOT hacerlo sin que el usuario lo confirme.
- **FR-026**: Cada carpeta MUST poder tener su nota de carpeta, que se renombra con ella.
- **FR-027**: Los usuarios MUST poder añadir, nombrar y quitar carpetas del dispositivo y enlazarlas con `@Nombre`.

**Mapas**

- **FR-028**: El mapa de la nota MUST mostrar sus relaciones hasta distancia 1, 2 o 3, con listas equivalentes.
- **FR-029**: El mapa global MUST mostrar todas las notas no archivadas, con tamaño por relaciones, color por carpeta,
  leyenda, resaltado por texto, filtros recordados por carpeta y encuadre.
- **FR-030**: Ambos mapas MUST ofrecer la forma «Niveles» (anillos: arriba lo que la contiene o enlaza, abajo lo que
  contiene o enlaza ella, a los lados los enlaces mutuos), que MUST ser la forma por defecto; la elegida se recuerda.
- **FR-043**: Cada bola visible del mapa MUST llevar su nombre escrito (abreviado con «…» si pasa de 28 caracteres,
  salvo la del centro o la señalada). Si el sitio de debajo está ocupado, el nombre MUST buscar otro hueco alrededor de
  la bola; si no hay ninguno, se escribe igualmente. Las bolas atenuadas por un filtro o resaltado llevan el nombre
  atenuado.

**Asistente de IA local** 🆕

- **FR-031**: La app MUST NOT descargar el modelo. El usuario lo obtiene **fuera de la app**, siguiendo instrucciones
  manuales, y se lo da a la app eligiendo su archivo o carpeta en el dispositivo; la app solo lo lee del disco.
- **FR-032**: Las instrucciones manuales MUST estar en el README y dentro de la app (sin conexión), en español, y decir:
  qué modelo exacto y versión usar, desde qué dirección descargarlo, cuánto ocupa, cómo comprobar que el archivo es el
  correcto (huella o tamaño publicados), dónde guardarlo (fuera de la carpeta de notas y de carpetas sincronizadas) y
  cómo elegirlo en la app, tanto en escritorio como en Android.
- **FR-042**: Al elegir el modelo, la app MUST comprobar que es el esperado y está completo, y decir si está listo o qué
  falla; MUST recordar el modelo entre sesiones (pidiendo de nuevo el permiso si el navegador lo retira) y permitir
  olvidarlo desde Ajustes, indicando el espacio que libera. Si para funcionar copia el modelo al almacenamiento del
  navegador, MUST decirlo antes, con el espacio que ocupará.
- **FR-033**: La app MUST comprobar si el dispositivo puede ejecutar el asistente y, si no, explicarlo sin afectar al
  resto de funciones.
- **FR-034**: El objetivo del asistente MUST ser el escritorio; en Android se ofrece solo si el móvil tiene capacidad.
- **FR-035**: El asistente MUST funcionar sin conexión una vez preparado.
- **FR-036**: Los usuarios MUST poder resumir la nota abierta, una carpeta, una nota con sus relaciones hasta distancia
  1, 2 o 3 y un adjunto de texto (PDF, Markdown, texto).
- **FR-037**: Cada resultado MUST incluir resumen y conclusiones; en varias notas, además, puntos en conflicto y
  enlaces `[[...]]` a las notas que respaldan cada conclusión.
- **FR-038**: El resultado MUST mostrarse según se genera y poder detenerse.
- **FR-039**: Los usuarios MUST poder guardar un resultado como nota nueva (nombre y carpeta editables) con enlaces a
  sus fuentes. Los resultados no guardados MUST NOT persistir más allá de la sesión.
- **FR-040**: El asistente MUST excluir lo archivado y la papelera, decir cuántas notas o páginas usó, procesar por
  partes o avisar si el contenido es demasiado grande (nunca recortarlo en silencio) y decir cuándo no encuentra algo
  en lugar de inventarlo.
- **FR-041**: Los usuarios MUST poder hacer preguntas de seguimiento sobre lo resumido (P3).

### Key Entities

- **Carpeta principal y carpetas añadidas**: carpetas del dispositivo con nombre (`@Nombre`), permiso recordado y sus
  `adjuntos/`, `.papelera/` y `archived/`.
- **Nota**: archivo `.md` con texto, enlaces, etiquetas, ruta y fecha de modificación; puede ser nota de carpeta o nota
  del día.
- **Adjunto**: imagen, PDF u otro archivo en `adjuntos/`; los diagramas son `.drawio.svg` con enlaces en sus formas.
- **Enlace**: relación dirigida entre nota, carpeta, etiqueta o adjunto; puede apuntar a algo aún no creado.
- **Mapa**: vista de notas y relaciones (local o global, libre o por niveles) con filtros recordados.
- **Modelo local** 🆕: archivo de modelo de IA que el usuario descarga fuera de la app y elige en su dispositivo;
  estado no preparado, comprobando, listo o no compatible.
- **Resultado de IA** 🆕: resumen, conclusiones, conflictos y fuentes; temporal salvo que se guarde como nota.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Con el monitor de red abierto, usar todas las funciones con notas cargadas (incluida la IA) produce 0
  conexiones salientes.
- **SC-002**: En modo avión, el 100 % de las funciones (incluida la IA ya preparada) funcionan.
- **SC-003**: Tras cualquier sesión, la carpeta contiene solo archivos que el usuario creó, movió o pidió guardar, y
  Obsidian abre todas las notas sin diferencias.
- **SC-004**: Renombrar o mover una nota deja el 100 % de sus enlaces entrantes funcionando.
- **SC-005**: Ningún cambio se pierde: tras editar en dos dispositivos a la vez, ambas versiones quedan en la carpeta.
- **SC-006**: Un cambio escrito queda guardado en disco en menos de 1 segundo tras dejar de escribir.
- **SC-007**: El mapa global de 1.000 notas se puede mover y ampliar con fluidez en un ordenador corriente.
- **SC-008**: En escritorio, el resumen de una nota de unas 2.000 palabras empieza a aparecer en menos de 10 segundos y
  termina en menos de 1 minuto.
- **SC-009**: En una revisión de 10 notas propias, el usuario considera correcto y útil el resumen en al menos 8.
- **SC-010**: En síntesis de varias notas, el 100 % de las conclusiones enlazan a al menos una nota de origen existente.
- **SC-011**: Siguiendo solo las instrucciones, un usuario prepara el asistente en menos de 10 minutos sin contar la espera
  de la descarga, y la app no hace ninguna conexión durante el proceso.

## Assumptions

- Una sola persona usa la app en sus propios dispositivos; no hay cuentas ni compartición entre personas.
- La app es una sola página sin servidor propio, publicada en GitHub Pages; los navegadores soportados son Chrome y
  Edge, por el acceso a carpetas del dispositivo.
- Sin nube no hay copia de seguridad: las copias de la carpeta son responsabilidad del usuario.
- El modelo de IA ocupa entre 1 y 4 GB, lo descarga el usuario fuera de la app y da resúmenes algo menos
  elaborados que los servicios en la nube; se acepta a cambio de la privacidad.
- Quedan fuera de alcance: PDF escaneados (sin texto), resumir imágenes, audio o vídeo, y la colaboración entre
  personas.
- La política común de gobernanza se aplica en lo que encaja con una web sin instalador; lo que no encaje (instalador,
  `releases/`) se revisa y se anota, no se da por cumplido.
