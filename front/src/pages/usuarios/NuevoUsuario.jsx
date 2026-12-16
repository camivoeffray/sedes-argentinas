import { Link, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "react-toastify"
import { usersAdminSchema } from "../../schemas/users"
import { useApiUsuarios } from "../../services/usuarios.service"

export default function NuevoUsuario() {
    const navigate = useNavigate()
    const { createUsuario } = useApiUsuarios()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(usersAdminSchema),
        defaultValues: {
            rol: "user"
        }
    })

    const onSubmit = async (datos) => {
        try {
            await createUsuario(datos)
            toast.success("Usuario creado correctamente")
            navigate("/admin/usuarios")
        } catch (err) {
            console.error(err)
            toast.error("No se pudo crear el usuario")
        }
    }

    return (
        <main className="container py-5">
            <Link to="/admin/usuarios" className="btn btn-outline-secondary mb-4">
                <i className="bi bi-arrow-left me-2" aria-hidden="true"></i>
                Volver a usuarios
            </Link>

            <div className="card shadow-sm p-4">
                <h1 className="h3 mb-4">Nuevo usuario</h1>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="row g-3">
                        <div className="col-md-6">
                            <label htmlFor="name" className="form-label">Nombre</label>
                            <input id="name" className="form-control" {...register("name")} />
                            {errors.name && <p className="text-danger small mt-1">{errors.name.message}</p>}
                        </div>

                        <div className="col-md-6">
                            <label htmlFor="username" className="form-label">Nombre de usuario</label>
                            <input id="username" className="form-control" {...register("username")} />
                            {errors.username && <p className="text-danger small mt-1">{errors.username.message}</p>}
                        </div>

                        <div className="col-md-6">
                            <label htmlFor="email" className="form-label">Correo electrónico</label>
                            <input id="email" type="email" className="form-control" {...register("email")} />
                            {errors.email && <p className="text-danger small mt-1">{errors.email.message}</p>}
                        </div>

                        <div className="col-md-6">
                            <label htmlFor="rol" className="form-label">Rol</label>
                            <select id="rol" className="form-select" {...register("rol")}>
                                <option value="user">Usuario</option>
                                <option value="admin">Administrador</option>
                            </select>
                            {errors.rol && <p className="text-danger small mt-1">{errors.rol.message}</p>}
                        </div>

                        <div className="col-md-6">
                            <label htmlFor="password" className="form-label">Contraseña</label>
                            <input id="password" type="password" className="form-control" autoComplete="new-password" {...register("password")} />
                            {errors.password && <p className="text-danger small mt-1">{errors.password.message}</p>}
                        </div>

                        <div className="col-md-6">
                            <label htmlFor="passwordConfirm" className="form-label">Confirmar contraseña</label>
                            <input id="passwordConfirm" type="password" className="form-control" autoComplete="new-password" {...register("passwordConfirm")} />
                            {errors.passwordConfirm && <p className="text-danger small mt-1">{errors.passwordConfirm.message}</p>}
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary mt-4" disabled={isSubmitting}>
                        Guardar usuario
                    </button>
                </form>
            </div>
        </main>
    )
}
