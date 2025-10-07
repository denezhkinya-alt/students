import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';

interface StudentFormValues {
  firstName: string;
  lastName: string;
  email: string;
}

interface AddStudentProps {
  onAddStudent: (data: StudentFormValues) => void;
  isSubmitting?: boolean;
}

const AddStudent: React.FC<AddStudentProps> = ({
  onAddStudent,
  isSubmitting = false,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StudentFormValues>({
    mode: 'onBlur', // валидация при потере фокуса
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
    },
  });

  const onSubmit: SubmitHandler<StudentFormValues> = (data) => {
    onAddStudent(data);
    reset(); // сброс формы после отправки
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="firstName">Имя</label>
        <input
          id="firstName"
          {...register('firstName', {
            required: 'Имя обязательно',
            minLength: { value: 2, message: 'Минимум 2 символа' },
          })}
        />
        {errors.firstName && <p style={{ color: 'red' }}>{errors.firstName.message}</p>}
      </div>

      <div>
        <label htmlFor="lastName">Фамилия</label>
        <input
          id="lastName"
          {...register('lastName', {
            required: 'Фамилия обязательна',
            minLength: { value: 2, message: 'Минимум 2 символа' },
          })}
        />
        {errors.lastName && <p style={{ color: 'red' }}>{errors.lastName.message}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register('email', {
            required: 'Email обязателен',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Неверный формат email',
            },
          })}
        />
        {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Добавление...' : 'Добавить студента'}
      </button>
    </form>
  );
};

export default AddStudent;