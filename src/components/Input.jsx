export default function Input({label, id, error, required, ...props}){
    return (
        <div className="mb-4">
            {label && (
                <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor={id}>
                    {label}
                    {required}
                </label>
                    )}
                <input
                    id={id}
                    className={`w-full px-3.5 py-2.5 border rounded-lg text-sm bg-white outline-none transition-colors
                    ${error ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'}`}
                    {...props}
                />
                {error && <div className="text-red-500 text-xs mt-1.5">{error}</div>
            }
        </div>

    )
}