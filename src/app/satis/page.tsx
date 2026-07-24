import type { Metadata } from "next";
import SatisPage from "@/components/SatisPage";

export const metadata: Metadata = {
  title: "Damızlık Satışları — KUZUFIX",
  description:
    "KUZUFIX güncel stok bilgileri. Dişi damızlık ve damızlık koç satışa hazır. Sağlık belgeli, soy kayıtlı hayvanlar.",
};

export default function Page() {
  return <SatisPage />;
}
