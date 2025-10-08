import { MdPerson, MdEmail, MdLock } from 'react-icons/md';
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from "yup";
import { useNavigate } from 'react-router-dom';

const CadastroForm = () => {
  const navigateTo = useNavigate();
  const schema = yup.object().shape({
    signupNomeCompleto: yup.string().required('* Insira seu nome completo'),
    signupEmail: yup.string().email().required('* Insira seu e-mail'),
    signupPassword: yup
      .string()
      .min(8, '* A senha deve ter pelo menos 8 caracteres')
      .max(24).matches(/[a-z]/, '* A senha deve conter pelo menos uma letra minúscula')
      .matches(/[A-Z]/, '* A senha deve conter pelo menos uma letra maiúscula')
      .matches(/[0-9]/, '* A senha deve conter pelo menos um número')
      .matches(/[!@#$%^&*(),.?":{}|<>]/, '* A senha deve conter pelo menos um símbolo')
      .required('* Crie uma senha')
  })
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = (data) => {
    console.log(data);
    setInterval(() => {
      navigateTo('/login')
    }, 1000 );
    
  }

  return (
  <form onSubmit={handleSubmit(onSubmit)}>
    <label htmlFor="signupNomeCompleto" >
      <MdPerson className="label-icon" />
      <input id="signupNomeCompleto" type="text" placeholder="Nome completo" {...register("signupNomeCompleto")}/>
    </label>
    <label htmlFor="signupEmail">
      <MdEmail className="label-icon" />
      <input id="signupEmail" type="email" placeholder="E-mail" {...register("signupEmail")}/>
    </label>
    <label htmlFor="signupPassword">
      <MdLock className="label-icon" />
      <input id='signupPassword' type="password" placeholder="Password" {...register("signupPassword")}/>
    </label>
    <input type="submit" value="Criar minha conta" />
    <p className='error-msg'>{errors.signupNomeCompleto?.message}</p>
    <p className='error-msg'>{errors.signupEmail?.message}</p>
    <p className='error-msg'>{errors.signupPassword?.message}</p>
  </form>
  )
}

export default CadastroForm