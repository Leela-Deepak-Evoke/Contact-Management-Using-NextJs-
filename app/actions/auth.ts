"use server"

import axios from "axios";
import { redirect } from "next/navigation";
import { deleteSession, setSession } from "../_lib/session";
import { ROUTES } from "../_lib/routes";

const api_Url = process.env.BACKEND_API_URL;

export const loginAction = async (
    prevState: any,
    formData: FormData
) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email?.trim()) {
        return { error: "Email is required" };
    }

    if (!password?.trim()) {
        return { error: "Password is required" };
    }

    const response = await axios.get(`${api_Url}/users`);

    const user = response.data.find(
        (u: any) =>
            u.email === email &&
            u.password === password
    );

    if (!user) {
        return {
            error: "Invalid email or password",
        };
    }

    await setSession({
        id: user.id,
        email: user.email,
        name: user.name,
    });

    redirect(ROUTES.CONTACTS);
};

export const registerAction = async (
    prevState: any,
    formData: FormData
) => {
    console.log("REGISTER ACTION CALLED");
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("name") as string;

    console.log("Name : ",name);
    console.log("Email: ",email);
    console.log("Password: ",password);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name?.trim()) {
        return { error: "Name is required" };
    }

    if (!email?.trim()) {
        return { error: "Email is required" };
    }

    if (!emailRegex.test(email)) {
        return { error: "Invalid email format" };
    }

    if (!password?.trim()) {
        return { error: "Password is required" };
    }

    if (password.length < 6) {
        return { error: "Password must be at least 6 characters" };
    }

    const response = await axios.get(`${api_Url}/users`);

    const userExists = response.data.find((u: any) => u.email === email);

    if (userExists) {
        return { error: "Email already exists" };
    }

    const newUser = {
        id: Date.now().toString(),
        email,
        password,
        name,
    };

    await axios.post(`${api_Url}/users`, newUser);

    await setSession({
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
    });

    redirect(ROUTES.LOGIN);
};


export const logoutAction = async () => {
    await deleteSession();
    redirect(ROUTES.HOME);
};