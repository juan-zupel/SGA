import {createContext, useEffect, useState} from "react"

const AuthContext = createContext()

const AuthProvider = ({ Children }) => {
    const [token, setToken] = useState(() => localStorage.getItem("token"))
    const [cargando, setCargando] = useState(true)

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
                    {headers: {Authorization: `Bearer ${token}`}}
                )

                if(!respuesta.ok) {
                    throw new Error("Sesion Invalida")
                }
            }catch(error) {
                console.Error("Error al iniciar sesion", error)
                cerrarSesion()
            }finally {
                setCargando(false)
            }
        }
        verificarSesion()
    }, [])

    return(
        <AuthContext.Provider value={{token, setToken, cerrarSesion, cargando}} >
            {Children}
        </AuthContext.Provider>
    )
}

// export {AuthContext}
export default {AuthProvider, AuthContext}