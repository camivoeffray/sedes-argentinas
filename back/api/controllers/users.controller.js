import * as userService from "../../services/users.service.js"

export async function getUsers(req, res) {
    try {
        const usuarios = await userService.getUsers()
        res.status(200).json(usuarios)
    } catch (error) {
        res.status(500).json({ message: "No se pueden obtener los usuarios" })
    }
}

export async function saveUsers(req, res) {
    try {
        const user = await userService.saveUsers(req.body)

        if (!user) {
            return res.status(409).json({
                message: "El email ya está registrado"
            })
        }

        res.status(201).json({
            message: "Usuario registrado correctamente"
        })
    } catch (error) {
        res.status(500).json({
            message: "No se pudo crear el usuario"
        })
    }
}

export async function login(req, res) {
    try {
        const user = await userService.login(req.body)

        if (!user) {
            return res.status(401).json({
                message: "Usuario o contraseña incorrectos"
            })
        }

        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({
            message: "No se pudo iniciar sesión"
        })
    }
}

export async function getUserById(req, res) {
    try {
        const usuario = await userService.getUserById(req.params.id)
        if (!usuario) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            })
        }
        res.status(200).json(usuario)
    } catch (error) {
        res.status(500).json({
            message: "No se pudo obtener el usuario"
        })
    }
}

export async function updateUser(req, res) {
    try {
        const usuario = await userService.updateUser(
            req.params.id,
            req.usuario.email,
            req.body
        )
        if (usuario === "ROL_PROPIO") {
            return res.status(403).json({
                message: "No podés modificar tu propio rol"
            })
        }
        if (usuario === false) {
            return res.status(409).json({
                message: "El email ya está registrado"
            })
        }
        if (!usuario) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            })
        }
        res.status(200).json(usuario)
    } catch (error) {
        res.status(500).json({
            message: "No se pudo editar el usuario"
        })
    }
}

export async function deleteUser(req, res) {
    try {
        const usuario = await userService.deleteUser(
            req.params.id,
            req.usuario.email
        )
        if (usuario === false) {
            return res.status(403).json({
                message: "No podés eliminar tu propia cuenta"
            })
        }
        if (!usuario) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            })
        }
        res.status(200).json({
            message: "Usuario eliminado correctamente"
        })
    } catch (error) {
        res.status(500).json({
            message: "No se pudo eliminar el usuario"
        })
    }
}

export async function saveAdminUser(req, res) {
    try {
        const usuario = await userService.saveAdminUser(req.body)

        if (!usuario) {
            return res.status(409).json({
                message: "El email ya está registrado"
            })
        }

        res.status(201).json({
            message: "Usuario creado correctamente"
        })
    } catch (error) {
        res.status(500).json({
            message: "No se pudo crear el usuario"
        })
    }
}