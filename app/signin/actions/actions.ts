"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const handleSignIn = async (prevState: unknown, formData: FormData) => {
  const username = (formData.get("username") as string) || "";
  const password = (formData.get("password") as string) || "";

  if (!username.trim() || !password.trim())
    return {
      message: "아이디랑 비밀번호 다시 확인하셈. (공백 제외)",
      fields: { username, password },
    };

  const supabase = await createClient();

  const { data, error: signInError } = await supabase.auth.signInWithPassword({
    email: username,
    password: password,
  });

  if (signInError)
    return { message: signInError.message, fields: { username } };

  if (data?.user) console.log("로그인된 유저의 ID:", data.user.id);

  console.log(data);

  revalidatePath("/list");
  redirect("/list");
};

export default handleSignIn;
