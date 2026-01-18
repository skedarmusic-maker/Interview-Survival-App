"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

interface AccessGateProps {
    onAccessGranted: () => void;
}

export default function AccessGate({ onAccessGranted }: AccessGateProps) {
    const [accessKey, setAccessKey] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleValidation = async () => {
        setIsLoading(true);
        setError("");

        try {
            // 1. Validação Real no Supabase (Se as chaves estiverem configuradas)
            if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_URL !== 'SUA_URL_AQUI') {
                const { data, error } = await supabase
                    .from('licenses')
                    .select('*')
                    .eq('key', accessKey)
                    .eq('status', 'active')
                    .single();

                if (error || !data) {
                    setError("Chave Inválida ou Expirada no Banco de Dados.");
                } else {
                    onAccessGranted();
                }
            } else {
                // 2. Fallback de Desenvolvimento (ADMIN-KEY)
                if (accessKey === "ADMIN-KEY") {
                    setTimeout(() => onAccessGranted(), 500);
                } else {
                    setError("Configuração do Supabase incompleta. Use ADMIN-KEY para testar localmente.");
                }
            }
        } catch (err) {
            setError("Erro de Conexão. Verifique sua internet ou chaves da API.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030014] p-4">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[20%] right-[20%] w-[300px] h-[300px] bg-purple-900/30 rounded-full blur-[100px]" />
            </div>

            <div className="w-full max-w-md z-10 space-y-8 animate-in fade-in zoom-in duration-500">
                <div className="text-center space-y-2">
                    <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-lg">
                        Interview<span className="text-accent drop-shadow-[0_0_15px_rgba(217,70,239,0.8)]">Kit</span>
                    </h1>
                    <p className="text-gray-400 text-sm uppercase tracking-widest">Premium Access Only</p>
                </div>

                <div className="bg-[#0f0720]/80 backdrop-blur-xl border border-card-border p-8 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1">License Key</label>
                            <input
                                type="text"
                                value={accessKey}
                                onChange={(e) => setAccessKey(e.target.value)}
                                placeholder="XXXX-XXXX-XXXX-XXXX"
                                className="w-full bg-black/40 border border-card-border focus:border-accent focus:ring-1 focus:ring-accent text-white placeholder-gray-600 rounded-lg p-4 outline-none transition-all font-mono text-center tracking-widest text-lg"
                            />
                        </div>

                        {error && (
                            <div className="p-3 bg-red-900/20 border border-red-900/50 rounded-lg text-red-200 text-sm text-center">
                                ⚠️ {error}
                            </div>
                        )}

                        <button
                            onClick={handleValidation}
                            disabled={isLoading || !accessKey}
                            className={`
                        w-full py-4 rounded-lg font-bold text-lg uppercase tracking-wide transition-all duration-300
                        ${isLoading || !accessKey
                                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                                    : "bg-accent text-black hover:bg-white hover:shadow-[0_0_30px_rgba(217,70,239,0.6)] cursor-pointer"
                                }
                    `}
                        >
                            {isLoading ? "Validating..." : "Unlock Access"}
                        </button>
                    </div>

                    <p className="text-center text-gray-700 text-xs mt-6">
                        Secure access powered by Supabase logic.
                    </p>
                </div>
            </div>
        </div>
    );
}
