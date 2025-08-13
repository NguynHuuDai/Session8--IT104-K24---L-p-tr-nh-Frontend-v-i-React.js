function search<T extends number>(arr: T[]): T | undefined {
  let result: T | undefined = undefined;
  
  arr.forEach(item => {
    if (result === undefined && item % 2 === 0) {
      result = item;
    }
  });

  return result;
}

let numbers = [1, 3, 7, 8, 11];
console.log(search(numbers));

let moreNumbers = [1, 3, 5];
console.log(search(moreNumbers)); 
