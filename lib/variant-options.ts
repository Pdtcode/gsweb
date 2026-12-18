/**
 * How a Sanity product's variant option becomes a Neon variant's size and
 * colour. Shared by the Sanity → Neon product sync and products created in the
 * POS, so both store variants the same way. Checkout looks variants up by these
 * values.
 *
 * Options are stored as "White Medium" on a "Color" variant (colour first, one
 * word) or "Medium" on a "Size" variant.
 */
export function parseOption(variantName: string | undefined, option: string) {
  if (variantName === "Color") {
    const parts = option.split(" ");

    if (parts.length >= 2) {
      return { color: parts[0], size: parts.slice(1).join(" ") };
    }

    return { color: option, size: "One Size" };
  }

  if (variantName === "Size") {
    return { size: option, color: "Size" };
  }

  return { size: option, color: variantName || "Default" };
}
