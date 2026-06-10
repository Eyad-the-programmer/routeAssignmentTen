import usersRoutes from "./modules/users/users.routes.js";
import notesRoutes from "./modules/notes/notes.routes.js";
import errorHandler from "./middlewares/errorHandler.js";

const bootstrap = (app) => {
  app.use("/users", usersRoutes);
  app.use("/notes", notesRoutes);

  // Global error handler — must be registered last
  app.use(errorHandler);
};

export default bootstrap;
