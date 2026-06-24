import { redirect } from "next/navigation";
import { getSession } from "../_lib/session";

export default async function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user = await getSession();

    if (!user) {
        redirect("/login");
    }

    return <>{children}</>;
}