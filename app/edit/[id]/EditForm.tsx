"use client";

import handleEdit from "@/app/edit/[id]/actions/actions";
import { useActionState } from "react";

type PostType = {
  id: number;
  title: string;
  context: string;
  created_at: string;
};

const EditForm = ({ post, id }: { post: PostType; id: string }) => {
  const handleEditWithId = handleEdit.bind(null, id);
  const [state, formAction] = useActionState(handleEditWithId, null);

  return (
    <form action={formAction}>
      <div className="bg-white rounded-xl p-5 mb-1.5 shadow-[0px_2px_4px_0px_rgb(224,224,244)] flex flex-col">
        <label htmlFor="title" className="text-xl font-extrabold m-0">
          제목
        </label>
        <input
          type="text"
          name="title"
          id="title"
          defaultValue={post?.title}
          className="bg-white w-52  p-2.5 mb-2.5 border border-gray-500"
        />
        <label htmlFor="context" className="text-xl font-extrabold m-0">
          글 내용
        </label>
        <input
          type="text"
          name="context"
          id="context"
          defaultValue={post?.context}
          className="bg-white w-52  p-2.5 mb-2.5 border border-gray-500"
        />
        <button type="submit" className="rounded-sm bg-[lightgray]  py-4">
          수정하기
        </button>
      </div>
      {state?.message && (
        <p className="text-red-500 mt-2 text-sm">{state?.message}</p>
      )}
    </form>
  );
};

export default EditForm;
