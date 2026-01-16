import mongoose from 'mongoose';

function connectTodb(){
    mongoose.connect(process.env.DB_CONNECT).then(()=>{
            console.log('Connect to db');
       }).catch(err=>console.log(err));
}

export default connectTodb;