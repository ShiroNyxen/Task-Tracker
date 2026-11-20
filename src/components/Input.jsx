export default function Input({label, id, error, required, ...props}){
    return (
        <div className="field">
            {label && (
                <label className="field__label" htmlFor={id}>
                    {label}
                    {required}
                </label>
                )}
                <input
                    id={id}
                    className={`field__input${error ? ' field__input--error' : ''}`}
                    {...props}
                    />
                    {error && <div className="field__error">{error}</div>}
                </div>

    )
}