let arr = [1,2,3,4,5,6,5];
const findMethod = arr.find(i => i == 6);
console.log(findMethod);

// which does not match with a specific condition
const notFound = arr.filter(i => i != 6);
console.log(notFound);