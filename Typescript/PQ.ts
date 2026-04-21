interface employeedetail{
    id:number,
    name:string,
    salary:number,
    department:string,
};

let newemployee:employeedetail[]=[
    {id:123,name:"jack",salary:30000,department:"electrical"}
]










//display employee
function displayemployee():void{
    newemployee.forEach(emp=>{
        console.log(`id:$(emp.id),name:$(emp.name),salary:$(emp.salary),department:$(emp.department)`);
        
    })
}