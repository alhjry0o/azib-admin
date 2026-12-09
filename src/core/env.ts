/** Build-time mode, injected by Vite `define` so dead branches can be removed. */
export type AppMode = 'demo' | 'backend';

export const appMode: AppMode = __APP_MODE__;

export const supabaseUrl: string = import.meta.env.VITE_SUPABASE_URL ?? '';
export const supabaseAnonKey: string = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

/** Both public values must be present together; a half configuration is unusable. */
export const isSupabaseConfigured: boolean =
  supabaseUrl.length > 0 && supabaseAnonKey.length > 0;
