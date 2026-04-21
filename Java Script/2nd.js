let arr = [
    {id:123,name:"Akshay",age:18},
    {id:234,name:"ak",age:19},
    {id:345,name:"akbhai",age:20}
];

console.log(arr[2]);
console.log(arr[1].age);
arr.forEach((arr)=>{
    console.log(arr.name,arr.id);
});

delete arr[0].name;
console.log(arr);

arr.forEach((arr,index)=>{
    console.log(index,arr.name);
})