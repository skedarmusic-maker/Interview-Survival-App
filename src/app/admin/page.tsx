"use client";

import { useState, useEffect } from "react";
import { verifyAdminPassword, listLicenses, generateLicense, toggleLicenseStatus, deleteLicense } from "../actions/admin-actions";

type License = {
    id: number;
    created_at: string;
    key: string;
    status: string;
};

export default function AdminPage() {
    // Auth State
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState("");
    const [authError, setAuthError] = useState("");

    // Dashboard State
    const [licenses, setLicenses] = useState<License[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [customKey, setCustomKey] = useState("");
    const [actionMessage, setActionMessage] = useState("");

    // Verify Password on Enter
    const handleLogin = async () => {
        const isValid = await verifyAdminPassword(passwordInput);
        if (isValid) {
            setIsAuthenticated(true);
            fetchLicenses();
        } else {
            setAuthError("Incorrect password.");
        }
    };

    const fetchLicenses = async () => {
        setIsLoading(true);
        const res = await listLicenses();
        if (res.success && res.data) {
            setLicenses(res.data);
        }
        setIsLoading(false);
    };

    const handleCreate = async () => {
        setIsLoading(true);
        const res = await generateLicense(customKey || undefined);
        if (res.success) {
            setActionMessage("New license created successfully!");
            setCustomKey("");
            fetchLicenses();
            setTimeout(() => setActionMessage(""), 3000);
        } else {
            setActionMessage(`Error: ${res.error}`);
        }
        setIsLoading(false);
    };

    const handleToggle = async (id: number, status: string) => {
        await toggleLicenseStatus(id, status);
        fetchLicenses();
    };

    const handleDelete = async (id: number) => {
        if (confirm("Are you sure you want to delete this license?")) {
            await deleteLicense(id);
            fetchLicenses();
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        alert("License copied!");
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-4">
                <div className="w-full max-w-sm space-y-6">
                    <h1 className="text-3xl font-bold text-center">Admin Access</h1>
                    <input
                        type="password"
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder="Enter Admin Password"
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:border-accent outline-none"
                    />
                    {authError && <p className="text-red-500 text-sm text-center">{authError}</p>}
                    <button
                        onClick={handleLogin}
                        className="w-full bg-accent text-black font-bold py-3 rounded-lg hover:bg-white transition-colors"
                    >
                        Unlock Dashboard
                    </button>
                    <p className="text-xs text-center text-gray-600">This area is restricted to authorized personnel.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-12 font-sans">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex justify-between items-center border-b border-gray-800 pb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white">License Manager</h1>
                        <p className="text-gray-400 text-sm">Create and manage access keys for users.</p>
                    </div>
                    <button
                        onClick={() => setIsAuthenticated(false)}
                        className="text-gray-500 hover:text-white text-sm"
                    >
                        Logout
                    </button>
                </div>

                {/* Create Section */}
                <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full">
                        <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">Custom Key (Optional)</label>
                        <input
                            type="text"
                            value={customKey}
                            onChange={(e) => setCustomKey(e.target.value)}
                            placeholder="Leave empty for auto-generation"
                            className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-accent outline-none font-mono"
                        />
                    </div>
                    <button
                        onClick={handleCreate}
                        disabled={isLoading}
                        className="w-full md:w-auto px-8 py-3 bg-accent text-black font-bold rounded-lg hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(217,70,239,0.3)] disabled:opacity-50"
                    >
                        {isLoading ? "Processing..." : "+ Generate New License"}
                    </button>
                </div>

                {/* Message */}
                {actionMessage && (
                    <div className="bg-green-900/20 text-green-400 p-4 rounded-lg border border-green-900/50 text-center animate-in fade-in">
                        {actionMessage}
                    </div>
                )}

                {/* Licenses List */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-300">Active Licenses</h2>
                    <div className="grid gap-4">
                        {licenses.map((lic) => (
                            <div key={lic.id} className="bg-gray-900 border border-gray-800 p-4 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4 hover:border-gray-600 transition-colors">

                                {/* Key Info */}
                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <div className={`w-3 h-3 rounded-full ${lic.status === 'active' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`} />
                                    <div>
                                        <p className="font-mono text-lg font-bold text-white tracking-widest">{lic.key}</p>
                                        <p className="text-xs text-gray-500">Created: {new Date(lic.created_at).toLocaleDateString()} at {new Date(lic.created_at).toLocaleTimeString()}</p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 w-full md:w-auto justify-end">
                                    <button
                                        onClick={() => copyToClipboard(lic.key)}
                                        className="px-4 py-2 bg-gray-800 text-gray-300 rounded-md hover:bg-white hover:text-black text-xs font-bold transition-colors"
                                    >
                                        COPY
                                    </button>
                                    <button
                                        onClick={() => handleToggle(lic.id, lic.status)}
                                        className={`px-4 py-2 rounded-md text-xs font-bold transition-colors border ${lic.status === 'active' ? 'border-yellow-900 text-yellow-500 hover:bg-yellow-900/20' : 'border-green-900 text-green-500 hover:bg-green-900/20'}`}
                                    >
                                        {lic.status === 'active' ? 'DISABLE' : 'ACTIVATE'}
                                    </button>
                                    <button
                                        onClick={() => handleDelete(lic.id)}
                                        className="px-4 py-2 border border-red-900 text-red-500 rounded-md hover:bg-red-900/20 text-xs font-bold transition-colors"
                                    >
                                        DELETE
                                    </button>
                                </div>
                            </div>
                        ))}

                        {licenses.length === 0 && !isLoading && (
                            <p className="text-center text-gray-500 py-10">No licenses found. Create your first one above.</p>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
