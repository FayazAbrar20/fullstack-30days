const students = [
  { id: 101, name: "Rafi", marks: 78, passed: true },
  { id: 102, name: "Nusrat", marks: 35, passed: false },
  { id: 103, name: "Tanvir", marks: 92, passed: true },
  { id: 104, name: "Mim", marks: 28, passed: false },
  { id: 105, name: "Sakib", marks: 65, passed: true },
];

const student = { id: 103, name: "Tanvir", marks: 92 };



const scores = [92, 78, 65];
const [first, second] = scores;
console.log(first, second);

const describe = ({ name, marks }) => `${name} scored ${marks}`;
console.log(describe(student));

const a = [1, 2];
const b = [...a, 3, 4];

const updated = { ...student, marks: 95 };
console.log(updated);
console.log(student.marks);

const { name, marks } = students[0];
console.log(`${name} has ${marks} marks`);

const badge = ({ name, passed }) => `${name} ${passed ? "✅" : "❌"}`;

const badges = students.map(badge);
console.log(badges);

const updatedMim = { ...students[3], marks: 45 ,passed: true };
console.log(updatedMim);
console.log(students[3]);

const updatedmarks1 = students.map((stud1)=>({...stud1,marks:stud1.marks+5}));
console.log(updatedmarks1);

console.log(students.map((lesson) => lesson.id === 103 ? { ...lesson, completed: true } : lesson))
