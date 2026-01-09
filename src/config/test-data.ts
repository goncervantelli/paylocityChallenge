import { env } from './env';

export const invalidLoginData = [
    { username: 'invalid', password: 'invalid', description: 'Invalid username and password', expectedError: 'The specified username or password is incorrect.' },
    { username: 'invalid', password: env.PASSWORD, description: 'Invalid username', expectedError: 'The specified username or password is incorrect.' },
    { username: env.USERNAME, password: 'invalid', description: 'Invalid password', expectedError: 'The specified username or password is incorrect.' },
    { username: '', password: env.PASSWORD, description: 'Empty username', expectedError: 'The Username field is required.' },
    { username: env.USERNAME, password: '', description: 'Empty password', expectedError: 'The Password field is required.' },
];

export const invalidSalaryValues = [
    { salary: -1, description: 'Negative salary' },
    { salary: '!@#', description: 'Salary with special characters' },
    { salary: '100', description: 'Salary as string ' },
    { salary: '1.1.0', description: 'Salary with 2 decimals' },
    { salary: 1., description: 'Salary with 1 decimal without 0' }
];