import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageUrl: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={imageUrl}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        priority
        unoptimized
        className="h-32 w-32 rounded-full object-cover ring-4 ring-white/70 shadow-[0_18px_40px_-12px_rgba(76,29,149,0.55)] sm:h-36 sm:w-36"
      />
      <h1 className="mt-7 text-2xl font-bold tracking-tight text-violet-950 sm:text-[1.75rem]">{name}</h1>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-violet-900/70 sm:text-base">{bio}</p>
    </header>
  );
}
