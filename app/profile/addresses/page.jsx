/** @format */

"use client";

import { useState } from "react";

export default function AddressPage() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    country: "",
    city: "",
    street: "",
    building: "",
    floor: "",
    apartment: "",
    zip: "",
    saveAddress: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Address Submitted:", form);

    window.location.href = "/checkout";
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Shipping Address</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block mb-1 font-medium">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-1 font-medium">Phone Number</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* Country */}
        <div>
          <label className="block mb-1 font-medium">Country</label>
          <input
            type="text"
            name="country"
            value={form.country}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* City */}
        <div>
          <label className="block mb-1 font-medium">City</label>
          <input
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* Street */}
        <div>
          <label className="block mb-1 font-medium">Street Address</label>
          <input
            type="text"
            name="street"
            value={form.street}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* Building + Floor + Apartment */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block mb-1 font-medium">Building No</label>
            <input
              type="text"
              name="building"
              value={form.building}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Floor</label>
            <input
              type="text"
              name="floor"
              value={form.floor}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Apartment No</label>
            <input
              type="text"
              name="apartment"
              value={form.apartment}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>
        </div>

        {/* Zip */}
        <div>
          <label className="block mb-1 font-medium">Zip Code</label>
          <input
            type="text"
            name="zip"
            value={form.zip}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
        </div>

        {/* Save Address */}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="saveAddress"
            checked={form.saveAddress}
            onChange={handleChange}
          />
          <span>Save this address for future orders</span>
        </label>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Continue to Payment
        </button>
      </form>
    </div>
  );
}
