"""
Otimiza as imagens da pasta imagens/ antes de publicar.

- Reduz fotos muito grandes (lado maior até LADO_MAXIMO px).
- Recomprime JPG/WEBP com boa qualidade e PNG sem perda.
- Remove dados ocultos da câmera (EXIF/GPS), mas corrige a rotação antes.
- Mantém o mesmo nome de arquivo: o obras.json não precisa mudar.
- Cada imagem é otimizada só uma vez (lista em .imagens-otimizadas.json),
  para não perder qualidade a cada publicação.
- Se a versão otimizada não ficar menor, o original é mantido.

Uso: python otimizar_imagens.py [pasta_do_site]
"""
import hashlib
import json
import os
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    print("ERRO: falta a biblioteca Pillow. Instale com:  python -m pip install Pillow")
    sys.exit(1)

LADO_MAXIMO = 2400          # px — suficiente para páginas de HQ e telas grandes
QUALIDADE_JPG = 82
QUALIDADE_WEBP = 82
EXTENSOES = {".jpg", ".jpeg", ".png", ".webp"}

PASTA_SCRIPT = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.dirname(PASTA_SCRIPT)
PASTA_IMAGENS = os.path.join(RAIZ, "imagens")
REGISTRO = os.path.join(PASTA_SCRIPT, ".imagens-otimizadas.json")


def hash_arquivo(caminho):
    h = hashlib.sha256()
    with open(caminho, "rb") as f:
        for bloco in iter(lambda: f.read(1 << 20), b""):
            h.update(bloco)
    return h.hexdigest()


def kb(n):
    return f"{n / 1024:,.0f} KB".replace(",", ".")


def otimizar(caminho):
    """Devolve (tamanho_antes, tamanho_depois) ou None se manteve o original."""
    ext = os.path.splitext(caminho)[1].lower()
    antes = os.path.getsize(caminho)

    with Image.open(caminho) as original:
        if getattr(original, "is_animated", False):
            return None  # GIF/WEBP animado: não mexe
        img = ImageOps.exif_transpose(original)
        icc = original.info.get("icc_profile")

        redimensionou = max(img.size) > LADO_MAXIMO
        if redimensionou:
            img.thumbnail((LADO_MAXIMO, LADO_MAXIMO), Image.LANCZOS)

        temporario = caminho + ".tmp"
        opcoes = {"icc_profile": icc} if icc else {}
        if ext in (".jpg", ".jpeg"):
            if img.mode not in ("RGB", "L"):
                img = img.convert("RGB")
            img.save(temporario, "JPEG", quality=QUALIDADE_JPG, optimize=True,
                     progressive=True, **opcoes)
        elif ext == ".webp":
            img.save(temporario, "WEBP", quality=QUALIDADE_WEBP, method=6, **opcoes)
        else:  # .png — sem perda
            img.save(temporario, "PNG", optimize=True, **opcoes)

    depois = os.path.getsize(temporario)
    if depois < antes:
        os.replace(temporario, caminho)
        return antes, depois
    os.remove(temporario)
    return None


def main():
    if not os.path.isdir(PASTA_IMAGENS):
        print("Pasta imagens/ não encontrada em", RAIZ)
        return 1

    try:
        with open(REGISTRO, encoding="utf-8") as f:
            registro = json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        registro = {}

    total_antes = total_depois = otimizadas = puladas = 0
    erros = []
    vistos = set()

    for pasta, _, arquivos in os.walk(PASTA_IMAGENS):
        for nome in sorted(arquivos):
            if os.path.splitext(nome)[1].lower() not in EXTENSOES:
                continue
            caminho = os.path.join(pasta, nome)
            chave = os.path.relpath(caminho, RAIZ).replace("\\", "/")
            vistos.add(chave)

            atual = hash_arquivo(caminho)
            if registro.get(chave) == atual:
                puladas += 1
                continue

            try:
                resultado = otimizar(caminho)
            except Exception as erro:  # imagem corrompida, formato estranho etc.
                erros.append(f"{chave}: {erro}")
                continue

            if resultado:
                antes, depois = resultado
                total_antes += antes
                total_depois += depois
                otimizadas += 1
                print(f"  otimizada  {chave}  {kb(antes)} -> {kb(depois)}")
            registro[chave] = hash_arquivo(caminho)

    # Esquece imagens que foram apagadas
    registro = {k: v for k, v in registro.items() if k in vistos}
    with open(REGISTRO, "w", encoding="utf-8") as f:
        json.dump(registro, f, ensure_ascii=False, indent=1, sort_keys=True)

    if otimizadas:
        economia = 100 * (1 - total_depois / total_antes)
        print(f"Imagens otimizadas: {otimizadas}  ({kb(total_antes)} -> {kb(total_depois)}, -{economia:.0f}%)")
    else:
        print("Nenhuma imagem nova para otimizar.")
    if puladas:
        print(f"Já otimizadas antes: {puladas}")
    for e in erros:
        print("  AVISO: não consegui otimizar", e)
    return 0


if __name__ == "__main__":
    sys.exit(main())
