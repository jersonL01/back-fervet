import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
import Swal from "sweetalert2";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre || !correo || !password || !confirmPassword) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Completa todos los campos",
      });
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Las contraseñas no coinciden",
      });
      return;
    }

    if (password.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Contraseña inválida",
        text: "La contraseña debe tener al menos 6 caracteres",
      });
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signUp({
        email: correo,
        password,
        options: {
          data: {
            nombre,
            role: "user",
          },
        },
      });

      if (error) {
        Swal.fire({
          icon: "error",
          title: "No se pudo registrar",
          text: error.message,
        });
        return;
      }

      const userId = data.user?.id;

      if (userId) {
        const { error: profileError } = await supabase.from("profiles").insert({
          id: userId,
          nombre,
          email: correo,
          rol: "user",
        });

        if (profileError) {
          Swal.fire({
            icon: "warning",
            title: "Cuenta creada parcialmente",
            text: "El usuario se creó, pero no se pudo guardar el perfil.",
          });
          return;
        }
      }

      Swal.fire({
        icon: "success",
        title: "Cuenta creada",
        text: "Tu cuenta fue registrada correctamente",
      });

      navigate("/login");
    } catch {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Ocurrió un problema al registrar la cuenta",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-pink-100 via-white to-purple-100 p-6">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] bg-white shadow-2xl lg:grid-cols-2">
        <div className="hidden flex-col justify-between bg-gradient-to-br from-[#5b1e78] via-[#7b2cbf] to-[#ec4899] p-10 text-white lg:flex">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center">
                <img
                  src="/logo-fervet.png"
                  alt="Logo Fervet"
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
                Crea tu cuenta y comienza a gestionar adopción de mascota
              </h2>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
            <p className="text-sm text-pink-100/80">Nuevo acceso</p>
            <h3 className="mt-1 text-lg font-semibold">Registro seguro</h3>
            <p className="mt-2 text-sm text-pink-100/80">
              Completa tus datos para crear una cuenta dentro del sistema.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            <div className="mb-8 text-center lg:text-left">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 lg:mx-0">
                <img
                  src="/logo-fervet.png"
                  alt="Logo Fervet"
                  className="h-10 w-10 object-contain"
                />
              </div>

              <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-3xl font-bold text-transparent">
                Crear cuenta
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Completa los datos para registrarte en el panel.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleRegister}>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Nombre completo
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 focus-within:border-purple-400">
                  <User className="h-5 w-5 text-pink-500" />
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="w-full bg-transparent outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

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

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Confirmar contraseña
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 focus-within:border-purple-400">
                  <Lock className="h-5 w-5 text-purple-500" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-transparent outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="text-slate-500"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 font-medium text-white shadow-md transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Registrando..." : "Registrarse"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500 lg:text-left">
              ¿Ya tienes cuenta?{" "}
              <Link
                to="/login"
                className="font-semibold text-purple-600 hover:text-pink-500"
              >
                Inicia sesión
              </Link>
            </p>

            <p className="mt-3 text-center text-sm text-slate-500 lg:text-left">
              Registro exclusivo para personal autorizado de la veterinaria.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;