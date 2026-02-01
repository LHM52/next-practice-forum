import Login from "@/app/_components/Login";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const Header = async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  console.log("현재 유저:", user);

  return (
    <div className="bg-white p-5 flex items-center">
      <Link href="/" className="font-bold mr-2.5 text-black">
        Appleforum
      </Link>
      <Link href="/list" className="mr-2.5 text-black">
        List
      </Link>
      <Link href="/write" className="mr-2.5 text-black">
        Write
      </Link>
      <Login user={user} />
    </div>
  );
};

export default Header;
