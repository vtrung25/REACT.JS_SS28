function checkCondition(
  condition: boolean,
  callback: (value: boolean) => void
): void {
  setInterval(() => {
    callback(condition);
  }, 1000);
}
checkCondition(true, (value: boolean) => {
  if (value) {
    console.log(`Điều kiện trả về: ${true}`);
  } else {
    console.log(`Điều kiện trả về: ${false}`);
  }
});
