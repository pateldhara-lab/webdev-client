"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "../kambaz.css";
import { useAccountContext } from "./AccountContext";

export default function AccountNavigation() {
  const { currentUser } = useAccountContext();
  const links: string[] = currentUser ? ["profile"] : ["signin", "signup"];
  if (currentUser?.role === "ADMIN") links.push("users");
  const pathname = usePathname() ?? "";
  const labels: Record<string, string> = {
    signin: "Signin",
    signup: "Signup",
    profile: "Profile",
    users: "Users",
  };
  return (
    <div id="wd-account-navigation" className="wd list-group rounded-none text-lg">
      {links.map((link) => {
        const href = `/account/${link}`;
        return (
          <Link
            key={link}
            href={href}
            id={`wd-account-${link}-link`}
            className={
              pathname.startsWith(href)
                ? "list-group-item active border-0"
                : "list-group-item border-0 text-red-600"
            }
          >
            {labels[link]}
          </Link>
        );
      })}
    </div>
  );
}
