import {
    FiFileText,
    FiFolder,
    FiTerminal,
} from "react-icons/fi";

export const dbJsonExample = `{
  "users": [
    {
      "id": "1",
      "email": "user1@gmail.com",
      "password": "123456",
      "name": "User1"
    }
  ],
  "contacts": [
    {
      "name": "Leela Deepak",
      "email": "deepak@gmail.com",
      "userId": "1",
      "id": "NmDV4h2gg-A"
    }
  ]
}`;

export const databaseSteps = [
    {
        step: 1,
        title: "Create db.json File",
        description:
            "Create a file named db.json anywhere in your system and paste the following content.",
        icon: FiFileText,
        color: "blue",
        code: dbJsonExample,
    },
    {
        step: 2,
        title: "Open Terminal",
        description:
            "Navigate to the folder where your db.json file is stored.",
        icon: FiFolder,
        color: "purple",
        code: "cd Downloads",
        note: "Replace Downloads with your actual folder name.",
    },
    {
        step: 3,
        title: "Start JSON Server",
        description:
            "Run the following command to start the backend server.",
        icon: FiTerminal,
        color: "green",
        code: "npm run server",
        note: "Server will start on Port 3001.",
    },
];