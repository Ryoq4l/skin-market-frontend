interface ApiErrorLike {
  response?: { data?: { message?: string } };
  message?: string;
}

export const getErrorMessage = (error: unknown, fallback: string): string => {
  const err = error as ApiErrorLike | null | undefined;
  return err?.response?.data?.message ?? err?.message ?? fallback;
};
