"use client";

import { useActionState, useEffect } from "react";
import { ContactType } from "./_types/contact";
import { useRouter } from "next/navigation";
import { ROUTES } from "../_lib/routes";

type ContactFormProps = {
  action: (prevState: any, formData: FormData) => Promise<any>;
  contact?: ContactType;
};

export const ContactForm = ({
  action,
  contact,
}: ContactFormProps) => {
  const [state, formAction] = useActionState(action, null);
  const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      router.push(ROUTES.CONTACTS);
    }
  }, [state, router])

  return (
    <form className="space-y-6 p-8 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg border border-gray-200" noValidate action={formAction}>
      <input type='hidden' name="id" value={contact?.id}></input>

      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {contact ? "Update Contact" : "Create New Contact"}
      </h2>

      <div className="flex flex-col">
        <label
          htmlFor="name"
          className="text-sm font-semibold text-gray-700 mb-3"
        >
          Name
        </label>
        <input
          type="text"
          name="name"
          defaultValue={contact?.name || ""}
          placeholder="Enter your Name"
          required
          minLength={2}
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
        />
      </div>

      <div className="flex flex-col">
        <label
          htmlFor="email"
          className="text-sm font-semibold text-gray-700 mb-3"
        >
          Email
        </label>
        <input
          type="email"
          name="email"
          defaultValue={contact?.email || ""}
          placeholder="Enter your Email"
          required
          pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
          title="Please enter a valid email address"
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
        />
      </div>

      {contact?.id && (
        <input
          type="hidden"
          name="id"
          value={contact.id}
        />
      )}

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-blue-700 transition duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
      >
        {contact ? "Update Contact" : "Save Contact"}
      </button>

      {state?.error && (
        <p className="p-4 rounded-lg bg-red-50 text-red-700 border border-red-200 font-medium">{state.error}</p>
      )}
    </form>
  );
};