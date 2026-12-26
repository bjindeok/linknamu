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
        className="h-36 w-36 rounded-full border border-zinc-200 object-cover sm:h-40 sm:w-40 dark:border-zinc-700"
      />
      <h1 className="mt-6 text-xl font-bold sm:text-2xl">{name}</h1>
      <p className="mt-1 text-sm text-zinc-600 sm:text-base dark:text-zinc-400">{bio}</p>
    </header>
  );
}
