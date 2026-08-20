const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const createUser = async (data) => {
  const { name, email, password, role } = data;

  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await User.findOne({
    where: { email: normalizedEmail },
  });

  if (existingUser) {
    throw new Error("Bu email allaqachon ro'yxatdan o'tgan");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    role: role || "student",
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw new Error("Email va password majburiy");
  }

  const normalizedEmail = email.toLowerCase().trim();

  const user = await User.findOne({
    where: {
      email: normalizedEmail,
    },
  });

  if (!user) {
    throw new Error("Email yoki password noto'g'ri");
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    throw new Error("Email yoki password noto'g'ri");
  }

  if (!user.id || !user.role) {
    throw new Error("User account noto'g'ri");
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const getAllUsers = async () => {
  return User.findAll({
    attributes: {
      exclude: ["password"],
    },
    order: [["id", "DESC"]],
  });
};

const getUserById = async (id) => {
  const user = await User.findByPk(id, {
    attributes: {
      exclude: ["password"],
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

const updateUser = async (id, data) => {
  const user = await User.findByPk(id);

  if (!user) {
    throw new Error("User not found");
  }

  const updateData = {};

  if (data.name !== undefined) {
    updateData.name = data.name;
  }

  if (data.email !== undefined) {
    const normalizedEmail = data.email.toLowerCase().trim();

    const anotherUser = await User.findOne({
      where: {
        email: normalizedEmail,
      },
    });

    if (anotherUser && Number(anotherUser.id) !== Number(id)) {
      throw new Error("Bu email boshqa userga tegishli");
    }

    updateData.email = normalizedEmail;
  }

  if (data.password !== undefined) {
    updateData.password = await bcrypt.hash(data.password, 10);
  }

  if (data.role !== undefined) {
    updateData.role = data.role;
  }

  await user.update(updateData);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

const deleteUser = async (id) => {
  const user = await User.findByPk(id);

  if (!user) {
    throw new Error("User not found");
  }

  await user.destroy();

  return true;
};

module.exports = {
  createUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
