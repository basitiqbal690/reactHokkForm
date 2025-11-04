'use client'

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const schema = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

export default function Contactus() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const handleReset = () => {
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit((data) => console.log(data))}
      className="max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg"
      noValidate
    >
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Contact Us</h2>

      {/* First Name */}
      <div className="mb-5">
        <label htmlFor="firstName" className="block mb-2 text-sm font-medium text-gray-700">
          First Name
        </label>
        <input
          id="firstName"
          {...register("firstName")}
          className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition 
            ${errors.firstName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}`}
          placeholder="John"
          aria-invalid={errors.firstName ? "true" : "false"}
          aria-describedby="firstName-error"
        />
        {errors.firstName && (
          <p id="firstName-error" className="mt-1 text-sm text-red-600">
            {errors.firstName.message}
          </p>
        )}
      </div>

      {/* Last Name */}
      <div className="mb-5">
        <label htmlFor="lastName" className="block mb-2 text-sm font-medium text-gray-700">
          Last Name
        </label>
        <input
          id="lastName"
          {...register("lastName")}
          className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition 
            ${errors.lastName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}`}
          placeholder="Doe"
          aria-invalid={errors.lastName ? "true" : "false"}
          aria-describedby="lastName-error"
        />
        {errors.lastName && (
          <p id="lastName-error" className="mt-1 text-sm text-red-600">
            {errors.lastName.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="mb-5">
        <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition 
            ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}`}
          placeholder="john.doe@example.com"
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby="email-error"
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-sm text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div className="mb-6">
        <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          id="password"
          type="password"
          {...register("password")}
          className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition 
            ${errors.password ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}`}
          placeholder="********"
          aria-invalid={errors.password ? "true" : "false"}
          aria-describedby="password-error"
        />
        {errors.password && (
          <p id="password-error" className="mt-1 text-sm text-red-600">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex flex-col space-y-3">
        <button
          type="submit"
          className="w-full py-3 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition"
        >
          Submit
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="w-full py-3 bg-red-600 text-white rounded-md font-semibold hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300 transition"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
