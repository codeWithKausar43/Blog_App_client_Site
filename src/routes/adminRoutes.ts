import { Route } from "@/types";

export const adminRoutes: Route[] = [
  {
    title: "Users Management",
    items: [
      {
        title: "manage users",
        url: "/manage-users",
      },
      {
        title: "view users",
        url: "/view-users",
      },
    ],
  },
];
