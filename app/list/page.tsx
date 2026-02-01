import ListItem from "@/app/list/components/ListItem";
import { createClient } from "@/lib/supabase/server";

type PostType = {
  id: number;
  title: string;
  context: string;
  author: string;
  created_at: string;
};

const List = async () => {
  const supabase = await createClient();
  const { data: posts, error } = await supabase
    .from("posts")
    .select("*")
    .order("id", { ascending: true })
    .overrideTypes<PostType[], { merge: false }>();

  if (error)
    return (
      <div className="p-10 text-center text-red-500">
        데이터를 불러오지 못했습니다.
        <br />
        에러코드 : {error.message}
      </div>
    );

  return <ListItem posts={posts} />;
};

export default List;
