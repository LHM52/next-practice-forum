"use client";

import handleSignIn from "@/app/signin/actions/actions";
import { createClient } from "@/lib/supabase/client";
import { useActionState } from "react";

const SignIn = () => {
  const [state, formAction] = useActionState(handleSignIn, null);

  const signInWithGithub = async () => {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      console.error("로그인 에러:", error.message);
    }
  };

  return (
    <div className="p-5">
      <h4>로그인</h4>
      <form action={formAction}>
        <div className="flex flex-col w-52 my-5">
          <label htmlFor="username">아이디</label>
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
          로그인
        </button>
        <button
          type="button"
          onClick={signInWithGithub}
          className="rounded-sm bg-[lightgray] px-2.5 py-4 "
        >
          GitHub Login
        </button>
        {state?.message && (
          <p className="text-red-500 mt-2 text-sm">{state?.message}</p>
        )}
      </form>
    </div>
  );
};

export default SignIn;
