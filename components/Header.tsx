import { readFirmSettings, phoneHref } from "@/lib/firm-settings";
import HeaderClient from "./HeaderClient";

export default async function Header() {
  const settings = await readFirmSettings();

  return <HeaderClient phone={settings.phone} phoneHref={phoneHref(settings.phone)} />;
}
