const asyncHandler = require("../utils/asyncHandler");
const prisma = require("../config/prisma");
const { getBoundingBox, getDistanceKm } = require("../utils/distance");

const reporterSelect = {
  id: true,
  name: true,
  email: true,
  role: true
};

const buildImageUrl = (req, file) => {
  if (!file) {
    return null;
  }

  if (process.env.PUBLIC_UPLOAD_URL) {
    return `${process.env.PUBLIC_UPLOAD_URL.replace(/\/$/, "")}/${file.filename}`;
  }

  return `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;
};

const buildReportWhere = (query) => {
  const where = {};

  if (query.category && query.category !== "ALL") {
    where.category = query.category;
  }

  if (query.status && query.status !== "ALL") {
    where.status = query.status;
  }

  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: "insensitive" } },
      { description: { contains: query.search, mode: "insensitive" } },
      { address: { contains: query.search, mode: "insensitive" } }
    ];
  }

  const lat = Number(query.lat);
  const lng = Number(query.lng);
  const radiusKm = Number(query.radiusKm || 5);

  if (Number.isFinite(lat) && Number.isFinite(lng) && Number.isFinite(radiusKm)) {
    const box = getBoundingBox(lat, lng, radiusKm);

    where.latitude = {
      gte: box.minLat,
      lte: box.maxLat
    };
    where.longitude = {
      gte: box.minLng,
      lte: box.maxLng
    };
  }

  return where;
};

const decorateWithDistance = (reports, query) => {
  const lat = Number(query.lat);
  const lng = Number(query.lng);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return reports;
  }

  return reports
    .map((report) => ({
      ...report,
      distanceKm: Number(
        getDistanceKm(lat, lng, report.latitude, report.longitude).toFixed(2)
      )
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm);
};

const createReport = asyncHandler(async (req, res) => {
  const report = await prisma.report.create({
    data: {
      ...req.body,
      imageUrl: buildImageUrl(req, req.file),
      reportedById: req.user.id
    },
    include: {
      reportedBy: {
        select: reporterSelect
      }
    }
  });

  return res.status(201).json({ report });
});

const getReports = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page || 1), 1);
  const take = Math.min(Math.max(Number(req.query.limit || 9), 1), 50);
  const skip = (page - 1) * take;
  const where = buildReportWhere(req.query);

  const [reports, total] = await prisma.$transaction([
    prisma.report.findMany({
      where,
      include: {
        reportedBy: {
          select: reporterSelect
        }
      },
      orderBy: {
        createdAt: req.query.sort === "oldest" ? "asc" : "desc"
      },
      skip,
      take
    }),
    prisma.report.count({ where })
  ]);

  return res.json({
    reports: decorateWithDistance(reports, req.query),
    pagination: {
      page,
      limit: take,
      total,
      totalPages: Math.ceil(total / take)
    }
  });
});

const getReportById = asyncHandler(async (req, res) => {
  const report = await prisma.report.findUnique({
    where: { id: req.params.id },
    include: {
      reportedBy: {
        select: reporterSelect
      }
    }
  });

  if (!report) {
    return res.status(404).json({ message: "Report not found." });
  }

  return res.json({ report });
});

const updateReport = asyncHandler(async (req, res) => {
  const existingReport = await prisma.report.findUnique({
    where: { id: req.params.id }
  });

  if (!existingReport) {
    return res.status(404).json({ message: "Report not found." });
  }

  const isOwner = existingReport.reportedById === req.user.id;
  const isAdmin = req.user.role === "ADMIN";

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ message: "You cannot update this report." });
  }

  if (req.body.status && !isAdmin) {
    return res.status(403).json({ message: "Only admins can update status." });
  }

  const data = { ...req.body };

  if (req.file) {
    data.imageUrl = buildImageUrl(req, req.file);
  }

  const report = await prisma.report.update({
    where: { id: req.params.id },
    data,
    include: {
      reportedBy: {
        select: reporterSelect
      }
    }
  });

  return res.json({ report });
});

const deleteReport = asyncHandler(async (req, res) => {
  await prisma.report.delete({
    where: { id: req.params.id }
  });

  return res.status(204).send();
});

const upvoteReport = asyncHandler(async (req, res) => {
  const report = await prisma.report.update({
    where: { id: req.params.id },
    data: {
      upvotes: {
        increment: 1
      }
    }
  });

  return res.json({ report });
});

const getReportStats = asyncHandler(async (req, res) => {
  const [total, byStatus, byCategory, latestReports] = await prisma.$transaction([
    prisma.report.count(),
    prisma.report.groupBy({
      by: ["status"],
      _count: { status: true }
    }),
    prisma.report.groupBy({
      by: ["category"],
      _count: { category: true },
      orderBy: {
        _count: {
          category: "desc"
        }
      }
    }),
    prisma.report.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        reportedBy: {
          select: reporterSelect
        }
      }
    })
  ]);

  const statusMap = Object.fromEntries(
    byStatus.map((item) => [item.status, item._count.status])
  );

  return res.json({
    total,
    pending: statusMap.PENDING || 0,
    inProgress: statusMap.IN_PROGRESS || 0,
    resolved: statusMap.RESOLVED || 0,
    mostAffectedCategory: byCategory[0]?.category || "NONE",
    byStatus: byStatus.map((item) => ({
      label: item.status,
      count: item._count.status
    })),
    byCategory: byCategory.map((item) => ({
      label: item.category,
      count: item._count.category
    })),
    latestReports
  });
});

module.exports = {
  createReport,
  getReports,
  getReportById,
  updateReport,
  deleteReport,
  upvoteReport,
  getReportStats
};
