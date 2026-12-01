function capitalizeName(name) {
  const cleanedName = name.trim().replace(/\s+/g, ' ').toLowerCase();

  return cleanedName.charAt(0).toUpperCase() + cleanedName.slice(1);
}

export function normalizeUsers(users) {
  return users
    .filter((user) => user.email.trim() !== '')
    .map((user) => ({
      fullName: `${capitalizeName(user.firstName)} ${capitalizeName(user.lastName)}`,
      email: user.email.trim().toLowerCase(),
    }));
}
