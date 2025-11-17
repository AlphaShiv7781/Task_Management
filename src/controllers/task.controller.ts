import { Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  toggleTaskStatus,
  updateTask
} from "../services/task.service";
import { success } from "../utils/apiResponse";

export const createTaskHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;
    const { title, description } = req.body;
    const task = await createTask(userId, title, description);
    return success(res, 201, task, "Task created");
  } catch (err) {
    next(err);
  }
};

export const getTasksHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;

    const page = parseInt((req.query.page as string) ?? "1", 10);
    const limit = parseInt((req.query.limit as string) ?? "10", 10);
    const status = (req.query.status as "pending" | "completed" | undefined) ??
      undefined;
    const search = (req.query.search as string | undefined) ?? undefined;

    const data = await getTasks(userId, { page, limit, status, search });
    return success(res, 200, data, "Tasks fetched");
  } catch (err) {
    next(err);
  }
};

export const getTaskByIdHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;
    const taskId = parseInt(req.params.id, 10);
    const task = await getTaskById(userId, taskId);
    return success(res, 200, task, "Task fetched");
  } catch (err) {
    next(err);
  }
};

export const updateTaskHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;
    const taskId = parseInt(req.params.id, 10);
    const task = await updateTask(userId, taskId, req.body);
    return success(res, 200, task, "Task updated");
  } catch (err) {
    next(err);
  }
};

export const deleteTaskHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;
    const taskId = parseInt(req.params.id, 10);
    await deleteTask(userId, taskId);
    return success(res, 200, null, "Task deleted");
  } catch (err) {
    next(err);
  }
};

export const toggleTaskHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;
    const taskId = parseInt(req.params.id, 10);
    const task = await toggleTaskStatus(userId, taskId);
    return success(res, 200, task, "Task status toggled");
  } catch (err) {
    next(err);
  }
};
