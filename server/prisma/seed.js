const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const reports = [
  {
    title: "Garbage overflow near Indiranagar 100 Feet Road",
    description:
      "Waste bins are overflowing beside the bus stop and attracting stray animals. Needs urgent BBMP pickup.",
    category: "WASTE",
    status: "PENDING",
    latitude: 12.9719,
    longitude: 77.6412,
    address: "100 Feet Road, Indiranagar, Bengaluru",
    upvotes: 38,
    imageUrl:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Deep pothole on ORR service road",
    description:
      "Large pothole near the service road is slowing traffic and is risky for two-wheelers during evening hours.",
    category: "POTHOLE",
    status: "IN_PROGRESS",
    latitude: 12.9352,
    longitude: 77.6245,
    address: "Outer Ring Road, Koramangala, Bengaluru",
    upvotes: 61,
    imageUrl:
      "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Waterlogging outside Metro entrance",
    description:
      "Rainwater has collected near the pedestrian entry and people are stepping onto the road to pass.",
    category: "WATERLOGGING",
    status: "PENDING",
    latitude: 12.9767,
    longitude: 77.5713,
    address: "Majestic Metro Station, Bengaluru",
    upvotes: 24,
    imageUrl:
      "https://images.unsplash.com/photo-1501691223387-dd0500403074?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Streetlight not working near lake walkway",
    description:
      "Two streetlights have been off for a week, making the evening walk unsafe for residents.",
    category: "STREETLIGHT",
    status: "RESOLVED",
    latitude: 12.926,
    longitude: 77.6762,
    address: "Bellandur Lake Road, Bengaluru",
    upvotes: 19,
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Open drain cover near school gate",
    description:
      "A drain cover is missing near the school gate. It is dangerous for children and pedestrians.",
    category: "DRAINAGE",
    status: "IN_PROGRESS",
    latitude: 13.0358,
    longitude: 77.597,
    address: "Hebbal Kempapura, Bengaluru",
    upvotes: 47,
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-39b2f2f8a8d8?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Illegal dumping behind market lane",
    description:
      "Construction debris and plastic bags have been dumped behind the market lane over the weekend.",
    category: "OTHER",
    status: "PENDING",
    latitude: 12.9986,
    longitude: 77.592,
    address: "Malleswaram Market, Bengaluru",
    upvotes: 32,
    imageUrl:
      "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=900&q=80"
  }
];

async function main() {
  const password = await bcrypt.hash("password123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@cleanbengaluru.in" },
    update: {},
    create: {
      name: "BBMP Admin",
      email: "admin@cleanbengaluru.in",
      password,
      role: "ADMIN"
    }
  });

  const citizen = await prisma.user.upsert({
    where: { email: "citizen@cleanbengaluru.in" },
    update: {},
    create: {
      name: "Asha Rao",
      email: "citizen@cleanbengaluru.in",
      password,
      role: "CITIZEN"
    }
  });

  await prisma.report.deleteMany();

  await prisma.report.createMany({
    data: reports.map((report, index) => ({
      ...report,
      reportedById: index % 2 === 0 ? citizen.id : admin.id
    }))
  });

  console.log("Seed complete:");
  console.log("Admin: admin@cleanbengaluru.in / password123");
  console.log("Citizen: citizen@cleanbengaluru.in / password123");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
