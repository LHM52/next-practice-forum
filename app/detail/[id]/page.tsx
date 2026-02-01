import Comment from "@/app/detail/[id]/_components/Comment";
import formatDate from "@/app/utils/formatDate";
import { createClient } from "@/lib/supabase/server";

type ParamsType = Promise<{
  id: string;
}>;

type PostType = {
  id: number;
  title: string;
  context: string;
  created_at: string;
};

const Detail = async ({ params }: { params: ParamsType }) => {
  const { id } = await params;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  const post: PostType = data as PostType;

  console.log(post, error, id);

  if (error || !post) {
    return (
      <div className="p-10 text-center">
        <p className="text-red-500 font-bold">
          {error?.code === "PGRST116"
            ? "존재하지 않는 게시글입니다."
            : "데이터를 불러오지 못했습니다."}
        </p>
        {error && (
          <span className="text-xs text-gray-400">
            에러코드: {error.message}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="p-2.5 bg-[rgb(249,250,255)]">
      <h2 className="text-2xl">상세 페이지임</h2>
      <div className="bg-white rounded-xl p-5 mb-1.5 shadow-[0px_2px_4px_0px_rgb(224,224,244)]">
        <h4 className="text-xl font-extrabold m-0">{post?.title}</h4>
        <p> {post?.context}</p>
        <p className="text-gray-500 my-1.5 mx-0">
          {formatDate(post?.created_at)}
        </p>
      </div>
      <Comment id={id} />
    </div>
  );
};

export default Detail;
