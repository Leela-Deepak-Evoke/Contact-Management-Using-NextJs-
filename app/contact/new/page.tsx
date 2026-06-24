import { ContactForm } from '@/app/_components/ContactForm'
import { createContactAction } from '@/app/actions/contact'

const NewContactPage = () => {
  return (
    <div className='max-w-md mx-auto p-6 bg-white rounded-lg shadow-end'>
      <ContactForm action={createContactAction}/>
    </div>
  )
}

export default NewContactPage