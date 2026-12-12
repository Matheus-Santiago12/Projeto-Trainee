import z from "zod";

type PartialAndUndefinable<R> = {
  [K in keyof R]?: R[K] | undefined;
};

// export const withFallback = <R extends Record<keyof any, any>>(
//   priority: PartialAndUndefinable<R>,
//   fallback: R,
// ): R => {
//   for (const key in fallback) priority[key] ||= fallback[key];
//   return priority as R; // Isso é seguro, a partir do momento que definimos todas chaves ausentes em priority com chaves respectives em fallback.
// };

export const noUndefined = <R extends Record<keyof any, any>>(
  record: PartialAndUndefinable<R>,
): Partial<R> => {
  for (const key in record) if (record[key] === undefined) delete record[key];
  return record;
};

export const NoData = { 204: z.never() };
export const Token = { 201: z.jwt() };
export const BadRequest = { 400: z.string() };

export const IdSchema = z.object({
  id: z.string(),
});

export type WithId = z.input<typeof IdSchema>;

export const UserSchema = z.object({
  name: z.string(),
  email: z.string(),
  pass: z.string().min(8, "Senhas precisam de no mínimo 8 caractéres"),
});

export type User = z.input<typeof UserSchema>;
