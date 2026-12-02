//objects key:value

const user = {
  name: "Fayaz",
  age: 21,
  skills: ["Python", "SQL"],
};
console.log(user.age)
console.log(user.name);

console.log(user["age"]);
user.age = 22;
user.city = "Dhaka";
console.log(user);

const students = [
  { id: 101, name: "Rafi", marks: 78, passed: true },
  { id: 102, name: "Nusrat", marks: 35, passed: false },
  { id: 103, name: "Tanvir", marks: 92, passed: true },
  { id: 104, name: "Mim", marks: 28, passed: false },
  { id: 105, name: "Sakib", marks: 65, passed: true },
];

const nums = [1, 2, 3, 4];
const total = nums.reduce((sum, n) => sum + n, 0);

const allnames = students.map((n)=> n.name)
console.log(allnames)

const failedst = students.filter((n)=> !n.passed )
console.log(failedst)

const totalmarks = students.reduce((sum,n)=> sum +n.marks,0 )
console.log(totalmarks)

const totalmarks1 = students.filter((n)=> n.passed).reduce((sum,n)=> sum +n.marks,0 )
console.log(totalmarks1)

const finding = students.find((n)=> n.id ==103)
console.log(finding)

const cpass = students.reduce((sum,n)=> sum+n.passed,0 )
console.log(cpass)
console.log(students.reduce((count, student) => count + (student.passed ? 1 : 0), 0))