export const dynamic = "force-dynamic";
export function GET() {
  const fingerprints = (process.env.ANDROID_APP_LINK_FINGERPRINTS || "38:94:E0:AE:C9:47:B0:E9:24:E4:F5:0D:4E:19:39:16:F4:27:DF:2B:DA:3E:C2:B0:BB:D3:8F:88:93:E9:09:FD").split(",").map((item) => item.trim().toUpperCase()).filter(Boolean);
  if (!fingerprints.length || !fingerprints.every((value) => /^([A-F0-9]{2}:){31}[A-F0-9]{2}$/.test(value))) return new Response(null, { status: 404 });
  return Response.json([{ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: "com.nilebitlabs.dnbhomes", sha256_cert_fingerprints: fingerprints } }]);
}
