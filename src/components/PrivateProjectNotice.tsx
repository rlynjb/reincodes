import Link from "next/link";

export default function PrivateProjectNotice() {
  return (
    <div className="mx-auto max-w-[560px] py-16 text-left sm:py-24">
      <h1 className="mb-3 text-2xl font-medium text-white">Private project</h1>
      <p className="text-sm leading-relaxed text-neutral-300">
        This project is currently private. Detailed case studies and implementation
        materials are not publicly available.
      </p>
      <Link href="/#dotskills" className="mt-6 inline-block text-sm text-[#69B8DB] hover:text-white">
        Back to portfolio
      </Link>
    </div>
  );
}
