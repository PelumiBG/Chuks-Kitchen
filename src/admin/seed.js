import bcrypt from 'bcrypt';
import { generateToken } from '../utils/token.js';
import admin from '../admin/admin.js'

export const seedAdmin = async () => {
    try{
        const existAdmin = await admin.findOne({ email: 'chuksKitchen@yahoo.com' });

        if(existAdmin){
            return console.log('Admin user already exists');
        };

        const adminUser = await admin.create({
            name: 'Chuks Kitchen',
            email: 'chuksKitchen@yahoo.com',
            phone: '+2348034567890',
            password: 'Admin124',
            role: 'admin'
        });

        const token = generateToken(adminUser)

        return console.log('Admin user seeded successfully', adminUser.toJSON(), token);
    }catch(error){
        console.error('Error seeding admin user:', error);
    }
};