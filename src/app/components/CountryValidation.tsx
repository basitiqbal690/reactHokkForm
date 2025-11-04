// "use client";

import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// ✅ Define form data type
type FormData = {
  country: string;
  state?: string;
};

// ✅ Yup schema with type-safe .when()
const schema: yup.ObjectSchema<FormData> = yup.object({
  country: yup.string().required("Country is required"),
  state: yup.string().when("country", {
    is: (val: string) => val === "USA",
    then: yup.string().required("State is required when country is USA"),
    otherwise: yup.string().notRequired(),
  }),
});

export default function ConditionalForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      country: "",
      state: "",
    },
  });

  const selectedCountry = watch("country");

  const onSubmit = (data: FormData) => {
    alert(JSON.stringify(data, null, 2));
  };

  const handleReset = () => {
    reset({
      country: "",
      state: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
    >
      <h2 className="text-xl font-semibold mb-4 text-center">
        Conditional Validation Form
      </h2>

      {/* Country Field */}
      <div className="mb-4">
        <label
          htmlFor="country"
          className="block mb-1 text-gray-700 font-medium"
        >
          Country <span className="text-red-500">*</span>
        </label>
        <select
          id="country"
          {...register("country")}
          className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 ${
            errors.country
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:ring-blue-500"
          }`}
        >
          <option value="">Select a country</option>
          <option value="USA">USA</option>
          <option value="Canada">Canada</option>
          <option value="UK">UK</option>
        </select>
        {errors.country && (
          <p className="text-red-500 text-sm mt-1">{errors.country.message}</p>
        )}
      </div>

      {/* State Field - Only show when USA is selected */}
      {selectedCountry === "USA" && (
        <div className="mb-4">
          <label
            htmlFor="state"
            className="block mb-1 text-gray-700 font-medium"
          >
            State <span className="text-red-500">*</span>
          </label>
          <input
            id="state"
            {...register("state")}
            className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 ${
              errors.state
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-blue-500"
            }`}
            placeholder="Enter your state"
          />
          {errors.state && (
            <p className="text-red-500 text-sm mt-1">{errors.state.message}</p>
          )}
        </div>
      )}

      {/* Submit and Reset Buttons */}
      <div className="flex space-x-2 mt-6">
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="flex-1 bg-gray-500 text-white py-2 rounded hover:bg-gray-600 transition"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
