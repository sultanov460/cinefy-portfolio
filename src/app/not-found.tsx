import Link from "next/link";

export default function NotFound() {
  return (
    <div className="gutter pt-36 pb-10 md:pt-44">
      <h1 className="display unmask text-[clamp(4rem,13vw,12rem)]">
        This scene was cut
      </h1>
      <p className="mt-5 max-w-[45ch] text-xl text-mute">
        The page doesn&apos;t exist, or the title was removed from the catalog.
      </p>
      <Link href="/" className="btn btn-main mt-8">
        Back to the home page
      </Link>
    </div>
  );
}
