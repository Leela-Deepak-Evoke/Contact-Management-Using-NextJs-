"use client"
import { FiDelete} from 'react-icons/fi'
import { ContactType } from './_types/contact'
import { deleteContactAction } from '../actions/contact';

type DeleteBtnProps = {
    contact?: ContactType;
};

const DeleteButton = ({contact}: DeleteBtnProps) => {
    
    return (
        <form action={deleteContactAction}>
            <input type='hidden' name="id" value={contact?.id}></input>
            <button className='flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium shadow-md hover:shadow-lg' type='submit' onClick={(e) => {
                const confirmed = confirm(
                    `Are you sure you want to delete ${contact?.name}?`
                );

                if (!confirmed) {
                    e.preventDefault();
                }
            }}>
                <FiDelete className='text-white' />
                <span>Delete</span>
            </button>
        </form>
    )
}

export default DeleteButton