import { cacheLife } from "next/cache";

export default async function Footer() {
  "use cache";
  cacheLife("days");
  return (
    <footer className="bg-[#070618] px-5 py-5 text-center text-base">
      Copyright ©{new Date().getFullYear()} Dominic Gartner
    </footer>
  );
}
