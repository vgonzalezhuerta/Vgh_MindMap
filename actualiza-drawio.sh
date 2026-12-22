#!/usr/bin/env bash
# Regenera drawio/ (el editor de diagramas incluido en la app) a partir de una copia del repositorio oficial:
#   git clone --depth 1 https://github.com/jgraph/drawio /ruta/drawio && ./actualiza-drawio.sh /ruta/drawio
# Después: sube DRAWIO y VERSION en sw.js.
set -euo pipefail
W="$1/src/main/webapp"; D="$(cd "$(dirname "$0")" && pwd)/drawio"
[ -f "$W/js/app.min.js" ] || { echo "No encuentro $W/js/app.min.js" >&2; exit 1; }
rm -rf "$D"; mkdir -p "$D/js/plantuml" "$D/resources" "$D/mxgraph"
for f in app.min extensions.min stencils.min shapes-14-6-5.min orgchart.min bootstrap main PreConfig PostConfig; do cp "$W/js/$f.js" "$D/js/"; done
cp "$W"/js/plantuml/*min* "$D/js/plantuml/"
cp "$W/resources/dia.txt" "$W/resources/dia_es.txt" "$D/resources/"
cp -r "$W/mxgraph/css" "$W/mxgraph/images" "$D/mxgraph/"
cp -r "$W"/{styles,images,img,templates,math4,stencils,index.html,favicon.ico} "$D/"
# Fuera las plantillas de nubes y redes (pesan mucho) y las bibliotecas que se descargan de internet.
rm -rf "$D/templates/cloud" "$D/templates/network"
sed -i -e '/<clibs /,/<\/clibs>/d' -e '/url="cloud\//d' -e '/url="network\//d' "$D/templates/index.xml"
# El editor solo puede hablar con su propia carpeta: los diagramas no salen del dispositivo.
CSP="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' data: blob:; media-src 'self' data: blob:; worker-src 'self' blob:; frame-src 'self' blob:; form-action 'none'; base-uri 'self'"
sed -i "s#<meta charset=\"utf-8\">#&\n    <meta http-equiv=\"Content-Security-Policy\" content=\"$CSP\">#" "$D/index.html"
grep -q Content-Security-Policy "$D/index.html"
cp "$1/LICENSE" "$D/LICENSE"
cat > "$D/LEEME.txt" <<T
draw.io $(cat "$1/VERSION") — https://github.com/jgraph/drawio
Copyright JGraph Holdings Ltd y draw.io AG. Código bajo licencia Apache 2.0 (LICENSE); plantillas, CC BY 4.0
(templates/LICENSE). Los iconos y formas no pueden usarse en productos de Atlassian ni de su marketplace.
Copia reducida con actualiza-drawio.sh: faltan archivos y se han modificado index.html (Content-Security-Policy)
y templates/index.xml (menos plantillas).
T
du -sh "$D"
