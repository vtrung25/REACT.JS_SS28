function delayCallback(callback: () => void, delay: number): void {
  setTimeout(callback, delay);
}
delayCallback(() => {
  console.log("Đã delay");
}, 3000);
