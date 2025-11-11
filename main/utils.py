from io import BytesIO
from pathlib import Path
from uuid import uuid4

from django.core.files.uploadedfile import InMemoryUploadedFile
from PIL import Image


def to_webp_uploaded(file_obj, quality: int = 85) -> InMemoryUploadedFile:
    """
    Превращает любой загруженный файл-изображение в .webp (в памяти).
    Возвращает InMemoryUploadedFile, готовый для присвоения в ImageField.
    """
    file_obj.seek(0)
    
    img = Image.open(file_obj)

    # Приведём режим к корректному для WebP
    if img.mode not in ("RGB", "RGBA"):
        img = img.convert("RGBA" if "A" in img.getbands() else "RGB")

    buf = BytesIO()
    # method=6 — хороший компромисс по качеству/весу
    img.save(buf, format="WEBP", quality=quality, method=6)
    size = buf.tell()
    buf.seek(0)

    # уникаем коллизий — новое имя
    new_name = f"{Path(file_obj.name).stem}-{uuid4().hex[:8]}.webp"
    return InMemoryUploadedFile(
        buf,
        field_name="ImageField",
        name=new_name,
        content_type="image/webp",
        size=size,
        charset=None,
    )
