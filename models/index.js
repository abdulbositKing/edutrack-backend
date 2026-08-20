const User = require("./User");
const Student = require("./Student");
const Teacher = require("./Teacher");
const Parent = require("./Parent");
const Course = require("./Course");
const Group = require("./Group");
const GroupStudent = require("./GroupStudent");
const Lesson = require("./Lesson");
const Attendance = require("./Attendance");
const Exam = require("./Exam");
const ExamResult = require("./ExamResult");
const Payment = require("./Payment");

Teacher.hasMany(Group, {
  foreignKey: "teacherId",
  as: "groups",
});

Group.belongsTo(Teacher, {
  foreignKey: "teacherId",
  as: "teacher",
});

Course.hasMany(Group, {
  foreignKey: "courseId",
  as: "groups",
});

Group.belongsTo(Course, {
  foreignKey: "courseId",
  as: "course",
});

Student.belongsToMany(Group, {
  through: GroupStudent,
  foreignKey: "studentId",
  otherKey: "groupId",
  as: "groups",
});

Group.belongsToMany(Student, {
  through: GroupStudent,
  foreignKey: "groupId",
  otherKey: "studentId",
  as: "students",
});

GroupStudent.belongsTo(Student, {
  foreignKey: "studentId",
  as: "student",
});

GroupStudent.belongsTo(Group, {
  foreignKey: "groupId",
  as: "group",
});

Student.hasMany(GroupStudent, {
  foreignKey: "studentId",
  as: "groupStudents",
});

Group.hasMany(GroupStudent, {
  foreignKey: "groupId",
  as: "groupStudents",
});

Parent.hasMany(Student, {
  foreignKey: "parentId",
  as: "children",
});

Student.belongsTo(Parent, {
  foreignKey: "parentId",
  as: "parent",
});

Group.hasMany(Lesson, {
  foreignKey: "groupId",
  as: "lessons",
});

Lesson.belongsTo(Group, {
  foreignKey: "groupId",
  as: "group",
});

Teacher.hasMany(Lesson, {
  foreignKey: "teacherId",
  as: "lessons",
});

Lesson.belongsTo(Teacher, {
  foreignKey: "teacherId",
  as: "teacher",
});

Course.hasMany(Lesson, {
  foreignKey: "courseId",
  as: "lessons",
});

Lesson.belongsTo(Course, {
  foreignKey: "courseId",
  as: "course",
});

Lesson.hasMany(Attendance, {
  foreignKey: "lessonId",
  as: "attendances",
});

Attendance.belongsTo(Lesson, {
  foreignKey: "lessonId",
  as: "lesson",
});

Student.hasMany(Attendance, {
  foreignKey: "studentId",
  as: "attendances",
});

Attendance.belongsTo(Student, {
  foreignKey: "studentId",
  as: "student",
});

Course.hasMany(Exam, {
  foreignKey: "courseId",
  as: "exams",
});

Exam.belongsTo(Course, {
  foreignKey: "courseId",
  as: "course",
});

Group.hasMany(Exam, {
  foreignKey: "groupId",
  as: "exams",
});

Exam.belongsTo(Group, {
  foreignKey: "groupId",
  as: "group",
});

Exam.hasMany(ExamResult, {
  foreignKey: "examId",
  as: "results",
});

ExamResult.belongsTo(Exam, {
  foreignKey: "examId",
  as: "exam",
});

Student.hasMany(ExamResult, {
  foreignKey: "studentId",
  as: "examResults",
});

ExamResult.belongsTo(Student, {
  foreignKey: "studentId",
  as: "student",
});

Student.hasMany(Payment, {
  foreignKey: "studentId",
  as: "payments",
});

Payment.belongsTo(Student, {
  foreignKey: "studentId",
  as: "student",
});

Course.hasMany(Payment, {
  foreignKey: "courseId",
  as: "payments",
});

Payment.belongsTo(Course, {
  foreignKey: "courseId",
  as: "course",
});

module.exports = {
  User,
  Student,
  Teacher,
  Parent,
  Course,
  Group,
  GroupStudent,
  Lesson,
  Attendance,
  Exam,
  ExamResult,
  Payment,
};
