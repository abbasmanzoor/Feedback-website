import {email, z} from  "zod"

export const usernameValidation  = z
    .string()
    .min(2,"Atleast two character required")
    .max(20,"User must be no more 20 character")
    .regex(/^[a-zA-Z0-9_]+$/,"User name must not contain special character")



export const signUpSchema= z.object({
    username: usernameValidation,
    email: z.string().email({message:"invalid email address"}),
    password: z.string().min(6,{message: "Password must be atleast 6 character"})
})