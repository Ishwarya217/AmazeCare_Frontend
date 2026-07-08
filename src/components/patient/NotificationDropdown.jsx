import "../../styles/notificationDropdown.css";

const NotificationDropdown = ({
    notifications,
    onRead
}) => {

    return (

        <div className="notification-dropdown">

            {
                notifications.length === 0 ?

                    (
                        <div className="notification-empty">
                            No Notifications
                        </div>
                    )

                    :

                    notifications.map(notification => (

                        <div
                            key={notification.notificationId}
                            className={
                                notification.isRead
                                    ? "notification-item read"
                                    : "notification-item unread"
                            }
                            onClick={() =>
                                onRead(notification.notificationId)
                            }
                        >

                            <h4>
                                {notification.title}
                            </h4>

                            <p>
                                {notification.message}
                            </p>

                            <span>

                                {
                                    new Date(
                                        notification.createdAt
                                    ).toLocaleString()
                                }

                            </span>

                        </div>

                    ))
            }

        </div>

    );

};

export default NotificationDropdown;