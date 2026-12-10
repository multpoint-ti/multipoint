import { MailIcon, MapPinIcon, PhoneIcon, UserIcon } from "lucide-react";

// Fields missing in the source spreadsheet are null
export type Representant = {
    nome: string | null;
    representante: string | null;
    fones: {
        fone: string;
    }[] | null;
    emails: {
        email: string;
    }[] | null;
    endereco: string | null;
    ufs: string[] | null;
    obs: string | null;
}

export const RepresentantsCard = ({ representant }: { representant: Representant }) => {
    const { nome, representante, fones, emails, endereco, ufs, obs } = representant;

    return (
        <div className='flex flex-col h-full p-6 gap-4 border border-gray-oxide-steel rounded-xl hover:bg-gray-100'>
            <div className='text-lg font-bold uppercase'>{nome ?? representante}</div>
            {nome && representante && (
                <div className='flex flex-row items-center justify-start w-full gap-2'>
                    <UserIcon className='w-5 h-5 shrink-0 bg-blue-ignition rounded-full p-1 text-white' />
                    <div className='text-base'>{representante}</div>
                </div>
            )}
            {fones?.map((fone, index) => (
                <div className='flex flex-row items-center justify-start w-full gap-2' key={index}>
                    <PhoneIcon className='w-5 h-5 shrink-0 bg-blue-ignition rounded-full p-1 text-white' />
                    <div className='text-base'>{fone.fone}</div>
                </div>
            ))}
            {emails?.map((email, index) => (
                <div className='flex flex-row items-center justify-start w-full gap-2' key={index}>
                    <MailIcon className='w-5 h-5 shrink-0 bg-blue-ignition rounded-full p-1 text-white' />
                    <div className='text-base break-all'>{email.email}</div>
                </div>
            ))}
            {endereco && (
                <div className='flex flex-row items-start justify-start w-full gap-2'>
                    <MapPinIcon className='w-5 h-5 shrink-0 bg-blue-ignition rounded-full p-1 text-white' />
                    <div className='text-base'>{endereco}</div>
                </div>
            )}
            {obs && (
                <div className='text-sm text-gray-500'>{obs}</div>
            )}
            {ufs && ufs.length > 0 && (
                <div className='flex flex-wrap gap-2 mt-auto pt-2'>
                    {ufs.map((uf) => (
                        <span key={uf} className='text-xs font-semibold text-white bg-blue-ignition rounded-full px-3 py-1'>
                            {uf.toUpperCase()}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}
