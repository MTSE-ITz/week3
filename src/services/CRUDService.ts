import bcrypt from "bcryptjs";
import db from "../models";

interface UserInput {
  id?: number;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  gender: boolean | string | number;
  roleId: string;
}

const salt = bcrypt.genSaltSync(10);
const hashUserPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, salt);
};

export const createNewUser = async (data: UserInput): Promise<string> => {
  const hash = await hashUserPassword(data.password);

  await db.User.create({
    email: data.email,
    password: hash,
    firstName: data.firstName,
    lastName: data.lastName,
    address: data.address,
    phoneNumber: data.phoneNumber,
    gender: Boolean(data.gender),
    roleId: data.roleId,
  });

  return "ok create user";
};

export const getAllUser = async (): Promise<any[]> => {
  const users = await db.User.findAll({ raw: true });
  return users;
};

export const getUserById = async (id: number): Promise<any | null> => {
  const user = await db.User.findOne({
    where: { id },
    raw: true,
  });
  return user;
};

export const updateUser = async (data: UserInput): Promise<any[]> => {
  const user = await db.User.findOne({ where: { id: data.id } });
  if (user) {
    user.firstName = data.firstName;
    user.lastName = data.lastName;
    user.address = data.address;
    await user.save();
  }
  const allUsers = await db.User.findAll({ raw: true });
  return allUsers;
};

export const deleteUserById = async (id: number): Promise<void> => {
  const user = await db.User.findOne({ where: { id } });
  if (user) {
    await user.destroy();
  }
};