import { AuthContext } from "./AuthContext";
import { useState, useEffect } from "react";
const API_URL = import.meta.env.VITE_API_URL;

const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => localStorage.getItem("token"))
    const [cargando, setCargando] = useState(true)
    const [usuario, setUsuario] = useState(null)

    const cerrarSesion = () => {
        localStorage.removeItem("token")
        setToken(null)
    }

    useEffect(() => {
        const verificarSesion = async () => {
            const tokenGuardado = localStorage.getItem("token")

            if (!tokenGuardado) {
                setToken(null)
                setCargando(false)
                return
            }

            try{
                const respuesta = await fetch("http://localhost:3001/alumnos", 
                    {headers: {Authorization: `Bearer ${tokenGuardado}`}}
                )

                if(!respuesta.ok) {
                    throw new Error("Sesion Invalida")
                }
            }catch(error) {
                console.error("Error al iniciar sesion", error)
                cerrarSesion()
            }finally {
                setCargando(false)
            }
        }
        verificarSesion()
    }, [])

    return(
        <AuthContext.Provider value={{token, setToken, cerrarSesion, cargando, usuario, setUsuario}} >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider