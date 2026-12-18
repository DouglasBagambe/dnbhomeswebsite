import { describe, expect, it } from "vitest";
import { validateProductionConfig } from "../src/lib/config-validation";
import { GET } from "../src/app/.well-known/assetlinks.json/route";
import { GET as appleAssociation } from "../src/app/.well-known/apple-app-site-association/route";
const valid = { NODE_ENV: "production", NEXT_PUBLIC_API_BASE_URL: "https://api.homes-fixture.co.ug/api/v1", NEXT_PUBLIC_SITE_URL: "https://homes-fixture.co.ug", NEXT_PUBLIC_MEDIA_ORIGINS: "https://media.homes-fixture.co.ug" };
describe("production configuration", () => {
  it("requires explicit production URLs and media origins", () => { expect(() => validateProductionConfig({ NODE_ENV: "production" })).toThrow(); expect(() => validateProductionConfig(valid)).not.toThrow(); });
  it.each(["http://localhost:3000/api/v1", "https://api.example.invalid/api/v1", "https://api.example.com/api/v1", "https://user:password@api.homes-fixture.co.ug/api/v1"])("rejects unsafe API %s", (url) => expect(() => validateProductionConfig({ ...valid, NEXT_PUBLIC_API_BASE_URL: url })).toThrow());
  it("allows explicit loopback validation but rejects public endpoints in that profile", () => { const local = { NODE_ENV: "production", HOMES_BUILD_PROFILE: "local", NEXT_PUBLIC_API_BASE_URL: "http://127.0.0.1:9/api/v1", NEXT_PUBLIC_SITE_URL: "http://localhost:3001" }; expect(() => validateProductionConfig(local)).not.toThrow(); expect(() => validateProductionConfig({ ...local, NEXT_PUBLIC_API_BASE_URL: valid.NEXT_PUBLIC_API_BASE_URL })).toThrow(); });
  it("serves the real release signing certificate for Android App Links", async () => { const body = await GET().json(); expect(body[0].target.package_name).toBe("com.nilebitlabs.dnbhomes"); expect(body[0].target.sha256_cert_fingerprints).toEqual(["38:94:E0:AE:C9:47:B0:E9:24:E4:F5:0D:4E:19:39:16:F4:27:DF:2B:DA:3E:C2:B0:BB:D3:8F:88:93:E9:09:FD"]); });
});

it("publishes only real configured Apple association identities", async () => {
 const before=process.env.IOS_APP_LINK_TEAM_ID;
 try { delete process.env.IOS_APP_LINK_TEAM_ID; expect(appleAssociation().status).toBe(404); process.env.IOS_APP_LINK_TEAM_ID="ABC1234567"; expect(await appleAssociation().json()).toEqual({applinks:{apps:[],details:[{appID:"ABC1234567.com.nilebitlabs.dnbhomes",paths:["/properties/*"]}]}}); }
 finally { if(before===undefined)delete process.env.IOS_APP_LINK_TEAM_ID; else process.env.IOS_APP_LINK_TEAM_ID=before; }
});
