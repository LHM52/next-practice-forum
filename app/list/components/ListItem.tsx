"use client";

import deletePost from "@/app/list/actions/actions";
import formatDate from "@/app/utils/formatDate";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

type PostType = {
  id: number;
  title: string;
  context: string;
  author: string;
  created_at: string;
};

const ListItem = ({ posts }: { posts: PostType[] }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const supabase = createClient();
  console.log(posts);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setCurrentUser(user);
    };
    getUser();
  }, [supabase.auth]);

  return (
    <div>
      {posts?.length === 0 && (
        <div className="bg-white rounded-xl w-full  p-5 mx-auto shadow-[0px_2px_4px_0px_rgb(224,224,244)]">
          <p className="text-center p-10">첫 글을 작성해보세요! ✍️</p>
        </div>
      )}
      <div className="w-full max-w-[1200px]  mx-auto p-2.5 grid grid-cols-1 md:grid-cols-2 gap-5">
        <AnimatePresence mode="popLayout">
          {posts?.map((list) => (
            <motion.div
              key={list.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{
                layout: {
                  type: "spring",
                  stiffness: 250,
                  damping: 25,
                },
                opacity: { duration: 0.2 },
              }}
              className="bg-white rounded-xl w-full p-5 mx-auto shadow-[0px_2px_4px_0px_rgb(224,224,244)]"
            >
              <Link href={`/detail/${list.id.toString()}`}>
                <h4 className="text-xl font-extrabold m-0">{list.title}</h4>
              </Link>
              {currentUser?.email === list.author && (
                <Link
                  onClick={async () => {}}
                  href={`/edit/${list.id.toString()}`}
                >
                  ✏️
                </Link>
              )}
              {currentUser?.email === list.author && (
                <button
                  onClick={async () => {
                    if (confirm("삭제하시렵니까?")) await deletePost(list.id);
                  }}
                >
                  🗑️
                </button>
              )}
              <p className="text-gray-500">{formatDate(list.created_at)}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ListItem;
