import "server-only";
import { api } from "./api";
import type { FortnightHours, Job, Shift, User } from "./types";

export const getCurrentUser = () => api<User>("/api/v1/auth/me");
export const getJobs = () => api<Job[]>("/api/v1/jobs");
export const getShifts = () => api<Shift[]>("/api/v1/shifts");

// no date means the api uses today in adelaide
export const getFortnightHours = () => api<FortnightHours[]>("/api/v1/shifts/fortnights");
