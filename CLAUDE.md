# MindMap — contexto del proyecto

App de una sola página, al estilo de Obsidian: notas Markdown enlazadas con un mapa por nota y otro global.
Sin backend, sin build.

## Especificación y política

- **Especificación única de la app**: [specs/001-mindmap/spec.md](specs/001-mindmap/spec.md) (Spec Kit). Cada cambio
  nuevo se añade ahí como historias y requisitos; no se crea una spec por cambio. Leerla antes de planificar o cambiar
  la app, y actualizarla con cada cambio.
- **Política común de gobernanza** (manda sobre las reglas de este archivo si chocan): en el PC de trabajo,
  `C:\WD\VGH_IA_Governance\constitution.md`; en otros entornos, el repo privado
  <https://github.com/GonMarCompany/VGH_IA_Governance> (`constitution.md`). No copiarla aquí. Si no se puede leer,
  decirlo y no dar por cumplidos sus requisitos.

## Restricciones

1. Se usa desde Chrome en Android sobre una carpeta local, y desde escritorio.
2. Todo el HTML, CSS y JS va en `index.html`. La única dependencia es `drawio/`, que se genera con
   `actualiza-drawio.sh`: no editarla a mano. Debe funcionar sin conexión (`sw.js`, caché primero).
   **La app solo se actualiza al pulsar «Actualizar»** (decisión del usuario): `sw.js` apunta la versión elegida en la caché
   `mindmap-elegida` y sirve siempre esa. No volver a red primero ni a `skipWaiting()` al instalar. Las notas sí se releen solas.
3. Las notas nunca se guardan en el repositorio. Son archivos `.md` normales y compatibles con Obsidian: no añadir
   metadatos propios a las notas. La app no crea archivos propios en la carpeta (`repaso.json` es de una
   versión antigua: se ignora).
   **Nada sale del dispositivo**: no relajar la `Content-Security-Policy` ni añadir peticiones a servidores.
4. La carpeta se abre con File System Access API; el handle se recuerda en IndexedDB.
5. Español en toda la interfaz, incluidos los errores.

## Arquitectura de `index.html`

- **Enlaces** — `enlaces()` y `etiquetas()` extraen del texto (ignorando código); `resuelve()` decide a qué nota lleva
  un enlace; `destinoWiki()`/`destinoMd()` hacen lo contrario.
- **Markdown** — `bloques()` y `linea()`. Todo el texto pasa por `esc()`; el HTML de las notas no se interpreta.
- **Disco** — toda operación va por `enCola()`, en serie. No llamar a `enCola` desde dentro de la cola (se bloquea).
  `escribeNota()` detecta cambios externos comparando con `n.base`.
- **Permiso** — solo se puede pedir tras un gesto: `alTocar` guarda lo que hará el próximo toque (abrir la carpeta, o releerla si el
  navegador retiró el permiso en segundo plano).
- **Primera lectura** — `cargaPrimera()` crea todas las notas con `falta: true` (sin texto), pinta y las va rellenando con la cola
  ocupada; `leeYa()` adelanta una. No escribir nunca una nota con `falta`. `turno` descarta la lectura si se cambia de carpeta.
- **Renombrar** — `renombra()` y `renombraCarpeta()` mueven en disco; `traslada()` apunta el destino de cada enlace,
  cambia las rutas y reescribe los que ya no llevan ahí.
- **Editor** — `BOTONES` y `formato()`; se inserta con `inserta()` para que funcione deshacer.
- **Enlaces a otras apps** — `pideWeb()` es el ayudante (`TIPOS_ENL`, `direccionEnl()`); `ES_FUERA` son los esquemas admitidos y
  `attrFuera()` pone el `href` al leer (`geo:` pasa a Google Maps fuera de Android).
- **Diagramas** — `editaDiagrama()` abre `drawio/index.html` en un iframe y habla con él por `postMessage` (protocolo
  JSON de embed). Sin `allow-popups` y con su propia CSP, para que nada salga. En `sw.js` tiene caché propia (`DRAWIO`).
- **Enlaces en diagramas** — rutas relativas codificadas en el atributo `link`; `diags` los guarda, `zonasDiag()` pone los
  botones sobre la imagen, `cambiaEnlacesDiag()` los reescribe. `engancha()` usa clases internas de draw.io
  (`EditorUi.installMessageHandler`, `Graph.getAbsoluteUrl`): comprobarlo al actualizar draw.io.
- **Mapas** — `grafoTodo()` calcula nodos y aristas (con memoria por `sello`); `creaGrafo()` es el lienzo con las
  fuerzas y los gestos, usado por el mapa local y el global.
- **Mapa por niveles** — `parentesco()` (quién está encima de quién), `porNiveles()` (anillos y posiciones) y el cuarto
  argumento de `pon()` en `creaGrafo()`, que pinta posiciones fijas en vez de fuerzas.
- **Filtros del mapa** — `leeFiltros()`, `filtrado()` y `pintaFiltros()`; se recuerdan por carpeta abierta.
- **Mover** — `mueve()` sirve para notas, adjuntos y carpetas; el arrastre va con eventos de puntero, no con el de HTML5.
- **Notas de carpeta** — `rutaDeCar()`, `notaDeCar()`, `esDeCar()`; no salen como nota en la lista, sino en su carpeta.
- **Varias carpetas** — `montes`; sus rutas internas empiezan por `@nombre/`. Para separar carpeta y ruta: `raizV()`,
  `sinV()`, `enV()`; para enlaces, `destinoV()` y `conArroba()`. Un enlace sin @ solo busca en su propia carpeta. Todo
  acceso a disco pasa por `origen()`.
- **Carpetas ocultas** — lo que empieza por punto no se lee, salvo `.adjuntos/` (`ocultos`, `oculto()`), donde Casas guarda sus fotos:
  se ven en las notas y en ningún otro sitio. La papelera es `.papelera/`; `esPap()` reconoce también la de antes.
- **Abrir desde otra app** — `abreDeFuera()` atiende `#abre=Nota#Sección` (lo usa GlobalManager). No pasarlo a `?…`: iría al servidor.
- **Compartir desde otra app** — `share_target` del manifiesto → `recibe()` en `sw.js` (nunca pasa a la red) → caché `mindmap-compartido` →
  `recogeCompartido()`. No se quita de la caché hasta que la nota está en el disco.
- **Archivo** — `archiva()` archiva o recupera según `esArch()`; la ruta original es la de dentro de `archived/`.
- **Modo básico** — `basico()` sustituye a la app si no hay `showDirectoryPicker`. Borradores en `localStorage` (`mm.basico.*`); solo
  JS y CSS que entienda Chrome 101.
- **Secciones** — `secciones()` las saca del texto en `analiza()` (`n.secs`, `n.cabs`); `sec` es la clave de la abierta y `secAct()` la busca.
  `parteSec()`/`compone()` separan el tramo que se edita del resto del archivo (`tramo`): todo cambio de `n.txt` desde fuera del editor debe
  llamar a `ponTexto()`. `renombraSec()` corrige los enlaces. En los mapas son nodos `s:ruta#clave` con `sec`; su `nota` es la que las contiene.
- **Carpeta → documento** — `unifica()` lo calcula sin tocar nada (compone dos veces: la primera, para saber dónde cae cada encabezado) y `une1()`
  escribe: copia en la papelera, documento, enlaces de fuera y, al final, borra las notas. `cadena()` resuelve anclas `#Uno#Dos`.
- **Juntar el diario** — `periodos()` (meses y años acabados con notas del día), `planDiario()` (qué va en cada sección) y `une1()` con ese plan.
  Nunca solo: lo pide el usuario con el botón de la lista.
- **Mover sección** — `mudaSec()`, también con dos pasadas; guarda el destino antes que el origen. Comparte con `unifica()` `apunta()` (reescribe un
  enlace) y `anclaCorta()`. `destinoSec()` interpreta el destino escrito.
- **Navegación** — `ve()` apila en el historial; `aplica()` pinta un estado. Así funciona «atrás» en Android y los botones ← →
  (`pos`, `tope`, `pintaIr()`); `mudadas` sigue a las notas renombradas.

## Al terminar cualquier cambio

1. Sube `VERSION` en `sw.js` y en `index.html`, iguales (`mindmap-vN`; el prefijo importa: solo se borran las cachés propias).
2. Prueba en el navegador; en las pruebas se puede sustituir `showDirectoryPicker` por una carpeta de
   `navigator.storage.getDirectory()`.
