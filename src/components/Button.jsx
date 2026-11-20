export default function Button({children, variant='primary', full = false,  type = 'button', className = '', ...props}) {
    const classes = [
        'btn',
        `btn--${variant}`,
        full ? 'btn--full' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ')
    return (
        <button className={classes} {...props}>
            {children}
        </button>
    )
}