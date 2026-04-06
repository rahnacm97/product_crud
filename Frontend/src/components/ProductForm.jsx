import { useState } from "react";
import { createProduct } from "../api/productApi";

const ProductForm = ({ fetchProducts }) => {
  const [form, setForm] = useState({
    name: "",
    image: "",
    quantity: "",
    price: "",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      await createProduct(form);
      fetchProducts();
      setForm({
        name: "",
        image: "",
        quantity: "",
        price: "",
        description: "",
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Error creating product:", err);
      setError("Failed to add product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100";

  const labelClass =
    "mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500";

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-100 to-indigo-50 p-6">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl shadow-indigo-100/60 ring-1 ring-gray-100">
        {/* Header */}
        <div className="mb-6">
          <span className="mb-1 inline-block rounded-full bg-indigo-50 px-3 py-0.5 text-xs font-semibold text-indigo-600 uppercase tracking-widest">
            Inventory
          </span>
          <h2 className="text-2xl font-bold text-gray-900">Add New Product</h2>
          <p className="mt-1 text-sm text-gray-400">
            Fill in the details to list a new item.
          </p>
        </div>

        <div className="mb-6 h-px bg-linear-to-r from-gray-100 to-transparent" />

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4">
            {/* Product Name */}
            <div>
              <label className={labelClass}>Product Name</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  🏷️
                </span>
                <input
                  name="name"
                  placeholder="e.g. Wireless Headphones"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>

            {/* Image URL */}
            <div>
              <label className={labelClass}>Image URL</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  🖼️
                </span>
                <input
                  name="image"
                  placeholder="https://example.com/image.jpg"
                  value={form.image}
                  onChange={handleChange}
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>

            {/* Quantity & Price side-by-side */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Quantity</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                    📦
                  </span>
                  <input
                    name="quantity"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={form.quantity}
                    onChange={handleChange}
                    className={`${inputClass} pl-9`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Price ($)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                    💲
                  </span>
                  <input
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={form.price}
                    onChange={handleChange}
                    className={`${inputClass} pl-9`}
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className={labelClass}>Description</label>
              <div className="relative">
                <span className="absolute left-3 top-3.5 text-gray-400 text-sm">
                  📝
                </span>
                <textarea
                  name="description"
                  placeholder="Brief product description…"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  className={`${inputClass} resize-none pl-9 pt-3`}
                />
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-sm text-red-600">
              ⚠️ {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-600">
              ✅ Product added successfully!
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                Adding…
              </>
            ) : (
              <>
                <span className="text-base">+</span> Add Product
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
