import { MdEmail, MdLock } from 'react-icons/md';
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from "yup";
import { useNavigate } from 'react-router-dom';


const LoginForm = () => {
  const navigateTo = useNavigate();
  const schema = yup.object().shape({
    loginEmail: yup.string().email().required('* Por favor, insira seu e-mail'),
    loginSenha: yup
      .string()
      .required('* Por favor, insira sua senha'),
  })

  const { register, handleSubmit, formState: {errors} } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log(data);
    setInterval(() => {
      navigateTo('/')
    }, 1000 );
  };

  return (
  <form onSubmit={handleSubmit(onSubmit)}>
    <label htmlFor="loginEmail">
      <MdEmail className="label-icon" />
      <input id='loginEmail' type="email" placeholder="E-mail" {...register("loginEmail")}/>
    </label>
    <label htmlFor="loginSenha">
      <MdLock className="label-icon" />
      <input id="loginSenha" type="password" placeholder="Password" {...register("loginSenha")} />
    </label>
    <input type="submit" value="Entrar" />
    <p className='error-msg'>{errors.loginEmail?.message}</p>
    <p className='error-msg'>{errors.loginSenha?.message}</p>
  </form>
  )
}

export default LoginForm