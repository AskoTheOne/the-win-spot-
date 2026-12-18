import { createClient } from "@/lib/supabase/client";
import { STORAGE_BUCKETS } from "@/constants";

/**
 * Storage Service
 * Handles file uploads and storage operations
 */
export class StorageService {
  /**
   * Get Supabase client (lazy initialization)
   */
  private static getClient() {
    return createClient();
  }

  /**
   * Upload a logo file
   */
  static async uploadLogo(file: File): Promise<string> {
    const supabase = this.getClient();
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from(STORAGE_BUCKETS.LOGOS)
      .upload(fileName, file);

    if (error) throw error;

    const { data: urlData } = supabase.storage
      .from(STORAGE_BUCKETS.LOGOS)
      .getPublicUrl(fileName);

    return urlData.publicUrl;
  }

  /**
   * Upload a background image file
   */
  static async uploadBackground(file: File): Promise<string> {
    const supabase = this.getClient();
    const fileExt = file.name.split(".").pop();
    const fileName = `backgrounds/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from(STORAGE_BUCKETS.LOGOS)
      .upload(fileName, file);

    if (error) throw error;

    const { data: urlData } = supabase.storage
      .from(STORAGE_BUCKETS.LOGOS)
      .getPublicUrl(fileName);

    return urlData.publicUrl;
  }

  /**
   * Delete a logo file
   */
  static async deleteLogo(fileName: string) {
    const supabase = this.getClient();
    const { error } = await supabase.storage
      .from(STORAGE_BUCKETS.LOGOS)
      .remove([fileName]);

    if (error) throw error;
  }
}
