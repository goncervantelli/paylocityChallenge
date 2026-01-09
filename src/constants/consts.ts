import { env } from "../config/env";

export const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const errorMessages = {
    firstNameRequired: 'The FirstName field is required.',
    lastNameRequired: 'The LastName field is required.'
}

export const defaultedValues = {
    username: env.USERNAME,
    salary: 52000,
    dependants: 0,
    expiration: new Date().toISOString(),
    gross: 2000,
    benefitsCost: 0,
    net: 0
}