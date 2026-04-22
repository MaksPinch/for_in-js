export default function orderByProps(obj, sortOrder) {
  const sorted = [];
  const others = [];

  for (const key of sortOrder) {
    if (key in obj) {
      sorted.push({ key: key, value: obj[key] });
    }
  }

  for (const prop in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, prop)) {
      if (!sortOrder.includes(prop)) {
        others.push({ key: prop, value: obj[prop] });
      }
    }
  }

  others.sort((a, b) => {
    if (a.key > b.key) {
      return 1;
    } else {
      return -1;
    }
  });

  const result = sorted.concat(others);

  return result;
}
