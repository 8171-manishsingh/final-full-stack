const router = require("express").Router();
const task = require("../controllers/taskController");
const {isAuth} = require("../middleware/authMiddleware");

router.get("/",isAuth,task.getTasks);
router.get("/new",isAuth,task.newTask);
router.post("/add",isAuth,task.createTask);
router.get("/delete/:id",isAuth,task.deleteTask);

module.exports = router;