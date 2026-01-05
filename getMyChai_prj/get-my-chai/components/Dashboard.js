"use client";
import React, { useState, useEffect } from 'react';
import { useSession } from "next-auth/react";
import { useRouter } from 'next/navigation';

const Dashboard = () => {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [form, setForm] = useState({
        name: "",
        email: "",
        username: "",
        profile: "",
        cover: "",
        khalti: "",
        khalti_secret: ""
    });

    // Handle Redirect if not logged in
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push('/login');
        }
    }, [status, router]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", form);
        // Add your save logic here (e.g., fetch API call)
    };

    // Show loading state while checking session
    if (status === "loading") {
        return <div className="text-center py-10">Loading...</div>;
    }

    // Only render if session exists
    if (!session) return null;

    return (
        <div className='container mx-auto py-5 px-4'>
            <h1 className='text-2xl font-bold text-center my-4'>Welcome to your Dashboard</h1>
            <form className='max-w-2xl mx-auto' onSubmit={handleSubmit}>
                
                {/* Name */}
                <div className="my-2">
                    <label htmlFor="name" className="block mb-2 text-sm font-medium text-white dark:text-white">Name</label>
                    <input value={form.name} onChange={handleChange} type="text" name='name' id="name" className="block w-full p-2 text-black bblack border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 black:border-blue-500 dark:bg-gray-700black:border-gray-600 dark:text-white" />
                </div>

                {/* Email - Note the name='email' */}
                <div className="my-2">
                    <label htmlFor="email" className="block mb-2 text-sm font-medium text-white dark:text-white">Email</label>
                    <input value={form.email} onChange={handleChange} type="email" name='email' id="email" className="block w-full p-2 text-black bblack border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 black:border-blue-500 dark:bg-gray-700black:border-gray-600 dark:text-white" />
                </div>

                {/* Username - Note the name='username' */}
                <div className="my-2">
                    <label htmlFor="username" className="block mb-2 text-sm font-medium text-white dark:text-white">Username</label>
                    <input value={form.username} onChange={handleChange} type="text" name='username' id="username" className="block w-full p-2 text-black bblack border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 black:border-blue-500 dark:bg-gray-700black:border-gray-600 dark:text-white" />
                </div>

                {/* Profile Picture */}
                <div className="my-2">
                    <label htmlFor="profile" className="block mb-2 text-sm font-medium text-white dark:text-white">Profile Picture URL</label>
                    <input value={form.profile} onChange={handleChange} type="text" name='profile' id="profile" className="block w-full p-2 text-black bblack border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 black:border-blue-500 dark:bg-gray-700black:border-gray-600 dark:text-white" />
                </div>

                {/* Cover Picture */}
                <div className="my-2">
                    <label htmlFor="cover" className="block mb-2 text-sm font-medium text-white dark:text-white">Cover Picture URL</label>
                    <input value={form.cover} onChange={handleChange} type="text" name='cover' id="cover" className="block w-full p-2 text-black bblack border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 black:border-blue-500 dark:bg-gray-700black:border-gray-600 dark:text-white" />
                </div>

                {/* Khalti */}
                <div className="my-2">
                    <label htmlFor="khalti" className="block mb-2 text-sm font-medium text-white dark:text-white">Khalti ID</label>
                    <input value={form.khalti} onChange={handleChange} type="text" name='khalti' id="khalti" className="block w-full p-2 text-black bblack border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 black:border-blue-500 dark:bg-gray-700black:border-gray-600 dark:text-white" />
                </div>
                <div className="my-2">
                    <label htmlFor="khalti Secret" className="block mb-2 text-sm font-medium text-white dark:text-white">Khalti secret</label>
                    <input value={form.khalti_secret} onChange={handleChange} type="text" name='khalti-secret' id="khalti-secret" className="block w-full p-2 text-black bblack border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 black:border-blue-500 dark:bg-gray-700black:border-gray-600 dark:text-white" />
                </div>

                {/* Submit Button */}
                <div className="my-6">
                    <button type="submit" className="block w-full p-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 focus:ring-blue-500 focus:ring-4 focus:outline-none font-medium text-sm">
                        Save
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Dashboard;