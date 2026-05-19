const express = require("express");
const {
  createReport,
  deleteReport,
  getReportById,
  getReportStats,
  getReports,
  updateReport,
  upvoteReport
} = require("../controllers/reportController");
const { protect, requireAdmin } = require("../middleware/auth");
const { singleImage } = require("../middleware/upload");
const {
  reportCreateSchema,
  reportUpdateSchema,
  validateBody
} = require("../utils/validators");

const router = express.Router();

router.get("/", getReports);
router.get("/analytics/summary", getReportStats);
router.get("/:id", getReportById);
router.post("/", protect, singleImage, validateBody(reportCreateSchema), createReport);
router.post("/:id/upvote", protect, upvoteReport);
router.put("/:id", protect, singleImage, validateBody(reportUpdateSchema), updateReport);
router.delete("/:id", protect, requireAdmin, deleteReport);

module.exports = router;
