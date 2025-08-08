require('dotenv').config();
const express = require('express');
const { ConnectDb } = require('./utils/ConnectDb');
const cors = require('cors');
const ExpenseRouter = require('./routers/Expense.router');
const AuthRouter = require('./routers/Auth.router');
const AdminRouter = require('./routers/Admin.router');


const app = express();
app.use(cors());
app.use(express.json());
app.use('/expense',ExpenseRouter);
app.use('/auth',AuthRouter);
app.use('/admin',AdminRouter);

app.get('/',(req,res)=>{
    console.log("running");
});

const startServer = async()=>{
    try{
        await ConnectDb();
        const PORT = process.env.PORT || 3000;
        const server = app.listen(PORT,()=>{
            console.log(`server ruuning on port ${PORT}`);
        });
        process.on('SIGINT',async()=>{
            console.log("shutting down..");
            await server.close();
            process.exit(0);
        });
    }
    catch(error){
        console.log('connection failed: ',error.message);
        process.exit(1);
    }
};
startServer();
