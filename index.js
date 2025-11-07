const SELECTOR = {
  USERS: '#users',
  STUDENT: '[data-role="student"]'
};

const studentsList = [...document.querySelectorAll(`${SELECTOR.USERS} li${SELECTOR.STUDENT}`)];

const getSortedStudents = (list) => {
  return list
    .map(listItem => {
      const age = parseInt(listItem.dataset.age, 10);
      return {
        name: listItem.textContent.trim(),
        age: Number.isNaN(age) ? null : age
      };
    })
    .sort((a, b) => (a.age === null) - (b.age === null) || a.age - b.age);
};

const sortedStudents = getSortedStudents(studentsList);

console.log('Students:', sortedStudents.map(student => student.name));
console.log('Youngest student:', sortedStudents.find(student => student.age !== null)?.name);
