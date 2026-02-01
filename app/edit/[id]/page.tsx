import EditForm from "@/app/edit/[id]/EditForm";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

type ParamsType = Promise<{
  id: string;
}>;

type PostType = {
  id: number;
  title: string;
  context: string;
  author: string;
  created_at: string;
};

const Edit = async ({ params }: { params: ParamsType }) => {
  const { id } = await params;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const post: PostType = data as PostType;

  console.log(post, error, id);

  if (!user || (post && post.author !== user.email)) redirect("/list");

  if (error)
    return (
      <div className="p-10 text-center text-red-500">
        데이터를 불러오지 못했습니다.
        <br />
        에러코드 : {error.message}
      </div>
    );

  return (
    <div className="p-2.5 bg-[rgb(249,250,255)]">
      <h2 className="text-2xl">수정 페이지임</h2>
      <EditForm id={id} post={post} />
    </div>
  );
};

export default Edit;
