const employees = [
  {
    id: 1,
    firstName: "Amit",
    email: "employee1@example.com",
    password: "123",
    taskCount: {
      active: 0,
      newTask: 0,
      completed: 0,
      failure: 0
    },
    tasks: [

    ]
  },
  {
    id: 2,
    firstName: "Rohit",
    email: "employee2@example.com",
    password: "123",
    taskCount: {
      active: 0,
      newTask: 0,
      completed:0,
      failure: 0
    },
    tasks: [
    ]
  },
  {
    id: 3,
    firstName: "Priya",
    email: "employee3@example.com",
    password: "123",
    taskCount: {
      active: 0,
      newTask: 0,
      completed: 0,
      failure: 0
    },
    tasks: [
    ]
  },
  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@example.com",
    password: "123",
    taskCount: {
      active: 0,
      newTask: 0,
      completed: 0,
      failure: 0
    },
    tasks: [
    ]
  },
  {
    id: 5,
    firstName: "Karan",
    email: "employee5@example.com",
    password: "123",
    taskCount: {
      active: 0,
      newTask: 0,
      completed: 0,
      failure: 0
    },
    tasks: [
    ]
  }
];

const admin = [
    {
        "id": 1,
        firstName: "DaddyIsHere",
        "email": "admin@example.com",
        "password": "123"
    }
]

export function setlocalstorage(){
localStorage.setItem('employees',JSON.stringify(employees))
localStorage.setItem('admin',JSON.stringify(admin))
}
export function getlocalstorage(){
  if(!localStorage.getItem('admin') || !localStorage.getItem('employees')){
    setlocalstorage()
  }
   let employees= JSON.parse(localStorage.getItem('employees'))
   let admin =JSON.parse(localStorage.getItem('admin'))
 
   return {admin,employees}

}