import Link from "next/link";
import Nav from "@/components/chrome/Nav";

export default function NotFound() {
  return (
    <>
      <Nav home={false} />
      <main id="main" className="on-paper" style={{ padding: "var(--page-inset)" }}>
        <div className="sheet flex min-h-[80svh] flex-col justify-center">
          <div className="mx-auto flex w-full max-w-[88rem] flex-col gap-7 px-5 md:px-10">
            <span className="label text-brick">404 · Off the edit</span>
            <h1 className="display max-w-[14ch] text-[clamp(2.6rem,1.4rem+5vw,6rem)] text-press">
              This frame didn’t <span className="accent font-normal text-brick">make the cut.</span>
            </h1>
            <Link href="/" className="label-sm text-brick">
              <span className="link-underline">Back to the portfolio</span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
