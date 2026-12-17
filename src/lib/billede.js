export const BUCKET = 'projekter';

export async function shrink(file, max = 2000) {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    const encode = (type) => new Promise((resolve) => canvas.toBlob(resolve, type, 0.85));
    const webp = await encode('image/webp');
    if (webp?.type === 'image/webp') return webp;
    return (await encode('image/jpeg')) || file;
  } catch {
    return file;
  }
}

export function extension(blob) {
  return { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }[blob.type] || 'jpg';
}

export function storagePath(url) {
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const i = url?.indexOf(marker) ?? -1;
  return i >= 0 ? decodeURIComponent(url.slice(i + marker.length)) : null;
}
