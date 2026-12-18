function getNextId(arr) {
  if (!Array.isArray(arr)) {
    return null;
  }
  const id = arr.reduce((max, item) => {
    const itemId = Number(item.id);
    return Number.isSafeInteger(itemId) && itemId > max ? itemId : max;
  }, 0);

  return id;
}

module.exports = { getNextId };
