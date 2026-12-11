import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import './App.css';

import { AuthProvider } from "@/Utils/Contexts/AuthContext";
import { queryClient } from "@/Utils/QueryClient";

import AuthLayout from "@/Pages/Auth/AuthLayout";
import AdminLayout from "@/Pages/Admin/AdminLayout";
import ProtectedRoute from "@/Pages/Admin/Components/ProtectedRoute";
import RequirePermission from "@/Pages/Admin/Components/RequirePermission";
import HomeRedirect from "@/Pages/Admin/Components/HomeRedirect";

import Login from "@/Pages/Auth/Login/Login";
import Register from "@/Pages/Auth/Register/Register";
import Dashboard from "@/Pages/Admin/Dashboard/Dashboard";
import Mahasiswa from "@/Pages/Admin/Mahasiswa/Mahasiswa";
import MahasiswaDetail from "@/Pages/Admin/MahasiswaDetail/MahasiswaDetail";
import Dosen from "@/Pages/Admin/Dosen/Dosen";
import DosenDetail from "@/Pages/Admin/DosenDetail/DosenDetail";
import MataKuliah from "@/Pages/Admin/MataKuliah/MataKuliah";
import MataKuliahDetail from "@/Pages/Admin/MataKuliahDetail/MataKuliahDetail";
import Kelas from "@/Pages/Admin/Kelas/Kelas";
import KelasDetail from "@/Pages/Admin/KelasDetail/KelasDetail";
import Krs from "@/Pages/Admin/Krs/Krs";
import User from "@/Pages/Admin/User/User";
import PageNotFound from "@/Pages/Error/PageNotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      { index: true, element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      // /admin -> menu pertama yang boleh diakses user
      { index: true, element: <HomeRedirect /> },
      {
        path: "dashboard",
        element: (
          <RequirePermission permission="dashboard.page">
            <Dashboard />
          </RequirePermission>
        ),
      },
      {
        path: "mahasiswa",
        element: <RequirePermission permission="mahasiswa.page" />,
        children: [
          { index: true, element: <Mahasiswa /> },
          {
            path: ":id",
            element: (
              <RequirePermission permission="mahasiswa.read">
                <MahasiswaDetail />
              </RequirePermission>
            ),
          },
        ],
      },
      {
        path: "dosen",
        element: <RequirePermission permission="dosen.page" />,
        children: [
          { index: true, element: <Dosen /> },
          {
            path: ":id",
            element: (
              <RequirePermission permission="dosen.read">
                <DosenDetail />
              </RequirePermission>
            ),
          },
        ],
      },
      {
        path: "matakuliah",
        element: <RequirePermission permission="matakuliah.page" />,
        children: [
          { index: true, element: <MataKuliah /> },
          {
            path: ":id",
            element: (
              <RequirePermission permission="matakuliah.read">
                <MataKuliahDetail />
              </RequirePermission>
            ),
          },
        ],
      },
      {
        path: "kelas",
        element: <RequirePermission permission="kelas.page" />,
        children: [
          { index: true, element: <Kelas /> },
          {
            path: ":id",
            element: (
              <RequirePermission permission="kelas.read">
                <KelasDetail />
              </RequirePermission>
            ),
          },
        ],
      },
      {
        path: "krs",
        element: (
          <RequirePermission permission="krs.page">
            <Krs />
          </RequirePermission>
        ),
      },
      {
        path: "users",
        element: (
          <RequirePermission permission="user.page">
            <User />
          </RequirePermission>
        ),
      },
    ],
  },
  { path: "*", element: <PageNotFound /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <Toaster position="top-right" />
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>
);
