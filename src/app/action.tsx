
   "use server"
import { z } from "zod";
import { userSchema } from "./utils/zodSchema";

export async function validatecreateInovice(value: z.infer<typeof userSchema>) {
  const result = userSchema.safeParse(value);
  
  if (!result.success) {
    console.log("Validation Failed:", result.error.message);
    return {
      status: "error",
      message: result.error.message,
    };
  }
  
  console.log("userName:", result.data.userName, "Password :", result.data.password);
  
  return {
    status: "success",
    message: "Job created successfully",
  };
}
