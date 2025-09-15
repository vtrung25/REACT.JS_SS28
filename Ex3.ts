function processArray(
  arr: number[],
  callback: (item: number, index: number) => void
): void {
  let index = 0;

  function next() {
    if (index < arr.length) {
      callback(arr[index], index);
      index++;
      setTimeout(next, 1000);
    }
  }
  next();
}
