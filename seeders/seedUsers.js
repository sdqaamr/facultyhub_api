const seedUsers = async () => {
  const module = await import("../models/users.js");
  const Users = module.default;

  const count = await Users.countDocuments();
  if (count > 0) {
    console.log("Users already seeded.");
    return;
  }

  const usersData = [
    {
      // 1
      _id: "687a8d8f69d717b002fa06a0",
      fullName: "Siddiqa Durrani",
      email: "siddiqadurrani@gmail.com",
      role: "admin",
      password: "sdqa123",
      gender: "female",
      status: "active",
      address: "Multan, Pakistan",
      otp: null,
      otpExpiresIn: null,
    },
    {
      // 2
      _id: "687a8d8f69d717b002fa06a1",
      fullName: "Ali Raza",
      email: "ali.raza@gmail.com",
      role: "coordinator",
      password: "raza123",
      gender: "male",
      status: "active",
      address: "Lahore, Pakistan",
      otp: null,
      otpExpiresIn: null,
    },
    {
      // 3
      _id: "687a8d8f69d717b002fa06a2",
      fullName: "Muhammad Imran",
      email: "imran.uet@gmail.com",
      role: "faculty",
      password: "imran123",
      gender: "male",
      status: "blocked",
      address: "Peshawar, Pakistan",
      otp: null,
      otpExpiresIn: null,
    },
    {
      // 4
      _id: "687a8d8f69d717b002fa06a3",
      fullName: "Ayesha Siddiqui",
      email: "ayesha.s@gmail.com",
      role: "faculty",
      password: "ayesha123",
      gender: "female",
      status: "active",
      address: "Karachi, Pakistan",
      otp: null,
      otpExpiresIn: null,
    },
    {
      // 5
      _id: "687a8d8f69d717b002fa06a4",
      fullName: "Zain Abbas",
      email: "zain.abbas@yahoo.com",
      role: "coordinator",
      password: "zain123",
      gender: "male",
      status: "active",
      address: "Faisalabad, Pakistan",
      otp: null,
      otpExpiresIn: null,
    },
    {
      // 6
      _id: "687a8d8f69d717b002fa06a5",
      fullName: "Sara Ahmed",
      email: "sara.ahmed@gmail.com",
      role: "faculty",
      password: "sara123",
      gender: "female",
      status: "inactive",
      address: "Lahore, Pakistan",
      otp: 4321,
      otpExpiresIn: "2025-04-30T14:05:00.000Z",
    },
    {
      // 7
      _id: "687a8d8f69d717b002fa06a6",
      fullName: "Bilal Tariq",
      email: "bilal.tariq@outlook.com",
      role: "faculty",
      password: "bilal123",
      gender: "male",
      status: "active",
      address: "Islamabad, Pakistan",
      otp: null,
      otpExpiresIn: null,
    },
    {
      // 8
      _id: "687a8d8f69d717b002fa06a7",
      fullName: "Hina Noor",
      email: "hina.noor@gmail.com",
      role: "faculty",
      password: "hina123",
      gender: "female",
      status: "active",
      address: "Karachi, Pakistan",
      otp: null,
      otpExpiresIn: null,
    },
  ];

  await Users.insertMany(usersData);
  console.log("Users seeded successfully.");
};

export default seedUsers;
