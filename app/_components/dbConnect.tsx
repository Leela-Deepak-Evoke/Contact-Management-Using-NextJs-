type Props = {
    step: number;
    title: string;
    description: string;
    icon: any;
    code: string;
    note?: string;
};

const DatabaseStepCard = ({
    step,
    title,
    description,
    icon: Icon,
    code,
    note,
}: Props) => {
    return (
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
            <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                    <Icon className="text-blue-600 text-2xl" />
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        Step {step}: {title}
                    </h2>

                    <p className="text-gray-600">{description}</p>
                </div>
            </div>

            <div className="bg-gray-900 rounded-xl p-6 overflow-auto">
                <pre className="text-green-400 text-sm whitespace-pre-wrap">
                    {code}
                </pre>
            </div>

            {note && (
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-blue-700">{note}</p>
                </div>
            )}
        </div>
    );
};

export default DatabaseStepCard;