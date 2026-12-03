"""Extracción trazable cuando se aporte el PDF. Requiere PyMuPDF: pip install pymupdf.
Uso: python extraer_pdf.py original.pdf directorio_salida
Las páginas renderizadas permiten localizar vectores que no aparecen como imágenes.
No modifica el PDF, no convierte automáticamente vectores en logos independientes.
"""
import hashlib
import json
from pathlib import Path
import sys
import fitz


def main():
    if len(sys.argv) != 3:
        raise SystemExit('Uso: python extraer_pdf.py original.pdf directorio_salida')
    source = Path(sys.argv[1]).resolve()
    target = Path(sys.argv[2]).resolve()
    target.mkdir(parents=True, exist_ok=True)
    seen = {}
    occurrences = []
    with fitz.open(source) as doc:
        for number, page in enumerate(doc, 1):
            page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False).save(
                target / f'pagina-{number:03d}.png')
            for item in page.get_images(full=True):
                xref, smask = item[:2]
                raw = doc.extract_image(xref)
                digest = hashlib.sha256(raw['image']).hexdigest()
                filename = seen.get(digest)
                if filename is None:
                    filename = f'imagen-{len(seen)+1:03d}.{raw["ext"]}'
                    (target / filename).write_bytes(raw['image'])
                    seen[digest] = filename
                record = {'pagina': number, 'xref': xref, 'archivo': filename,
                          'sha256': digest, 'ancho': raw['width'], 'alto': raw['height'],
                          'smask_xref': smask}
                if smask:
                    mask = doc.extract_image(smask)
                    mask_name = f'mascara-xref-{smask}.{mask["ext"]}'
                    (target / mask_name).write_bytes(mask['image'])
                    record['mascara_archivo'] = mask_name
                occurrences.append(record)
    manifest = {'pdf': source.name, 'sha256_pdf': hashlib.sha256(source.read_bytes()).hexdigest(),
                'imagenes_unicas': len(seen), 'apariciones': occurrences,
                'nota': 'Inspeccionar renderizados para vectores y composiciones. No incluye recorte automático de logos vectoriales.'}
    (target / 'inventario.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f'{len(seen)} imágenes únicas. Inventario y páginas en {target}')


if __name__ == '__main__':
    main()
