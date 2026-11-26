import { useState } from "react"
import { ListaDocentes } from "../components/ListaDocentes"
import FormularioDocente from "../components/FormularioDocente"

export default function Docentes() {

    const [actualizar, setActualizar] = useState(0);
    const [docenteEditar, setDocenteEditar] = useState(null);

    function docenteCreado() {
        setActualizar(valor => valor + 1);
        setDocenteEditar(null);
    }

    function cancelarEdicion() {
        setDocenteEditar(null);
    }

    function seleccionarDocente(alumno) {
        setDocenteEditar(alumno)
        window.scrollTo({ top: 0, behavior: "smooth" }) // smooth hace que se desplace de forma suave
    }

    return (
        <main>
            <FormularioDocente
                key={docenteEditar?.legajo ?? "nuevo"}
                onDocenteCreado={docenteCreado}
                docenteEditar={docenteEditar}
                onCancelar={cancelarEdicion}
            />
            <ListaDocentes
                actualizar={actualizar}
                onDocenteCreado={docenteCreado}
                onEditarDocente={seleccionarDocente}
            />
        </main>
    )

}