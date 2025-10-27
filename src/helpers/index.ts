// Generate a random username
export const genUsername = (): string => {
  const usernamePrefix = "user-";
  const randomChars = Math.random().toString(36).slice(2);
  const username = usernamePrefix + randomChars;
  return username;
};


// Generate a random firstName

const firstNameParts = [
  "Ari", "Shi", "Dev", "Doe", "Tan", "Nil", "Rup", "Jon", "Sam", "Leo",
];

export const genFirstName = (): string => {
  const prefix = firstNameParts[Math.floor(Math.random() * firstNameParts.length)];
  const randomSuffix = Math.floor(100 + Math.random() * 900); // 3-digit number
  return `${prefix}${randomSuffix}`;
};

// Generate a random lastName

const LastNameParts = [
  "Roy", "Das", "Sarkar", "Singh", "Ahmed", "Khan", "Chowdhury", "Paul", "Ray", "Hossain",
];

export const genLastName = (): string => {
  const base = LastNameParts[Math.floor(Math.random() * LastNameParts.length)];
  const randomSuffix = Math.floor(10 + Math.random() * 90); // 2-digit random number
  return `${base}${randomSuffix}`;
};
