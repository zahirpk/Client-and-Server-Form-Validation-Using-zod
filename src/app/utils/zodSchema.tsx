import { z } from "zod";
export const userSchema = z.object({
  userName: z.string().min(3, "Username is required"),
  password: z.string().min(6, "Password must be at least 6 character"),
});