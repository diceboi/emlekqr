import { getServerSession } from "next-auth";
import Link from "next/link";
import H3 from "../components/UI/H3";
import Paragraph from "../components/UI/Paragraph";

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return {
    title: `Emlékoldal készítés - EmlékQR`,
  };
}

export default async function EmlekadatlapKeszites() {
  const session = await getServerSession();

  return (
    <section className="flex flex-col items-center justify-center lg:min-h-[93vh] py-16 px-4">
      <div className="flex flex-col items-center gap-6 bg-[--cream] p-8 rounded-3xl shadow-md max-w-lg text-center">
        <H3 classname={"text-center text-[--rose] font-semibold"}>
          Új emlékoldal létrehozása jelenleg szünetel
        </H3>
        <Paragraph classname={"text-center"}>
          Új emlékoldalak létrehozása és új regisztrációk jelenleg nem lehetségesek. Meglévő felhasználóink továbbra is be tudnak jelentkezni, és korlátozás nélkül szerkeszthetik meglévő emlékoldalaikat.
        </Paragraph>
        <Link
          href={session ? "/profil" : "/bejelentkezes"}
          className="flex items-center justify-center gap-2 py-2 px-6 rounded-full bg-[--blue] hover:bg-[--blue-hover] transition-all text-white"
        >
          {session ? "Tovább a profilomhoz" : "Bejelentkezés meglévő fiókkal"}
        </Link>
      </div>
    </section>
  );
}