// kambaz-node-server-app/Kambaz/Modules/routes.js
import * as modulesDao from "./dao.js";

export default function ModuleRoutes(app) {
  // Delete embedded module
  const deleteModule = async (req, res) => {
    const { courseId, moduleId } = req.params;
    const status = await modulesDao.deleteModule(courseId, moduleId);
    res.send(status);
  };

  // Update embedded module
  const updateModule = async (req, res) => {
    const { courseId, moduleId } = req.params;
    const moduleUpdates = req.body;
    const updatedModule = await modulesDao.updateModule(
      courseId,
      moduleId,
      moduleUpdates
    );
    if (!updatedModule) {
      res.sendStatus(404);
      return;
    }
    res.send(updatedModule);
  };

  app.delete("/api/courses/:courseId/modules/:moduleId", deleteModule);
  app.put("/api/courses/:courseId/modules/:moduleId", updateModule);
}
