import { Route, Routes } from "react-router-dom";
import { AdminLayout } from "./components/AdminLayout";
import { PublicLayout } from "./components/PublicLayout";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { AboutContactPage } from "./pages/public/AboutContactPage";
import { HomePage } from "./pages/public/HomePage";
import { ScheduleRequestPage } from "./pages/public/ScheduleRequestPage";
import { ServicesPage } from "./pages/public/ServicesPage";
import { AgendamentosPage } from "./pages/admin/AgendamentosPage";
import { ClientesPage } from "./pages/admin/ClientesPage";
import { DashboardPage } from "./pages/admin/DashboardPage";
import { LoginPage } from "./pages/admin/LoginPage";
import { PetsPage } from "./pages/admin/PetsPage";
import { ServicosPage } from "./pages/admin/ServicosPage";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="servicos" element={<ServicesPage />} />
        <Route path="sobre" element={<AboutContactPage />} />
        <Route path="agendar" element={<ScheduleRequestPage />} />
      </Route>

      <Route path="/admin/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="clientes" element={<ClientesPage />} />
          <Route path="pets" element={<PetsPage />} />
          <Route path="servicos" element={<ServicosPage />} />
          <Route path="agendamentos" element={<AgendamentosPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
