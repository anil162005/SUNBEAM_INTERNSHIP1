const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
  },
  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
  },
];

//1. Display all students
for(let i = 0; i < students.length; i++) {
    console.log(`Student Name: ${students[i].name}, Email: ${students[i].email}, Course: ${students[i].course}, Marks: ${students[i].marks}, City: ${students[i].city}, Active: ${students[i].isActive}`);
}
//2. Display only the name, email and course of each student using the map() method
const arr2 = students.map((e) => {
  return{
    Name:e.name,
    Email:e.email,
    Course:e.course
  }
  }).forEach((e) => console.log(e))


//3. Display all students enrolled in the MERN Stack course using the filter() method
const arr3 = students.filter((e) => e.course="MERN Stack").forEach((e) => console.log(e))

//4. Display all students who have scored more than 75 marks using the filter() method
const arr4 = students.filter((user) => user.marks > 75).forEach((user) => console.log(user))

//5. Find the student whose ID is 3 using the find() method
const arr5 = students.find((e) => e.id === 3);
console.log(arr5);

//6. Sort students by their marks in descending order using the sort() method
const arr6 = students.sort((a, b) => b.marks - a.marks).forEach((e) => console.log(e));

//7. Display the names of all students in uppercase using the map() method
const arr7 = students.map((e) => {
  return {
    Name: e.name.toUpperCase(),
    Email: e.email,
    Course: e.course
  };
}).forEach((e) => console.log(e));