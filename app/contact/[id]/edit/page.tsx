import { ContactForm } from '@/app/_components/ContactForm'
import { updateContactAction } from '@/app/actions/contact'
import { getContactById } from '@/app/api/contact';
import { notFound } from 'next/navigation';
import { use } from 'react'

const EditContactPage = ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = use(params);
    const contact = use(getContactById(id));

    if (!contact) {
        notFound();
    }
    return (
        <div className='max-w-md mx-auto p-6 bg-white rounded-lg shadow-end'>
            <ContactForm action={updateContactAction} contact={contact} />
        </div>
    )
}

export default EditContactPage