

export function getRandomEmployee<T>(employees: any) {
    const employeesArray = Array.isArray(employees) ? employees : Object.values(employees).filter(v => typeof v === 'object');
    return employeesArray[Math.floor(Math.random() * employeesArray.length)];
}

export function getEmployeeById<T>(employees: any, id: string) {
    const employeesArray = Array.isArray(employees) ? employees : Object.values(employees).filter(v => typeof v === 'object');
    return employeesArray.find((e: any) => e.id === id);
}

export function getEmployeesSizeList<T>(employees: any) {
    const employeesArray = Array.isArray(employees) ? employees : Object.values(employees).filter(v => typeof v === 'object');
    return employeesArray.length;
}