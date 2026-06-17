'use client'
import Link from "next/link";
export default function Home() {
  return (
    <div>
      <div className="header text-center text-3xl font-bold capitalize">Welcome to my blog</div>
      <div className="text-2xl text-center font-bold capitalize underline mt-10">
        <Link href="/Posts" >All Tasks</Link>
      </div>
    </div>
  );
}
