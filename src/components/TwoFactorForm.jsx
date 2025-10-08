import { useForm, Controller } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { mockVerify2FA } from "../api/auth";
import Button from "./Button";
import TwoFactorInput from "./TwoFactorInput";
import { useState, useEffect, useRef } from "react";

function TwoFactorForm() {
  const { control, handleSubmit, watch } = useForm({
    defaultValues: { code: ["", "", "", "", "", ""] },
  });

  const codeValues = watch("code");
  const allFilled = codeValues.every((c) => c !== "");

  const mutation = useMutation({
    mutationFn: ({ code }) => mockVerify2FA(code.join("")),
    onSuccess: () => alert("✅ Авторизация успешна!"),
  });

  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const timerRef = useRef(null);

  const startTimer = () => {
    clearTimeout(timerRef.current);
    setIsExpired(false);
    timerRef.current = setTimeout(() => setIsExpired(true), 10000);
  };

  useEffect(() => {
    startTimer();
    return () => clearTimeout(timerRef.current);
  }, []);

  const handleFocus = (field) => () => field.onChange("");

  const handleChange = (field, index) => (e) => {
    const val = e.target.value;
    if (!/^\d?$/.test(val)) return;

    field.onChange(val);
    if (mutation.isError) mutation.reset();

    if (val && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  const onSubmit = (data) => {
    mutation.mutate(data);
    setHasSubmitted(true);
    clearTimeout(timerRef.current);
  };

  const handleGetNew = () => {
    if (!hasSubmitted) startTimer();
  };

  const showContinueButton = allFilled;
  const showGetNewButton = isExpired && !hasSubmitted && !allFilled;
  const isContinueDisabled =
    codeValues.some((c) => c === "") || mutation.isError;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6 items-center"
      noValidate
    >
      <div className="flex w-field justify-between">
        {codeValues.map((_, index) => (
          <Controller
            key={index}
            name={`code.${index}`}
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <TwoFactorInput
                {...field}
                id={`code-${index}`}
                type="text"
                maxLength="1"
                error={mutation.isError}
                onFocus={handleFocus(field)}
                onChange={handleChange(field, index)}
              />
            )}
          />
        ))}
      </div>

      {mutation.isError && (
        <p className="text-error text-sm self-start">
          {mutation.error.message}
        </p>
      )}

      {showContinueButton && (
        <Button
          type="submit"
          disabled={isContinueDisabled}
          loading={mutation.isLoading}
        >
          Continue
        </Button>
      )}

      {showGetNewButton && (
        <Button type="button" onClick={handleGetNew}>
          Get new
        </Button>
      )}
    </form>
  );
}

export default TwoFactorForm;
