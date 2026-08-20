const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "EduTrack API",
      version: "1.0.0",
      description: "Education Center Management System API",
    },

    servers: [
      {
        url: "http://localhost:5000",
      },
    ],

    tags: [
      {
        name: "Users",
        description: "User management",
      },
      {
        name: "Students",
        description: "Student management",
      },
      {
        name: "Teachers",
        description: "Teacher management",
      },
      {
        name: "Parents",
        description: "Parent management",
      },
      {
        name: "Courses",
        description: "Course management",
      },
      {
        name: "Groups",
        description: "Group management",
      },
      {
        name: "Group Students",
        description: "Student and Group relationship",
      },
    ],
  },

  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
