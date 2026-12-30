"""Actualiza las versiones de los CSS y JavaScript locales antes de publicar."""

import argparse
import hashlib
import re
from pathlib import Path


RAIZ = Path(__file__).resolve().parent.parent
RECURSO = re.compile(
    r"""(?P<atributo><(?:link\b[^>]*?\shref|script\b[^>]*?\ssrc)\s*=\s*)"""
    r"""(?P<comilla>["'])(?P<ruta>(?!/)[\w./-]+\.(?:css|js))"""
    r"""(?:\?v=[\w.-]+)?(?P=comilla)""",
    re.IGNORECASE,
)


def versionar(pagina, contenido):
    def reemplazar(coincidencia):
        atributo, comilla, ruta = coincidencia.groups()
        archivo = (pagina.parent / ruta).resolve()
        if not archivo.is_relative_to(RAIZ):
            raise ValueError(f"Ruta fuera del sitio en {pagina.name}: {ruta}")
        version = hashlib.sha256(archivo.read_bytes()).hexdigest()[:12]
        return f"{atributo}{comilla}{ruta}?v={version}{comilla}"

    return RECURSO.sub(reemplazar, contenido)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verificar sin modificar archivos")
    opciones = parser.parse_args()
    cambios = {}
    for pagina in sorted(RAIZ.glob("*.html")) + [RAIZ / "playlist/index.html"]:
        original = pagina.read_bytes().decode("utf-8")
        nuevo = versionar(pagina, original)
        if nuevo != original:
            cambios[pagina] = nuevo

    for pagina, contenido in cambios.items():
        print(pagina.relative_to(RAIZ))
        if not opciones.check:
            pagina.write_bytes(contenido.encode("utf-8"))
    if opciones.check and cambios:
        raise SystemExit("Hay versiones pendientes. Ejecuta python3 scripts/versionar.py")


if __name__ == "__main__":
    main()
