const { Parent, User } = require("../models");
const bcrypt = require("bcrypt");

const createParent = async (data) => {
  const sanitizeName = (data.firstName || "parent").toLowerCase().replace(/[^a-z0-9]/g, "");
  const email = data.email?.trim() || `${sanitizeName}@educontrol.uz`;

  const existingParent = await Parent.findOne({ where: { email } });
  if (existingParent) {
    throw new Error("Ushbu email bilan ota-ona allaqachon mavjud!");
  }

  const parent = await Parent.create({
    ...data,
    email,
  });

  const existingUser = await User.findOne({ where: { email } });
  if (!existingUser) {
    const hashedPassword = await bcrypt.hash(data.password || "123456", 10);
    await User.create({
      name: `${data.firstName || ""} ${data.lastName || ""}`.trim() || "Parent",
      email,
      password: hashedPassword,
      role: "parent",
    });
  }

  return parent;
};

const getAllParents = async () => {
  return await Parent.findAll({
    order: [["id", "DESC"]],
  });
};

const getParentById = async (id) => {
  const parent = await Parent.findByPk(id);

  if (!parent) {
    throw new Error("Parent not found");
  }

  return parent;
};

const updateParent = async (id, data) => {
  const parent = await Parent.findByPk(id);

  if (!parent) {
    throw new Error("Parent not found");
  }

  if (data.email && data.email !== parent.email) {
    const existingParent = await Parent.findOne({
      where: {
        email: data.email,
      },
    });

    if (existingParent) {
      throw new Error("Email already exists");
    }
  }

  await parent.update(data);

  return parent;
};

const deleteParent = async (id) => {
  const parent = await Parent.findByPk(id);

  if (!parent) {
    throw new Error("Parent not found");
  }

  await parent.destroy();

  return true;
};

module.exports = {
  createParent,
  getAllParents,
  getParentById,
  updateParent,
  deleteParent,
};
