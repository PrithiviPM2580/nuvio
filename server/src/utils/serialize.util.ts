import { Types } from "mongoose";

export type Serialized<T> = T extends Types.ObjectId
	? string
	: T extends Date
		? string
		: T extends (infer U)[]
			? Serialized<U>[]
			: T extends object
				? {
						[K in keyof T as K extends "__v" ? never : K]: Serialized<T[K]>;
					}
				: T;

export const serialize = <T>(value: T): Serialized<T> => {
	if (value == null) {
		return value as Serialized<T>;
	}

	if (value instanceof Types.ObjectId) {
		return value.toString() as Serialized<T>;
	}

	if (value instanceof Date) {
		return value.toISOString() as Serialized<T>;
	}

	if (
		typeof value === "object" &&
		"toObject" in value &&
		typeof value.toObject === "function"
	) {
		return serialize(value.toObject()) as Serialized<T>;
	}

	if (Array.isArray(value)) {
		return value.map(serialize) as Serialized<T>;
	}

	if (typeof value === "object") {
		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => key !== "__v")
				.map(([key, val]) => [key, serialize(val)]),
		) as Serialized<T>;
	}

	return value as Serialized<T>;
};
