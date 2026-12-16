import { call } from "./api.service"

export function useApiUsuarios() {
    const getUsuarios = () => call("/usuarios")
    const getUsuarioById = (id) => call("/usuarios/" + id)
    const createUsuario = (usuario) => call("/usuarios/admin", "POST", usuario)
    const updateUsuario = (id, usuario) => call("/usuarios/" + id, "PATCH", usuario)
    const deleteUsuario = (id) => call("/usuarios/" + id, "DELETE")

    return {
        getUsuarios,
        getUsuarioById,
        createUsuario,
        updateUsuario,
        deleteUsuario
    }
}