import {
    FiDatabase,
    FiCheckCircle,
    FiInfo,
} from "react-icons/fi";

import DatabaseStepCard from "../_components/dbConnect";
import { databaseSteps } from "../_data/databaseSetup";

const DatabaseConnectPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-10 px-4">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="text-center mb-12">
                    <div className="w-20 h-20 mx-auto bg-blue-100 rounded-3xl flex items-center justify-center mb-6">
                        <FiDatabase className="text-blue-600 text-4xl" />
                    </div>

                    <h1 className="text-5xl font-bold text-gray-800 mb-4">
                        Database Setup Guide
                    </h1>

                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Follow these steps to connect the application with your local
                        JSON Server database.
                    </p>
                </div>

                {/* Steps */}
                {databaseSteps.map((step) => (
                    <DatabaseStepCard
                        key={step.step}
                        step={step.step}
                        title={step.title}
                        description={step.description}
                        icon={step.icon}
                        code={step.code}
                        note={step.note}
                    />
                ))}

                {/* Success */}
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-3xl p-8 shadow-xl">
                    <div className="flex items-center gap-4 mb-4">
                        <FiCheckCircle className="text-4xl" />

                        <h2 className="text-3xl font-bold">
                            You're Ready!
                        </h2>
                    </div>

                    <p className="text-lg text-green-100">
                        Refresh the application after starting the server. All CRUD
                        operations will now work using your local database.
                    </p>
                </div>

                {/* Note */}
                <div className="mt-8 bg-yellow-50 border border-yellow-300 rounded-2xl p-6">
                    <div className="flex items-start gap-3">
                        <FiInfo className="text-yellow-600 text-2xl mt-1" />

                        <div>
                            <h3 className="font-bold text-yellow-800 mb-2">
                                Important Note
                            </h3>

                            <p className="text-yellow-700">
                                Ensure JSON Server is running on
                                <strong> http://localhost:3001 </strong>.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DatabaseConnectPage;