import { Route, Routes } from "react-router";
import { AppLayout } from "../components/app-layout";
import { AdminPage } from "../pages/admin-page";
import { CategoryPage } from "../pages/category-page";
import { Home } from "../pages/home";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path=":categoryId" element={<CategoryPage />} />

        {/** Rota Admin (Apenas desenvolvimento) */}
        <Route path="admin" element={<AdminPage />} />
      </Route>
    </Routes>
  );
}
