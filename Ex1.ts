function calculate(
  a: number,
  b: number,
  callback: (result: number) => void
): void {
  const sum = a + b;
  callback(sum);
}
calculate(2, 5, (result) => {
  console.log("Tổng là: ", result);
});
