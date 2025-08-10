import { useForm } from 'react-hook-form';
import Input from '../../common/Input';
import Button from '../../common/Button';
import { loginUser } from '../../../services/authService.js';
import { useAuth } from '../../../context/AuthContext.js';
import toast from 'react-hot-toast';

export default function LoginForm () {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();

  async function onSubmit (data) {
    try {
      const res = await loginUser(data);
      login(res.token, res.user);
      toast.success('Welcome back');
    } catch (e) {
      toast.error(e.response?.data?.error || 'Error');
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid" style={{ gap: '.75rem' }}>
      <Input label="Email" type="email" {...register('email', { required: 'Required' })} error={errors.email?.message} />
      <Input label="Password" type="password" {...register('password', { required: 'Required' })} error={errors.password?.message} />
      <Button disabled={isSubmitting}>{isSubmitting ? '...' : 'Login'}</Button>
    </form>
  );
}
