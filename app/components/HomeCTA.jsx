import H2 from "./UI/H2"
import Paragraph from "./UI/Paragraph"
import Link from "next/link"

export default function HomeCTA() {
  return (
    <section className='w-full pb-16 px-4 bg-white'>
        <div className='container m-auto'>
            <div className="flex flex-col bg-[--cream] gap-6 items-center rounded-3xl p-8 lg:p-12 text-center">
                <H2 classname={"text-[--rose] text-center"}>Meglévő emlékoldal kezelése</H2>
                <Paragraph classname={"text-center max-w-2xl"}>
                    Új regisztráció és érme rendelés jelenleg nem lehetséges. Meglévő felhasználóink továbbra is be tudnak jelentkezni, és korlátozás nélkül szerkeszthetik, bővíthetik emlékoldalaikat.
                </Paragraph>
                <Link href="/bejelentkezes" className="flex items-center justify-center gap-2 py-2 px-6 rounded-full bg-[--blue] hover:bg-[--blue-hover] text-center transition-all text-white w-fit self-center">
                    Bejelentkezés
                </Link>
            </div>
        </div>
    </section>    
  )
}
