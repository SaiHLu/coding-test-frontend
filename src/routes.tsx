import Home from "@/pages/Home";
import Layout from "@/layouts/layout";
import { Route, Routes } from "react-router";
import { NotFound } from "@/components/not-found";
import Company from "@/pages/Company";
import Waste from "@/pages/Waste";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="company" element={<Company />} />
        <Route path="waste" element={<Waste />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
