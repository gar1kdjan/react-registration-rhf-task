import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import styles from "./App.module.css";

const schema = yup.object({
  email: yup
    .string()
    .required("Введите Email")
    .email("Введите корректный Email"),

  password: yup
    .string()
    .required("Введите пароль")
    .min(8, "Пароль должен содержать минимум 8 символов")
    .matches(/[A-Za-z]/, "Пароль должен содержать латинскую букву")
    .matches(/\d/, "Пароль должен содержать цифру"),

  confirmPassword: yup
    .string()
    .required("Повторите пароль")
    .oneOf([yup.ref("password")], "Пароли не совпадают"),
});

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, touchedFields },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const buttonRef = useRef(null);
  const wasValidRef = useRef(false);

  useEffect(() => {
    if (isValid && !wasValidRef.current) {
      buttonRef.current?.focus();
    }

    wasValidRef.current = isValid;
  }, [isValid]);

  function onSubmit(data) {
    console.log("Данные регистрации:", data);
  }

  return (
    <main className={styles.page}>
      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <h1>Регистрация</h1>
        <p className={styles.subtitle}>Создайте новый аккаунт</p>

        <div className={styles.field}>
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            placeholder="example@mail.com"
            autoComplete="email"
            aria-invalid={Boolean(touchedFields.email && errors.email)}
            {...register("email")}
          />

          {touchedFields.email && errors.email && (
            <p className={styles.error}>{errors.email.message}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Пароль</label>

          <input
            id="password"
            type="password"
            placeholder="Не менее 8 символов"
            autoComplete="new-password"
            aria-invalid={Boolean(touchedFields.password && errors.password)}
            {...register("password")}
          />

          {touchedFields.password && errors.password && (
            <p className={styles.error}>{errors.password.message}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="confirmPassword">Повтор пароля</label>

          <input
            id="confirmPassword"
            type="password"
            placeholder="Повторите пароль"
            autoComplete="new-password"
            aria-invalid={Boolean(
              touchedFields.confirmPassword && errors.confirmPassword,
            )}
            {...register("confirmPassword")}
          />

          {touchedFields.confirmPassword && errors.confirmPassword && (
            <p className={styles.error}>{errors.confirmPassword.message}</p>
          )}
        </div>

        <button ref={buttonRef} type="submit" disabled={!isValid}>
          Зарегистрироваться
        </button>
      </form>
    </main>
  );
}

export default App;
