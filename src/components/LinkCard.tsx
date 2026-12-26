type LinkCardProps = {
  title: string;
  url: string;
  clicks: number;
  onClick?: () => void;
};

export default function LinkCard({ title, url, clicks, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative block w-full rounded-2xl border border-white/60 bg-white/35 px-16 py-4 text-center font-semibold text-violet-950 shadow-[0_8px_24px_-10px_rgba(76,29,149,0.35)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/50 hover:shadow-[0_12px_28px_-10px_rgba(76,29,149,0.4)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:py-[1.125rem]"
    >
      {title}
      <span className="absolute top-1/2 right-5 -translate-y-1/2 text-xs font-medium tabular-nums text-violet-900/60">
        {clicks.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
