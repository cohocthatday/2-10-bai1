const student = {
  name: "Nguyen Van A",
  age: 20,
  gender: "male",
  scores: {
    math: 8,
    english: 7,
    science: 9
  }
};

console.log("Tên:", student.name);
console.log("Tuổi:", student.age);

const scores = student.scores;
const average = (scores.math + scores.english + scores.science) / 3;
console.log("Điểm trung bình:", average);

student.address = "Ha Noi";

delete student.gender;

console.log("Thông tin sinh viên sau cập nhật:", student);
