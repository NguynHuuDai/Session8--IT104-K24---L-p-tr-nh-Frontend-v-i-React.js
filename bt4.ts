function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

let student = { name: "David", age: 20 };
let course = { subject: "Math", score: 9 };

let result = mergeObjects(student, course);
console.log(result);
