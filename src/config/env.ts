import * as z from "zod";

const createEnv = () => {
  const EnvSchema = z.object({
    APP_ENV: z.enum(["development", "production"]),
    API_URL: z.string().nonempty(),
  });

  const envVars = Object.entries(import.meta.env).reduce<
    Record<string, string>
  >((acc, curr) => {
    const [key, value] = curr;
    if (key.startsWith("VITE_APP_")) {
      acc[key.replace("VITE_APP_", "")] = value;
    }
    return acc;
  }, {});

  const parsedEnv = EnvSchema.safeParse(envVars);

  if (!parsedEnv.success) {
    const treeifiedError = z.treeifyError(parsedEnv.error);
    throw new Error(
      `Invalid env provided. The following variables are missing or invalid: ${Object.entries(
        treeifiedError.properties || {}
      )
        .map(([k, v]) => `- ${k}: ${v?.errors?.join(", ") || "unknown error"}`)
        .join("\n")}
      `
    );
  }

  return parsedEnv.data;
};

export const env = createEnv();
