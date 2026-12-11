export default function Button({children, full = false, className = '', ...props}) {
    return (
        <button className={`inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${full ? 'w-full' : ''} ${className}`} 
        {...props}>
            {children}
        </button>
    )
}