import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { useApiUsuarios } from "../../services/usuarios.service"
import { useUsuario } from "../../context/session.context"
import { toast } from "react-toastify"

export default function EliminarUsuario() {
    const { id } = useParams()
    const navigate = useNavigate()
    const usuarioActual = useUsuario()

    const [usuario, setUsuario] = useState(null)
    const [estado, setEstado] = useState("LOADING")
    const [eliminando, setEliminando] = useState(false)

    const { getUsuarioById, deleteUsuario } = useApiUsuarios()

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

    const esCuentaPropia = usuario?.email === usuarioActual?.email

    const handleEliminar = (e) => {
        e.preventDefault()

        if (esCuentaPropia) return

        setEliminando(true)

        deleteUsuario(id)
            .then(() => {
                toast.success("Usuario eliminado correctamente")
                navigate("/admin/usuarios")
            })
            .catch(error => {
                console.error(error)
                toast.error("No se pudo eliminar el usuario")
                setEliminando(false)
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
                <Link to="/admin/usuarios">
                    Volver a usuarios
                </Link>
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

            <div className="card shadow-sm p-4 mx-auto">
                <h1 className="h3 mb-4">Eliminar usuario</h1>

                <p>¿Estás seguro de que querés eliminar este usuario?</p>

                <h2 className="h5">{usuario.name}</h2>
                <p><strong>Usuario:</strong> {usuario.username}</p>
                <p><strong>Email:</strong> {usuario.email}</p>
                <p><strong>Rol:</strong> {usuario.rol === "admin" ? "Administrador" : "Usuario"}</p>

                {esCuentaPropia ? (
                    <p className="alert alert-warning" role="alert">
                        No podés eliminar tu propia cuenta de administrador.
                    </p>
                ) : (
                    <div className="alert alert-warning" role="alert">
                        Esta acción desactivará al usuario, desaparecerá del panel y ya no podrá iniciar sesión.
                    </div>
                )}

                <form onSubmit={handleEliminar}>
                    <div className="d-flex gap-2 flex-wrap justify-content-end">
                        <button
                            type="submit"
                            className="btn btn-outline-danger"
                            disabled={eliminando || esCuentaPropia}
                        >
                            Sí, eliminar usuario
                        </button>

                        <Link
                            to="/admin/usuarios"
                            className="btn btn-outline-secondary"
                        >
                            Cancelar
                        </Link>
                    </div>
                </form>
            </div>
        </main>
    )
}
