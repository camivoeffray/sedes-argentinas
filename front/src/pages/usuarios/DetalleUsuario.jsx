import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { useApiUsuarios } from "../../services/usuarios.service"

export default function DetalleUsuario() {
    const { id } = useParams()

    const [usuario, setUsuario] = useState(null)
    const [estado, setEstado] = useState("LOADING")

    const { getUsuarioById } = useApiUsuarios()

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
                <Link to="/admin/usuarios">
                    Volver a gestionar usuarios
                </Link>
            </main>
        )
    }

    return (
        <main className="container py-5">
            <Link
                to="/admin/usuarios"
                className="btn btn-outline-secondary mb-4"
            >
                <i className="bi bi-arrow-left me-2" aria-hidden="true"></i>
                Volver a usuarios
            </Link>

            <h1>{usuario.name}</h1>

            <div className="card shadow-sm mt-4">
                <div className="card-body">
                    <p><strong>Nombre de usuario:</strong> {usuario.username}</p>
                    <p><strong>Correo electrónico:</strong> {usuario.email}</p>
                    <p><strong>Rol:</strong> {usuario.rol === "admin" ? "Administrador" : "Usuario"}</p>
                </div>
            </div>

            <div className="d-flex gap-2 flex-wrap mt-4">
                <Link
                    to={`/admin/usuarios/editar/${usuario._id}`}
                    className="btn btn-primary"
                >
                    <i className="bi bi-pencil me-2" aria-hidden="true"></i>
                    Editar usuario
                </Link>

                <Link
                    to={`/admin/usuarios/eliminar/${usuario._id}`}
                    className="btn btn-outline-danger"
                >
                    <i className="bi bi-trash me-2" aria-hidden="true"></i>
                    Eliminar usuario
                </Link>
            </div>
        </main>
    )
}
