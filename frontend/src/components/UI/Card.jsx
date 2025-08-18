export const Card = ({ children, className = "" }) => {
    return <div className={`card ${className}`}>{children}</div>
}

export const CardHeader = ({ children, icon, className = "" }) => {
    return (
        <div className={`card-header ${className}`}>
            {icon && <div className="icon-small card-icon">{icon}</div>}
            {children}
        </div>
    )
}

export const CardTitle = ({ children, className = "" }) => {
    return <h2 className={`card-title ${className}`}>{children}</h2>
}

export const CardSubtitle = ({ children, className = "" }) => {
    return <p className={`card-subtitle ${className}`}>{children}</p>
}
