import { forwardRef } from "react"

export const Button = forwardRef(({
    children,
    variant = "primary",
    size = "medium",
    disabled,
    loading,
    className = "",
    ...props
}, ref) => {
    const baseClasses = "btn"
    const variantClasses = {
        primary: "btn-primary",
        secondary: "btn-secondary",
    }
    const sizeClasses = {
        small: "btn-compact",
        medium: "",
        large: "btn-large",
    }

    const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim()

    return (
        <button
            ref={ref}
            className={classes}
            disabled={disabled || loading}
            {...props}
        >
            {children}
        </button>
    )
})

Button.displayName = "Button"
