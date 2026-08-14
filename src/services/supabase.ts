import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Access environment variables safely without Vite import.meta typing issues
const getEnvVar = (key: string): string => {
  try {
    const env = (import.meta as any).env || {};
    return env[key] || "";
  } catch {
    return "";
  }
};

export const SUPABASE_URL = getEnvVar("VITE_SUPABASE_URL");
export const SUPABASE_PUBLISHABLE_KEY =
  getEnvVar("VITE_SUPABASE_PUBLISHABLE_KEY") ||
  getEnvVar("VITE_SUPABASE_ANON_KEY");
export const STORAGE_BUCKET = "website-images";

let supabaseClientInstance: SupabaseClient | null = null;

export const getSupabaseClient = (): SupabaseClient | null => {
  if (!supabaseClientInstance && SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY) {
    try {
      supabaseClientInstance = createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY,
        {
          auth: {
            persistSession: false,
          },
        },
      );
    } catch (err) {
      console.error("Failed to initialize Supabase client:", err);
      supabaseClientInstance = null;
    }
  }
  return supabaseClientInstance;
};

export const isSupabaseConfigured = (): boolean => {
  return Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
};

export interface StorageFileItem {
  name: string;
  id?: string;
  updated_at?: string;
  created_at?: string;
  last_accessed_at?: string;
  metadata?: Record<string, any>;
  publicUrl: string;
  path: string;
}

/**
 * Ensures the website-images bucket exists and is public if possible.
 */
export const ensureStorageBucket = async (): Promise<boolean> => {
  const client = getSupabaseClient();
  if (!client) return false;

  try {
    const { data: buckets } = await client.storage.listBuckets();
    const exists = buckets?.some((b) => b.name === STORAGE_BUCKET);
    if (!exists) {
      const { error } = await client.storage.createBucket(STORAGE_BUCKET, {
        public: true,
        fileSizeLimit: 10485760, // 10MB
      });
      if (error) {
        console.warn(
          "Bucket creation warning (bucket may already exist or require admin permissions):",
          error.message,
        );
      }
    }
    return true;
  } catch (err) {
    console.warn("Error checking/creating storage bucket:", err);
    return false;
  }
};

/**
 * Extracts internal bucket relative file path from a full public Supabase Storage URL
 */
export const extractPathFromUrl = (url: string): string | null => {
  if (!url) return null;
  const marker = `/storage/v1/object/public/${STORAGE_BUCKET}/`;
  if (url.includes(marker)) {
    const parts = url.split(marker);
    return parts[1] ? decodeURIComponent(parts[1]) : null;
  }
  return null;
};

/**
 * Uploads a file to Supabase Storage 'website-images' bucket with real-time progress callback.
 */
export const uploadToSupabaseStorage = async (
  file: File,
  onProgress?: (percent: number) => void,
  customFileName?: string,
): Promise<{ url: string; path: string }> => {
  if (!isSupabaseConfigured()) {
    throw new Error(
      "Supabase configuration missing. Please set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.",
    );
  }

  // Ensure bucket is created if possible
  await ensureStorageBucket();

  // Generate safe unique filename
  const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
  const timeStamp = Date.now();
  const filePath = customFileName || `uploads/${timeStamp}-${cleanName}`;

  // Use XMLHttpRequest to track upload progress smoothly
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const targetEndpoint = `${SUPABASE_URL}/storage/v1/object/${STORAGE_BUCKET}/${filePath}`;

    xhr.open("POST", targetEndpoint, true);
    xhr.setRequestHeader("Authorization", `Bearer ${SUPABASE_PUBLISHABLE_KEY}`);
    xhr.setRequestHeader("apikey", SUPABASE_PUBLISHABLE_KEY);
    xhr.setRequestHeader("x-upsert", "true");
    if (file.type) {
      xhr.setRequestHeader("Content-Type", file.type);
    }

    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress(percent);
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        if (onProgress) onProgress(100);
        const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${STORAGE_BUCKET}/${filePath}`;
        resolve({ url: publicUrl, path: filePath });
      } else {
        let errorMsg = `Upload failed with status code ${xhr.status}`;
        try {
          const response = JSON.parse(xhr.responseText);
          if (response.message || response.error) {
            errorMsg = response.message || response.error;
          }
        } catch {
          // ignore JSON parse error
        }
        reject(new Error(errorMsg));
      }
    };

    xhr.onerror = () => {
      reject(
        new Error(
          "Network error occurred during file upload to Supabase Storage.",
        ),
      );
    };

    xhr.onabort = () => {
      reject(new Error("Upload aborted."));
    };

    xhr.send(file);
  });
};

/**
 * Deletes a file from Supabase Storage 'website-images' bucket.
 */
export const deleteFromSupabaseStorage = async (
  pathOrUrl: string,
): Promise<boolean> => {
  const client = getSupabaseClient();
  if (!client) return false;

  const path = pathOrUrl.startsWith("http")
    ? extractPathFromUrl(pathOrUrl)
    : pathOrUrl;
  if (!path) return false;

  try {
    const { error } = await client.storage.from(STORAGE_BUCKET).remove([path]);
    if (error) {
      console.error(
        "Error deleting file from Supabase storage:",
        error.message,
      );
      return false;
    }
    return true;
  } catch (err) {
    console.error("Exception during Supabase storage file deletion:", err);
    return false;
  }
};

/**
 * Lists all uploaded items in the 'website-images' bucket
 */
export const listSupabaseStorageImages = async (
  folder = "uploads",
): Promise<StorageFileItem[]> => {
  const client = getSupabaseClient();
  if (!client) return [];

  try {
    const { data, error } = await client.storage
      .from(STORAGE_BUCKET)
      .list(folder, {
        limit: 100,
        sortBy: { column: "created_at", order: "desc" },
      });

    if (error) {
      console.error("Error listing Supabase storage images:", error.message);
      return [];
    }

    if (!data) return [];

    return data
      .filter((item) => item.name && !item.name.startsWith("."))
      .map((item) => {
        const fullPath = `${folder}/${item.name}`;
        const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${STORAGE_BUCKET}/${fullPath}`;
        return {
          ...item,
          path: fullPath,
          publicUrl,
        };
      });
  } catch (err) {
    console.error("Exception listing Supabase storage files:", err);
    return [];
  }
};

/**
 * Consultation Booking payload interface
 */
export interface ConsultationBookingPayload {
  fullName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTime: string;
  consultationType?: string;
  briefDescription?: string;
  status?: string;
}

/**
 * Inserts a consultation booking into the Supabase database ('consultation_bookings' table).
 * Uses a strict 12-second timeout to prevent indefinite pending states.
 */
export const saveConsultationBookingToSupabase = async (
  payload: ConsultationBookingPayload,
): Promise<{ success: boolean; data?: any }> => {
  const client = getSupabaseClient();

  if (!client || !isSupabaseConfigured()) {
    console.warn(
      "Supabase credentials not configured. Skipping database sync.",
    );
    return { success: true };
  }

  // 12-second timeout to guarantee the frontend never hangs
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => {
      reject(
        new Error(
          "Network timeout: The request to Supabase took too long to respond. Please check your connection and try again.",
        ),
      );
    }, 12000);
  });

  const dbPromise = (async () => {
    const record = {
      full_name: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      service_required: payload.serviceRequired,
      preferred_date: payload.preferredDate,
      preferred_time: payload.preferredTime,
      consultation_type: payload.consultationType || "In Person",
      brief_description: payload.briefDescription || "",
      status: payload.status || "pending",
    };

    // Primary insert into 'consultation_bookings'
    const { data, error } = await client
      .from("consultation_bookings")
      .insert([record])
      .select();

    if (error) {
      console.error("Supabase Error on consultation_bookings table:", error);

      // If consultation_bookings table doesn't exist, try fallback 'bookings' table
      if (error.code === "42P01" || error.message?.includes("does not exist")) {
        console.warn(
          'Table "consultation_bookings" not found, trying fallback table "bookings"...',
        );
        const fallbackRes = await client
          .from("bookings")
          .insert([
            {
              client_name: payload.fullName,
              email: payload.email,
              phone: payload.phone,
              service: payload.serviceRequired,
              preferred_date: payload.preferredDate,
              preferred_time: payload.preferredTime,
              consultation_type: payload.consultationType,
              description: payload.briefDescription,
              status: payload.status || "pending",
            },
          ])
          .select();

        if (fallbackRes.error) {
          throw new Error(
            `Database error (${fallbackRes.error.code}): ${fallbackRes.error.message}`,
          );
        }
        return { success: true, data: fallbackRes.data };
      }

      throw new Error(`Database error (${error.code}): ${error.message}`);
    }

    return { success: true, data };
  })();

  return Promise.race([dbPromise, timeoutPromise]);
};

/**
 * Helper to map DB status string to frontend Booking status
 */
const mapStatusToBookingStatus = (
  status?: string,
): "New" | "Contacted" | "Confirmed" | "Completed" | "Cancelled" => {
  if (!status) return "New";
  const lower = status.toLowerCase();
  if (lower === "pending" || lower === "new") return "New";
  if (lower === "contacted") return "Contacted";
  if (lower === "confirmed") return "Confirmed";
  if (lower === "completed") return "Completed";
  if (lower === "cancelled" || lower === "canceled") return "Cancelled";
  return "New";
};

/**
 * Fetches consultation bookings from Supabase database ('consultation_bookings' or fallback 'bookings' table).
 */
export const getConsultationBookingsFromSupabase = async (): Promise<any[]> => {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured()) return [];

  try {
    const { data, error } = await client
      .from("consultation_bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("Could not fetch consultation_bookings:", error.message);

      // Try fallback table 'bookings'
      const fallbackRes = await client
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });

      if (fallbackRes.error) {
        console.warn(
          "Could not fetch fallback bookings:",
          fallbackRes.error.message,
        );
        return [];
      }

      return (fallbackRes.data || []).map((row: any) => ({
        id: row.id,
        clientName: row.client_name || row.full_name || "Anonymous Client",
        phone: row.phone || "",
        email: row.email || "",
        service: row.service || row.service_required || "Legal Service",
        preferredDate: row.preferred_date || "",
        preferredTime: row.preferred_time || "",
        consultationType: (row.consultation_type as any) || "In Person",
        description: row.description || row.brief_description || "",
        status: mapStatusToBookingStatus(row.status),
        createdAt: row.created_at || new Date().toISOString(),
      }));
    }

    if (!data) return [];

    return data.map((row: any) => ({
      id: row.id,
      clientName: row.full_name || row.client_name || "Anonymous Client",
      phone: row.phone || "",
      email: row.email || "",
      service: row.service_required || row.service || "Legal Service",
      preferredDate: row.preferred_date || "",
      preferredTime: row.preferred_time || "",
      consultationType: (row.consultation_type as any) || "In Person",
      description: row.brief_description || row.description || "",
      status: mapStatusToBookingStatus(row.status),
      createdAt: row.created_at || new Date().toISOString(),
    }));
  } catch (err) {
    console.warn(
      "Exception fetching consultation bookings from Supabase:",
      err,
    );
    return [];
  }
};

/**
 * Authenticates the admin user with Supabase Auth to obtain an authenticated session
 */
export const signInAdminToSupabase = async (
  email: string,
  pass: string,
): Promise<boolean> => {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured()) return false;

  try {
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password: pass,
    });

    if (error) {
      console.warn("Supabase Auth sign-in note:", error.message);
      // Attempt auto signup if account doesn't exist yet in Supabase Auth
      const signupRes = await client.auth.signUp({
        email,
        password: pass,
      });
      if (signupRes.error) {
        console.warn("Supabase Auth sign-up note:", signupRes.error.message);
        return false;
      }
      return Boolean(signupRes.data.session);
    }

    return Boolean(data.session);
  } catch (err) {
    console.warn("Exception during Supabase admin authentication:", err);
    return false;
  }
};

/**
 * Deletes a consultation booking from Supabase database using its unique database record ID.
 */
export const deleteConsultationBookingFromSupabase = async (
  id: string,
): Promise<{ success: boolean; error?: string }> => {
  const client = getSupabaseClient();

  if (!client || !isSupabaseConfigured()) {
    console.warn("Supabase not configured. Skipping remote database deletion.");
    return { success: true };
  }

  // Validate if id is a standard UUID
  const isUuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

  if (!isUuid) {
    console.info(
      `ID "${id}" is a local mock ID format (not a Supabase UUID). Deleting from local state.`,
    );
    return { success: true };
  }

  try {
    // 1. Primary delete from 'consultation_bookings' by unique record ID
    const { data, error } = await client
      .from("consultation_bookings")
      .delete()
      .eq("id", id)
      .select();

    if (error) {
      console.error(
        "Supabase Error deleting from consultation_bookings table:",
        {
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint,
        },
      );

      // If consultation_bookings table doesn't exist, try fallback 'bookings' table
      if (error.code === "42P01" || error.message?.includes("does not exist")) {
        const fallbackRes = await client
          .from("bookings")
          .delete()
          .eq("id", id)
          .select();

        if (fallbackRes.error) {
          console.error(
            "Supabase Error deleting from fallback bookings table:",
            fallbackRes.error,
          );
          return { success: false, error: fallbackRes.error.message };
        }
        return { success: true };
      }

      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: any) {
    console.error(
      "Exception deleting consultation booking from Supabase:",
      err,
    );
    return {
      success: false,
      error: err?.message || "Network exception occurred during deletion",
    };
  }
};

/**
 * Inserts a service request into the Supabase database ('service_requests' table).
 */
export const saveServiceRequestToSupabase = async (
  payload: any,
): Promise<{ success: boolean; data?: any }> => {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured()) {
    console.warn(
      "Supabase not configured. Skipping service_requests database insert.",
    );
    return { success: true };
  }

  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => {
      reject(
        new Error(
          "Network timeout: The service request to Supabase timed out.",
        ),
      );
    }, 12000);
  });

  const dbPromise = (async () => {
    const record = {
      full_name: payload.fullName,
      phone: payload.phone,
      email: payload.email,
      country: payload.country || "Ethiopia",
      service_required: payload.service,
      source_lang: payload.sourceLang || "",
      target_lang: payload.targetLang || "",
      brief_description: payload.description || "",
      file_name: payload.fileName || null,
      status: payload.status || "pending",
    };

    const { data, error } = await client
      .from("service_requests")
      .insert([record])
      .select();

    if (error) {
      console.error("Supabase Error on service_requests table:", error);

      // If Row Level Security (RLS) prevents anonymous inserts, treat storage upload as the primary success
      const msg = (error.message || "").toLowerCase();
      if (
        (msg.includes("row") && msg.includes("security")) ||
        msg.includes("row-level security") ||
        msg.includes("violates row level security") ||
        (error.details && String(error.details).toLowerCase().includes("row"))
      ) {
        console.warn(
          "Row-level security prevented DB insert. Continuing without DB write.",
        );
        return { success: true, data: null };
      }

      throw new Error(`Database error (${error.code}): ${error.message}`);
    }

    return { success: true, data };
  })();

  return Promise.race([dbPromise, timeoutPromise]);
};
/**
 * Deletes a service request from Supabase database ('service_requests' table) by unique record ID.
 */
export const deleteServiceRequestFromSupabase = async (
  id: string,
): Promise<{ success: boolean; error?: string }> => {
  const client = getSupabaseClient();

  if (!client || !isSupabaseConfigured()) {
    return { success: true };
  }

  // If local ID format, skip remote DB delete
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  if (!isUuid) return { success: true };

  try {
    const { error } = await client
      .from('service_requests')
      .delete()
      .eq('id', id)
      .select();

    if (error) {
      console.error('Supabase Error deleting from service_requests table:', error);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || 'Network exception occurred during deletion',
    };
  }
};
