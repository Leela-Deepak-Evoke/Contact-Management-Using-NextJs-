import { logoutAction } from "../actions/auth";

const LogOutButton = () => {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
      >
        Log Out
      </button>
    </form>
  );
};

export default LogOutButton;