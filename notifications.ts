import { Notification } from '../types'; // Assuming Notification is defined in types

const notifications: Notification[] = [];

export const addNotification = (notification: Notification) => {
    notifications.push(notification);
};

export const getNotifications = () => {
    return notifications;
};

export const clearNotifications = () => {
    notifications.length = 0;
};