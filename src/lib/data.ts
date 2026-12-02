import "server-only";
import { api } from "./api";
import type { Job, Shift, User } from "./types";

export const getCurrentUser = () => api<User>("/api/v1/auth/me");
export const getJobs = () => api<Job[]>("/api/v1/jobs");
export const getShifts = () => api<Shift[]>("/api/v1/shifts");
