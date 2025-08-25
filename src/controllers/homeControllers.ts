import { Request, Response } from "express";
import db from "../models";
import * as CRUDService from "../services/CRUDService";

export const getHomePage = async (req: Request, res: Response): Promise<Response | void> => {
  try {
    const data = await db.User.findAll();
    return res.render("homepage.ejs", {
      data: JSON.stringify(data),
    });
  } catch (e) {
    console.error(e);
  }
};

export const getAboutPage = (req: Request, res: Response): void => {
  return res.render("about.ejs");
};

export const getCRUD = (req: Request, res: Response): void => {
  return res.render("crud.ejs");
};

export const getFindAllCrud = async (req: Request, res: Response): Promise<Response | void> => {
  try {
    const data = await CRUDService.getAllUser();
    return res.render("user/findAllUser.ejs", {
      dataTable: data,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send("Error fetching users");
  }
};

export const postCRUD = async (req: Request, res: Response): Promise<void> => {
  try {
    const message = await CRUDService.createNewUser(req.body);
    console.log(message);
    res.redirect("/get-crud");
  } catch (e) {
    console.error(e);
    res.send("Error occurred while creating user");
  }
};

export const getEditCRUD = async (req: Request, res: Response): Promise<void> => {
  const idParam = req.query.id as string | undefined;
  const userId = idParam ? parseInt(idParam, 10) : NaN;

  if (!isNaN(userId)) {
    const userData = await CRUDService.getUserById(userId);
    res.render("user/editCRUD.ejs", { data: userData });
  } else {
    res.status(404).send("User not found!");
  }
};

export const putCRUD = async (req: Request, res: Response): Promise<void> => {
  const data = req.body;
  const updatedUsers = await CRUDService.updateUser(data);
  res.render("user/findAllUser.ejs", {
    dataTable: updatedUsers,
  });
};

export const deleteCRUD = async (req: Request, res: Response): Promise<Response> => {
  const id = req.query.id as string;

  if (!id) {
    return res.status(400).send("User id is required");
  }

  await CRUDService.deleteUserById(Number(id));
  res.redirect("/get-crud");
};
