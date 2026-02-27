import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema({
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
        default: 'admin'
    },

    isVerified: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

adminSchema.pre("save", async function() {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

//Password comparison before login
adminSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};


adminSchema.methods.toJSON = function () {
  const adminObject = this.toObject();
  delete adminObject.password;
  return adminObject;
};

const admin = mongoose.model('admin', adminSchema);
export default admin;