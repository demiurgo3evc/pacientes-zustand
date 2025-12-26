type Props={
    label:string;
    data:string
}

export default function PatientDeatilItem({label, data}:Props) {
    return (
        <p className="font-bold mb-3 text-gray-700 uppercase">
            {label}:{' '}
            <span className="font-normal normal-case">{data}</span>
        </p>
    )
}
