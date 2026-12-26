type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border border-white/60 bg-white/35 px-6 py-4 text-center font-semibold text-violet-950 shadow-[0_8px_24px_-10px_rgba(76,29,149,0.35)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/50 hover:shadow-[0_12px_28px_-10px_rgba(76,29,149,0.4)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:py-[1.125rem]"
    >
      {title}
    </a>
  );
}
