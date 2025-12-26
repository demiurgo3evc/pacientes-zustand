import { usePatientStore } from "../store"
import PatientDetails from "./PatientDetails"

export default function PatientsList() {
    const patients = usePatientStore(state => state.patients)

    return (

        <div className="md:w-1/2 lg:w-3/5 md:h-screen overflow-y-scroll ">

            {patients.length ?
                <>

                    <h2 className="font-black text-3xl text-center">Listado de Pacientes</h2>
                    <p className="text-xl mt-5 mb-10 text-center">
                        Administra tus {' '}
                        <span className="text-indigo-600 font-bold">Pacientes y Citas</span>
                    </p>

                    {patients.map(item => (

                        <PatientDetails key={item.id} patient={item} />

                    ))
                    }

                </>

                :

                <>
                    <h2 className="font-black text-3xl text-center">No hay pasientes</h2>
                    <p className="text-xl mt-5 mb-10 text-center">
                        Comineza agregando pacientes {' '}
                        <span className="text-indigo-600 font-bold">y aprecerán este lugar</span>
                    </p>
                </>

            }


        </div>
    )
}
