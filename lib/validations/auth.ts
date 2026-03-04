import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "이메일은 필수입니다")
    .email("유효한 이메일을 입력하세요"),
  password: z
    .string()
    .min(1, "비밀번호는 필수입니다")
    .min(8, "비밀번호는 최소 8자 이상이어야 합니다"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    name: z
      .string()
      .min(1, "이름은 필수입니다")
      .min(2, "이름은 최소 2자 이상이어야 합니다")
      .max(50, "이름은 50자 이하여야 합니다"),
    email: z
      .string()
      .min(1, "이메일은 필수입니다")
      .email("유효한 이메일을 입력하세요"),
    password: z
      .string()
      .min(1, "비밀번호는 필수입니다")
      .min(8, "비밀번호는 최소 8자 이상이어야 합니다")
      .regex(/[A-Z]/, "비밀번호는 대문자를 포함해야 합니다")
      .regex(/[0-9]/, "비밀번호는 숫자를 포함해야 합니다"),
    confirmPassword: z.string().min(1, "비밀번호 확인은 필수입니다"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "비밀번호가 일치하지 않습니다",
    path: ["confirmPassword"],
  });

export type SignupInput = z.infer<typeof signupSchema>;

export const resetPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "이메일은 필수입니다")
    .email("유효한 이메일을 입력하세요"),
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
