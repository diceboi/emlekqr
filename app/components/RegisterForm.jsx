"use client";

import { useContext } from "react";
import Link from "next/link";
import H3 from "./UI/H3";
import Paragraph from "./UI/Paragraph";
import { Context } from "../Context";

const RegisterForm = ({ bgcolor = "", shadow = "" }) => {
  const { setForm, openPopup } = useContext(Context);

  return (
    <div className={`flex flex-col items-center gap-4 ${bgcolor} p-6 rounded-3xl ${shadow} lg:w-96 text-center`}>
      <H3 classname={"text-center text-[--rose] font-semibold"}>A regisztráció jelenleg szünetel</H3>
      <Paragraph classname={"text-center"}>
        Új felhasználók regisztrációja jelenleg nem lehetséges. Meglévő fiókkal továbbra is be tudsz jelentkezni.
      </Paragraph>
      {openPopup ? (
        <button
          className="text-white text-center w-fit rounded-full py-2 px-6 bg-[--blue] hover:bg-[--blue-hover] transition-all"
          onClick={() => setForm("login")}
        >
          Bejelentkezés meglévő fiókkal
        </button>
      ) : (
        <Link
          className="text-white text-center w-fit rounded-full py-2 px-6 bg-[--blue] hover:bg-[--blue-hover] transition-all"
          href="/bejelentkezes"
        >
          Bejelentkezés meglévő fiókkal
        </Link>
      )}
    </div>
  );
};

export default RegisterForm;