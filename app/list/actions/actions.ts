"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const deletePost = async (id: number) => {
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
    .delete()
    .eq("id", id)
    .eq("author", user.email);

  if (error) {
    console.error("삭제 중 오류 발생:", error.message);
    return;
  }

  revalidatePath("/list");
};

export default deletePost;
