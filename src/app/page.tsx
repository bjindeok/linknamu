import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

// TODO: 보여 주기용 더미 데이터. 나중에 실제 내용으로 교체
const profile = {
  name: "홍길동",
  bio: "한 줄 소개가 들어갈 자리입니다",
  imageUrl: "/profile-placeholder.svg",
};

const links = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];

export default function Home() {
  return (
    <main className="flex flex-1 justify-center bg-zinc-50 px-4 py-12 sm:py-16 dark:bg-black">
      <div className="flex w-full max-w-md flex-col items-center">
        <ProfileHeader {...profile} />
        <ul className="mt-10 flex w-full flex-col gap-6">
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
