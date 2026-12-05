import { PHONE } from "@/phone.config";

/** Android: links to the app open it, and the store can verify the site belongs to the app (Digital Asset Links). */
export function GET() {
  const s = PHONE.store;
  const body = s.androidSha256
    ? [{ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: s.bundleId, sha256_cert_fingerprints: [s.androidSha256] } }]
    : [];
  return Response.json(body);
}
