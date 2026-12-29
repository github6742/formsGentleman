import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import InputForm from "./CustomInput";
import { type FormValues, schema } from "../models/form.model";
//import { Controller } from "react-hook-form";
//import type { Control } from "react-hook-form";
//import { useState } from "react";
// import z from "zod";
// const schema = z
//   .object({
//     name: z.string().min(1, "El nombre es obligatorio"),
//     email: z.email("Correo invalido").min(1, "El correo es obligatorio"),
//     password: z
//       .string()
//       .min(6, "La contraseña debe tener como minimo 6 caracteres"),
//     confirmPassword: z
//       .string()
//       .min(6, "La confirmacion debe tener como minimo 6 caracteres"),
//   })
//   .refine((data) => data.password === data.confirmPassword, {
//     message: "Las contraseñas son invalidas",
//     path: ["confirmPassword"],
//   });

// type FormValues = z.infer<typeof schema>;

const CustomForm = () => {
  //const [state, setState] = useState();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      name: "test",
      email: "test@email.com",
      password: "123",
      confirmPassword: "123",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <InputForm
        name="name"
        control={control}
        label="Name"
        type="text"
        error={errors.name}
      />
      {/* -------------------- */}
      <InputForm
        name="email"
        control={control}
        label="Email"
        type="email"
        error={errors.email}
      />
      {/* -------------------- */}
      <InputForm
        name="password"
        control={control}
        label="Password"
        type="password"
        error={errors.password}
      />
      {/* -------------------- */}
      <InputForm
        name="confirmPassword"
        control={control}
        label="Confirmar Password"
        type="password"
        error={errors.name}
      />
      {/* -------------------- */}
      <button type="submit">Submit</button>
    </form>
  );
};

export default CustomForm;
