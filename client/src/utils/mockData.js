export const demoReports = [
  {
    id: "demo-1",
    title: "Garbage overflow near Indiranagar 100 Feet Road",
    description:
      "Waste bins are overflowing beside the bus stop and need urgent pickup.",
    category: "WASTE",
    status: "PENDING",
    latitude: 12.9719,
    longitude: 77.6412,
    address: "100 Feet Road, Indiranagar, Bengaluru",
    upvotes: 38,
    imageUrl:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80",
    createdAt: "2026-05-12T09:30:00.000Z",
    updatedAt: "2026-05-12T09:30:00.000Z",
    reportedBy: {
      id: "demo-user",
      name: "Asha Rao",
      email: "citizen@cleanbengaluru.in",
      role: "CITIZEN"
    }
  },
  {
    id: "demo-2",
    title: "Deep pothole on ORR service road",
    description:
      "Large pothole near the service road is risky for two-wheelers at night.",
    category: "POTHOLE",
    status: "IN_PROGRESS",
    latitude: 12.9352,
    longitude: 77.6245,
    address: "Outer Ring Road, Koramangala, Bengaluru",
    upvotes: 61,
    imageUrl:
      "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=900&q=80",
    createdAt: "2026-05-10T14:15:00.000Z",
    updatedAt: "2026-05-11T10:15:00.000Z",
    reportedBy: {
      id: "demo-admin",
      name: "BBMP Admin",
      email: "admin@cleanbengaluru.in",
      role: "ADMIN"
    }
  },
  {
    id: "demo-3",
    title: "Waterlogging outside Metro entrance",
    description:
      "Rainwater has collected near the pedestrian entry and blocks access.",
    category: "WATERLOGGING",
    status: "PENDING",
    latitude: 12.9767,
    longitude: 77.5713,
    address: "Majestic Metro Station, Bengaluru",
    upvotes: 24,
    imageUrl:
      "https://images.unsplash.com/photo-1501691223387-dd0500403074?auto=format&fit=crop&w=900&q=80",
    createdAt: "2026-05-09T08:10:00.000Z",
    updatedAt: "2026-05-09T08:10:00.000Z",
    reportedBy: {
      id: "demo-user",
      name: "Asha Rao",
      email: "citizen@cleanbengaluru.in",
      role: "CITIZEN"
    }
  },
  {
    id: "demo-4",
    title: "Streetlight not working near lake walkway",
    description:
      "Two streetlights have been off for a week near the evening walkway.",
    category: "STREETLIGHT",
    status: "RESOLVED",
    latitude: 12.926,
    longitude: 77.6762,
    address: "Bellandur Lake Road, Bengaluru",
    upvotes: 19,
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    createdAt: "2026-05-07T18:45:00.000Z",
    updatedAt: "2026-05-13T11:30:00.000Z",
    reportedBy: {
      id: "demo-user",
      name: "Asha Rao",
      email: "citizen@cleanbengaluru.in",
      role: "CITIZEN"
    }
  },
  {
    id: "demo-5",
    title: "Open drain cover near school gate",
    description:
      "A drain cover is missing near the school gate and needs barricading.",
    category: "DRAINAGE",
    status: "IN_PROGRESS",
    latitude: 13.0358,
    longitude: 77.597,
    address: "Hebbal Kempapura, Bengaluru",
    upvotes: 47,
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-39b2f2f8a8d8?auto=format&fit=crop&w=900&q=80",
    createdAt: "2026-05-06T07:25:00.000Z",
    updatedAt: "2026-05-12T12:30:00.000Z",
    reportedBy: {
      id: "demo-admin",
      name: "BBMP Admin",
      email: "admin@cleanbengaluru.in",
      role: "ADMIN"
    }
  },
  {
    id: "demo-6",
    title: "Illegal dumping behind market lane",
    description:
      "Construction debris and plastic bags have been dumped behind the market.",
    category: "OTHER",
    status: "PENDING",
    latitude: 12.9986,
    longitude: 77.592,
    address: "Malleswaram Market, Bengaluru",
    upvotes: 32,
    imageUrl:
      "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=900&q=80",
    createdAt: "2026-05-03T13:05:00.000Z",
    updatedAt: "2026-05-03T13:05:00.000Z",
    reportedBy: {
      id: "demo-user",
      name: "Asha Rao",
      email: "citizen@cleanbengaluru.in",
      role: "CITIZEN"
    }
  }
];

export const demoAnalytics = {
  total: demoReports.length,
  pending: demoReports.filter((report) => report.status === "PENDING").length,
  inProgress: demoReports.filter((report) => report.status === "IN_PROGRESS")
    .length,
  resolved: demoReports.filter((report) => report.status === "RESOLVED").length,
  mostAffectedCategory: "WASTE",
  byStatus: [
    { label: "PENDING", count: 3 },
    { label: "IN_PROGRESS", count: 2 },
    { label: "RESOLVED", count: 1 }
  ],
  byCategory: [
    { label: "WASTE", count: 1 },
    { label: "POTHOLE", count: 1 },
    { label: "WATERLOGGING", count: 1 },
    { label: "STREETLIGHT", count: 1 },
    { label: "DRAINAGE", count: 1 },
    { label: "OTHER", count: 1 }
  ],
  latestReports: demoReports.slice(0, 5)
};
