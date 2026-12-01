import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { LANG_KEY, isLocale, matchLocale, parseAcceptLanguage } from "@/lib/i18n";
import { LanguageGate } from "@/components/LanguageGate";

type SP = Record<string, string | string[] | undefined>;

function toQuery(sp: SP) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (Array.isArray(v)) v.forEach((x) => q.append(k, x));
    else if (v !== undefined) q.append(k, v);
  }
  const s = q.toString();
  return s ? `?${s}` : "";
}

/** "/" — returning visitors go straight to their language (query string preserved); new visitors choose. */
export default async function SelectPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const saved = (await cookies()).get(LANG_KEY)?.value;
  if (isLocale(saved)) redirect(`/${saved}${toQuery(sp)}`);
  const suggested = matchLocale(parseAcceptLanguage((await headers()).get("accept-language")));
  return <LanguageGate mode="page" current={null} suggested={suggested} />;
}
