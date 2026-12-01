export function paginate(items, page, pageSize) {
  if (page <= 0 || pageSize <= 0) {
    throw new RangeError('La página y el tamaño deben ser mayores que cero');
  }

  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / pageSize);

  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  return {
    data: items.slice(startIndex, endIndex),
    totalPages,
    hasPrevious: page > 1,
    hasNext: page < totalPages,
  };
}
