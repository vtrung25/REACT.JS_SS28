type Callback = () => void;

function task1(next: Callback): void {
  setTimeout(() => {
    console.log("Task 1 hoàn thành sau 1 giây");
    next();
  }, 1000);
}

function task2(next: Callback): void {
  setTimeout(() => {
    console.log("Task 2 hoàn thành sau 1.5 giây");
    next();
  }, 1500);
}

function task3(next: Callback): void {
  setTimeout(() => {
    console.log("Task 3 hoàn thành sau 2 giây");
    next();
  }, 2000);
}

task1(() => {
  task2(() => {
    task3(() => {
      console.log("Hoàn thành!");
    });
  });
});
