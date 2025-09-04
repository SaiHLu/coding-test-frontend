import Home from "@/pages/Home";
import Layout from "@/layouts/layout";
import { Route, Routes } from "react-router";
import { NotFound } from "@/components/not-found";
import Company from "@/pages/Company";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="company" element={<Company />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
