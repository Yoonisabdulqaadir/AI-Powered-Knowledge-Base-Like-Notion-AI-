import { ObjectId } from "mongodb";

// Safe-ish JSON conversion for common Mongo types (ObjectId, Date, and some BSON scalars).
export function serialize(value: unknown): unknown {
  if (value instanceof ObjectId) return value.toHexString();
  if (value instanceof Date) return value.toISOString();

  if (Array.isArray(value)) return value.map(serialize);

  if (value && typeof value === "object") {
    const anyValue = value as any;

    // Fallback for other BSON types (Decimal128, Long, etc.)
    if (typeof anyValue?._bsontype === "string" && typeof anyValue?.toString === "function") {
      return anyValue.toString();
    }

    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(anyValue)) out[k] = serialize(v);
    return out;
  }

  return value;
}

