import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from "yup";

const Form = () => {
  const schema = yup.object().shape({
    fullName: yup.string().required('Full name is required'),
    email: yup.string().email().required('Email is required'),
    age: yup.number().integer().positive().min(18).max(99),
    password: yup
      .string()
      .min(8, 'Password must be at least 8 characters long')
      .max(24).matches(/[a-z]/, 'Password must contain at least one lowercase letter')
      .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .matches(/[0-9]/, 'Password must contain at least one number')
      .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one symbol')
      .required('Password is required'),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('password'), null], "Passwords must match")
      .required('Confirm Password is required')
  })

  const { register, handleSubmit, formState: {errors} } = useForm({
    resolver: yupResolver(schema)
  });
  const onSubmit = (data) => {
    console.log(data)
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder="Full name..." {...register("fullName")} /><br />
        <input type="email" placeholder="E-mail..." {...register("email")} /><br />
        <input type="number" placeholder="Age..." {...register("age")} /><br />
        <input type="password" placeholder="Password..." {...register("password")} /><br />
        <input type="password" placeholder="Confirm password..." {...register("confirmPassword")} /><br />
        <input type="submit" value="Send" />
      </form>
      {errors.fullName && <p>{errors.fullName?.message}</p>}
      {errors.email && <p>{errors.email?.message}</p>}
      {errors.age && <p>{errors.age?.message}</p>}
      {errors.password && <p>{errors.password?.message}</p>}
      {errors.confirmPassword && <p>{errors.confirmPassword?.message}</p>}
    </>
  )
}

export default Form