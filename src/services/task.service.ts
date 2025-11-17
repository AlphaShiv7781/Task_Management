import { AppDataSource } from "../config/data-source";
import { Task } from "../entities/Task";
import { User } from "../entities/User";
import { AppError } from "../utils/errorHandler";
import { TaskStatus } from "../entities/Task";

const taskRepo = AppDataSource.getRepository(Task);
const userRepo = AppDataSource.getRepository(User);

export const createTask = async (
  userId: number,
  title: string,
  description?: string
) => {
  const user = await userRepo.findOne({ where: { id: userId } });
  if (!user) throw new AppError("User not found", 404);

  const task = taskRepo.create({
    title,
    description: description ?? "",
    user
  });

  return taskRepo.save(task);
};

interface TaskQueryOptions {
  page?: number;
  limit?: number;
  status?: TaskStatus;
  search?: string;
}

export const getTasks = async (userId: number, options: TaskQueryOptions) => {
  const { page = 1, limit = 10, status, search } = options;

  const qb = taskRepo
    .createQueryBuilder("task")
    .where("task.userId = :userId", { userId });

  if (status) {
    qb.andWhere("task.status = :status", { status });
  }

  if (search) {
    qb.andWhere("LOWER(task.title) LIKE :search", {
      search: `%${search.toLowerCase()}%`
    });
  }

  qb.orderBy("task.createdAt", "DESC")
    .skip((page - 1) * limit)
    .take(limit);

  const [tasks, total] = await qb.getManyAndCount();

  return {
    tasks,
    total,
    page,
    limit
  };
};

export const getTaskById = async (userId: number, taskId: number) => {
  const task = await taskRepo.findOne({
    where: { id: taskId },
    relations: ["user"]
  });

  if (!task || task.user.id !== userId) {
    throw new AppError("Task not found", 404);
  }

  return task;
};

export const updateTask = async (
  userId: number,
  taskId: number,
  updates: Partial<Pick<Task, "title" | "description" | "status">>
) => {
  const task = await getTaskById(userId, taskId);

  if (updates.title !== undefined) task.title = updates.title;
  if (updates.description !== undefined) task.description = updates.description;
  if (updates.status !== undefined) task.status = updates.status;

  return taskRepo.save(task);
};

export const deleteTask = async (userId: number, taskId: number) => {
  const task = await getTaskById(userId, taskId);
  await taskRepo.remove(task);
};

export const toggleTaskStatus = async (userId: number, taskId: number) => {
  const task = await getTaskById(userId, taskId);
  task.status = task.status === "pending" ? "completed" : "pending";
  return taskRepo.save(task);
};
