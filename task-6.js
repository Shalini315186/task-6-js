let employees = [
    {
        id: 101,
        name: "Arun",
        department: "IT",
        salary: 35000,
        experience: 2,
        skills: ["JavaScript", "HTML", "CSS"]
    },
    {
        id: 102,
        name: "Bala",
        department: "HR",
        salary: 45000,
        experience: 4,
        skills: ["Recruitment", "Communication", "Excel"]
    },
    {
        id: 103,
        name: "Kamal",
        department: "IT",
        salary: 60000,
        experience: 5,
        skills: ["JavaScript", "React", "Node.js"]
    },
    {
        id: 104,
        name: "Divya",
        department: "Finance",
        salary: 50000,
        experience: 3,
        skills: ["Accounting", "Excel", "SQL"]
    },
    {
        id: 105,
        name: "Priya",
        department: "IT",
        salary: 75000,
        experience: 7,
        skills: ["Java", "Spring Boot", "SQL"]
    },
    {
        id: 106,
        name: "Ravi",
        department: "Marketing",
        salary: 40000,
        experience: 2,
        skills: ["Digital Marketing", "SEO", "Communication"]
    },
    {
        id: 107,
        name: "Sneha",
        department: "IT",
        salary: 55000,
        experience: 4,
        skills: ["Python", "Django", "MySQL"]
    },
    {
        id: 108,
        name: "Vijay",
        department: "Finance",
        salary: 65000,
        experience: 6,
        skills: ["Excel", "SQL", "Power BI"]
    }
];

// ! 1.Display all employees

console.log("....Here we display all the employees...");


employees.forEach(element => {
   console.log(
    "id : " +element.id + " " + "Name : " +element.name + " " + "Department : " +element.department 
    + " " +"Salary : " + element.salary +" " +"Experience : " +element.experience 
    + "  " +"Skills : " +element.skills)
});

// ! 2.Find employees

console.log("....Employees salary is above 40000...");


employees.filter((emp)=>{
    if (emp.salary > 40000) {
        console.log("Person got above 40000 salary is " + emp.name);
    }
})

//! 3. Find a particular employee
 
console.log("...Finding the specific person using id....");

let findid=employees.find((emp)=>{
    return emp.id===102
})

console.log(findid);

//! 4. Calculate total salary

let totalsal=employees.reduce((total,emp)=>{
    return total +emp.salary
},0)

console.log("Total Salary = " + totalsal);

//! 5. Check salary condition

let checksal=employees.some((emp)=>{
    return emp.salary > 100000;
})
console.log(checksal);

// ! 6. Check experience

let checkexp=employees.every((emp)=>{
    return emp.experience > 1
})
console.log(checkexp);

// ! 7. Sort employees

console.log("....sort the employees based on the salary ...");


let sortsal=employees.sort((a,b)=>{
    return a.salary-b.salary
})

console.log(sortsal);

// ! 8. Array manipulation

employees.push({
    id: 109,
    name: "Meena",
    department: "HR",
    salary: 48000,
    experience: 3,
    skills: ["Communication", "Excel", "Recruitment"]
});

console.log(employees);

employees.pop()

console.log(employees);

employees.unshift({
    id: 110,
    name: "Suresh",
    department: "IT",
    salary: 52000,
    experience: 3,
    skills: ["JavaScript", "React", "CSS"]
});

console.log(employees);

employees.shift();

console.log(employees);

// ! 9. Destructuring

let {name,department,salary} = employees[0]

console.log(name);
console.log(department);
console.log(salary);

let [skill1,skill2,skill3]=employees[0].skills

console.log(skill1);
console.log(skill2);
console.log(skill3);

// ! 10. Spread operator



let newEmployees = [
    ...employees,
    {
        id: 109,
        name: "Meena",
        department: "HR",
        salary: 48000,
        experience: 3,
        skills: ["Communication", "Excel", "Recruitment"]
    }
];


console.log(newEmployees);
console.log(employees);

// ! 11. Rest operator

function empskills(name, ...skills) {

    console.log(name);

    for (let skill of skills) {
        console.log(skill);
    }
}

empskills("Priya", "Java", "Spring Boot", "SQL");

// ! 12. Functions




function addEmployee(employee) {
    employees.push(employee);
    console.log("Employee added successfully");
}

addEmployee({
    id: 109,
    name: "Meena",
    department: "HR",
    salary: 48000,
    experience: 3,
    skills: ["Communication", "Excel", "Recruitment"]
    
});

function deleteemployee(id) {
    let index=employees.findIndex((emp)=>{
        return emp.id===id;
    })

    if (index !== -1) {
        employees.splice(index,1);
        console.log("Employee deleted successfully");
    }else{
        console.log("Employee not found");
    }
}
deleteemployee(109);

function searchEmployee(id) {

    let employee = employees.find((emp) => {
        return emp.id === id;
    });

    if (employee) {
        console.log("Employee Found:");
        console.log(employee);
    } else {
        console.log("Employee not found");
    }
}

searchEmployee(103)

function calculateTotalSalary() {

    let total = employees.reduce((sum, emp) => {
        return sum + emp.salary;
    }, 0);

    console.log("Total Salary = ₹" + total);
}
calculateTotalSalary()

function displayEmployees() {

    for (let emp of employees) {
        console.log(
            emp.id + " - " +
            emp.name + " - " +
            emp.department + " - ₹" +
            emp.salary
        );
    }
}
displayEmployees()

// ! 13. Conditional statements

function salaryCategory(salary) {
    if (salary >=0 && salary<=30000) {
        return "junior";
    }else if(salary>=30001 && salary <=60000){
        return "Mid Level"
    }else{
        return "senior"
    }
}
console.log(salaryCategory(25000));
console.log(salaryCategory(50000));
console.log(salaryCategory(75000));

// ! 14. Date

employees[0].joiningDate = new Date("2022-06-15");
employees[1].joiningDate = new Date("2021-03-10");
employees[2].joiningDate = new Date("2020-08-20");
employees[3].joiningDate = new Date("2023-01-05");
employees[4].joiningDate = new Date("2019-07-12");
employees[5].joiningDate = new Date("2022-11-25");
employees[6].joiningDate = new Date("2021-09-18");
employees[7].joiningDate = new Date("2020-04-30");
let emp = employees[0];

console.log("Joining Year:", emp.joiningDate.getFullYear());
console.log("Joining Month:", emp.joiningDate.getMonth() + 1);

// ! 15. User Input

let id = Number(prompt("Enter Employee ID:"));

let employee = employees.find((emp) => {
    return emp.id === id;
});

if (employee) {

    console.log("Employee Found");
    console.log("ID:", employee.id);
    console.log("Name:", employee.name);
    console.log("Department:", employee.department);
    console.log("Salary:", employee.salary);
    console.log("Experience:", employee.experience);
    console.log("Skills:", employee.skills);
    console.log("Joining Year:", employee.joiningDate.getFullYear());
    console.log("Joining Month:", employee.joiningDate.getMonth() + 1);
    console.log("Salary Category:", salaryCategory(employee.salary));

} else {
    console.log("Employee not found");

}

//  ! Bonus Task ⭐

function displayemp(params) {
    console.log("----- All Employees -----");
    for (let emp of employees) {
        console.log(
            emp.id + " | " +
            emp.name + " | " +
            emp.department + " | ₹" +
            emp.salary
        );
        
    }
}

// 2. Add Employee

function addemp() {
    let id = Number(prompt("Enter Employee ID:"));
    let name = prompt("Enter Employee Name:");
    let department = prompt("Enter Department:");
    let salary = Number(prompt("Enter Salary:"));
    let experience = Number(prompt("Enter Experience:"));

    let employee={
        id:id,
        name:name,
        department:department,
        salary:salary,
        experience:experience,
        skills:[]
    }
    employees.push(employee);

    console.log("Employee added successfully!");
}


// 3. Search Employee

function searchEmp() {
    let id = Number(prompt("Enter Employee ID:"));
    let employee=employees.find((emp)=>{
        return emp.id===id;
    });
    if(employee){
        console.log("Employee Found");
        console.log("ID:", employee.id);
        console.log("Name:", employee.name);
        console.log("Department:", employee.department);
        console.log("Salary:", employee.salary);
        console.log("Experience:", employee.experience);
        console.log("Skills:", employee.skills);
    }else{
        console.log("Employee not found");
    }
}

// 4. Filter High Salary Employees

function highSalaryEmployees(){
    let res=employees.filter((emp)=>{
        return emp.salary > 60000;
    })
    console.log("----- High Salary Employees -----");
    for (let emp of res) {
        console.log( emp.name + " - ₹" + emp.salary);
        
    }
    
}

// 5. Calculate Total Salary

function calculateTotalSalary() {

    let total = employees.reduce((sum, emp) => {
        return sum + emp.salary;
    }, 0);

    console.log("Total Salary = ₹" + total);
}

// 6. Sort By Salary

function sortBysal(params) {
    let sortedEmp=[...employees];
    sortedEmp.sort((a,b)=>{
        return a.salary - b.salary;
    });
    console.log("Employees sorted by salary");
    for (let e of sortedEmp) {
        console.log( emp.name + " - ₹" + emp.salary);
        
    }

    }

// 7. Delete Employee

function deleteEmployee() {

    let id = Number(prompt("Enter Employee ID to delete:"));

    let index = employees.findIndex((emp) => {
        return emp.id === id;
    });

    if (index !== -1) {

        employees.splice(index, 1);

        console.log("Employee deleted successfully!");

    } else {

        console.log("Employee not found");

    }
}

let choice;
do{
    choice=Number(prompt(
          "===== Employee Management System =====\n\n" +
          "1.Display all Employees\n" +
          "2.Add Employee \n" +
          "3.Search Employee\n " +
          "4. Filter High Salary Employees\n" +
        "5. Calculate Total Salary\n" +
        "6. Sort By Salary\n" +
        "7. Delete Employee\n" +
        "8. Exit\n\n" +
        "Enter your choice:"
    ));
   
    switch (choice) {

        case 1:
            displayemp();
            break;

        case 2:
            addemp();
            break;

        case 3:
            searchEmp();
            break;

        case 4:
            highSalaryEmployees();
            break;

        case 5:
            calculateTotalSalary();
            break;

        case 6:
            sortBysal();
            break;

        case 7:
            deleteEmployee();
            break;

        case 8:
            console.log("Thank you! Exiting...");
            break;

        default:
            console.log("Invalid choice. Please enter 1 to 8.");

    } 
}while (choice !== 8);





