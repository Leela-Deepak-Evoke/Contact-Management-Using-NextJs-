import Link from "next/link";
import { BiSolidError } from "react-icons/bi";
import { MdHome } from "react-icons/md";

export default function NotFound() {
    
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="text-center py-20 px-8">
                <BiSolidError className="text-6xl text-red-500 mx-auto mb-6" />
                
                <h1 className="text-6xl font-bold text-gray-800 mb-2">
                    404
                </h1>

                <p className="text-xl text-gray-600 mb-8">
                    Page not found
                </p>

                <Link
                    href="/"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
                >
                    <MdHome className="text-xl" />
                    Go Home
                </Link>
            </div>
        </div>
    );
}