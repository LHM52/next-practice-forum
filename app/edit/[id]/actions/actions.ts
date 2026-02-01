"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const handleEdit = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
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

  if (!user) {
    console.error("인증되지 않은 요청입니다.");
    return;
  }

  const { error } = await supabase
    .from("posts")
    .update({ title: title, context: context })
    .eq("id", id)
    .eq("author", user?.email);

  if (error) {
    console.log(error);
    return {
      message: "오류가 발생했습니다. 다시 확인해 주시고 발행해 주세요.",
      fields: { title, context },
    };
  }

  revalidatePath("/list");
  revalidatePath(`/list/${id}`);

  redirect("/list");
};

export default handleEdit;
