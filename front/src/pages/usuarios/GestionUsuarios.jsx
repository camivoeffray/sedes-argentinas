import { useEffect, useState } from "react"
import { Link } from "react-router"
import { useApiUsuarios } from "../../services/usuarios.service"

export default function GestionUsuarios() {
    const [usuarios, setUsuarios] = useState([])
    const [estado, setEstado] = useState("LOADING")
    const { getUsuarios } = useApiUsuarios()

    useEffect(() => {
        getUsuarios()
            .then(data => {
                setUsuarios(data)
                setEstado("READY")
            })
            .catch(error => {
                console.error(error)
                setEstado("ERROR")
            })
    }, [])

    if (estado === "LOADING") {
        return (
            <main className="container py-5">
                <p>Cargando usuarios...</p>
            </main>
        )
    }

    if (estado === "ERROR") {
        return (
            <main className="container py-5">
                <p className="alert alert-danger" role="alert">
                    No pudimos cargar los usuarios.
                </p>
            </main>
        )
    }

    return (
        <main className="container py-5">
            <Link to="/admin" className="btn btn-outline-secondary mb-4">
                <i className="bi bi-arrow-left me-2" aria-hidden="true"></i>
                Volver al panel
            </Link>

            <div className="d-flex justify-content-between align-items-center gap-3 flex-wrap mb-4">
                <h1>Gestionar usuarios</h1>
                <Link to="/admin/usuarios/nuevo" className="btn btn-primary">
                    <i className="bi bi-plus-lg me-2" aria-hidden="true"></i>
                    Nuevo usuario
                </Link>
            </div>

            {usuarios.length === 0 ? (
                <p>No hay usuarios registrados.</p>
            ) : (
                <div className="table-responsive">
                    <table className="table table-striped align-middle">
                        <thead>
                            <tr>
                                <th scope="col">Nombre</th>
                                <th scope="col">Usuario</th>
                                <th scope="col">Email</th>
                                <th scope="col">Rol</th>
                                <th scope="col">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usuarios.map(usuario => (
                                <tr key={usuario._id}>
                                    <td>{usuario.name}</td>
                                    <td>{usuario.username}</td>
                                    <td>{usuario.email}</td>
                                    <td>{usuario.rol === "admin" ? "Administrador" : "Usuario"}</td>
                                    <td>
                                        <div className="d-flex gap-2 flex-wrap">
                                            <Link
                                                to={`/admin/usuarios/${usuario._id}`}
                                                className="btn btn-primary btn-sm"
                                            >
                                                Ver
                                            </Link>
                                            <Link
                                                to={`/admin/usuarios/editar/${usuario._id}`}
                                                className="btn btn-outline-secondary btn-sm"
                                            >
                                                Editar
                                            </Link>
                                            <Link
                                                to={`/admin/usuarios/eliminar/${usuario._id}`}
                                                className="btn btn-outline-danger btn-sm"
                                            >
                                                Eliminar
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    )
}
