function flatten<T>(arr: T[][]): T[] {
    let result: T[] = [];
    for (let i of arr) {
        result.push(...i);
    }
    return result;
}
console.log(flatten([[1, 2], [3, 4], [5, 6]]));