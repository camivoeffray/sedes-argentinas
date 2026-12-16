import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "react-toastify"
import { usersUpdateSchema } from "../../schemas/users"
import { useApiUsuarios } from "../../services/usuarios.service"

export default function EditarUsuario() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [usuario, setUsuario] = useState(null)
    const [estado, setEstado] = useState("LOADING")
    const { getUsuarioById, updateUsuario } = useApiUsuarios()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(usersUpdateSchema),
        values: usuario
        ? {
            name: usuario.name,
            username: usuario.username,
            email: usuario.email,
            rol: usuario.rol
        }
        : {
            name: "",
            username: "",
            email: "",
            rol: "user"
        }
    })

    useEffect(() => {
        getUsuarioById(id)
            .then(data => {
                setUsuario(data)
                setEstado("READY")
            })
            .catch(error => {
                console.error(error)
                setEstado("ERROR")
            })
    }, [id])

    const onSubmit = (datos) => {
        updateUsuario(id, datos)
            .then(() => {
                toast.success("Usuario actualizado correctamente")
                navigate("/admin/usuarios/" + id)
            })
            .catch(error => {
                console.error(error)
                toast.error("No se pudieron guardar los cambios")
            })
    }

    if (estado === "LOADING") {
        return (
            <main className="container py-5">
                <p>Cargando usuario...</p>
            </main>
        )
    }

    if (estado === "ERROR") {
        return (
            <main className="container py-5">
                <p className="alert alert-danger" role="alert">
                    No se pudo obtener el usuario.
                </p>
                <Link to="/admin/usuarios">Volver a usuarios</Link>
            </main>
        )
    }

    return (
        <main className="container py-5">
            <Link
                to={`/admin/usuarios/${id}`}
                className="btn btn-outline-secondary mb-4"
            >
                <i className="bi bi-arrow-left me-2" aria-hidden="true"></i>
                Volver al usuario
            </Link>

            <div className="card shadow-sm p-4">
                <h1 className="h3 mb-4">Editar usuario</h1>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">
                            Nombre
                        </label>
                        <input
                            id="name"
                            className="form-control"
                            {...register("name")}
                        />
                        {errors.name && (
                            <p className="text-danger small mt-1">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">
                            Nombre de usuario
                        </label>
                        <input
                            id="username"
                            className="form-control"
                            {...register("username")}
                        />
                        {errors.username && (
                            <p className="text-danger small mt-1">
                                {errors.username.message}
                            </p>
                        )}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                            Correo electrónico
                        </label>
                        <input
                            id="email"
                            type="email"
                            className="form-control"
                            {...register("email")}
                        />
                        {errors.email && (
                            <p className="text-danger small mt-1">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="rol" className="form-label">
                            Rol
                        </label>
                        <select
                            id="rol"
                            className="form-select"
                            {...register("rol")}
                        >
                            <option value="user">Usuario</option>
                            <option value="admin">Administrador</option>
                        </select>
                        {errors.rol && (
                            <p className="text-danger small mt-1">
                                {errors.rol.message}
                            </p>
                        )}
                    </div>
                    
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmitting}
                    >
                        Guardar cambios
                    </button>
                </form>
            </div>
        </main>
    )
}
