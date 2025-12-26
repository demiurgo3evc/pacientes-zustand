import { create } from "zustand";
import type { DraftPatient, Patient } from "./types";
import { v4 as uuidv4 } from "uuid"
import { devtools, persist } from "zustand/middleware";


type PatientState = {
    patients: Patient[];
    addPatient: (data: DraftPatient) => void;
    updatePatient: (data: DraftPatient) => void;
    removePatient: (id: string) => void;
    capId: (id: string) => void;
    patientId: string;
}

export const usePatientStore = create<PatientState>()(

    devtools(
        persist(
            (set) => ({

                patients: [],
                patientId: "",

                capId: (id) => {

                    set(() => ({
                        patientId: id
                    }))
                },

                addPatient: (data) => {

                    set((state) => ({
                        patients: [...state.patients, { ...data, id: uuidv4() }]
                    }))
                },

                updatePatient: (data) => {

                    set((state) => ({
                        patients: state.patients.map(item => item.id == state.patientId ? { id: state.patientId, ...data } : item),
                        patientId: ''
                    }))

                },

                removePatient: (id) => {

                    set((state) => ({
                        patients: state.patients.filter(item => item.id != id)
                    }))
                }
            }),
            {
                name: 'patient-storage',
                //storage:createJSONStorage(()=>sessionStorage)
            })
    )
)