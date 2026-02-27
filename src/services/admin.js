// import bcrypt from 'bcrypt';
// import { generateToken } from '../utils/token.js';
// import customer from '../model/user.js';

// export const seedAdmin = async () => {
//     try{
//         const existAdmin = await customer.findOne({ email: 'chuksKitchen@yahoo.com' });

//         if(existAdmin){
//             return console.log('Admin user already exists');
//         };

//         const hashedPassword = await bcrypt.hash('admin123', 10);

//         const adminUser = await customer.create({
//             name: 'Chuks Kitchen',
//             email: 'chuksKitchen@yahoo.com',
//             phone: '+2348034567890',
//             password: hashedPassword,
//             role: 'admin'
//         });

//         const token = generateToken(adminUser)

//         return console.log('Admin user seeded successfully', adminUser.toJSON(), token);
//     }catch(error){
//         console.error('Error seeding admin user:', error);
//     }
// };