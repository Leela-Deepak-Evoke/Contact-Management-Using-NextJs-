import { ContactType } from './_types/contact'
import Link from 'next/link'
import { FiEdit, FiTrash2, FiUser, FiMail, FiUnderline } from 'react-icons/fi'
import DeleteButton from './deleteButton'

const ContactList = ({ contacts }: { contacts: ContactType[] }) => {
    return (
        <div className='space-y-4'>
            {contacts.map((contact) => (
                <div key={contact.id} className='p-6 border border-gray-200 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow duration-200'>
                    <div className='flex justify-between items-start gap-4'>
                        <div className='flex-1'>
                            <div className='flex items-center gap-3 mb-3'>
                                <div className='p-2 bg-blue-100 rounded-lg'>
                                    <FiUser className='text-blue-600 text-xl'/>
                                </div>
                                <h2 className='text-lg font-semibold text-gray-800'>
                                    {contact.name}
                                </h2>
                            </div>
                            <div className='space-y-2'>
                                <div className='flex items-center gap-2 text-gray-600'>
                                    <FiMail className='text-gray-400 text-sm'/>
                                    <p className='text-sm'>{contact.email}</p>
                                </div>
                                {contact.id && (
                                    <div className='flex items-center gap-2 text-gray-600'>
                                        <FiUnderline className='text-gray-400 text-sm'/>
                                        <p className='text-sm'>{contact.id}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className='flex items-center gap-2'>
                            <Link href={`/contact/${contact.id}/edit`} >
                            <button className='flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium shadow-md hover:shadow-lg'>
                                <FiEdit className='text-white'/>
                                <span>Edit</span>
                            </button>
                            </Link>
                            <DeleteButton contact={contact}/>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ContactList