"use client";

import handleSubmit from "@/app/write/actions/actions";
import { useActionState } from "react";

const Write = () => {
  const [state, formAction] = useActionState(handleSubmit, null);

  return (
    <div className="p-5">
      <h4>글작성</h4>
      <form action={formAction}>
        <div className="flex flex-col w-52 my-5">
          <label htmlFor="title">글제목</label>
          <input
            type="text"
            name="title"
            className="bg-white p-2.5 mb-2.5 border border-gray-500"
            required
            defaultValue={state?.fields?.title}
          />
          <label htmlFor="context">글내용</label>
          <input
            type="text"
            name="context"
            className="bg-white  p-2.5 mb-2.5 border border-gray-500"
            required
            defaultValue={state?.fields?.context}
          />
        </div>
        <button
          type="submit"
          className="rounded-sm bg-[lightgray] px-2.5 py-4 "
        >
          발행하기
        </button>
        {state?.message && (
          <p className="text-red-500 mt-2 text-sm">{state?.message}</p>
        )}
      </form>
    </div>
  );
};

export default Write;
