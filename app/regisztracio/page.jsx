import React from 'react'
import Link from 'next/link'
import AuthOptions from '../api/auth/[...nextauth]/authOptions'
import { getServerSession } from "next-auth/next"
import { redirect } from 'next/navigation'
import H3 from '../components/UI/H3'
import Paragraph from '../components/UI/Paragraph'

export const metadata = {
  title: 'Regisztráció - EmlékQR',
}

export default async function Regisztracio() {

  const session = await getServerSession(AuthOptions)

  if (session) {
    redirect('/profil')
  }

  return (
    <div className="flex flex-col items-center justify-center lg:min-h-[93vh] py-16 px-4">
      <div className="flex flex-col items-center gap-6 bg-[--cream] p-8 rounded-3xl shadow-md max-w-lg text-center">
        <H3 classname={"text-center text-[--rose] font-semibold"}>A regisztráció jelenleg szünetel</H3>
        <Paragraph classname={"text-center"}>
          Új fiókok létrehozása és új rendelések leadása jelenleg nem lehetséges. Meglévő felhasználóink továbbra is be tudnak jelentkezni és kezelhetik az emlékoldalaikat.
        </Paragraph>
        <Link
          href="/bejelentkezes"
          className="flex items-center justify-center gap-2 py-2 px-6 rounded-full bg-[--blue] hover:bg-[--blue-hover] transition-all text-white"
        >
          Bejelentkezés meglévő fiókkal
        </Link>
      </div>
    </div>
  )
}
