import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
import Swal from "sweetalert2";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!correo || !password) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Ingresa correo y contraseña",
      });
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.signInWithPassword({
        email: correo,
        password,
      });

      if (error) {
        Swal.fire({
          icon: "error",
          title: "Error al iniciar sesión",
          text: error.message,
        });
        return;
      }

      Swal.fire({
        icon: "success",
        title: "Bienvenido",
        text: "Inicio de sesión correcto",
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#a855f7",
      });

      navigate("/panel");
    } catch {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Ocurrió un problema al iniciar sesión",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-purple-100 flex items-center justify-center p-6">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] bg-white shadow-2xl lg:grid-cols-2">
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#5b1e78] via-[#7b2cbf] to-[#ec4899] p-10 text-white">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center">
                <img
                  src="/logo-fervet.png"
                  alt="Logo"
                  className="h-24 w-24 object-contain"
                />
              </div>

              <div>
                <h1 className="text-2xl font-bold">Fervet Admin</h1>
                <p className="text-sm text-pink-100/80">Panel veterinaria</p>
              </div>
            </div>

            <div className="mt-16">
              <h2 className="text-4xl font-bold leading-tight">
                Gestiona tu clínica de forma simple y segura
              </h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-pink-100/85">
                Accede al panel para administrar mascotas, citas, usuarios,
                inventario y toda la operación de la veterinaria.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
            <p className="text-sm text-pink-100/80">Acceso protegido</p>
            <h3 className="mt-1 text-lg font-semibold">Inicio de sesión seguro</h3>
            <p className="mt-2 text-sm text-pink-100/80">
              Ingresa con tu correo y contraseña para continuar al panel
              administrativo.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            <div className="mb-8 text-center lg:text-left">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 lg:mx-0 overflow-hidden">
                <img
                  src="/logo-fervet.png"
                  alt="Logo Fervet"
                  className="h-10 w-10 object-contain"
                />
              </div>

              <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-3xl font-bold text-transparent">
                Iniciar sesión
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Ingresa tus credenciales para acceder al panel.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleLogin}>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Correo electrónico
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 focus-within:border-purple-400">
                  <Mail className="h-5 w-5 text-pink-500" />
                  <input
                    type="email"
                    placeholder="admin@fervet.cl"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    className="w-full bg-transparent outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Contraseña
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 focus-within:border-purple-400">
                  <Lock className="h-5 w-5 text-purple-500" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-500"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input type="checkbox" className="rounded border-pink-200" />
                  Recordarme
                </label>

                <button
                  type="button"
                  className="font-medium text-purple-600 hover:text-pink-500"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 font-medium text-white shadow-md transition hover:scale-[1.01] disabled:opacity-70"
              >
                {loading ? "Ingresando..." : "Ingresar"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500 lg:text-left">
              ¿No tienes cuenta?{" "}
              <Link
                to="/register"
                className="font-semibold text-purple-600 hover:text-pink-500"
              >
                Regístrate
              </Link>
            </p>

            <p className="mt-3 text-center text-sm text-slate-500 lg:text-left">
              Acceso exclusivo para personal autorizado de la veterinaria.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;