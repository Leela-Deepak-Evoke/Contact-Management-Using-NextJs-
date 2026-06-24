"use client";

import { useState, useMemo } from "react";
import { CiSearch } from "react-icons/ci";
import ContactList from "./ContactList";
import { ContactType } from "./_types/contact";

type Props = {
    contacts: ContactType[];
};

const ContactSearch = ({ contacts }: Props) => {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredContacts = useMemo(() => {
        const term = searchTerm.toLowerCase().trim();

        if (!term) return contacts;

        return contacts.filter(
            (contact) =>
                contact.name.toLowerCase().includes(term) ||
                contact.email.toLowerCase().includes(term)
        );
    }, [searchTerm, contacts]);

    return (
        <>
            <div className="mb-6 flex items-center gap-3 px-4 py-3 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-green-500">
                <CiSearch size={20} className="text-gray-400" />

                <input
                    type="text"
                    value={searchTerm}
                    placeholder="Search by name or email..."
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 outline-none bg-transparent"
                />
            </div>

            <div className="mb-3 text-sm text-gray-500">
                {filteredContacts.length} contact(s) found
            </div>

            <ContactList contacts={filteredContacts} />
        </>
    );
};

export default ContactSearch;