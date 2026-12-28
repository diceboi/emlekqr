import Link from "next/link";
import H3 from "../components/UI/H3";
import Paragraph from "../components/UI/Paragraph";

export const metadata = {
  title: "Partner Regisztráció - EmlékQR",
};

export default function PartnerRegisztracioPage() {
  return (
    <section className="flex flex-col items-center justify-center lg:min-h-[93vh] py-16 px-4">
      <div className="flex flex-col items-center gap-6 bg-[--cream] p-8 rounded-3xl shadow-lg max-w-lg text-center">
        <H3 classname={"text-center text-[--rose] font-semibold"}>A partner regisztráció jelenleg szünetel</H3>
        <Paragraph classname={"text-center"}>
          Új partner fiókok regisztrációja jelenleg nem lehetséges. Meglévő partnereink továbbra is be tudnak jelentkezni.
        </Paragraph>
        <Link
          href="/bejelentkezes"
          className="flex items-center justify-center gap-2 py-2 px-6 rounded-full bg-[--blue] hover:bg-[--blue-hover] transition-all text-white"
        >
          Bejelentkezés meglévő fiókkal
        </Link>
      </div>
    </section>
  );
}
