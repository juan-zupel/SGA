import { useState } from "react"
import { ListaAlumnos } from "../components/ListaAlumnos"
import FormularioAlumno from "../components/FormularioAlumno"
import { useAuth } from "../context/useAuth"

export default function Alumnos() {

    const [actualizar, setActualizar] = useState(0);
    const [alumnoEditar, setAlumnoEditar] = useState(null);
    const { usuario } = useAuth()

    function alumnoCreado() {
        setActualizar(valor => valor + 1);
        setAlumnoEditar(null);
    }

    function cancelarEdicion() {
        setAlumnoEditar(null);
    }

    function seleccionarAlumno(alumno) {
        setAlumnoEditar(alumno)
        window.scrollTo({ top: 0, behavior: "smooth" }) // smooth hace que se desplace de forma suave
    }

    return (
        <main>
            {usuario?.rol === "admin" && (
                <FormularioAlumno
                    key={alumnoEditar?.legajo ?? "nuevo"}
                    onAlumnoCreado={alumnoCreado}
                    alumnoEditar={alumnoEditar}
                    onCancelar={cancelarEdicion}
                />
            )}
            <ListaAlumnos
                actualizar={actualizar}
                onAlumnoCreado={alumnoCreado}
                onEditarAlumno={seleccionarAlumno}
            />
        </main>
    )

}