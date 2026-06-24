import Image from "next/image";
import { getSession } from "../_lib/session";
import { getContacts } from "../api/contact";
import ContactSearch from "../_components/SearchContacts";

const ContactPage = async () => {
  const user = await getSession();
  const contactImg = process.env.CONTACT_IMG_URL ||"";
  const bgImg = process.env.BACKGROUND_IMG_URL || "";
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
        <Image
          src={contactImg}
          alt="Login"
          width={400}
          height={300}
          className="rounded-lg shadow-lg mb-8"
        />
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Access Contacts</h1>
        <p className="text-gray-600 text-lg mb-8">
          Please{" "}<a href="/login" className="text-blue-600 hover:underline font-semibold">Login</a>{" "}to view your contacts
        </p>
      </div>
    );
  }

  const contacts = await getContacts(user?.id);
  if (!contacts || contacts.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 px-4">
        <Image
          src={bgImg}
          alt="Add Contact"
          width={400}
          height={300}
          className="rounded-lg shadow-lg mb-8"
        />
        <h1 className="text-3xl font-bold text-gray-800 mb-4">No Contacts Yet</h1>
        <p className="text-gray-600 text-lg mb-8">
          Please{" "}<a href="/contact/new" className="text-green-600 hover:underline font-semibold">Add a contact</a>{" "}to get started
        </p>
      </div>
    );
  }
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Contacts</h1>
          <p className="text-gray-600">Manage and view all your contacts in one place</p>
        </div>
        <a href="/contact/new" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">Add Contact</a>
      </div>
      <ContactSearch contacts={contacts}/>
    </>
  );
}

export default ContactPage;