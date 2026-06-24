import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/Home/Index.tsx"),
  route("about", "routes/About/Index.tsx"),
  route("feature", "routes/Feature/Index.tsx"),
  route("team", "routes/Team/Index.tsx"),
  route("menu", "routes/Product/Menu.tsx"),
  route("booking", "routes/Booking/Index.tsx"),
  route("blog", "routes/Blog/Index.tsx"),
  route("single", "routes/Blog/Single.tsx"),
  route("contact", "routes/Contact/Index.tsx"),
] satisfies RouteConfig;
