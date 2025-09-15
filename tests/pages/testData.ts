export function newUser() {
  return {
    first: 'Caroline',
    last: 'QA',
    email: 'carol.qa${Date.now()}@gmail.com',
    password: 'SenhaForet123'
  };
}


export function existingUser() {
  return {
    email: 'caroline.qa@gmail.com',
    password: 'SenhaForet123'
  };
}