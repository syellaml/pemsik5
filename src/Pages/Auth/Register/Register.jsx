import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Input from "@/Pages/Auth/Components/Input";
import Label from "@/Pages/Auth/Components/Label";
import Button from "@/Pages/Auth/Components/Button";
import Link from "@/Pages/Auth/Components/Link";
import Card from "@/Pages/Auth/Components/Card";
import Heading from "@/Pages/Auth/Components/Heading";
import Form from "@/Pages/Auth/Components/Form";

import { register } from "@/Utils/Apis/AuthApi";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const emptyForm = { name: "", email: "", password: "", confirmPassword: "" };

const ErrorText = ({ children }) =>
  children ? <p className="mt-1 text-sm text-red-600">{children}</p> : null;

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const result = {};
    const name = form.name.trim();
    const email = form.email.trim();

    if (!name) result.name = "Nama wajib diisi.";
    else if (name.length < 3) result.name = "Nama minimal 3 karakter.";

    if (!email) result.email = "Email wajib diisi.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) result.email = "Format email tidak valid.";

    if (!form.password) result.password = "Password wajib diisi.";
    else if (form.password.length < 6) result.password = "Password minimal 6 karakter.";

    if (!form.confirmPassword) result.confirmPassword = "Konfirmasi password wajib diisi.";
    else if (form.confirmPassword !== form.password)
      result.confirmPassword = "Konfirmasi password tidak sama.";

    return result;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = validate();
    if (Object.keys(result).length > 0) {
      setErrors(result);
      toastError("Periksa kembali data yang diisi");
      return;
    }

    setLoading(true);
    try {
      await register(form);
      toastSuccess("Registrasi berhasil, silakan login");
      navigate("/");
    } catch (err) {
      const message = getErrorMessage(err);
      // Email duplikat -> tampilkan tepat di bawah field email
      if (message === "Email sudah terdaftar") {
        setErrors({ email: message });
      }
      toastError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md">
      <Heading as="h2">Daftar Akun</Heading>
      <Form onSubmit={handleSubmit} noValidate>
        <div>
          <Label htmlFor="name">Nama Lengkap</Label>
          <Input
            type="text"
            name="name"
            placeholder="Masukkan nama lengkap"
            value={form.name}
            onChange={handleChange}
          />
          <ErrorText>{errors.name}</ErrorText>
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            type="email"
            name="email"
            placeholder="Masukkan email"
            value={form.email}
            onChange={handleChange}
          />
          <ErrorText>{errors.email}</ErrorText>
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            type="password"
            name="password"
            placeholder="Minimal 6 karakter"
            value={form.password}
            onChange={handleChange}
          />
          <ErrorText>{errors.password}</ErrorText>
        </div>
        <div>
          <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
          <Input
            type="password"
            name="confirmPassword"
            placeholder="Ulangi password"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          <ErrorText>{errors.confirmPassword}</ErrorText>
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Memproses..." : "Daftar"}
        </Button>
      </Form>
      <p className="text-sm text-center text-gray-600 mt-4">
        Sudah punya akun? <Link to="/">Login</Link>
      </p>
    </Card>
  );
};

export default Register;
