import List from "@/app/list/page";
import { Suspense } from "react";

const ListLoading = () => {
  return (
    <Suspense
      fallback={<div className="text-center">포스트를 로딩중입니다...</div>}
    >
      <List />
    </Suspense>
  );
};

export default ListLoading;
