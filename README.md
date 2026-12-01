# Transcriptor Multiformato (Cloudflare)

## Funciones
- TXT: lectura directa en navegador.
- PDF: extracción de texto y OCR en páginas sin texto, con PDF.js + Tesseract.js.
- Imágenes: OCR español/inglés con Tesseract.js.
- DOCX: extracción de texto con Mammoth.
- Audio: transcripción mediante Cloudflare Workers AI (modelo Whisper).

## Despliegue
1. Sube esta carpeta a un repositorio GitHub.
2. En Cloudflare Workers & Pages crea un Worker y conecta el repositorio (o usa Wrangler).
3. Asegúrate de que la configuración de AI binding `AI` esté habilitada para Workers AI.
4. Deploy. La configuración `wrangler.toml` incluye binding AI y Assets.

## Despliegue desde terminal
- `npm install -D wrangler`
- `npx wrangler login`
- `npx wrangler deploy`

## Límites / notas
- Endpoint de audio limitado a 25 MB. La disponibilidad y cuota del modelo Workers AI dependen de tu cuenta.
- El procesamiento de PDF, imágenes y DOCX ocurre en el navegador mediante bibliotecas CDN; requiere Internet.
- Video no está incluido en esta versión de Cloudflare.
- No se requiere Flask, Python, Tesseract de escritorio ni FFmpeg.
