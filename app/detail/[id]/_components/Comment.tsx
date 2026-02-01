"use client";

import formatDate from "@/app/utils/formatDate";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { useCallback, useEffect, useState } from "react";

type CommentType = {
  id: number;
  post_id: string;
  context: string;
  author: string;
  created_at: string;
  like: number;
};

const Comment = ({ id }: { id: string }) => {
  const [comment, setComment] = useState<string>("");
  const [commentList, setCommentList] = useState<CommentType[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const supabase = createClient();

  const getComment = useCallback(async () => {
    const { data: commentData, error } = await supabase
      .from("comment")
      .select()
      .eq("post_id", id)
      .order("created_at", { ascending: true });

    if (error) return console.log(error.message);
    setCommentList(commentData);
  }, [id, supabase]);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();

    getComment();
  }, [getComment, id, supabase.auth]);

  return (
    <div className="p-2.5 bg-[rgb(249,250,255)]">
      <div>댓글목록</div>
      <input
        className="bg-white  p-2.5 mb-2.5 border border-gray-500"
        type="text"
        placeholder="댓글입력"
        value={comment}
        onChange={(e) => {
          setComment(e.target.value);
        }}
      />
      <button
        className="rounded-sm bg-[lightgray] px-2.5 py-4 "
        onClick={async () => {
          const { error } = await supabase
            .from("comment")
            .insert({ post_id: id, context: comment, author: user?.email });
          if (error) return console.log(error.message);

          setComment("");
          getComment();
        }}
      >
        댓글달기
      </button>
      {commentList.length === 0 && (
        <div className="text-center">첫 댓글을 달아보세요! </div>
      )}
      {commentList.map((comment) => (
        <div key={comment.id} className="border p-3">
          <div>{`${comment.author ?? "알수없는 사용자"} : ${comment.context}`}</div>
          <span>{`${formatDate(comment.created_at)}`}</span>
          <button
            className="border"
            onClick={async () => {
              const { data: likeData, error: likeError } = await supabase
                .from("comment_like")
                .select()
                .eq("comment_id", comment.id)
                .eq("author", user?.email);

              if (likeError) return console.log(likeError?.message);

              if (likeData.length === 0) {
                const { error: commentError } = await supabase
                  .from("comment")
                  .update({ like: comment.like + 1 })
                  .eq("id", comment.id)
                  .eq("author", comment.author);

                const { error } = await supabase.from("comment_like").insert({
                  comment_id: comment.id,
                  author: user?.email,
                });
                if (commentError) return console.log(commentError?.message);

                if (!error) getComment();
                return;
              }
              const { error } = await supabase
                .from("comment")
                .update({ like: comment.like - 1 })
                .eq("id", comment.id)
                .eq("author", comment.author);

              const { error: deleteError } = await supabase
                .from("comment_like")
                .delete()
                .eq("comment_id", comment.id)
                .eq("author", user?.email);

              if (!error || !deleteError) getComment();
            }}
          >
            👍뭉추: {comment.like}
          </button>
        </div>
      ))}
    </div>
  );
};

export default Comment;
