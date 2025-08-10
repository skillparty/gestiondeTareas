import { useForm } from 'react-hook-form';
import Input from '../../common/Input';
import Button from '../../common/Button';
import { registerUser, loginUser } from '../../../services/authService.js';
import { useAuth } from '../../../context/AuthContext.js';
import toast from 'react-hot-toast';

export default function RegisterForm () {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();

  async function onSubmit (data) {
    try {
      await registerUser(data);
      const res = await loginUser({ email: data.email, password: data.password });
      login(res.token, res.user);
      toast.success('Account created');
    } catch (e) {
      toast.error(e.response?.data?.error || 'Error');
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid" style={{ gap: '.75rem' }}>
      <Input label="Name" {...register('name', { required: 'Required' })} error={errors.name?.message} />
      <Input label="Email" type="email" {...register('email', { required: 'Required' })} error={errors.email?.message} />
      <Input label="Password" type="password" {...register('password', { required: 'Required', minLength: { value: 6, message: 'Min 6 chars' } })} error={errors.password?.message} />
      <Input label="Confirm" type="password" {...register('confirm', { validate: v => v === watch('password') || 'Passwords mismatch' })} error={errors.confirm?.message} />
      <Button disabled={isSubmitting}>{isSubmitting ? '...' : 'Register'}</Button>
    </form>
  );
}
