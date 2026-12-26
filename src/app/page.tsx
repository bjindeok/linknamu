import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

const profile = {
  name: "배진덕",
  bio: "우주 최강 늘보|요즘 AI 개발에 관심이 많아요",
  imageUrl: "https://placehold.co/160X160/orange/white",
};

const links = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];

export default function Home() {
  return (
    <main className="relative flex flex-1 justify-center overflow-hidden bg-[linear-gradient(165deg,#a78bfa_0%,#c4b5fd_38%,#e9d5ff_70%,#fdf4ff_100%)] px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
      {/* 유리 카드 뒤로 은은하게 비치는 배경 빛 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-fuchsia-300/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -left-32 h-96 w-96 rounded-full bg-white/50 blur-3xl"
      />
      <div className="relative flex w-full max-w-md flex-col items-center">
        <ProfileHeader {...profile} />
        <ul className="mt-12 flex w-full flex-col gap-4 sm:gap-5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard title={link.title} url={link.url} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
