import { yupResolver } from "@hookform/resolvers/yup";
import { useFieldArray, useForm } from "react-hook-form";

import * as yup from "yup";

const schema = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("email is required"),
  password: yup.string().required("password is required"),

  phones: yup.array().of(
    yup.object({
      number: yup
        .string()
        .required("Phone number is required")
        .min(1, "At least 1 phone number required"),
    })
  ),
});

export default function Practice() {
  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      phones: [{ number: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "phones",
  });

  // const onsubmit = (data) => {
  //   console.log(data);

  // }

  return (
    <div>
      <form action="" onSubmit={handleSubmit((data) => console.log(data))}>
        <h1 className="text-center font-extrabold text-3xl ml-5 mb-7">Form</h1>
        <label htmlFor="name" className="ml-5">
          First Name :
        </label>
        <input
          type="text"
          placeholder="Enter First Name"
          {...register("firstName")}
          className="border-1 p-1"
        />{" "}
        {errors.firstName && (
          <p className="text-red-600 ml-5">First name required</p>
        )}
        <br />
        <br />
        <label htmlFor="name" className="ml-5">
          Last Name :
        </label>
        <input
          type="text"
          placeholder="Enter Last Name"
          {...register("lastName")}
          className="border-1 p-1"
        />
        {errors.lastName && (
          <p className="text-red-600 ml-5">Last name required</p>
        )}
        <br />
        <br />
        <label htmlFor="name" className="ml-5">
          Email :
        </label>
        <input
          type="email"
          placeholder="Enter email"
          {...register("email")}
          className="border-1 p-1 ml-8"
        />{" "}
        {errors.email && <p className="text-red-600 ml-5">Email required</p>}
        <br />
        <br />
        <label htmlFor="name" className="ml-5">
          Password :
        </label>
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password")}
          className="border-1 p-1"
        />{" "}
        {errors.password && (
          <p className="text-red-600 ml-5">Password required</p>
        )}
        <br />
        <br />
        <label htmlFor="phone" className="ml-5">
          Phones :
        </label>
        {fields.map((field, index) => (
          <span key={field.id}>
            <input
              {...register(`phones.${index}.number`)}
              placeholder="Enter phone number"
              className={`border-1 p-2 rounded ml-3 `}

              //     ${
              //     errors.phones?.[index]?.number
              //       ? "border-red-500"
              //       : "border-black-300"
              //   }`
              // }
            />
          </span>
        ))}
        {errors.phones && (
          <p className="text-red-600 ml-5">Phone Number Required</p>
        )}
        <br />
        <br />
        <button
          type="submit"
          className="border-blue-600 bg-blue-600 p-3 ml-5 rounded-2xl text-white cursor-pointer"
        >
          {" "}
          Submit Form
        </button>
      </form>
    </div>
  );
}
