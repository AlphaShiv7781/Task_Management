import { Router } from "express";
import {
  createTaskHandler,
  deleteTaskHandler,
  getTaskByIdHandler,
  getTasksHandler,
  toggleTaskHandler,
  updateTaskHandler
} from "../controllers/task.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { validateBody } from "../middleware/validate";
import {
  createTaskSchema,
  updateTaskSchema
} from "../validators/task.schema";

const router = Router();

router.use(authMiddleware);

router
  .route("/")
  .get(getTasksHandler)
  .post(validateBody(createTaskSchema), createTaskHandler);

router
  .route("/:id")
  .get(getTaskByIdHandler)
  .patch(validateBody(updateTaskSchema), updateTaskHandler)
  .delete(deleteTaskHandler);

router.patch("/:id/toggle", toggleTaskHandler);

export default router;
