"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const handleSignUp = async (prevState: unknown, formData: FormData) => {
  const username = (formData.get("username") as string) || "";
  const password = (formData.get("password") as string) || "";

  if (!username.trim() || !password.trim())
    return {
      message: "아이디랑 비밀번호 다시 확인하셈. (공백 제외)",
      fields: { username, password },
    };

  const supabase = await createClient();

  const { data, error: signUpError } = await supabase.auth.signUp({
    email: username,
    password: password,
    options: {
      emailRedirectTo: "http://localhost:3000/auth/callback",
    },
  });

  if (signUpError)
    return { message: signUpError.message, fields: { username } };

  if (data?.user) console.log("새로 가입한 유저의 ID:", data.user.id);

  revalidatePath("/list");
  redirect("/list");
};

export default handleSignUp;
