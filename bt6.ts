function findElement<T>(arr: T[], value: T): T | undefined {
  let result: T | undefined = undefined;

  arr.forEach(item => {
    if (result === undefined && item === value) {
      result = item;
    }
  });

  return result;
}


let numbers = [1, 3, 7, 8, 11];
console.log(findElement(numbers, 7));  
console.log(findElement(numbers, 5));  

let names = ["Alice", "Bob", "Charlie"];
console.log(findElement(names, "Bob"));    
console.log(findElement(names, "David"));   
