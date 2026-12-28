import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
//import { useState } from "react";
import z from "zod";
const schema = z
  .object({
    name: z.string().min(1, "El nombre es obligatorio"),
    email: z.email("Correo invalido").min(1, "El correo es obligatorio"),
    password: z
      .string()
      .min(6, "La contraseña debe tener como minimo 6 caracteres"),
    confirmPassword: z
      .string()
      .min(6, "La confirmacion debe tener como minimo 6 caracteres"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas son invalidas",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

const CustomForm = () => {
  //const [state, setState] = useState();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });
};
