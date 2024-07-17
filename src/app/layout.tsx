"use client";

import localFont from "next/font/local";
import { usePathname, useRouter } from "next/navigation";

import "./globals.css";
import clsx from "clsx";
import { RecoilRoot } from "recoil";

const agMadangFont = localFont({ src: "../fonts/AGMadangDisplay.otf" });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  console.log(pathname);

  const isHome = pathname === "/";
  const isLounge = pathname === "/lounge";

  return (
    <html lang="en">
      <body
        className={clsx(
          agMadangFont.className,
          "flex flex-col",
          isHome || isLounge ? "overscroll-none" : ""
        )}
      >
        <RecoilRoot>
          <div className="h-[calc(100dvh-48px)] overflow-auto">{children}</div>

          {!isHome && !isLounge && <RootLayout.Footer />}
        </RecoilRoot>
      </body>
    </html>
  );
}

RootLayout.Footer = () => {
  const router = useRouter();

  return (
    <footer
      className={clsx(
        "bg-white fixed bottom-0 left-0 w-screen",
        "px-[1em]",
        "footer-shadow"
      )}
    >
      <ul className="flex justify-between text-[2em]">
        <li className="" onClick={() => router.push("/role")}>
          내 역할
        </li>

        <li className="" onClick={() => router.push("/timetable")}>
          타임테이블
        </li>

        <li className="" onClick={() => router.push("/info")}>
          안내사항
        </li>
      </ul>
    </footer>
  );
};
