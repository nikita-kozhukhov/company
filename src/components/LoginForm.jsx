import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { mockLogin } from "../api/auth";
import { useNavigate } from "react-router-dom";
import Input from "./Input";
import Button from "./Button";

function AuthForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const mutation = useMutation({
    mutationFn: ({ email, password }) => mockLogin(email, password),
    onSuccess: () => navigate("/2fa"),
  });

  const onSubmit = (data) => mutation.mutate(data);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
    >
      <Input
        icon="mail"
        type="email"
        error={errors.email}
        placeholder="Email"
        {...register("email", {
          required: "Email обязателен",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Некорректный email",
          },
        })}
      />
      <Input
        icon="lock"
        type="password"
        error={errors.password}
        placeholder="Password"
        {...register("password", {
          required: "Пароль обязателен",
          minLength: { value: 6, message: "Минимум 6 символов" },
        })}
      />

      <Button type="submit" loading={mutation.isLoading}>
        Log in
      </Button>
      {mutation.isError && (
        <p className="text-error text-sm text-center">
          {mutation.error.message}
        </p>
      )}
    </form>
  );
}

export default AuthForm;
