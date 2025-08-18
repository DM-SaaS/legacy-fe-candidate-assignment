import { CheckCircle, XCircle } from "lucide-react"
import { useNotification } from "../../contexts/NotificationContext"

export const Notification = () => {
    const { notification } = useNotification()

    if (!notification) return null

    return (
        <div className="notification-container">
            <div
                className={`notification ${notification.type === "error" ? "notification-error" : "notification-success"
                    }`}
                role="alert"
            >
                {notification.type === "error" ? (
                    <XCircle className="notification-icon" />
                ) : (
                    <CheckCircle className="notification-icon" />
                )}
                <p className="notification-text">{notification.message}</p>
            </div>
        </div>
    )
}
