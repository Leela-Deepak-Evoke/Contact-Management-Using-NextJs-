"use client"

import React, { useActionState } from 'react'
import { registerAction } from '../actions/auth';

const RegisterForm = () => {
    const [state, formAction] = useActionState(
        registerAction,
        null
    );
    return (
        <form  className="space-y-4"
            noValidate
            action={formAction}>
            <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-2">
                    Name
                </label>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter your Name"
                    required
                    className="px-4 py-2 border border-gray-300 rounded-md mb-3"
                />
            </div>
            <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-2">
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter your Email"
                    required
                    className="px-4 py-2 border border-gray-300 rounded-md mb-3"
                />
            </div>
            <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-2">
                    Password
                </label>

                <input
                    type="password"
                    name="password"
                    placeholder="Enter your Password"
                    required
                    minLength={6}
                    className="px-4 py-2 border border-gray-300 rounded-md"
                />
            </div>


            {state?.error && (
                <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded">
                    {state.error}
                </div>
            )}

            <button
                type="submit"
                className="w-full bg-blue-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-600 mt-5"
            >
                Register
            </button>
        </form>
    )
}

export default RegisterForm

