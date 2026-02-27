import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    phone: {
        type: Number,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true,
        minlength: 6,
        unique: true
    },

    referralCode: {
        type: String,
        unique: true,
        sparse: true,
        required: false
    },

    role: {
        type: String,
        enum: ['customer', 'admin'],
        default: 'customer'
    },

    isVerified: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

customerSchema.pre("save", async function() {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

//Password comparison before login
customerSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};


customerSchema.methods.toJSON = function () {
  const customerObject = this.toObject();
  delete customerObject.password;
  return customerObject;
};

const customer = mongoose.model('customer', customerSchema);
export default customer;