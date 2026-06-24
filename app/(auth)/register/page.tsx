import RegisterForm from '@/app/_components/RegisterForm'
import Link from 'next/link'
import { FiUser, FiUserCheck } from 'react-icons/fi'

const RegisterPage = () => {
    return (
        <div className="min-h-screen bg-cover bg-center flex items-center justify-center p-4" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80")' }}>
            <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg">
                <div className="flex justify-center mb-6">
                    <div className="bg-blue-600 p-4 rounded-full">
                        <FiUser className="text-white text-3xl" />
                    </div>
                </div>
                <h1 className="text-3xl font-bold mb-2 text-center text-gray-800">Create Account</h1>
                <p className="text-center text-gray-500 mb-6">Register to continue</p>
                <RegisterForm />
                <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-center text-sm text-gray-600 mb-4">
                        Already have account?
                    </p>
                    <Link href="/login" className="w-full flex items-center justify-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-semibold py-2 px-4 rounded-lg transition-colors">
                        <FiUserCheck className="text-lg" />
                        Login here
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default RegisterPage