const a = [];
let size = parseInt(prompt("enter the size: "));
for(let i = 0 ; i < size ; i++) {
  elements = parseInt(prompt("enter the elements: "));
  a.push(elements);
}
console.log(a);
let search = parseInt(prompt("enter the element to be searched: "));
for(let j = 0 ; j < a.length ; j++) {
  if(search === a[j]) {
    console.log(`${search} element found`)
  } else {
    console.log(`${search} element not found`)
  }
}
