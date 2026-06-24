import Link from 'next/link'
import LogOutButton from './LogOutButton';
import { getSession } from '../_lib/session';
import { MdWavingHand } from 'react-icons/md';

export const NavBar = async () => {
    const session = await getSession();

    if (!session) {
        return null;
    }

    return (
        <nav className='bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg'>
            <div className='container mx-auto px-4 py-3 flex justify-between items-center'>
                {session ? <span className='text-lg md:text-2xl font-bold text-white'>
                    Smart Contact Management
                </span> : <Link href="/" className='text-lg md:text-2xl font-bold text-white hover:text-blue-100 transition-colors'>
                    Smart Contact Management
                </Link>}
                <div className='flex items-center gap-3 md:gap-6'>
                    <div className='hidden md:flex items-center gap-2 text-white text-sm md:text-base font-medium'>
                        <span>Hi ,{" "}{session?.name}</span>
                        <MdWavingHand className='w-5 h-5' />
                    </div>
                    <Link href="/contact" className='text-white hover:text-blue-100 transition-colors text-sm md:text-base font-medium'>
                        Contacts
                    </Link>
                    <LogOutButton />
                </div>
            </div>
        </nav>
    )
}
