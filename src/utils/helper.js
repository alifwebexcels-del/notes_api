function getNextId(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Expected an array of notes.");
  }

  const id = arr.reduce((max, item) => {
    const itemId = Number(item?.id);
    return Number.isSafeInteger(itemId) && itemId > max ? itemId : max;
  }, 0);

  return id + 1;
}

module.exports = { getNextId };
