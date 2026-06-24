"use server";

import { revalidatePath } from "next/cache";
import { createContact, deleteContact, getContactById, getContacts, updateContact } from "../api/contact";
import { getSession } from "../_lib/session";
import { ContactType } from "../_components/_types/contact";
import { ROUTES } from "../_lib/routes";

export const deleteContactAction = async (
    formData: FormData
) => {
    const id = formData.get("id") as string;

    await deleteContact(id);

    revalidatePath(ROUTES.CONTACTS);
};



export const createContactAction = async (
    prevState: any,
    formData: FormData
) => {
    const user = await getSession();

    if (!user) {
        return { error: "User session not found" };
    }

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    if (!name) {
        return { error: "Name is required" };
    }

    if (!email) {
        return { error: "Email is required" };
    }

    const emailRegex =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(email)) {
        return { error: "Please enter a valid email address" };
    }

    // Get existing contacts of the current user
    const contacts: ContactType[] = await getContacts(user.id);

    const existingName = contacts.find(
        (contact) => contact.name.toLowerCase() === name.toLowerCase()
    );

    const existingEmail = contacts.find(
        (contact) => contact.email.toLowerCase() === email.toLowerCase()
    );

    if (existingName && existingEmail) {
        return {
            error: "A contact with this name and email already exists.",
        };
    }

    if (existingName) {
        return {
            error: "A contact with this name already exists.",
        };
    }

    if (existingEmail) {
        return {
            error: "A contact with this email already exists.",
        };
    }

    const newContact: ContactType = {
        name,
        email,
        userId: user.id,
    };

    await createContact(newContact);

    revalidatePath(ROUTES.CONTACTS);

    return {
        success: true,
    };
};

export const updateContactAction = async (
    prevState: any,
    formData: FormData
) => {
    const user = await getSession();
    const id = formData.get("id") as string;
    const updatedContact: ContactType = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        userId: user?.id,
    };

    await updateContact(id, updatedContact)
    revalidatePath(ROUTES.CONTACTS);
    return { success: true };
};