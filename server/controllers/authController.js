const bcrypt = require("bcryptjs");
const asyncHandler = require("../utils/asyncHandler");
const prisma = require("../config/prisma");
const { signToken } = require("../utils/jwt");

const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true
};

const sendAuthResponse = (res, statusCode, user) => {
  const token = signToken(user);

  return res.status(statusCode).json({
    token,
    user
  });
};

const register = asyncHandler(async (req, res) => {
  const { name, email, password, adminCode } = req.body;

  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    return res.status(409).json({ message: "Email is already registered." });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const role =
    adminCode &&
    process.env.ADMIN_INVITE_CODE &&
    adminCode === process.env.ADMIN_INVITE_CODE
      ? "ADMIN"
      : "CITIZEN";

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role
    },
    select: publicUserSelect
  });

  return sendAuthResponse(res, 201, user);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  return sendAuthResponse(res, 200, {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt
  });
});

const me = asyncHandler(async (req, res) => {
  return res.json({ user: req.user });
});

module.exports = {
  register,
  login,
  me
};
