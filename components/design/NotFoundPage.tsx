// 404: not drawn in design v1. Plainest page in the site's frame.

import Link from "next/link";
import { Copyright, PageFrame, SiteNav } from "./SiteChrome";

export default function NotFoundPage({ copyright }: { copyright: string }) {
  return (
    <PageFrame>
      <SiteNav />
      <h1 className="page-title not-found__title">找不到這個頁面</h1>
      <p className="not-found__body">
        網址可能打錯了，或頁面已經移除。<Link href="/">回到首頁</Link>
      </p>
      <Copyright text={copyright} />
    </PageFrame>
  );
}
