import { generatedEnvironment } from './environment.generated';

export interface Environment {
  readonly supabaseUrl: string;
  /**
   * Public by design — it identifies the project and is protected by row-level
   * security, not by secrecy. It is still generated at build time rather than
   * committed, so a public repo doesn't advertise the project.
   */
  readonly supabaseAnonKey: string;
  /** False when no credentials were present at build time: local-only mode. */
  readonly useSupabase: boolean;
}

export const environment: Environment = generatedEnvironment;
