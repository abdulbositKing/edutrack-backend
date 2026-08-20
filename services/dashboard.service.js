const { Student, Teacher, Course, Group, Attendance } = require("../models");

const getDashboardStats = async () => {
  const totalStudents = await Student.count();

  const activeStudents = await Student.count({
    where: {
      status: "active",
    },
  });

  const totalTeachers = await Teacher.count();

  const totalCourses = await Course.count();

  const totalGroups = await Group.count();

  const totalAttendances = await Attendance.count();

  const presentAttendances = await Attendance.count({
    where: {
      status: "present",
    },
  });

  const absentAttendances = await Attendance.count({
    where: {
      status: "absent",
    },
  });

  const lateAttendances = await Attendance.count({
    where: {
      status: "late",
    },
  });

  const excusedAttendances = await Attendance.count({
    where: {
      status: "excused",
    },
  });

  const attendancePercentage =
    totalAttendances > 0
      ? Math.round((presentAttendances / totalAttendances) * 100)
      : 0;

  return {
    students: {
      total: totalStudents,
      active: activeStudents,
      inactive: totalStudents - activeStudents,
    },

    teachers: {
      total: totalTeachers,
    },

    courses: {
      total: totalCourses,
    },

    groups: {
      total: totalGroups,
    },

    attendance: {
      total: totalAttendances,
      present: presentAttendances,
      absent: absentAttendances,
      late: lateAttendances,
      excused: excusedAttendances,
      percentage: attendancePercentage,
    },
  };
};

module.exports = {
  getDashboardStats,
};
