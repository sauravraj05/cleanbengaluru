const multer = require("multer");
const { Prisma } = require("@prisma/client");

const errorHandler = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "Image must be smaller than 5 MB."
          : err.message
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      return res.status(409).json({ message: "A record already exists." });
    }

    if (err.code === "P2025") {
      return res.status(404).json({ message: "Record not found." });
    }
  }

  const statusCode = err.statusCode || 500;
  const payload = {
    message:
      statusCode === 500
        ? "Something went wrong on the server."
        : err.message
  };

  if (process.env.NODE_ENV === "development") {
    payload.stack = err.stack;
  }

  return res.status(statusCode).json(payload);
};

module.exports = errorHandler;
