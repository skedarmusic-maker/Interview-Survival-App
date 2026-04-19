"use server";

import { supabaseAdmin } from "@/lib/supabase-admin";
import { revalidatePath } from "next/cache";

// Verifica a senha do admin
export async function verifyAdminPassword(password: string) {
    const correctPassword = process.env.ADMIN_PASSWORD;
    if (!correctPassword) {
        console.error("ADMIN_PASSWORD not set in environment variables");
        return false;
    }
    return password === correctPassword;
}

// Lista todas as licenças
export async function listLicenses() {
    if (!supabaseAdmin) return { success: false, error: "Database connection failed" };

    try {
        const { data, error } = await supabaseAdmin
            .from('licenses')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return { success: true, data };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// Gera uma nova licença
export async function generateLicense(customKey?: string) {
    if (!supabaseAdmin) return { success: false, error: "Database connection failed" };

    const key = customKey || `INV-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${new Date().getFullYear()}`;

    try {
        const { data, error } = await supabaseAdmin
            .from('licenses')
            .insert([{ key, status: 'active' }])
            .select() // Importante para retornar o dado criado
            .single();

        if (error) throw error;

        revalidatePath('/admin');
        return { success: true, data };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// Ocorre se quisermos desativar uma licença
export async function toggleLicenseStatus(id: number, currentStatus: string) {
    if (!supabaseAdmin) return { success: false, error: "Database connection failed" };

    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';

    try {
        const { error } = await supabaseAdmin
            .from('licenses')
            .update({ status: newStatus })
            .eq('id', id);

        if (error) throw error;

        revalidatePath('/admin');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function deleteLicense(id: number) {
    if (!supabaseAdmin) return { success: false, error: "Database connection failed" };

    try {
        const { error } = await supabaseAdmin
            .from('licenses')
            .delete()
            .eq('id', id);

        if (error) throw error;

        revalidatePath('/admin');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}
