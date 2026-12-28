import connect from "../../Utils/db";
import Emlekadatlap from "../../(models)/Emlekadatlap";
import User from "../../(models)/User";
import { NextResponse } from "next/server";

export async function POST(req) {
    await connect();

    const { writtensecret, uri, email, subscriptionId } = await req.json();

    if (!writtensecret || !uri || !email) {
        return NextResponse.json({ message: "Hiányzó adatok" }, { status: 400 });
    }

    try {
        const user = await User.findOne({ email });
        if (!user || !user.secret || user.secret.toString().trim() !== writtensecret.toString().trim()) {
            return NextResponse.json({ message: "Érvénytelen ellenőrző kód" }, { status: 403 });
        }

        const emlekadatlap = await Emlekadatlap.create({ uri, secret: writtensecret, owner: email, subscription: subscriptionId, public: true });
        return NextResponse.json({ data: { Emlekadatlap: emlekadatlap } });
    } catch (error) {
        console.error('Error adding secret to Emlekadatlap:', error);
        return NextResponse.json({ message: "Nem sikerült a secretet az adatlaphoz hozzáadni", error }, { status: 500 });
    }
}
