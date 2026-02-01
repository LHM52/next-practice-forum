"use client";

import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";

type LoginType = {
  user: User | null;
};

const Login = ({ user }: LoginType) => {
  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();

    window.location.href = "/";
  };

  return (
    <div>
      {user ? (
        <button
          onClick={signOut}
          className="rounded-sm bg-[lightgray] px-2.5 py-4 "
        >
          로그아웃
        </button>
      ) : (
        <>
          <button
            onClick={() => {
              window.location.href = "/signin";
            }}
            className="rounded-sm bg-[lightgray] px-2.5 py-4 "
          >
            로그인
          </button>
          <button
            onClick={() => {
              window.location.href = "/signup";
            }}
            className="rounded-sm bg-[lightgray] px-2.5 py-4 "
          >
            회원가입
          </button>
        </>
      )}
    </div>
  );
};

export default Login;
