import { MongoClient, ObjectId } from "mongodb"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const MONGO_URI = process.env.MONGO_URI
const client = new MongoClient(MONGO_URI)
const db = client.db("AH20232CP1")

export async function getUsers() {
    return await db.collection("usuarios")
        .find(
            { eliminado: { $ne: true } },
            { projection: { password: 0 } }
        )
        .toArray()
}

export async function getUserById(id) {
    if (!ObjectId.isValid(id)) return null

    return await db.collection("usuarios").findOne(
        {
            _id: new ObjectId(id),
            eliminado: { $ne: true }
        },
        { projection: { password: 0 } }
    )
}

export async function saveUsers(usuario) {
    const existe = await db.collection("usuarios")
        .findOne({ email: usuario.email })

    if (existe) return false

    usuario.password = await bcrypt.hash(usuario.password, 10)
    delete usuario.passwordConfirm

    usuario.rol = "user"

    const user = await db.collection("usuarios").insertOne(usuario)
    return user
}

export async function saveAdminUser(usuario) {
    const existe = await db.collection("usuarios")
        .findOne({ email: usuario.email })

    if (existe) return false

    usuario.password = await bcrypt.hash(usuario.password, 10)
    delete usuario.passwordConfirm

    const user = await db.collection("usuarios").insertOne(usuario)
    return user
}

export async function login(usuario) {
    const usuarioDB = await db.collection("usuarios")
    .findOne({
        email: usuario.email,
        eliminado: { $ne: true }
    })

    if (!usuarioDB) return false

    const valido = await bcrypt.compare(
        usuario.password,
        usuarioDB.password
    )

    if (!valido) return false

    const payload = {
        email: usuarioDB.email,
        usuario: usuarioDB.username,
        name: usuarioDB.name,
        rol: usuarioDB.rol
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "2h"
    })

    return {
        email: usuarioDB.email,
        usuario: usuarioDB.username,
        name: usuarioDB.name,
        rol: usuarioDB.rol,
        token: token
    }
}

export async function updateUser(id, emailAdmin, datos) {
    if (!ObjectId.isValid(id)) return null
    const usuario = await getUserById(id)
    if (!usuario) return null
    const existe = await db.collection("usuarios").findOne({
        email: datos.email,
        _id: { $ne: new ObjectId(id) }
    })
    if (existe) return false
    if (usuario.email === emailAdmin && usuario.rol !== datos.rol) {
        return "ROL_PROPIO"
    }
    await db.collection("usuarios").updateOne(
        { _id: new ObjectId(id) },
        {
            $set: {
                name: datos.name,
                username: datos.username,
                email: datos.email,
                rol: datos.rol
            }
        }
    )
    return await getUserById(id)
}

export async function deleteUser(id, email) {
    if (!ObjectId.isValid(id)) return null

    const usuario = await getUserById(id)
    if (!usuario) return null

    if (usuario.email === email) return false

    await db.collection("usuarios").updateOne(
        { _id: new ObjectId(id) },
        { $set: { eliminado: true } }
    )

    return usuario
}