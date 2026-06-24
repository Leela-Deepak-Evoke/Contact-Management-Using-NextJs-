'use client';

import { FiLock, FiAlertTriangle, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';

export default function UnauthorizedPage() {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-red-50 to-orange-50 px-4">
            <div className="text-center">
                <div className="flex justify-center mb-6">
                    <div className="relative">
                        <FiLock className="text-red-500 text-8xl" />
                        <FiAlertTriangle className="absolute top-0 right-0 text-orange-500 text-5xl" />
                    </div>
                </div>

                <h1 className="text-5xl font-bold text-red-600 mb-2">
                    Unauthorized
                </h1>

                <p className="text-lg text-gray-600 mb-8 max-w-md">
                    You do not have permission to access this page.
                </p>

                <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors">
                    <FiArrowLeft size={20} />
                    Go Back Home
                </Link>
            </div>
        </div>
    );
}