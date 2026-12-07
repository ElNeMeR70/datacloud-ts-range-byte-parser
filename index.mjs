export function parseByteRange(header, totalSize) {
  const m = String(header || '').match(/^bytes=(\d*)-(\d*)$/);
  if (!m) return null;
  const start = m[1] === '' ? totalSize - Number(m[2]) : Number(m[1]);
  const end = m[1] === '' || m[2] === '' ? totalSize - 1 : Math.min(totalSize - 1, Number(m[2]));
  return start <= end && start >= 0 ? { start, end, length: end - start + 1 } : null;
}
