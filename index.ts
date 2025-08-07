// This file exports TypeScript interfaces and types used throughout the application for better type safety.

export interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    location: string;
    tags: string[];
    organizer: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    preferences: string[];
    registeredEvents: string[];
}

export interface Admin {
    id: string;
    name: string;
    email: string;
    role: string;
}

export interface AnalyticsData {
    totalEvents: number;
    totalParticipants: number;
    engagementRate: number;
}

export interface Recommendation {
    eventId: string;
    reason: string;
}