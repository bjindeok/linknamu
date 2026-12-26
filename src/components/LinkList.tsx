"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/lib/links";

type LinkListProps = {
  links: LinkItem[];
};

export default function LinkList({ links }: LinkListProps) {
  // 데이터를 받기 전에는 모두 0회로 보여준다.
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(links.map((link) => [link.id, 0])),
  );

  useEffect(() => {
    let ignore = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data: Record<string, number>) => {
        // 받아오는 동안 누른 클릭은 서버 값에 이미 반영됐을 수 있으므로 더 큰 값을 쓴다.
        if (!ignore) {
          setCounts((prev) =>
            Object.fromEntries(
              Object.entries(prev).map(([id, n]) => [id, Math.max(n, data[id] ?? 0)]),
            ),
          );
        }
      })
      .catch(() => {
        // 불러오기에 실패하면 0회 표시를 그대로 둔다.
      });
    return () => {
      ignore = true;
    };
  }, []);

  function handleClick(id: string) {
    // 화면에는 바로 +1, 서버에는 새 탭이 열려도 요청이 끝나도록 keepalive로 보낸다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch(`/api/clicks/${encodeURIComponent(id)}`, { method: "POST", keepalive: true })
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data: { count: number }) => {
        setCounts((prev) => ({ ...prev, [id]: data.count }));
      })
      .catch(() => {});
  }

  return (
    <ul className="mt-12 flex w-full flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            clicks={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
