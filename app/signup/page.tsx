"use client";

import handleSignUp from "@/app/signup/actions/actions";
import { useActionState } from "react";

const SignUp = () => {
  const [state, formAction] = useActionState(handleSignUp, null);

  return (
    <div className="p-5">
      <h4>회원가입</h4>
      <form action={formAction}>
        <div className="flex flex-col w-52 my-5">
          <label htmlFor="username">이메일</label>
          <input
            type="email"
            name="username"
            className="bg-white p-2.5 mb-2.5 border border-gray-500"
            required
          />
          <label htmlFor="context">비밀번호</label>
          <input
            type="password"
            name="password"
            className="bg-white  p-2.5 mb-2.5 border border-gray-500"
            required
          />
        </div>
        <button
          type="submit"
          className="rounded-sm bg-[lightgray] px-2.5 py-4 "
        >
          회원가입
        </button>
        {state?.message && (
          <p className="text-red-500 mt-2 text-sm">{state?.message}</p>
        )}
      </form>
    </div>
  );
};

export default SignUp;
