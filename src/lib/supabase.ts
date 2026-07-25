/**
 * Mock Supabase client for local development without external dependencies.
 * Stores signups and inquiries in localStorage to simulate database persistence
 * and unique constraint checks.
 */
export const supabase = {
  from: (tableName: string) => {
    return {
      insert: async (records: Record<string, any>[]) => {
        // Simulate brief network latency
        await new Promise((resolve) => setTimeout(resolve, 800));

        if (typeof window === "undefined") {
          return { data: null, error: null };
        }

        try {
          const storageKey = `mock_${tableName}`;
          const currentDataStr = localStorage.getItem(storageKey) || "[]";
          const currentData = JSON.parse(currentDataStr) as Record<string, any>[];

          for (const record of records) {
            // Simulate Unique email constraint for the waitlist
            if (tableName === "waitlist_signups" && record.email) {
              const emailExists = currentData.some(
                (existing) => existing.email === record.email
              );
              if (emailExists) {
                return {
                  data: null,
                  error: {
                    code: "23505",
                    message: `duplicate key value violates unique constraint "${tableName}_email_key"`,
                  },
                };
              }
            }

            // Append new record with simulated UUID and timestamp
            currentData.push({
              id: `mock-uuid-${Math.random().toString(36).substr(2, 9)}`,
              ...record,
              created_at: new Date().toISOString(),
            });
          }

          localStorage.setItem(storageKey, JSON.stringify(currentData));
          return { data: currentData, error: null };
        } catch (err: unknown) {
          const errObject = err as Error;
          return {
            data: null,
            error: {
              code: "MOCK_ERR",
              message: errObject.message || "Failed to interact with local storage database.",
            },
          };
        }
      },
    };
  },
};

export default supabase;
