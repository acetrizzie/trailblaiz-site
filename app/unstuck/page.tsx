import type { Metadata } from "next";

import { UnstuckRedirect } from "./UnstuckRedirect";
import { UNSTUCK_REDIRECT_SCRIPT, UNSTUCK_REDIRECT_TARGET } from "./redirect-target";

export const metadata: Metadata = {
  title: "How to Get Unstuck",
  robots: {
    index: false,
    follow: false,
  },
};

export default function UnstuckRedirectPage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${UNSTUCK_REDIRECT_TARGET}`} />
      <script dangerouslySetInnerHTML={{ __html: UNSTUCK_REDIRECT_SCRIPT }} />
      <UnstuckRedirect />
    </>
  );
}
