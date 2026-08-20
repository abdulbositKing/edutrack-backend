require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/database");
const { User, Student, Teacher, Parent, Course, Group, GroupStudent, Lesson, Attendance, Exam, ExamResult, Payment } = require("./models");
const bcrypt = require("bcrypt");

const PORT = process.env.PORT || 5000;

const seedInitialData = async () => {
  try {
    const userCount = await User.count();
    if (userCount === 0) {
      const hashedPassword = await bcrypt.hash("123456", 10);
      
      // 1. System Admin User
      await User.create({
        name: "Admin User",
        email: "admin@educontrol.uz",
        password: hashedPassword,
        role: "admin",
      });

      console.log("System initialized with Admin user: admin@educontrol.uz / 123456 ✅");
    }
  } catch (err) {
    console.error("Error seeding initial data:", err.message);
  }
};

const startServer = async () => {
  try {
    await sequelize.authenticate(); 

    console.log("PostgreSQL connected successfully ✅");

    await sequelize.sync();

    console.log("Database synchronized successfully ✅");

    await seedInitialData();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT} 🚀`);
    });
  } catch (error) {
    console.error("Database connection failed ❌");
    console.error(error.message);
    process.exit(1);
  }
};

startServer();
