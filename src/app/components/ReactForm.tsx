import { yupResolver } from "@hookform/resolvers/yup";
import { useFieldArray, useForm } from "react-hook-form";

import * as yup from "yup";

const schema = yup.object({
  firstName: yup
    .string()
    .required("First Name is required")
    .min(3, "atleast 3 letters"),
  lastName: yup.string().required("Last Name is required"),
  email: yup.string().email("Invalid email").required("email is required"),
  password: yup.string().required("Password is required"),
  phones: yup
    .array()
    .of(
      yup.object({
        number: yup
          .string()
          .required("Phone Number is required")
          .matches(/^\d+$/, "Only digits allowed"),
      })
    )
    .min(1, "At least one phone number is required"),
});

export default function ReactForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { phones: [{ number: "" }] },
  });

  const handleReset = () => {
    reset();
  };

  const { fields, append, remove } = useFieldArray({
    control,
    name: "phones",
  });

  return (
    <form
      action=""
      onSubmit={handleSubmit((data) => console.log(data))}
      className="max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg"
      noValidate
    >
      <h1 className="text-center font-bold text-2xl">Form data</h1>
      <input
        type="text"
        placeholder="Enter First name"
        {...register("firstName")}
        className="border-1 my-2 p-2 rounded w-full focus:outline-blue-400"
      />
      {errors.firstName && (
        <p className="text-red-600  "> {errors.firstName.message} </p>
      )}

      <input
        type="text"
        placeholder="Enter Last Name"
        {...register("lastName")}
        className="border-1 my-2 p-2 rounded w-full focus:outline-blue-400"
      />
      {errors.lastName && (
        <p className="text-red-600  "> {errors.lastName.message} </p>
      )}

      <input
        type="text"
        placeholder="Enter Email"
        {...register("email")}
        className="border-1 my-2 p-2 rounded w-full focus:outline-blue-400"
      />
      {errors.email && (
        <p className="text-red-600  "> {errors.email.message} </p>
      )}

      <input
        type="password"
        placeholder="Enter Password"
        {...register("password")}
        className="border-1 my-2 p-2 rounded w-full focus:outline-blue-400"
      />
      {errors.password && (
        <p className="text-red-600  "> {errors.password.message} </p>
      )}

      <h3>Phone Numbers</h3>
      {fields.map((field, index) => (
        <div key={field.id} className="mb-4 flex items-center space-x-2">
          <input
            {...register(`phones.${index}.number`)}
            placeholder="Enter phone number"
            className={`border p-2 rounded ${
              errors.phones?.[index]?.number
                ? "border-red-500"
                : "border-gray-300"
            }`}
          />
          <button
            type="button"
            onClick={() => remove(index)}
            className="text-red-600"
          >
            Remove
          </button>
          {errors.phones?.[index]?.number && (
            <p className="text-red-500 text-sm">
              {errors.phones[index].number.message}
            </p>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={() => append({ number: "" })}
        className="mb-4 px-4 py-2 bg-green-600 text-white rounded"
      >
        Add Phone
      </button>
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
