"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const handleSubmit = async (prevState: unknown, formData: FormData) => {
  const title = (formData.get("title") as string) || "";
  const context = (formData.get("context") as string) || "";

  if (!title.trim() || !context.trim())
    return {
      message: "제목이랑 내용 다시 확인하셈. (공백 제외)",
      fields: { title, context },
    };

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { message: "로그인을 해주세요." };

  const { error } = await supabase
    .from("posts")
    .insert({ title: title, context: context, author: user?.email });

  if (error) {
    console.log(error);
    return {
      message: "오류가 발생했습니다. 다시 확인해 주시고 발행해 주세요.",
      fields: { title, context },
    };
  }

  revalidatePath("/list");
  redirect("/list");
};

export default handleSubmit;
